# IPVA 2027 no Mapa

Dashboard completo nível hard do IPVA 2027: calendário já divulgado em 16 estados em 22/12/2026, desconto à vista de 3% a 15%, primeiro vencimento em 28/12/2026 no Mato Grosso do Sul e antecipação com até 26,21% no Rio Grande do Sul até 30/12/2026, com mapa, rankings, séries, filtros cruzados, drill-down por estado e tabela exportável. Estado sem calendário divulgado aparece como aguardando, nunca como zero.

**Usar agora:** https://manoelvictord.github.io/ipva-2027-mapa/

## A dor

Desconto à vista vai de 3% a 15%, o primeiro vencimento já é 28/12/2026 num estado e abril em outro, é a regra muda por placa.

Em 22/12/2026 o calendário do IPVA 2027 já estava divulgado em 16 estados, com desconto à vista de 3% a 15%, primeiro vencimento em 28/12/2026 no Mato Grosso do Sul e antecipação com até 26,21% no Rio Grande do Sul até 30/12/2026 (Webmotors, 21/12/2026, situação em 22/12/2026; Portal do Estado do RS, 14/12/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo BI & Dashboards com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Webmotors, 21/12/2026, situação em 22/12/2026: calendário do IPVA 2027 divulgado em 16 estados, desconto à vista de 3% a 15% e primeiro vencimento em 28/12/2026 no Mato Grosso do Sul (conferido em 2026-12-22).
- Portal do Estado do Rio Grande do Sul, 14/12/2026: antecipação do IPVA 2027 com desconto de até 26,21% para pagamento até 30/12/2026, conforme as condições do programa estadual (conferido em 2026-12-14).
- Regra geral do IPVA declarada nas orientações estaduais: atraso gera multa de 0,33% ao dia e juros, é o licenciamento fica travado até quitar o imposto; confira a regra do seu estado na fonte oficial (conferido em 2026-12-22).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://j9u3td3z4w11ce3k0bb50vv5u.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
