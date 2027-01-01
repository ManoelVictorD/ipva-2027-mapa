# Runbook de operacao: IPVA 2027 no Mapa

Painel estatico do calendario do IPVA 2027 publicado no GitHub Pages.
Quem opera confere tres coisas nesta ordem: o calendario continua
verdadeiro, a pagina abre como o usuario ve e o CI do HEAD esta verde.

## 1. Subida de uma correcao do calendario

1. Reconferir a fonte oficial do estado alterado e anotar fonte e data.
2. Editar `src/lib/dados.js` e, se a regra mudar, `src/lib/extra.js`;
   estado sem calendario divulgado continua como aguardando, nunca zero.
3. Rodar `npm test` e `npm run check:frescor` antes de qualquer push.
4. Push na main dispara CI e o deploy do Pages; aguardar os dois verdes.
5. Abrir https://manoelvictord.github.io/ipva-2027-mapa/ como usuario,
   tocar no exemplo e conferir veredito, desconto e vencimento na tela.

## 2. Saude e sinais que importam

- Frescor: `npm run check:frescor` reprova depois de 31/03/2027; o
  workflow `frescor-dados.yml` roda todo dia e o vermelho dele e o
  primeiro sinal de calendario vencido, nao ruido para ignorar.
- Disponibilidade: workflow de uptime confere o Pages; queda confirmada
  em duas leituras seguidas vira incidente, nao espera o dia seguinte.
- Qualidade visual: gate com axe, console silencioso e regressao nos
  viewports 1440, 768 e 390; screenshot divergente se olha, nao se aceita.
- Metricas de uso nao existem de proposito: sem telemetria, o sinal de
  saude e CI, uptime e frescor, declarados em `docs/SLO.md`.

## 3. Diagnostico de incidente

- Pagina abre mas o desconto parece errado: comparar `src/lib/dados.js`
  com a fonte oficial citada no sinal; se a fonte mudou, e atualizacao
  de calendario pela secao 1, com CHANGELOG na mesma passada.
- CI vermelho: ler o job pelo nome, corrigir a causa no codigo ou no
  dado e nunca afrouxar threshold, baseline visual ou regra de lint.
- Pages fora do ar com CI verde: conferir o workflow de deploy e o
  status do Pages antes de mexer no codigo; republicar pelo workflow.
- Alerta de dependencia: tratar como correcao imediata, com lockfile
  atualizado e suite inteira rodada, nao como item de fila.

## 4. Rollback do painel

Rollback aqui e republicar o commit anterior conhecido bom pela API do
GitHub, sem reescrever historico: identificar o HEAD bom pelo log do CI,
restaurar a arvore dele em novo commit e conferir o Pages como usuario.
Se o defeito for dado fiscal errado, o rollback vem antes da correcao
fina: calendario errado no ar custa dinheiro de quem paga adiantado.

## 5. Escalacao e contatos

Mantenedor unico: Manoel Victor Duarte, pelo repositorio
ManoelVictorD/ipva-2027-mapa. Relato de calendario divergente entra como
issue com estado, fonte oficial e data; relato de seguranca vai pelo
canal privado de `SECURITY.md`, nunca em issue publica. Quem chamar
quando o frescor vencer: o mantenedor, no mesmo dia, porque vencimento
de IPVA nao espera a proxima janela de manutencao.
