if (!game.user.isGM) return ui.notifications.warn("Somente o mestre pode rolar a exploração.");

const regions = {
  hostile: { label: "Região Hostil", sides: 6 },
  neutral: { label: "Região Neutra", sides: 8 },
  safe: { label: "Região Segura", sides: 10 }
};

const choice = await foundry.applications.api.DialogV2.wait({
  window: { title: "Exploração — Arkhron - Encounter & Enemies" },
  content: "<p>Escolha o risco da região. Uma rolagem por dia de viagem, incluindo a noite.</p>",
  buttons: [
    { action: "hostile", label: "Hostil — d6" },
    { action: "neutral", label: "Neutra — d8", default: true },
    { action: "safe", label: "Segura — d10" }
  ],
  rejectClose: false
});
const region = regions[choice];
if (!region) return;
const messageMode = await game.modules.get("arkhron-encounter-enemies").api.chooseVisibility();
if (!messageMode) return;
const roll = await new Roll("1d" + region.sides).evaluate();
const outcome = roll.total <= 2
  ? "<strong>PERIGO</strong><br>Ameaça ou obstáculo. Escolha uma tabela de combate ou desafio regional, se pertinente."
  : roll.total === 3
    ? "<strong>PRESSÁGIO</strong><br>Sinal de ameaça ou complicação menor."
    : "<strong>AVANÇO TRANQUILO</strong><br>Narre brevemente e prossiga.";
await roll.toMessage({
  flavor: "<strong>Exploração — " + region.label + "</strong><br>" + outcome
    + "<br><em>Pontos de interesse podem ser introduzidos a critério do mestre.</em>",
  speaker: { alias: "Exploração — Arkhron - Encounter & Enemies" }
}, game.modules.get("arkhron-encounter-enemies").api.visibilityOptions(messageMode));
