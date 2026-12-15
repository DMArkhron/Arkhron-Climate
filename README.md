# 🌦️ Arkhron - Climate e Arkhron - Encounter & Enemies — Foundry VTT

Dois módulos independentes para consulta de clima e preparação de sessões.

## ✨ Por que usar?

Instale o Climate para consultar as condições do Calendaria. Adicione o Encounter & Enemies se quiser as ferramentas de exploração e os compêndios de Grim Hollow.

## 🎯 Principais recursos

- **Arkhron - Climate** · consulta neutra ao Calendaria, painel de clima de Grim Hollow e tabelas climáticas de referência.
- **Arkhron - Encounter & Enemies** · exploração diária, perigos, ferimentos, encontros por nível, desafios regionais e pontos de interesse. Os compêndios do cenário são para D&D5e.

## ⚙️ Compatibilidade

| Módulo | Versão | Foundry VTT | Dependência de módulo |
| --- | --- | --- | --- |
| Arkhron - Climate | 2.0.0 | V13.351+ e V14 | [Calendaria](https://foundryvtt.com/packages/calendaria) |
| Arkhron - Encounter & Enemies | 1.0.0 | V13.347+ e V14 | Nenhuma |

## 📦 Instalação

Em **Módulos Adicionais → Instalar Módulo**, cole separadamente a URL de cada manifesto desejado.

**Climate**

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron-Climate/main/module.json
```

**Encounter & Enemies**

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron-Climate/main/encounter/module.json
```

Para instalar manualmente, baixe o ZIP de cada módulo em [Releases](https://github.com/DMArkhron/Arkhron-Climate/releases) e extraia a pasta correspondente em `Data/modules`.

## 🎮 Primeiros passos

- **Climate** · abra **Clima — Macros**. Na raiz está **Consultar Clima — Calendaria**. A variante com regras da campanha fica em **Grim Hollow**.
- **Encounter & Enemies** · abra seus compêndios e as pastas **Grim Hollow** para sortear exploração, encontros e localidades.

## 🔄 Atualização e migração

Se já usava o Climate com encontros, instale também o Encounter & Enemies e abra o mundo como mestre. Macros importadas com o comando original são atualizadas no próprio documento. Links diretos para as antigas entradas de compêndio de encontros precisam apontar para `Compendium.arkhron-encounter-enemies`. Os UUIDs das duas macros de clima são preservados.

## 🛠️ Desenvolvimento

A raiz contém o Climate. A pasta [`encounter/`](encounter/) contém o Encounter & Enemies. Para testar o código, coloque cada árvore em sua própria pasta em `Data/modules`, usando o ID do manifesto como nome da pasta.

Nas atualizações do Climate, publique a release com os ZIPs e seus manifestos. Verifique os anexos antes de avançar os manifestos públicos da `main`.

## 🐛 Problemas e sugestões

Abra uma [issue](https://github.com/DMArkhron/Arkhron-Climate/issues) com a versão do módulo, a geração do Foundry, o sistema de jogo e os passos para reproduzir.

## 👤 Créditos

Desenvolvido por **DM Arkhron**.
