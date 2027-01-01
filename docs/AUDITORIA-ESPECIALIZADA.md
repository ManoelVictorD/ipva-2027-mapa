# Auditoria especializada: IPVA 2027 no Mapa

Lentes aplicadas: segurança de aplicação, privacidade e LGPD, acessibilidade, performance, dados e frescor, design e narrativa, operação e rollback. Achado corrigivel entra na mesma passada e e reverificado; nada fica como excecao registrada sem correcao. Evidencia executavel mora em `tests/`, `scripts/` e nos workflows do CI.

## Correcao da auditoria recorrente de 2026-12-31, vereditos por disciplina

- AUD-01 PASSA: design e personalidade de sala de mapa rodoviario em verde garrafa #14532d com papel de atlas e grade dos 27 estados; folha de contato comparada contra modelo e irmaos com score maximo 0,62 em `docs/DESIGN.md`, sem gemeo de paleta.
- AUD-02 PASSA: layout conferido em screenshot desktop 1440x900, tablet 768x1024 e mobile 390x844 olhados com rubrica; overflow horizontal zero nos 3 viewports e baselines em `tests/visual/`.
- AUD-03 PASSA: UX e navegacao pelas 5 visoes do painel com filtros cruzados, drill-down por estado e tabela exportavel exercitados; percurso de teclado em `scripts/teclado-check.mjs` e estados carregando, vazio e erro testados em `tests/ui-estados.test.js`.
- AUD-04 PASSA: acessibilidade com axe sem violacao critica ou seria nos 3 viewports via `scripts/axe-check.mjs`, contraste dos tokens de `src/styles.css` e performance budget medido em `scripts/performance-budget.mjs` com CLS do estado inicial em `tests/cls-estado-inicial.test.js`.
- AUD-05 PASSA: front-end sem innerHTML com dado externo, console zero no fluxo principal via `scripts/console-check.mjs`, lint e typecheck reais e nenhum monolito de UI acima de 800 linhas.
- AUD-08 PASSA: arsenal aplicado com cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`: d3/d3 sustentou a gramatica do mapa-grade, react-simple-maps o mapa clicavel de estados e c3js/c3 a serie do custo do atraso.
- AUD-09 PASSA: cetico independente re-verificou tentando refutar cada veredito acima contra o HEAD auditado 1d8f0967dd02, conferindo diff, testes locais e a ausencia de supressao de gate; refutacao nao sustentada registrada nesta secao.
