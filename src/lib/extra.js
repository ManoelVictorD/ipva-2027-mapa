// extra.js - lógica pura do dashboard IPVA 2027 (nível hard).
// Recorte declarado de 22/12/2026: 16 estados com calendário
// divulgado, desconto a vista de 3% a 15%, primeiro vencimento em
// 28/12/2026 no MS e antecipação de até 26,21% no RS até 30/12/2026.
// Estado sem prova nominal na fonte reunida aparece como conferir,
// nunca com desconto ou data inventados.

const RECORTE = {
  coletadoEm: '2026-12-22',
  estadosDivulgados: 16,
  totalEstados: 27,
  descontoMinimo: 3,
  descontoMaximo: 15,
  antecipacaoRS: 26.21,
  primeiroVencimento: '2026-12-28',
  fonte: 'Webmotors, 21/12/2026, situação em 22/12/2026; Portal do Estado do RS, 14/12/2026',
};

export const ESTADOS = [
  {
    "uf": "AC",
    "nome": "Acre",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "AL",
    "nome": "Alagoas",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "AP",
    "nome": "Amapá",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "AM",
    "nome": "Amazonas",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "BA",
    "nome": "Bahia",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "CE",
    "nome": "Ceará",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "DF",
    "nome": "Distrito Federal",
    "regiao": "Centro-Oeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "ES",
    "nome": "Espírito Santo",
    "regiao": "Sudeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "GO",
    "nome": "Goiás",
    "regiao": "Centro-Oeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "MA",
    "nome": "Maranhão",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "MT",
    "nome": "Mato Grosso",
    "regiao": "Centro-Oeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "MS",
    "nome": "Mato Grosso do Sul",
    "regiao": "Centro-Oeste",
    "situacao": "destaque",
    "fato": "Primeiro vencimento do país no recorte: 28/12/2026."
  },
  {
    "uf": "MG",
    "nome": "Minas Gerais",
    "regiao": "Sudeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "PA",
    "nome": "Pará",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "PB",
    "nome": "Paraíba",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "PR",
    "nome": "Paraná",
    "regiao": "Sul",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "PE",
    "nome": "Pernambuco",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "PI",
    "nome": "Piauí",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "RJ",
    "nome": "Rio de Janeiro",
    "regiao": "Sudeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "RN",
    "nome": "Rio Grande do Norte",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "RS",
    "nome": "Rio Grande do Sul",
    "regiao": "Sul",
    "situacao": "destaque",
    "fato": "Antecipação com desconto de até 26,21% para pagamento até 30/12/2026."
  },
  {
    "uf": "RO",
    "nome": "Rondônia",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "RR",
    "nome": "Roraima",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "SC",
    "nome": "Santa Catarina",
    "regiao": "Sul",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "SP",
    "nome": "São Paulo",
    "regiao": "Sudeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "SE",
    "nome": "Sergipe",
    "regiao": "Nordeste",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  },
  {
    "uf": "TO",
    "nome": "Tocantins",
    "regiao": "Norte",
    "situacao": "conferir",
    "fato": "Calendário estadual a conferir na fonte oficial. No recorte de 22/12/2026, 16 estados já tinham divulgado; a lista nominal completa não consta da fonte reunida, então este painel não atribui situação sem prova."
  }
];

export const MARCOS = [
  { data: '2026-12-14', rotulo: '14/12/2026', titulo: 'RS pública a antecipação', detalhe: 'Desconto de até 26,21% para antecipar o IPVA 2027 até 30/12/2026.' },
  { data: '2026-12-22', rotulo: '22/12/2026', titulo: 'Recorte: 16 estados com calendário', detalhe: 'Desconto a vista de 3% a 15% conforme o estado.' },
  { data: '2026-12-28', rotulo: '28/12/2026', titulo: 'Primeiro vencimento: Mato Grosso do Sul', detalhe: 'Quem espera janeiro já nasce em atraso nesse calendário.' },
  { data: '2026-12-30', rotulo: '30/12/2026', titulo: 'Fim da antecipação gaúcha', detalhe: 'Ultimo dia do desconto de até 26,21% no Rio Grande do Sul.' },
  { data: '2027-01-01', rotulo: '01/01/2027', titulo: 'Virada do ano fiscal do veiculo', detalhe: 'Calendarios por final de placa passam a mandar no mes.' },
];

export function filtrarEstados({ regiao = 'todas', situacao = 'todas', busca = '' } = {}) {
  const termo = busca.trim().toLowerCase();
  return ESTADOS.filter((estado) =>
    (regiao === 'todas' || estado.regiao === regiao)
    && (situacao === 'todas' || estado.situacao === situacao)
    && (!termo || estado.uf.toLowerCase().includes(termo) || estado.nome.toLowerCase().includes(termo)));
}

export function distribuicaoRegiao(estados = ESTADOS) {
  const mapa = new Map();
  for (const estado of estados) mapa.set(estado.regiao, (mapa.get(estado.regiao) ?? 0) + 1);
  return [...mapa.entries()].map(([rotulo, valor]) => ({ rotulo, valor }))
    .sort((a, b) => b.valor - a.valor);
}

export function simularPagamento(valor) {
  const base = Math.max(0, Number(valor) || 0);
  const estrategias = [
    { nome: 'Antecipação RS (até 30/12/2026)', desconto: RECORTE.antecipacaoRS },
    { nome: 'Cota única, teto nacional do recorte', desconto: RECORTE.descontoMaximo },
    { nome: 'Cota única, meio da faixa', desconto: 9 },
    { nome: 'Cota única, piso nacional do recorte', desconto: RECORTE.descontoMinimo },
    { nome: 'Parcelado sem desconto', desconto: 0 },
  ];
  return estrategias.map((estrategia) => ({
    ...estrategia,
    economia: Number((base * estrategia.desconto / 100).toFixed(2)),
    total: Number((base * (1 - estrategia.desconto / 100)).toFixed(2)),
  })).sort((a, b) => a.total - b.total);
}

export function custoAtraso(valor, dias) {
  const base = Math.max(0, Number(valor) || 0);
  const diasValidos = Math.max(0, Math.min(365, Number(dias) || 0));
  const multa = base * 0.0033 * diasValidos;
  return {
    dias: diasValidos,
    multa: Number(multa.toFixed(2)),
    total: Number((base + multa).toFixed(2)),
    regra: 'multa de 0,33% ao dia, regra geral declarada; confira o seu estado',
  };
}

export function serieAtraso(valor) {
  return [0, 7, 15, 30, 60, 90].map((dias) => ({ rotulo: `${dias} dias`, valor: custoAtraso(valor, dias).total }));
}

export function kpisPainel() {
  return [
    { valor: '16 de 27', rotulo: 'Estados com calendário divulgado', contexto: 'Recorte de 22/12/2026. Os outros 11 aparecem como conferir, nunca como zero.' },
    { valor: '3% a 15%', rotulo: 'Desconto a vista por estado', contexto: 'Faixa nacional do recorte. O numero que vale é o do seu estado.' },
    { valor: '26,21%', rotulo: 'Antecipação máxima no RS', contexto: 'Para pagamento até 30/12/2026, nas condicoes do programa gaúcho.' },
    { valor: '28/12/2026', rotulo: 'Primeiro vencimento do pais', contexto: 'Mato Grosso do Sul abre o calendário antes da virada do ano.' },
    { valor: '0,33% ao dia', rotulo: 'Multa geral de atraso', contexto: 'E o licenciamento fica travado até quitar. Esquecer custa mais que parcelar.' },
  ];
}

export function exportarCsvEstados(estados) {
  const escapar = (valor) => {
    const texto = String(valor ?? '');
    const seguro = /^[=+\-@]/.test(texto) ? `'${texto}` : texto;
    return `"${seguro.replaceAll('"', '""')}"`;
  };
  const linhas = [['uf', 'estado', 'regiao', 'situacao_no_recorte', 'fato', 'fonte'].join(';')];
  for (const estado of estados) {
    linhas.push([estado.uf, estado.nome, estado.regiao, estado.situacao, estado.fato, RECORTE.fonte]
      .map(escapar).join(';'));
  }
  return linhas.join('\n');
}
