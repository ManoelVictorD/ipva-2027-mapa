# Especialistas: IPVA 2027 no Mapa

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **d3/d3 (arsenal, visualização)**
  - Decisão: Gramática de visualização sob medida: mapa-grade, barras e distribuição sem biblioteca pesada.
  - Evidência: src/extra-ui.js com 5 visões, filtros cruzados e drill-down por estado.
- **zcreativelabs/react-simple-maps (A108, mapas)**
  - Decisão: Mapa como grade de estados legível e clicável, não desenho decorativo.
  - Evidência: mapa-grade dos 27 estados em src/extra-ui.js com detalhe ao clicar.
- **c3js/c3 (A108, dados)**
  - Decisão: Série e comparativo com eixo e contexto, KPI com variação declarada.
  - Evidência: src/lib/extra.js com série do custo do atraso e ranking de estratégias.
