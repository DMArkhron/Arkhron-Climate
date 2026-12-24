# 🌦️ Arkhron - Climate e Arkhron - Encounter & Enemies — Foundry VTT

[Português (Brasil)](README.md) · [English](README-EN.md) · [Español](README-ES.md) · [Русский](README-RU.md) · [Deutsch](README-DE.md) · [Français](README-FR.md) · [Italiano](README-IT.md)

Dois módulos independentes para consulta de clima e preparação de sessões.

## ✨ Por que usar?

Instale o Climate para consultar as condições do Calendaria. Adicione o Encounter & Enemies se quiser as ferramentas de exploração e os compêndios de Grim Hollow.

## 🎯 Principais recursos

- **Arkhron - Climate** · consulta neutra ao Calendaria, painel de clima de Grim Hollow e tabelas climáticas de referência.
- **Arkhron - Encounter & Enemies** · exploração diária, perigos, ferimentos, encontros por nível, desafios regionais e pontos de interesse. Os compêndios do cenário são para D&D5e.

## ⚙️ Compatibilidade

| Módulo | Versão | Foundry VTT | Dependência de módulo |
| --- | --- | --- | --- |
| Arkhron - Climate | 2.0.1 | 13.341 até V14 | [Calendaria](https://foundryvtt.com/packages/calendaria) (recomendado) |
| Arkhron - Encounter & Enemies | 1.0.2 | 13.341 até V14 | Nenhuma |

## 📦 Instalação

Em **Módulos Adicionais → Instalar Módulo**, cole separadamente a URL de cada manifesto desejado.

**Climate**

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron-Climate/main/module.json
```

**Encounter & Enemies**

O módulo tem repositório e releases próprios. [Arkhron - Encounter & Enemies](https://github.com/DMArkhron/Arkhron---Encounter-Enemies)

```text
https://raw.githubusercontent.com/DMArkhron/Arkhron---Encounter-Enemies/main/module.json
```

Para instalar manualmente, baixe o ZIP de cada módulo em [Releases](https://github.com/DMArkhron/Arkhron-Climate/releases) e extraia a pasta correspondente em `Data/modules`.

## 🎮 Primeiros passos

- **Climate** · abra **Clima — Macros**. Na raiz está **Consultar Clima — Calendaria**. A variante com regras da campanha fica em **Grim Hollow**.
- **Encounter & Enemies** · abra seus compêndios e as pastas **Grim Hollow** para sortear exploração, encontros e localidades.

## 🔄 Atualização e migração

Se já usava o Climate com encontros, instale também o Encounter & Enemies e abra o mundo como mestre. Macros importadas com o comando original são atualizadas no próprio documento. Links diretos para as antigas entradas de compêndio de encontros precisam apontar para `Compendium.arkhron-encounter-enemies`. Os UUIDs das duas macros de clima são preservados.

## 🛠️ Desenvolvimento

Para testar o Climate, coloque a árvore deste repositório em `Data/modules/arkhron-climate`. O código do Encounter & Enemies está no [repositório independente](https://github.com/DMArkhron/Arkhron---Encounter-Enemies).

Nas atualizações do Climate, publique a release com os ZIPs e seus manifestos. Verifique os anexos antes de avançar os manifestos públicos da `main`.

## 🐛 Problemas e sugestões

Abra uma [issue](https://github.com/DMArkhron/Arkhron-Climate/issues) com a versão do módulo, a geração do Foundry, o sistema de jogo e os passos para reproduzir.

## 👤 Créditos

Desenvolvido por **DM Arkhron**.

## Licença

[Licença Arkhron de uso e distribuição gratuita v1.0](LICENSE.md)

Uso em mesas pagas e comissionadas é permitido. A venda de cópias e a cobrança pelo acesso ao módulo ou sistema exigem autorização. Os termos se aplicam aos materiais autorais de DM Arkhron. As licenças de terceiros e os termos das versões já distribuídas continuam aplicáveis. Neste repositório, a licença abrange apenas o código original de implementação cujos direitos pertencem a DM Arkhron. Conteúdo do jogo, compêndios, fontes, marcas e materiais regidos por outras licenças ficam fora deste escopo.

[Português (Brasil)](LICENSE.md) · [English](LICENSES/Arkhron.en.md) · [Español](LICENSES/Arkhron.es.md) · [Русский](LICENSES/Arkhron.ru.md) · [Deutsch](LICENSES/Arkhron.de.md) · [Français](LICENSES/Arkhron.fr.md) · [Italiano](LICENSES/Arkhron.it.md)
