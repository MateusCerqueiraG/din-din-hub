/**
 * Conversão de taxas de juros entre períodos (regime composto).
 *
 * Esta é a base de tudo: no Brasil as taxas são divulgadas ao ano (a.a.),
 * mas os aportes e a capitalização dos simuladores são mensais.
 */

/** Converte taxa anual (ex.: 0.12 = 12% a.a.) na taxa mensal equivalente. */
export function anualParaMensal(taxaAnual: number): number {
  return Math.pow(1 + taxaAnual, 1 / 12) - 1;
}

/** Converte taxa mensal (ex.: 0.01 = 1% a.m.) na taxa anual equivalente. */
export function mensalParaAnual(taxaMensal: number): number {
  return Math.pow(1 + taxaMensal, 12) - 1;
}
