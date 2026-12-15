const ID = 'arkhron-climate';
const readKey = doc => doc.flags[ID]?.key ?? doc.flags['etharis-hb']?.key;
function visibilityOptions(mode) {
  if (game.release.generation >= 14) return {messageMode: mode};
  return {rollMode: mode === 'gm' ? 'gmroll' : 'publicroll'};
}
async function chooseVisibility() {
  const mode = await foundry.applications.api.DialogV2.wait({
    window: {title: 'Visibilidade — Arkhron - Climate'},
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
  module.api = {...module.api, chooseVisibility, visibilityOptions, readKey};
});
