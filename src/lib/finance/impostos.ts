/**
 * Impostos da renda fixa no Brasil: IR regressivo e IOF regressivo.
 *
 * Os dois incidem sobre o RENDIMENTO (o lucro), nunca sobre o valor investido.
 * Fonte: tabelas da Receita Federal.
 */

/**
 * Alíquota do IR regressivo em função dos dias aplicados:
 *   até 180 dias ....... 22,5%
 *   181 a 360 dias ..... 20,0%
 *   361 a 720 dias ..... 17,5%
 *   acima de 720 dias .. 15,0%
 */
export function aliquotaIRPorDias(dias: number): number {
  if (dias <= 180) return 0.225;
  if (dias <= 360) return 0.2;
  if (dias <= 720) return 0.175;
  return 0.15;
}

/** Mesma tabela do IR, informando o prazo em meses (assume 30 dias/mês). */
export function aliquotaIRPorMeses(meses: number): number {
  return aliquotaIRPorDias(meses * 30);
}

/**
 * IOF regressivo: só morde resgates com MENOS de 30 dias.
 * Dia 1 = 96% do rendimento ... dia 29 = 3% ... dia 30 em diante = 0%.
 */
const TABELA_IOF = [
  96, 93, 90, 86, 83, 80, 76, 73, 70, 66, 63, 60, 56, 53, 50, 46, 43, 40, 36, 33,
  30, 26, 23, 20, 16, 13, 10, 6, 3, 0,
]; // índice 0 = dia 1, índice 29 = dia 30

export function aliquotaIOFPorDias(dias: number): number {
  if (dias < 1 || dias >= 30) return 0;
  return TABELA_IOF[dias - 1] / 100;
}
