// regras.js - regras de negócio puras do IPVA 2027 no Mapa.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  const valor = Math.max(0, Number(entrada.valor));
  const reserva = Math.max(0, Number(entrada.reserva));
  const descontoMaximo = entrada.uf === 'RS' ? 26.21 : 15;
  const descontoMinimo = 3;
  const economiaMaxima = valor * descontoMaximo / 100;
  const economiaMinima = valor * descontoMinimo / 100;
  sinais.push(sinal('atencao', 'Desconto à vista varia de 3% a 15% por estado', `Para ${valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} de imposto, a faixa nacional de desconto vale de ${economiaMinima.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} a ${economiaMaxima.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}. O número que manda é o do seu estado, no painel abaixo.`, 'calendario'));
  if (entrada.uf === 'RS') sinais.push(sinal('ok', 'Rio Grande do Sul: antecipação até 30/12/2026', 'A antecipação gaúcha chega a 26,21% de desconto nas condições do programa. É a maior economia do recorte e vence antes da virada do ano.', 'rs'));
  if (entrada.uf === 'MS') sinais.push(sinal('grave', 'Mato Grosso do Sul vence primeiro: 28/12/2026', 'O primeiro vencimento do país no recorte é 28/12/2026. Quem deixa para janeiro já nasce em atraso nesse calendário.', 'calendario'));
  if (reserva < valor - economiaMaxima) sinais.push(sinal('atencao', 'Reserva ainda não cobre a cota única', 'A reserva declarada não cobre o imposto mesmo com o maior desconto do recorte. Parcelar sem multa costuma sair mais barato que atrasar a cota única.', 'multa'));
  else sinais.push(sinal('ok', 'Reserva cobre a cota única com desconto', 'Com a reserva declarada, a cota única com desconto cabe sem apertar o mês. Guarde o comprovante é o calendário do estado.', 'calendario'));
  sinais.push(sinal('atencao', 'Esquecer custa 0,33% ao dia', 'Atraso gera multa diária e trava o licenciamento. Lembrete por final de placa, criado hoje, é mais barato que qualquer desconto perdido.', 'multa'));
  const veredito = entrada.uf === 'RS' && entrada.estrategia !== 'parcelado' ? 'antecipar-compensa' : entrada.estrategia === 'parcelado' ? 'parcelar-sem-multa' : 'cota-unica-compensa';
  const rotulo = veredito === 'antecipar-compensa' ? 'ANTECIPAR COMPENSA: ATÉ 30/12' : veredito === 'parcelar-sem-multa' ? 'PARCELAR SEM MULTA' : 'COTA ÚNICA COM DESCONTO COMPENSA';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.round(descontoMaximo),
    listaConferencia: ['Calendário oficial do seu estado conferido na fonte', 'Final de placa e data de vencimento anotados', 'Desconto à vista e de antecipação comparados', 'Reserva ou parcelas planejadas sem multa', 'Lembrete criado para 7 dias antes do vencimento', 'Comprovante guardado após o pagamento'],
    textoPronto: `IPVA 2027, final de placa ${entrada.placaFinal}: valor estimado de ${valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}, desconto à vista de 3% a 15% conforme o estado${entrada.uf === 'RS' ? ', antecipação gaúcha de até 26,21% até 30/12/2026' : ''}. Conferir o calendário oficial do estado antes de pagar.`,
    roteiro: ['Explore o painel abaixo: filtre por região e situação do calendário e clique num estado para o detalhe.', 'Confira a data do seu final de placa na fonte oficial do estado.', 'Compare cota única, antecipação e parcelamento com o valor real do seu veículo.', 'Crie o lembrete e guarde o comprovante.'],
    alertas: ['Recorte de 22/12/2026 com 16 estados com calendário divulgado. Estado sem calendário aparece como aguardando, nunca como zero.', 'Valor, desconto e vencimento que valem são os da fonte oficial do seu estado. Esta ferramenta organiza a decisão, não emite guia.'],
  });

}
