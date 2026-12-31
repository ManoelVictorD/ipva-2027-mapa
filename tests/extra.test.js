import { describe, expect, it } from 'vitest';
import { ESTADOS, custoAtraso, distribuicaoRegiao, exportarCsvEstados,
  filtrarEstados, kpisPainel, serieAtraso, simularPagamento } from '../src/lib/extra.js';

describe('dashboard IPVA 2027', () => {
  it('27 estados, MS e RS com fato publicado, resto conferir', () => {
    expect(ESTADOS).toHaveLength(27);
    expect(filtrarEstados({ situacao: 'destaque' }).map((e) => e.uf).sort()).toEqual(['MS', 'RS']);
    expect(filtrarEstados({ regiao: 'Sul' })).toHaveLength(3);
    expect(filtrarEstados({ busca: 'parana' })).toHaveLength(0);
    expect(filtrarEstados({ busca: 'paraná' })).toHaveLength(1);
    expect(filtrarEstados({ busca: 'zzz' })).toEqual([]);
  });
  it('simulação ordena estrategias e calcula economia', () => {
    const estrategias = simularPagamento(1000);
    expect(estrategias[0].desconto).toBe(26.21);
    expect(estrategias[0].total).toBeCloseTo(737.9);
    expect(estrategias.at(-1).total).toBe(1000);
    expect(simularPagamento(-5)[0].total).toBe(0);
  });
  it('custo do atraso e série', () => {
    expect(custoAtraso(1000, 30).multa).toBeCloseTo(99);
    expect(custoAtraso(1000, 9999).dias).toBe(365);
    expect(serieAtraso(1000)).toHaveLength(6);
    expect(distribuicaoRegiao().reduce((s, i) => s + i.valor, 0)).toBe(27);
    expect(kpisPainel()).toHaveLength(5);
  });
  it('csv exportavel com fonte e formula neutralizada', () => {
    const csv = exportarCsvEstados(ESTADOS.slice(0, 2));
    expect(csv).toContain('uf;estado;regiao');
    expect(csv).toContain('Webmotors');
    const hostil = exportarCsvEstados([{ uf: '=cmd', nome: 'x', regiao: 'y', situacao: 'z', fato: 'w' }]);
    expect(hostil).toContain("'=cmd");
  });
});
