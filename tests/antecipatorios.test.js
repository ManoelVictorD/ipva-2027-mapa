// Testes antecipatorios do painel (A109): metamorfico e combinatorial
// sobre as funcoes puras do calendario, sem depender de oraculo externo.
import { describe, expect, it } from 'vitest';
import { custoAtraso, filtrarEstados, simularPagamento, ESTADOS } from '../src/lib/extra.js';

describe('antecipatorios: metamorfico', () => {
  it('metamorfico: valor maior nunca paga menos na mesma estrategia', () => {
    for (const valor of [500, 1000, 2500, 10000]) {
      const menor = simularPagamento(valor);
      const maior = simularPagamento(valor * 2);
      for (let i = 0; i < menor.length; i += 1) {
        expect(maior[i].total).toBeGreaterThanOrEqual(menor[i].total);
        expect(maior[i].economia).toBeGreaterThanOrEqual(menor[i].economia);
      }
    }
  });
  it('metamorfico: mais dias de atraso nunca custam menos', () => {
    let anterior = -1;
    for (const dias of [0, 1, 7, 15, 30, 60, 90, 180, 365]) {
      const total = custoAtraso(3000, dias).total;
      expect(total).toBeGreaterThanOrEqual(anterior);
      anterior = total;
    }
    expect(custoAtraso(3000, 0).multa).toBe(0);
  });
  it('metamorfico: desconto maior sempre total menor ou igual', () => {
    const estrategias = simularPagamento(4000);
    const ordenadas = [...estrategias].sort((a, b) => b.desconto - a.desconto);
    for (let i = 1; i < ordenadas.length; i += 1) {
      expect(ordenadas[i].total).toBeGreaterThanOrEqual(ordenadas[i - 1].total);
    }
  });
});

describe('antecipatorios: combinatorial de filtros', () => {
  it('combinatorial: regiao x situacao x busca nunca inventa estado', () => {
    const regioes = ['todas', ...new Set(ESTADOS.map((e) => e.regiao))];
    const situacoes = ['todas', ...new Set(ESTADOS.map((e) => e.situacao))];
    const buscas = ['', 'a', 'sul', 'zz-inexistente'];
    let combinacoes = 0;
    for (const regiao of regioes) {
      for (const situacao of situacoes) {
        for (const busca of buscas) {
          combinacoes += 1;
          const filtrados = filtrarEstados({ regiao, situacao, busca });
          for (const estado of filtrados) {
            if (regiao !== 'todas') expect(estado.regiao).toBe(regiao);
            if (situacao !== 'todas') expect(estado.situacao).toBe(situacao);
            expect(ESTADOS).toContain(estado);
          }
          if (busca === 'zz-inexistente') expect(filtrados).toEqual([]);
        }
      }
    }
    expect(combinacoes).toBeGreaterThan(50);
    expect(filtrarEstados({}).length).toBe(27);
  });
});
