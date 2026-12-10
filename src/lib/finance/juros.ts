/**
 * Juros compostos com aportes mensais.
 *
 * Convenção: o aporte entra ao FIM de cada mês (série postecipada / "ordinary
 * annuity"), que é o comportamento esperado de quem investe todo mês.
 */

export interface PontoEvolucao {
  mes: number;
  investido: number;
  montante: number;
  rendimento: number;
}

/**
 * Montante acumulado com juros compostos e aporte mensal.
 *
 * @param principal    valor investido no início
 * @param aporteMensal valor aportado ao fim de cada mês
 * @param taxaMensal   taxa de juros ao mês (0.01 = 1% a.m.)
 * @param meses        quantidade de meses
 */
export function montanteComposto(
  principal: number,
  aporteMensal: number,
  taxaMensal: number,
  meses: number,
): number {
  if (meses <= 0) return principal;
  if (taxaMensal === 0) return principal + aporteMensal * meses;
  const fator = Math.pow(1 + taxaMensal, meses);
  return principal * fator + aporteMensal * ((fator - 1) / taxaMensal);
}

/**
 * Evolução mês a mês do investimento (útil pra gráficos e tabelas).
 * O primeiro ponto é o mês 0 (só o principal); o último é o mês `meses`.
 */
export function evolucaoMensal(
  principal: number,
  aporteMensal: number,
  taxaMensal: number,
  meses: number,
): PontoEvolucao[] {
  const serie: PontoEvolucao[] = [
    { mes: 0, investido: principal, montante: principal, rendimento: 0 },
  ];
  let montante = principal;
  let investido = principal;
  for (let m = 1; m <= meses; m++) {
    montante = montante * (1 + taxaMensal) + aporteMensal;
    investido += aporteMensal;
    serie.push({ mes: m, investido, montante, rendimento: montante - investido });
  }
  return serie;
}
