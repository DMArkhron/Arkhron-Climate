if (!game.user.isGM) return ui.notifications.warn("Somente o mestre pode consultar os efeitos climáticos.");
const api = globalThis.CALENDARIA?.api ?? game.modules.get("calendaria")?.api;
if (!game.modules.get("calendaria")?.active || typeof api?.getCurrentWeather !== "function") {
  return ui.notifications.warn("Ative o Calendaria e utilize uma versão com a API de clima.");
}
const escape = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const zones = api.getCalendarZones?.() ?? [];
const active = api.getActiveZone?.();
const options = [{ id: "", name: "Zona ativa da cena" }, ...zones];
const period = api.getCurrentWeatherPeriod?.();
const selected = await foundry.applications.api.DialogV2.wait({
  window:{title:"Clima — Arkhron - Climate"},
  content:'<p>Qual zona representa o hex atual?</p><select name="zone">'+options.map(z=>'<option value="'+escape(z.id)+'"'+(z.id===active?.id?' selected':'')+'>'+escape(z.name)+'</option>').join("")+'</select>',
  buttons:[{action:"show",label:"Consultar clima",default:true,callback:(_event,button)=>button.form.elements.zone.value}],
  rejectClose:false
});
if (selected === null || selected === undefined) return;
const weather = api.getCurrentWeather(selected || undefined);
if (!weather) return ui.notifications.warn("Não há clima gerado para essa zona. Gere ou selecione o clima no Calendaria e tente novamente.");
const current = weather.periods?.[period] ?? weather;
const id = current.id ?? weather.id;
const temperature = current.temperature ?? weather.temperature;
const ordinary = new Set(["clear","partly-cloudy","cloudy","overcast","drizzle","sunshower","luminous-sky","sakura-bloom","autumn-leaves"]);
const adverse = {
  rain:"Chuva: visibilidade reduzida quando intensa; lama em trilhas sem drenagem.",
  fog:"Neblina: desvantagem em Percepção visual quando a visão estiver levemente obscurecida.",
  mist:"Névoa: referências distantes escondidas; Sobrevivência CD 12 somente se navegar for incerto.",
  "rolling-fog":"Névoa rolante: desvantagem em Percepção visual; Sobrevivência CD 15 em trechos desconhecidos e confusos.",
  windy:"Vento: em passes expostos, considere Atletismo CD 12 para cruzar com segurança.",
  snow:"Neve: acúmulo profundo pode tornar o hex terreno difícil; neve leve não altera o custo.",
  sleet:"Granizo leve ou chuva congelante: superfícies escorregadias; teste se a travessia for arriscada.",
  "dust-devil":"Redemoinho: poeira local; aguardar ou contornar é suficiente na maioria dos casos.",
  "aether-haze":"Bruma etérea: descreva sinais feéricos; Arcanismo CD 12 para interpretar manifestações.",
  "black-sun":"Sol negro: fenômeno sobrenatural.",
  "divine-light":"Luz divina: um presságio narrativo, sem benefício ou dano automático."
};
const severe = {
  thunderstorm:"Tempestade com trovão: busque abrigo; Sobrevivência CD 15 se viajar em rota exposta.",
  blizzard:"Nevasca: visibilidade muito baixa, navegação CD 15; neve profunda pode dobrar o custo do hex.",
  hail:"Granizo: quem permanecer exposto pode fazer DES CD 15 ou sofrer 1d6 contundente.",
  "ice-storm":"Tempestade de gelo: solo instável; DES CD 15 ou 1d6 contundente se a travessia for inevitável.",
  monsoon:"Monção: enxurradas e rios cheios; pontes e vaus podem ficar bloqueados.",
  tornado:"Tornado: interrompa a viagem diretamente ameaçada; procure abrigo ou contorne.",
  hurricane:"Furacão: travessia exposta ou navegação pode ficar bloqueada até condições melhores.",
  "heat-wave":"Onda de calor: água extra e teste de Constituição CD 12 ao fim do período exposto, se sem proteção adequada.",
  "wildfire-smoke":"Fumaça: Constituição CD 12 ou 1d6 veneno se houver exposição intensa sem proteção; desvie de incêndios.",
  ashfall:"Queda de cinzas: proteja olhos e vias respiratórias; Constituição CD 12 se exposição intensa.",
  sandstorm:"Tempestade de areia: navegação CD 15, visão fortemente prejudicada nas áreas densas.",
  "acid-rain":"Chuva ácida: abrigo protege; DES CD 15 ou 1d6 ácido em exposição significativa.",
  "blood-rain":"Chuva de sangue: manifestações inquietantes; Sabedoria CD 12 se o acontecimento justificar medo.",
  "meteor-shower":"Chuva de meteoros: evento excepcional; escolha um desafio localizado antes de aplicar dano.",
  "plague-miasma":"Miasma: evite exposição e aplique apenas a mecânica de doença definida pelo mestre.",
  "spore-cloud":"Nuvem de esporos: Constituição CD 15 ou 1d6 veneno em exposição intensa.",
  "permafrost-surge":"Onda de permafrost: próxima ao gelo sobrenatural, trate como obstáculo sobrenatural; evite a frente ativa.",
  gravewind:"Ventos mortais: sinais de corrupção; Sabedoria CD 15 em exposição sobrenatural significativa.",
  veilfall:"Queda do véu: distorção feérica; Sobrevivência ou Arcanismo CD 15 para reencontrar a rota.",
  "ley-surge":"Surto de ley: pulsos sobrenaturais; Arcanismo CD 15 para identificar uma passagem segura.",
  "arcane-winds":"Ventos arcanos: fenômeno localizado, Arcanismo CD 15 para reconhecer a ameaça.",
  nullfront:"Frente nula: investigue a anomalia; não suprima magias automaticamente."
};
const known = ordinary.has(id)||Object.hasOwn(adverse,id)||Object.hasOwn(severe,id);
const severity=Number(current.severity ?? weather.severity);
const extremeTemp=Number.isFinite(temperature)&&(temperature<=-10||temperature>=35);
const tier=Object.hasOwn(severe,id)||extremeTemp||(!known&&severity>=7)?"Severo":Object.hasOwn(adverse,id)||(!known&&severity>=4)?"Adverso":"Comum";
const effects=severe[id]??adverse[id]??(known?"Sem penalidade climática automática.":"Clima personalizado: aplique efeitos conforme sua descrição.");
const thermal=extremeTemp?"<p><strong>Temperatura extrema:</strong> roupa adequada, abrigo e água reduzem a necessidade de testes. Se a exposição persistir sem proteção, Constituição CD 12 (CD 15 em condições excepcionais); falha: 1 nível de Exaustão, no máximo uma vez por dia pelo clima.</p>":"";
const zone=zones.find(z=>z.id===selected)?.name ?? active?.name ?? "Zona ativa";
const html="<h3>Clima — "+escape(zone)+"</h3><p><strong>"+escape(current.label??weather.label??id)+"</strong> · "+escape(temperature==null?"temperatura não definida":temperature+" °C")+"<br>Condição: "+tier+"</p><p>"+escape(effects)+"</p>"+thermal
  +"<p><strong>Exploração:</strong> "+(tier==="Severo"?"Sugestão: reduza temporariamente o dado de perigo em um passo para a rolagem do dia (mínimo d4). Não acumule o modificador por período.":"Mantenha o dado de perigo atual.")+"</p>"
  +"<p>Terreno difícil somente se o clima realmente impedir a passagem normal. Acampamento exige proteção do clima. Resolva uma consequência climática significativa por dia, por personagem exposto; não aplique dano ou Exaustão automaticamente.</p>";
const messageMode = await game.modules.get("arkhron-climate").api.chooseVisibility();
if (!messageMode) return;
await foundry.documents.ChatMessage.create({speaker:{alias:"Clima — Arkhron - Climate"},content:html,whisper:messageMode === "gm" ? game.users.filter(u=>u.isGM).map(u=>u.id) : []});
