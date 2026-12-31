// dados.js - fatos, fontes, campos e validade do IPVA 2027 no Mapa.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'ipva-2027-mapa',
  nome: "IPVA 2027 no Mapa",
  tipo: "BI & Dashboards",
};

export const REGRAS = {
  "calendario": {
    "fonte": "Webmotors, 21/12/2026, situação em 22/12/2026: calendário do IPVA 2027 divulgado em 16 estados, desconto à vista de 3% a 15% e primeiro vencimento em 28/12/2026 no Mato Grosso do Sul",
    "dataFonte": "2026-12-22"
  },
  "rs": {
    "fonte": "Portal do Estado do Rio Grande do Sul, 14/12/2026: antecipação do IPVA 2027 com desconto de até 26,21% para pagamento até 30/12/2026, conforme as condições do programa estadual",
    "dataFonte": "2026-12-14"
  },
  "multa": {
    "fonte": "Regra geral do IPVA declarada nas orientações estaduais: atraso gera multa de 0,33% ao dia e juros, é o licenciamento fica travado até quitar o imposto; confira a regra do seu estado na fonte oficial",
    "dataFonte": "2026-12-22"
  }
};

export const CAMPOS = [
  {
    "id": "uf",
    "rotulo": "Estado do veículo (UF)",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "placaFinal",
    "rotulo": "Final da placa",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "valor",
    "rotulo": "Valor estimado do IPVA (R$)",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "estrategia",
    "rotulo": "Como pretende pagar?",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "reserva",
    "rotulo": "Reserva guardada para o imposto (R$)",
    "tipo": "numero",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "uf": [
    "MS",
    "RS",
    "SP",
    "MG",
    "RJ",
    "PR",
    "outro",
    "nao-sei"
  ],
  "estrategia": [
    "avista",
    "parcelado",
    "antecipar",
    "indeciso"
  ]
};

export const ROTULOS_OPCAO = {
  "uf": {
    "MS": "MS, Mato Grosso do Sul",
    "RS": "RS, Rio Grande do Sul",
    "SP": "SP, São Paulo",
    "MG": "MG, Minas Gerais",
    "RJ": "RJ, Rio de Janeiro",
    "PR": "PR, Paraná",
    "outro": "Outro estado",
    "nao-sei": "Não sei ainda"
  },
  "estrategia": {
    "avista": "Cota única com desconto",
    "parcelado": "Parcelado",
    "antecipar": "Antecipar se houver desconto maior",
    "indeciso": "Ainda decidindo"
  }
};

export const EXEMPLO = {
  "uf": "RS",
  "placaFinal": 7,
  "valor": 3200,
  "estrategia": "antecipar",
  "reserva": 2600
};
