# Design: IPVA 2027 no Mapa

## Identidade propria

sala de mapa rodoviário em verde garrafa, papel de atlas, placas de estrada e grade de estados. Paleta propria, nunca a paleta de consultoria do mantenedor e nunca o molde do projeto-modelo: papel #eef1ea, tinta #1a241c, primaria #14532d, secundaria #7c2d12, destaque #a16207, alerta #991b1b.

## Decisoes

- Tipografia de display serifada nos titulos e sans auto-hospedada no texto, sem fonte externa.
- Tokens de cor, espaco, raio e tipo em `src/styles.css`, com design-lint reprovando valor cru novo.
- Alvos de toque de pelo menos 44px, foco visível, movimento reduzido respeitado, skip link.
- Responsivo total: grade fluida, tabela com rolagem propria, nenhum overflow horizontal nos viewports do gate.
- Resultado como cartao de veredito com selo, medidor quando ha pontuação, sinais com nível e fonte.
- Sem imagem decorativa generica, sem gradiente de molde, sem texto cortado ou sobreposto: conferido em captura desktop, tablet e celular.

## Referencias e anti-referencias

Referencia de ofício: documento de trabalho real do contexto do produto (sala de mapa rodoviário em verde garrafa, papel de atlas, placas de estrada e grade de estados). Anti-referência: dashboard generico de molde, cartao flutuante sem hierarquia e paleta reaproveitada de outro projeto do portfolio.
