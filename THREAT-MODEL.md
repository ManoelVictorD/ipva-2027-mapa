# Modelo de ameacas: IPVA 2027 no Mapa

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: BI & Dashboards.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://j9u3td3z4w11ce3k0bb50vv5u.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catalogo A57 a A64 neste dashboard

| Item | Aplicacao neste produto | Evidencia |
|---|---|---|
| A57 | Matriz viva dos catalogos OWASP, ASVS, CWE e LGPD recortada para dashboard estatico com dados fiscais datados; cobertura declarada por superficie, sem promessa absoluta | Tabela de ameacas acima e `docs/MATRIZ-TESTES.md` |
| A58 | ASVS nivel 1: sem login, sem pagamento e sem dado pessoal em servidor; validacao de entrada e saida escapada no cliente | `src/lib/validators.js` e testes de dado hostil em `tests/ui-estados.test.js` |
| A59 | Sem LLM, agente ou MCP no produto; o risco de instrucao escondida entra como dado de calendario nao confiavel, tratado como texto e nunca como comando | Renderizacao so com textContent em `src/ui.js` |
| A60 | KEV cruzado com o inventario de dependencias do lockfile; alerta aberto reprova a passada | Dependabot, Trivy e auditoria de dependencias no CI |
| A61 | Release pelo GitHub Pages com SBOM e atestacao conferida por script do repo | `scripts/verificar-atestacao.sh` e workflow de release |
| A62 | Superficie web e PWA; sem cloud propria, Kubernetes, IoT ou desktop instalado | `public/manifest.webmanifest` e service worker do shell |
| A63 | Humano: calendario falso compartilhado em rede social nao autentica regra; a pagina manda conferir a fonte oficial do estado antes de pagar | Fontes nomeadas com data em `src/lib/dados.js` |
| A64 | Deteccao e resposta exercitadas: frescor vencido, CI vermelho e Pages fora do ar tem procedimento nomeado | `docs/RUNBOOK.md` e `docs/INCIDENT-RESPONSE.md` |

Matriz A65: as camadas de teste deste dashboard, com evidencia ou superficie inexistente nomeada, estao em `docs/MATRIZ-TESTES.md`.
