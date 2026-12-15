# 🌦️ Arkhron - Climate — Foundry VTT

Consulte o clima diário, prepare viagens e sorteie encontros para campanhas de fantasia no Foundry VTT.

## ✨ Por que usar?

Use o mesmo fluxo de clima e exploração em campanhas diferentes e escolha quando revelar os resultados aos jogadores.

## 🎯 Principais recursos

- 🌤️ **Clima diário** — Consulte o Calendaria quando ativo ou selecione uma condição manualmente. O card reúne efeitos e testes sugeridos.
- 🧭 **Exploração** — Use macros e regras de referência para administrar viagens, perigos e ferimentos.
- 🎲 **Encontros** — Sorteie por nível de grupo e escolha criaturas do seu cenário por tipo e ND.
- 🗺️ **Descobertas regionais** — Use desafios e pontos de interesse organizados por ambiente.
- 👁️ **Visibilidade** — Escolha o público do resultado antes de enviá-lo ao chat.

## ⚙️ Compatibilidade

| Requisito | Versão |
| --- | --- |
| Foundry VTT | 13.351+ na V13 ou V14 |
| Arkhron - Climate | 1.9.10 |
| [Calendaria](https://foundryvtt.com/packages/calendaria) | Obrigatório, em versão compatível com a sua geração do Foundry |

## 📦 Instalação

1. Na tela inicial do Foundry, abra **Módulos Adicionais → Instalar Módulo**.
2. Cole o endereço abaixo no campo **Manifest URL**.
3. Clique em **Instalar** e aguarde o download.
4. Abra o mundo e ative o **Arkhron - Climate** em **Gerenciar Módulos**.

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron-Climate/main/module.json
```

### Instalação manual

1. Baixe o [ZIP da versão 1.9.10](https://github.com/DMArkhron/Arkhron-Climate/releases/download/v1.9.10/Arkhron-Climate-v1.9.10.zip).
2. Com o Foundry fechado, extraia o conteúdo para `Data/modules/arkhron-climate`.
3. Confira se o manifesto está em `Data/modules/arkhron-climate/module.json`.
4. Abra o Foundry e ative o módulo no mundo.

## 🎮 Primeiros passos

- Abra **Clima diário — Arkhron - Climate** na aba Macros.
- Confirme a condição e escolha **Só mestre** ou **Enviar ao grupo**.
- Explore **Compêndios → Arkhron - Climate → Grim Hollow** para acessar as tabelas e macros do cenário. A macro **Consultar Clima — Calendaria** fica na raiz do compêndio de macros.

Instale e habilite o Calendaria antes de usar o módulo. O compêndio de encontros declara D&D5e; o módulo usa conteúdo neutro em relação ao cenário. Para desenvolver, clone a `main` em `Data/modules/arkhron-climate` em um perfil de teste. A release contém o ZIP de distribuição.

Os ícones de cada região são compartilhados entre Desafios Regionais e Pontos de Interesse. Exploração Diária tem um ícone próprio.

## 🔄 Atualizações

Use **Atualizar** em **Módulos Adicionais** na tela inicial do Foundry. Confira a compatibilidade do manifesto e consulte as [releases](https://github.com/DMArkhron/Arkhron-Climate/releases) quando houver notas da versão.

## 🐛 Problemas e sugestões

Abra uma [**Issue**](https://github.com/DMArkhron/Arkhron-Climate/issues) e inclua, quando possível:

- As versões do Foundry, do sistema de jogo e do módulo.
- Os passos para reproduzir o problema.
- Uma captura de tela ou mensagem relevante.
- Os outros módulos ativos no mundo.

## 👤 Créditos

**Desenvolvido por DM Arkhron** como módulo independente para o Foundry VTT.

## Publicação de releases

Cada atualização do Climate deve ter uma release no GitHub com o ZIP instalável e o `module.json` da mesma versão. Confirme os anexos antes de avançar o manifesto da `main`.
