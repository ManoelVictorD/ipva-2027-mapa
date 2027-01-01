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

## Vereditos ESP-01 a ESP-21 na correcao de 2026-12-31

Referencia, decisao e evidencia por departamento, amarrados ao HEAD auditado e reverificados nesta passada. N/A somente por superficie inexistente nomeada.

| Departamento | Veredito | Evidencia neste produto |
|---|---|---|
| ESP-01 produto | PASSA | dor do calendario por placa com desconto de 3% a 15% e vencimento de 28/12/2026 no MS, recorte em `docs/PRODUTO.md` |
| ESP-02 arquitetura | PASSA | regras puras em `src/lib/regras.js` e `src/lib/extra.js`, UI em `src/ui.js` e `src/extra-ui.js`, sem backend |
| ESP-03 UX/UI | PASSA | 5 visoes com filtros cruzados e drill-down por estado, identidade de sala de mapa em `docs/DESIGN.md` |
| ESP-04 front-end | PASSA | Vite com DOM por createElement e textContent, sem innerHTML, lint e typecheck no CI |
| ESP-05 back-end/API | N/A | sem servidor nem API propria; superficie inexistente, validacao fica em `src/lib/validators.js` |
| ESP-06 dados/BI | PASSA | dashboard nivel hard com KPIs, serie, ranking, distribuicao e tabela exportavel; fonte e data por regra em `src/lib/dados.js` |
| ESP-07 mobile | PASSA | PWA responsiva conferida em 390x844, manifesto e icones em `public/`, alvos de 44px |
| ESP-08 desktop | N/A | sem aplicativo desktop instalado; superficie inexistente, o uso em computador e o navegador |
| ESP-09 IoT/embarcado | N/A | sem hardware, firmware ou sensor; superficie inexistente nomeada |
| ESP-10 cloud/DevOps/SRE | PASSA | Pages por workflow, uptime, frescor diario e rollback em `docs/RUNBOOK.md` |
| ESP-11 seguranca ofensiva | PASSA | teste adversario e fuzz de entrada hostil em `docs/TESTE-ADVERSARIO.md` e `scripts/fuzz.mjs` |
| ESP-12 defensiva/AppSec | PASSA | CSP restritiva, frame-buster, SAST, segredos e dependencias auditadas no CI |
| ESP-13 privacidade/LGPD | PASSA | sem coleta; conferencias salvas so no aparelho, exportacao por acao explicita |
| ESP-14 QA/testes | PASSA | matriz A65 em `docs/MATRIZ-TESTES.md` com unidade, UI, visual, mutacao Stryker e antecipatorios |
| ESP-15 performance | PASSA | budget medido em `scripts/performance-budget.mjs` e CLS do estado inicial testado |
| ESP-16 acessibilidade | PASSA | axe nos 3 viewports, foco visivel, teclado e cores forcadas em `src/styles.css` |
| ESP-17 codigo limpo | PASSA | lint real, knip para codigo morto e format check reprovando de verdade |
| ESP-18 documentacao/DX | PASSA | README com fontes e validade, dicionario de dados e descritor de interface em `docs/` |
| ESP-19 release/supply chain | PASSA | lockfile, actions por SHA com actions.lock, SBOM e atestacao conferida |
| ESP-20 observabilidade/incidente | PASSA | runbook de operacao do painel, SLO e resposta a incidente em `docs/` |
| ESP-21 dados/ML/IA | N/A | sem modelo de ML nem inferencia; superficie inexistente, regra fiscal deterministica |
