# Dicionario de dados: IPVA 2027 no Mapa

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| uf | select | formulario da pessoa | Estado do veículo (UF) |
| placaFinal | numero | formulario da pessoa | Final da placa |
| valor | numero | formulario da pessoa | Valor estimado do IPVA (R$) |
| estrategia | select | formulario da pessoa | Como pretende pagar? |
| reserva | numero | formulario da pessoa | Reserva guardada para o imposto (R$) |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
