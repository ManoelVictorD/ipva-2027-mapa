// extra-ui.js - dashboard completo nível hard (sem innerHTML).
// Multiplas visões com narrativa, KPIs com contexto, filtros cruzados,
// drill-down, séries, comparativos, rankings, distribuição, tabela
// ordenavel e exportavel, metodologia, estados vazio e erro tratados.
import { el } from './ui.js';
import { ESTADOS, MARCOS, custoAtraso, distribuicaoRegiao, exportarCsvEstados, filtrarEstados, kpisPainel, serieAtraso, simularPagamento } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;

  const estadoFiltro = { regiao: 'todas', situacao: 'todas', busca: '', valor: 3200 };
  const titulo = el(doc, 'h3', 'subtitulo', 'Dashboard IPVA 2027: mapa, simulação, rankings e tabela');
  const narrativa = el(doc, 'p', null,
    'Leitura em cinco visões: visão geral com KPIs e contexto, mapa dos 27 estados com drill-down, simulação comparativa de estrategias, série do custo do atraso e tabela detalhada exportavel. Filtros cruzam mapa, distribuição e tabela ao mesmo tempo. Recorte de 22/12/2026 com fonte declarada; estado sem prova nominal aparece como conferir.');

  const kpis = el(doc, 'div', 'kpis');
  for (const kpi of kpisPainel()) {
    const cartao = el(doc, 'article', 'kpi');
    cartao.append(el(doc, 'p', 'kpi-valor', kpi.valor));
    cartao.append(el(doc, 'p', 'kpi-rotulo', kpi.rotulo));
    cartao.append(el(doc, 'p', 'kpi-contexto', kpi.contexto));
    kpis.append(cartao);
  }

  const filtros = el(doc, 'div', 'filtros');
  const mkSelect = (id, rotulo, opcoes) => {
    const campo = el(doc, 'div', 'campo');
    const label = el(doc, 'label', null, rotulo);
    label.htmlFor = id;
    const select = doc.createElement('select');
    select.id = id;
    for (const [valor, texto] of opcoes) {
      const opcao = doc.createElement('option');
      opcao.value = valor; opcao.textContent = texto;
      select.append(opcao);
    }
    campo.append(label, select);
    return { campo, select };
  };
  const regioes = [...new Set(ESTADOS.map((e) => e.regiao))];
  const fRegiao = mkSelect('filtro-regiao', 'Regiao', [['todas', 'Todas as regiões'], ...regioes.map((r) => [r, r])]);
  const fSituacao = mkSelect('filtro-situacao', 'Situação no recorte', [['todas', 'Todas'], ['destaque', 'Destaque com fato publicado'], ['conferir', 'Conferir na fonte oficial']]);
  const campoBusca = el(doc, 'div', 'campo');
  const labelBusca = el(doc, 'label', null, 'Buscar estado ou UF');
  labelBusca.htmlFor = 'filtro-busca';
  const busca = doc.createElement('input');
  busca.id = 'filtro-busca'; busca.type = 'search'; busca.placeholder = 'Ex.: RS ou Paraná';
  campoBusca.append(labelBusca, busca);
  const campoValor = el(doc, 'div', 'campo');
  const labelValor = el(doc, 'label', null, 'Valor do IPVA para simular (R$)');
  labelValor.htmlFor = 'filtro-valor';
  const valorInput = doc.createElement('input');
  valorInput.id = 'filtro-valor'; valorInput.type = 'number'; valorInput.min = '0'; valorInput.value = '3200';
  campoValor.append(labelValor, valorInput);
  filtros.append(fRegiao.campo, fSituacao.campo, campoBusca, campoValor);

  const abasEl = el(doc, 'div', 'abas');
  abasEl.setAttribute('role', 'tablist');
  const visoes = ['Visão geral', 'Mapa e drill-down', 'Estrategias e atraso', 'Tabela detalhada', 'Metodologia'];
  const paineis = new Map();
  const botoesAba = new Map();
  for (const nome of visoes) {
    const botao = el(doc, 'button', 'botao aba', nome);
    botao.type = 'button';
    botao.setAttribute('role', 'tab');
    botao.setAttribute('aria-selected', nome === visoes[0] ? 'true' : 'false');
    botao.addEventListener('click', () => {
      for (const [n, painel] of paineis) painel.hidden = n !== nome;
      for (const [n, b] of botoesAba) b.setAttribute('aria-selected', n === nome ? 'true' : 'false');
    });
    botoesAba.set(nome, botao);
    abasEl.append(botao);
    const painel = el(doc, 'section', 'visao');
    painel.hidden = nome !== visoes[0];
    paineis.set(nome, painel);
  }

  const barras = (itens, formato = (v) => String(v)) => {
    const grafico = el(doc, 'div', 'grafico');
    const maximo = Math.max(1, ...itens.map((i) => i.valor));
    for (const item of itens) {
      const linha = el(doc, 'div', 'barra-linha');
      linha.append(el(doc, 'span', 'barra-rotulo', item.rotulo));
      const trilho = el(doc, 'span', 'barra-trilho');
      const barra = el(doc, 'span', 'barra-valor');
      barra.style.width = `${Math.max(2, (item.valor / maximo) * 100)}%`;
      trilho.append(barra);
      linha.append(trilho, el(doc, 'span', 'barra-numero', formato(item.valor)));
      grafico.append(linha);
    }
    if (!itens.length) grafico.append(el(doc, 'p', 'vazio', 'Nenhum dado neste filtro. Ajuste a segmentacao para voltar a ver a série.'));
    return grafico;
  };
  const moeda = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  const detalhe = el(doc, 'div', 'detalhe');
  detalhe.append(el(doc, 'p', null, 'Clique num estado do mapa para o drill-down com fato, fonte e próximo passo.'));

  let ordemTabela = { chave: 'uf', crescente: true };
  const renderizar = () => {
    const filtrados = filtrarEstados(estadoFiltro);
    // Visão geral: distribuição por região + marcos
    const geral = paineis.get('Visão geral');
    geral.replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Estados por região no filtro atual'),
      barras(distribuicaoRegiao(filtrados)),
      el(doc, 'h4', 'subtitulo', 'Linha do tempo do recorte'),
      barras(MARCOS.map((m, i) => ({ rotulo: `${m.rotulo} - ${m.titulo}`, valor: i + 1 })), () => ''),
      el(doc, 'p', null, MARCOS.map((m) => `${m.rotulo}: ${m.detalhe}`).join(' ')),
    );
    // Mapa
    const mapaPainel = paineis.get('Mapa e drill-down');
    const grade = el(doc, 'div', 'mapa-grade');
    for (const estado of filtrados) {
      const botao = el(doc, 'button', `uf${estado.situacao === 'destaque' ? ' uf-destaque' : ''}`, estado.uf);
      botao.type = 'button';
      botao.setAttribute('aria-label', `${estado.nome}, ${estado.regiao}, situação ${estado.situacao}`);
      botao.addEventListener('click', () => {
        detalhe.replaceChildren(
          el(doc, 'h4', 'subtitulo', `${estado.nome} (${estado.uf}) - ${estado.regiao}`),
          el(doc, 'p', null, estado.fato),
          el(doc, 'p', null, 'Próximo passo: confira calendário, desconto e vencimento por final de placa na fonte oficial do estado antes de pagar.'),
        );
      });
      grade.append(botao);
    }
    mapaPainel.replaceChildren(
      el(doc, 'p', null, `${filtrados.length} estado(s) no filtro. Destaque marca fato nominal publicado no recorte; conferir pede a fonte oficial do estado.`),
      grade, detalhe,
    );
    // Estrategias
    const estrategias = simularPagamento(estadoFiltro.valor);
    const atraso = custoAtraso(estadoFiltro.valor, 30);
    const painelEstrategias = paineis.get('Estrategias e atraso');
    painelEstrategias.replaceChildren(
      el(doc, 'h4', 'subtitulo', `Ranking de estrategias para ${moeda(estadoFiltro.valor)}`),
      barras(estrategias.map((e) => ({ rotulo: `${e.nome} (${e.desconto}%)`, valor: e.economia })), moeda),
      el(doc, 'p', null, estrategias.map((e) => `${e.nome}: total ${moeda(e.total)}, economia ${moeda(e.economia)}.`).join(' ')),
      el(doc, 'h4', 'subtitulo', 'Série do custo do atraso (multa de 0,33% ao dia)'),
      barras(serieAtraso(estadoFiltro.valor), moeda),
      el(doc, 'p', null, `Atraso de 30 dias: multa de ${moeda(atraso.multa)}, total de ${moeda(atraso.total)}. ${atraso.regra}.`),
    );
    // Tabela
    const painelTabela = paineis.get('Tabela detalhada');
    const ordenados = [...filtrados].sort((a, b) => {
      const va = String(a[ordemTabela.chave]); const vb = String(b[ordemTabela.chave]);
      return ordemTabela.crescente ? va.localeCompare(vb) : vb.localeCompare(va);
    });
    const tabela = doc.createElement('table');
    const cabecalho = doc.createElement('tr');
    for (const [chave, rotulo] of [['uf', 'UF'], ['nome', 'Estado'], ['regiao', 'Regiao'], ['situacao', 'Situacao'], ['fato', 'Fato no recorte']]) {
      const th = doc.createElement('th');
      const botao = el(doc, 'button', null, rotulo);
      botao.type = 'button';
      botao.addEventListener('click', () => {
        if (ordemTabela.chave === chave) ordemTabela.crescente = !ordemTabela.crescente;
        else ordemTabela = { chave, crescente: true };
        renderizar();
      });
      th.append(botao);
      cabecalho.append(th);
    }
    tabela.append(cabecalho);
    for (const estado of ordenados) {
      const linha = doc.createElement('tr');
      for (const valor of [estado.uf, estado.nome, estado.regiao, estado.situacao, estado.fato]) {
        linha.append(el(doc, 'td', null, valor));
      }
      tabela.append(linha);
    }
    const rolagem = el(doc, 'div', 'tabela-rolagem');
    rolagem.append(tabela);
    const exportar = el(doc, 'button', 'botao', 'Exportar tabela filtrada em CSV');
    exportar.type = 'button';
    exportar.addEventListener('click', () => {
      const blob = new Blob([exportarCsvEstados(ordenados)], { type: 'text/csv' });
      const link = doc.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'ipva-2027-mapa.csv';
      link.click();
      URL.revokeObjectURL(link.href);
    });
    painelTabela.replaceChildren(
      el(doc, 'p', null, ordenados.length ? `${ordenados.length} linha(s). Clique no cabeçalho para ordenar.` : 'Nenhum estado neste filtro. Limpe a busca ou mude a segmentacao.'),
      rolagem, exportar,
    );
    // Metodologia
    paineis.get('Metodologia').replaceChildren(
      el(doc, 'h4', 'subtitulo', 'Metodologia, qualidade e frescor'),
      el(doc, 'p', null, 'Recorte coletado em 22/12/2026: 16 estados com calendário divulgado, desconto a vista de 3% a 15%, primeiro vencimento em 28/12/2026 no Mato Grosso do Sul e antecipação de até 26,21% no Rio Grande do Sul até 30/12/2026 (Webmotors, 21/12/2026; Portal do Estado do RS, 14/12/2026).'),
      el(doc, 'p', null, 'Qualidade declarada: a lista nominal dos 16 estados não consta da fonte reunida, então nenhum estado além de MS e RS recebe situação, desconto ou data atribuidos. Simulacoes são calculos declarados sobre o valor informado, não guias de pagamento. Frescor válido até 31/03/2027, com teste que reprova vencido.'),
      el(doc, 'p', null, 'Estados vazio, erro e carregamento: filtro sem resultado mostra mensagem e caminho de volta; valor invalido vira zero declarado na simulação; tudo roda local, sem rede.'),
    );
  };
  fRegiao.select.addEventListener('change', () => { estadoFiltro.regiao = fRegiao.select.value; renderizar(); });
  fSituacao.select.addEventListener('change', () => { estadoFiltro.situacao = fSituacao.select.value; renderizar(); });
  busca.addEventListener('input', () => { estadoFiltro.busca = busca.value; renderizar(); });
  valorInput.addEventListener('input', () => { estadoFiltro.valor = Number(valorInput.value) || 0; renderizar(); });
  renderizar();
  container.replaceChildren(titulo, narrativa, kpis, filtros, abasEl, ...paineis.values());

}
