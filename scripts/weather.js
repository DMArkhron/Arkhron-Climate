const ID = 'arkhron-climate';
const readKey = doc => game.modules.get(ID).api.readKey(doc);
const groups = ['Comum', 'Adverso', 'Severo', 'Sobrenatural', 'Sobrenatural severo'];
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const thermal = `<p><b>Frio extremo (= -10 �C):</b> roupa adequada ou resist�ncia/imunidade a Frio dispensa o teste. Ap�s exposi��o prolongada sem prote��o, salvaguarda de Constitui��o CD 12 (15 se excepcional); falha: 1 n�vel de Exaust�o.</p><p><b>Calor extremo (= 35 �C):</b> �gua e abrigo adequados ou resist�ncia/imunidade a Fogo dispensam o teste. Ap�s exposi��o prolongada sem prote��o, salvaguarda de Constitui��o CD 12 (15 se excepcional); falha: 1 n�vel de Exaust�o. Consumo de �gua dobrado.</p>`;
const guidance = `<p>Homebrew para D&D 2024. O Calendaria determina o clima; estas tabelas n�o o sorteiam novamente. Efeitos cont�nuos duram somente enquanto houver exposi��o e a condi��o descrita. Abrigo e prote��o adequada podem dispensar consequ�ncias. Use salvaguardas individuais e testes de per�cia somente quando pertinentes. Resolva no m�ximo uma consequ�ncia significativa por personagem por dia, incluindo temperatura (m�ximo de 1 n�vel de Exaust�o clim�tico). N�o acumule efeitos equivalentes; vantagem e desvantagem seguem as regras normais. Aplique condi��es, dano e recursos manualmente. Clima severo pode reduzir o dado de perigo di�rio em um passo (m�nimo d4), sem acumular com outro redutor clim�tico. N�o altera o calend�rio, a ilumina��o nem a movimenta��o automaticamente.</p>`;
const rows = async () => {
  const r = await fetch(`modules/${ID}/weather-effects.json`);
  if (!r.ok) throw new Error('Falha ao carregar tabela clim�tica');
  return r.json();
};
const weatherIcons = {clear:'sun','partly-cloudy':'cloud-sun',cloudy:'cloud',overcast:'cloud',drizzle:'cloud-rain',rain:'cloud-showers-heavy',sunshower:'cloud-sun-rain',fog:'smog',mist:'smog','rolling-fog':'smog',windy:'wind',snow:'snowflake',sleet:'snowflake',blizzard:'snowflake','ice-storm':'icicles',thunderstorm:'cloud-bolt',hail:'cloud-meatball',monsoon:'cloud-showers-heavy',tornado:'tornado',hurricane:'hurricane','heat-wave':'temperature-high','wildfire-smoke':'fire',ashfall:'smog',sandstorm:'wind','dust-devil':'wind','permafrost-surge':'snowflake','black-sun':'moon','divine-light':'sun',gravewind:'skull','acid-rain':'flask','blood-rain':'droplet','meteor-shower':'meteor','spore-cloud':'seedling','plague-miasma':'biohazard'};
const card = (r, temp) => {
  const icon = weatherIcons[r[0]] ?? 'sparkles';
  const section = (kind, symbol, title, value) => `<section class="arkhron-climate-weather-section ${kind}"><h4><i class="fa-solid fa-${symbol}" aria-hidden="true"></i> ${title}</h4><p>${escape(value)}</p></section>`;
  return `<article class="arkhron-climate-weather-card arkhron-climate-weather-tier-${groups.indexOf(r[2])}"><header class="arkhron-climate-weather-header"><div class="arkhron-climate-weather-brand">Arkhron - Climate <span>?</span> CLIMA DI�RIO</div><div class="arkhron-climate-weather-heading"><i class="fa-solid fa-${icon} arkhron-climate-weather-icon" aria-hidden="true"></i><div><h3>${escape(r[1])}</h3><span class="arkhron-climate-weather-tier">${escape(r[2])}</span></div></div>${temp == null ? '' : `<div class="arkhron-climate-weather-temperature"><i class="fa-solid fa-temperature-half" aria-hidden="true"></i> ${escape(temp)} �C</div>`}</header><div class="arkhron-climate-weather-body">${section('benefit','plus','Benef�cio',r[3])}${section('penalty','minus','Penalidade',r[4])}${section('test','dice-d20','Teste / consequ�ncia',r[5])}<section class="arkhron-climate-weather-section thermal"><h4><i class="fa-solid fa-temperature-half" aria-hidden="true"></i> Temperaturas extremas</h4>${thermal}</section></div></article>`;
};
async function consult() {
  if (!game.user.isGM) return ui.notifications.warn('Somente o mestre pode consultar o clima.');
  const data = await rows();
  let id, temperature;
  try {
    const api = globalThis.CALENDARIA?.api ?? game.modules.get('calendaria')?.api;
    const weather = await api?.getCurrentWeather?.();
    const period = await api?.getCurrentWeatherPeriod?.();
    const current = weather?.periods?.[period] ?? weather;
    id = current?.id ?? weather?.id;
    temperature = current?.temperature ?? weather?.temperature;
  } catch (error) { console.warn('Arkhron - Climate | Consulta Calendaria indispon�vel', error); }
  const known = data.some(r => r[0] === id);
  const result = await foundry.applications.api.DialogV2.wait({window:{title:'Clima di�rio - Arkhron - Climate'},content:`<p>${known ? 'Clima ativo detectado. Confirme ou escolha o clima di�rio.' : 'Selecione o clima j� gerado pelo Calendaria.'}</p><div class="form-group"><label>Clima</label><select name="weather">${known ? '' : '<option value="" selected>Selecione...</option>'}${groups.map(g=>`<optgroup label="${escape(g)}">${data.filter(r=>r[2]===g).map(r=>`<option value="${escape(r[0])}" ${id===r[0]?'selected':''}>${escape(r[1])}</option>`).join('')}</optgroup>`).join('')}</select></div><div class="form-group"><label>Temperatura (�C, opcional)</label><input name="temperature" type="number" step="any" value="${temperature != null && Number.isFinite(Number(temperature)) ? Number(temperature) : ''}"></div>`,buttons:[{action:'consult',label:'S� mestre',default:true,callback:(_e,b)=>({id:b.form.elements.weather.value,temp:b.form.elements.temperature.value})},{action:'publish',label:'Enviar ao grupo',callback:(_e,b)=>({id:b.form.elements.weather.value,temp:b.form.elements.temperature.value,public:true})}],rejectClose:false});
  if (!result) return;
  const chosen = data.find(r=>r[0]===result.id);
  if (!chosen) return ui.notifications.warn('Escolha um clima da lista.');
  await foundry.documents.ChatMessage.create({speaker:{alias:'Clima - Arkhron - Climate'},content:card(chosen,result.temp===''?null:result.temp),whisper:result.public?[]:game.users.filter(u=>u.isGM).map(u=>u.id)});
}
async function consultCalendaria() {
  if (!game.user.isGM) return ui.notifications.warn('Somente o mestre pode consultar o clima.');
  const module = game.modules.get('calendaria');
  const api = globalThis.CALENDARIA?.api ?? module?.api;
  if (!module?.active || typeof api?.getCurrentWeather !== 'function') {
    return consult();
  }
  let weather, period;
  try {
    weather = await api.getCurrentWeather();
    period = await api.getCurrentWeatherPeriod?.();
  } catch (error) {
    console.warn('Arkhron - Climate | Calendaria', error);
    return ui.notifications.warn('N�o foi poss�vel consultar o clima no Calendaria.');
  }
  const current = weather?.periods?.[period] ?? weather;
  const label = current?.label ?? current?.name ?? current?.id ?? weather?.label ?? weather?.name ?? weather?.id;
  if (!label) return ui.notifications.warn('O Calendaria ainda n�o informou o clima da zona ativa.');
  const temperature = current?.temperature ?? weather?.temperature;
  const numericTemperature = temperature == null || temperature === '' ? null : Number(temperature);
  const temp = numericTemperature != null && Number.isFinite(numericTemperature)
    ? `<p>Temperatura: ${escape(new Intl.NumberFormat(game.i18n?.lang).format(numericTemperature))} �C</p>`
    : '';
  const mode = await game.modules.get(ID).api.chooseVisibility();
  if (!mode) return;
  await foundry.documents.ChatMessage.create({
    speaker: {alias: 'Consultar Clima - Calendaria'},
    content: `<h3>Clima atual</h3><p><strong>${escape(label)}</strong></p>${temp}`,
    whisper: mode === 'gm' ? game.users.filter(user => user.isGM).map(user => user.id) : []
  });
}
async function install() {
  const data = await rows();
  const pages = [{name:'Como aplicar',type:'text',text:{format:1,content:guidance+thermal}},...groups.map(g=>({name:g,type:'text',text:{format:1,content:`<table><thead><tr><th>Clima</th><th>Benef�cio</th><th>Penalidade</th><th>Teste/consequ�ncia</th></tr></thead><tbody>${data.filter(r=>r[2]===g).map(r=>`<tr><td>${escape(r[1])}</td><td>${escape(r[3])}</td><td>${escape(r[4])}</td><td>${escape(r[5])}</td></tr>`).join('')}</tbody></table>`}}))];
  if (!game.journal.find(d=>readKey(d)==='weather-reference')) await foundry.documents.JournalEntry.create({name:'Arkhron - Climate - Climas: buffs e debuffs',ownership:{default:0},flags:{[ID]:{key:'weather-reference'}},pages});
  for (const g of groups) {
    const key = `weather-table-${groups.indexOf(g)}`;
    if (game.tables.find(d=>readKey(d)===key)) continue;
    const subset = data.filter(r=>r[2]===g);
    await foundry.documents.RollTable.create({name:`Clima - Consulta: ${g}`,description:'Tabela de refer�ncia. N�o role: procure o clima gerado pelo Calendaria.',formula:`1d${subset.length}`,replacement:true,displayRoll:false,ownership:{default:0},flags:{[ID]:{key}},results:subset.map((r,i)=>({type:'text',range:[i+1,i+1],weight:1,name:`${r[1]} - Benef�cio: ${r[3]} | Penalidade: ${r[4]} | Teste/consequ�ncia: ${r[5]}`}))});
  }
  const macros = [['weather-daily','Consultar Clima','await game.modules.get("arkhron-climate").api.consultWeather();'],['weather-reference-macro','Climas - Tabela de consulta','game.journal.find(d=>game.modules.get("arkhron-climate").api.readKey(d)==="weather-reference")?.sheet.render(true);']];
  for (const [key, name, command] of macros) {
    const existing = game.macros.find(doc => readKey(doc) === key);
    if (!existing) await foundry.documents.Macro.create({name,type:'script',img:'icons/svg/sun.svg',command,ownership:{default:0},flags:{[ID]:{key}}});
    else {
      const update = {};
      if (existing.name !== name) update.name = name;
      if (existing.command.includes('etharis-hb')) update.command = command;
      if (Object.keys(update).length) await existing.update(update);
    }
  }
}
Hooks.once('init',()=>{const module = game.modules.get(ID); module.api = {...module.api,consultWeather:consult,consultCalendaria};});
Hooks.once('ready',async()=>{if(!game.user.isGM||game.users.activeGM?.id!==game.user.id)return;try{await install();}catch(error){console.error('Arkhron - Climate | Climas',error);ui.notifications.error('Arkhron - Climate: falha ao instalar tabelas clim�ticas. Consulte o console.');}});
