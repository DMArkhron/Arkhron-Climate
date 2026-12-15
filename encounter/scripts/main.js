const ID = 'arkhron-encounter-enemies';
const readKey = doc => {
  const key = doc.flags[ID]?.key ?? doc.flags['arkhron-climate']?.key ?? doc.flags['etharis-hb']?.key;
  return typeof key === 'string' && /^(?:rules|consult|danger(?:-(?:6|8|10))?|injuries)$/.test(key) ? key : undefined;
};
const hasKey = (collection, key) => collection.find(d => readKey(d) === key);
const flags = key => ({[ID]: {key}});
let installation;
function visibilityOptions(mode) {
  if (game.release.generation >= 14) return {messageMode: mode};
  return {rollMode: mode === 'gm' ? 'gmroll' : 'publicroll'};
}
async function chooseVisibility() {
  const mode = await foundry.applications.api.DialogV2.wait({
    window: {title: 'Visibilidade — Arkhron - Encounter & Enemies'},
    content: '<p>Quem poderá ver o resultado no chat?</p>',
    buttons: [
      {action: 'gm', label: 'Só mestre (DM)', default: true},
      {action: 'public', label: 'Público'}
    ],
    rejectClose: false
  });
  return ['gm', 'public'].includes(mode) ? mode : null;
}
Hooks.once('init', () => {
  const module = game.modules.get(ID);
  module.api = {...module.api, chooseVisibility, visibilityOptions, readKey, organizeScenarioDocuments};
});
let organizing = Promise.resolve();
let scenarioIconIndex;
async function scenarioIcons() {
  scenarioIconIndex ??= fetch(`modules/${ID}/scenario-icons.json`).then(response => {
    if (!response.ok) throw new Error('Não foi possível carregar os ícones dos compêndios.');
    return response.json();
  }).catch(error => {
    scenarioIconIndex = undefined;
    console.warn('Arkhron - Encounter & Enemies | Ícones dos compêndios', error);
    return {};
  });
  return scenarioIconIndex;
}
function organizeScenarioDocuments() {
  const organize = async () => {
    const icons = await scenarioIcons();
    for (const [type, collection, packName] of [
      ['Macro', game.macros, 'encontros-macros'],
      ['RollTable', game.tables, 'encontros-tabelas']
    ]) {
      const prefix = `Compendium.${ID}.${packName}.`;
      const legacyPrefixes = [`Compendium.etharis-hb.${packName}.`, `Compendium.arkhron-climate.${packName}.`];
      const fromPack = source => source.startsWith(prefix) || legacyPrefixes.some(value => source.startsWith(value));
      const docs = collection.filter(doc => {
        if (doc.flags[ID]?.scenarioNeutral || doc.command?.includes('.consultCalendaria()')) return false;
        const source = doc._stats?.compendiumSource ?? doc.flags.core?.sourceId ?? '';
        if (type === 'Macro' && ['climaEtharis0001', 'calendariaClim01'].includes(source.split('.').at(-1))) return false;
        return readKey(doc) || fromPack(source);
      });
      if (!docs.length) continue;
      let folder = game.folders.find(item => item.type === type && item.name === 'Grim Hollow' && !item.folder);
      if (!folder) folder = await foundry.documents.Folder.create({name: 'Grim Hollow', type, sorting: 'm'});
      for (const doc of docs) {
        const update = {};
        if ((doc.folder?.id ?? doc.folder) !== folder.id) update.folder = folder.id;
        const source = doc._stats?.compendiumSource ?? doc.flags.core?.sourceId ?? '';
        if (fromPack(source)) {
          const icon = icons[packName]?.[source.split('.').at(-1)];
          if (icon && (!doc.img || doc.img === 'icons/svg/compass.svg' || doc.img === icon.replace('arkhron-encounter-enemies', 'arkhron-climate'))) update.img = icon;
        }
        if (Object.keys(update).length) await doc.update(update);
      }
    }
  };
  organizing = organizing.then(organize, organize);
  return organizing;
}
async function organizePacks() {
  const packs = ['encontros-macros', 'encontros-tabelas'].map(name => game.packs.get(`${ID}.${name}`)).filter(Boolean);
  if (!packs.length) return;
  let folder = game.folders.find(f => f.type === 'Compendium' && f.name === 'Arkhron - Encounter & Enemies' && !f.folder);
  if (!folder) {
    folder = await foundry.documents.Folder.create({name: 'Arkhron - Encounter & Enemies', type: 'Compendium', sorting: 'm'});
  }
  for (const pack of packs) if ((pack.folder?.id ?? pack.folder) !== folder.id) await pack.setFolder(folder);
}
async function updateImportedMacros() {
  const response = await fetch(`modules/${ID}/macro-updates.json`);
  if (!response.ok) throw new Error('Não foi possível carregar a atualização de macros.');
  const replacements = new Map(await response.json());
  const updates = game.macros.filter(m => replacements.has(m.command)).map(m => ({
    _id: m.id, command: replacements.get(m.command), name: neutralName(m.name)
  })).filter(update => {
    const current = game.macros.get(update._id);
    return current.command !== update.command || current.name !== update.name;
  });
  if (updates.length) await foundry.documents.Macro.updateDocuments(updates);
}
// Match legacy branding only while migrating documents already installed in a world.
const neutralName = name => name.replace(/\bArkhron(?: -)? Climate\b|Etharis|R[eé]quiem da Aurora/gi, 'Arkhron - Encounter & Enemies');
async function migrateDocumentNames() {
  for (const collection of [game.journal, game.tables, game.macros]) {
    for (const doc of collection.filter(readKey)) {
      const name = neutralName(doc.name);
      if (name !== doc.name) await doc.update({name});
    }
  }
  const journal = hasKey(game.journal, 'rules');
  for (const page of journal?.pages ?? []) {
    const original = page.text?.content;
    if (!original) continue;
    const content = neutralName(original).replace('da campanha Grim Hollow — Quarta', 'de exploração');
    if (content !== original) await page.update({'text.content': content});
  }
}
async function install() {
  const response = await fetch(`modules/${ID}/rules.json`);
  if (!response.ok) throw new Error('Não foi possível carregar as regras.');
  const data = await response.json();
  const Journal = foundry.documents.JournalEntry;
  const Table = foundry.documents.RollTable;
  const MacroDoc = foundry.documents.Macro;
  if (!hasKey(game.journal, 'rules')) await Journal.create({
    name: 'Arkhron - Encounter & Enemies — Regras da Campanha', ownership: {default: 2},
    flags: flags('rules'), pages: data.pages
  });
  for (const sides of [6, 8, 10]) {
    const key = `danger-${sides}`;
    if (hasKey(game.tables, key)) continue;
    await Table.create({name: `Perigo — d${sides} — Arkhron - Encounter & Enemies`, formula: `1d${sides}`,
      replacement: true, displayRoll: true, ownership: {default: 2}, flags: flags(key),
      results: [
        {type: 'text', range: [1,2], weight: 2, name: 'PERIGO — Ameaça ou obstáculo que exige decisão. Enfrentar, contornar ou improvisar.'},
        {type: 'text', range: [3,3], weight: 1, name: 'PRESSÁGIO — Sinal de ameaça ou complicação menor.'},
        {type: 'text', range: [4,sides], weight: sides-3, name: 'AVANÇO TRANQUILO — Narre brevemente e prossiga.'}
      ]});
  }
  if (!hasKey(game.tables, 'injuries')) await Table.create({
    name: 'Ferimentos — Arkhron - Encounter & Enemies', formula: '1d6', replacement: true, displayRoll: true,
    ownership: {default: 2}, flags: flags('injuries'),
    description: 'Após falhar em Constituição CD 10 ao se estabilizar ou recuperar PV depois de cair a 0 por dano. Máximo de um novo ferimento entre descansos longos. Repetidos: próximo ainda não adquirido.',
    results: data.injuries.map(([name, text], i) => ({type: 'text', range: [i+1,i+1], weight: 1, name: `${name}: ${text}`}))
  });
  const macros = [
    ['consult', 'Consulta — Arkhron - Encounter & Enemies', `const journal = game.journal.find(d => game.modules.get('${ID}').api.readKey(d) === 'rules'); if (journal) journal.sheet.render(true); else ui.notifications.warn('Diário não encontrado. Entre como mestre para instalar o conteúdo.');`],
    ['danger', 'Perigo — Arkhron - Encounter & Enemies', `const sides = await foundry.applications.api.DialogV2.wait({window:{title:'Perigo — Arkhron - Encounter & Enemies'},content:'<label>Região</label><select name="sides"><option value="10">Patrulhada / relativamente segura — d10</option><option value="8">Ermos / pouco habitada — d8</option><option value="6">Hostil / corrompida — d6</option></select><p>Uma rolagem por dia, incluindo a noite.</p>',buttons:[{action:'roll',label:'Confirmar',default:true,callback:(_e,b)=>Number(b.form.elements.sides.value)}],rejectClose:false}); if (![6,8,10].includes(sides)) return; const table = game.tables.find(d => game.modules.get('${ID}').api.readKey(d) === 'danger-' + sides); if (!table) return ui.notifications.warn('Tabela não encontrada. Entre como mestre para instalar o conteúdo.'); const messageMode = await game.modules.get('${ID}').api.chooseVisibility(); if (messageMode) await table.draw(game.modules.get("arkhron-encounter-enemies").api.visibilityOptions(messageMode));`]
  ];
  for (const [key, name, command] of macros) {
    const existing = hasKey(game.macros, key);
    if (!existing) await MacroDoc.create({name, type: 'script', img: 'icons/svg/book.svg', command,
      ownership: {default: 2}, flags: flags(key)});
    else if (existing.command.includes('etharis-hb') || existing.command.includes('arkhron-climate') ||
      (key === 'danger' && /table\.draw\((?:\{\s*messageMode\s*\})?\)/.test(existing.command))) {
      await existing.update({command});
    }
  }
  await organizePacks();
  await migrateDocumentNames();
  await updateImportedMacros();
  await organizeScenarioDocuments();
}
Hooks.once('ready', async () => {
  if (!game.user.isGM || game.users.activeGM?.id !== game.user.id) return;
  try { installation ??= install(); await installation; }
  catch (error) { console.error('Arkhron - Encounter & Enemies |', error); ui.notifications.error('Arkhron - Encounter & Enemies: erro ao criar conteúdo. Consulte o console e recarregue como mestre.'); }
});
