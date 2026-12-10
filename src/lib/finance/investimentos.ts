/**
 * Simuladores de produtos de renda fixa, já com IR e IOF descontados.
 *
 * Toda a matemática vive aqui, em TypeScript puro, sem React nem Tauri —
 * é o lugar mais fácil (e mais importante) pra contribuir. Mexeu aqui?
 * Escreva/atualize o teste ao lado (investimentos.test.ts).
 */
import { anualParaMensal } from "./taxas";
import { montanteComposto, evolucaoMensal, type PontoEvolucao } from "./juros";
import { aliquotaIRPorMeses, aliquotaIOFPorDias } from "./impostos";

export interface ResultadoSimulacao {
  totalInvestido: number;
  montanteBruto: number;
  rendimentoBruto: number;
  aliquotaIR: number;
  ir: number;
  iof: number;
  montanteLiquido: number;
  rendimentoLiquido: number;
  evolucao: PontoEvolucao[];
}

export interface ParamsRendaFixa {
  principal: number;
  aporteMensal: number;
  /** Taxa efetiva anual BRUTA do papel (0.125 = 12,5% a.a.). */
  taxaAnual: number;
  meses: number;
  /** LCI, LCA e poupança são isentos de IR para pessoa física. */
  isento?: boolean;
}

/** Simula um investimento genérico de renda fixa. */
export function simularRendaFixa(p: ParamsRendaFixa): ResultadoSimulacao {
  const { principal, aporteMensal, taxaAnual, meses, isento = false } = p;

  const taxaMensal = anualParaMensal(taxaAnual);
  const montanteBruto = montanteComposto(principal, aporteMensal, taxaMensal, meses);
  const totalInvestido = principal + aporteMensal * meses;
  const rendimentoBruto = montanteBruto - totalInvestido;

  const dias = meses * 30;
  const iof = aliquotaIOFPorDias(dias) * Math.max(rendimentoBruto, 0);
  const baseIR = Math.max(rendimentoBruto - iof, 0);
  const aliquotaIR = isento ? 0 : aliquotaIRPorMeses(meses);
  const ir = aliquotaIR * baseIR;

  const montanteLiquido = montanteBruto - iof - ir;
  const rendimentoLiquido = montanteLiquido - totalInvestido;

  return {
    totalInvestido,
    montanteBruto,
    rendimentoBruto,
    aliquotaIR,
    ir,
    iof,
    montanteLiquido,
    rendimentoLiquido,
    evolucao: evolucaoMensal(principal, aporteMensal, taxaMensal, meses),
  };
}

export interface ParamsCDB {
  principal: number;
  aporteMensal: number;
  /** CDI anual atual (0.1065 = 10,65% a.a.). */
  cdiAnual: number;
  /** Percentual do CDI que o papel paga (125 = 125% do CDI). */
  percentualCDI: number;
  meses: number;
}

/**
 * Simula um CDB que paga um percentual do CDI.
 *
 * Simplificação da v1: taxa efetiva anual = CDI anual × (percentual / 100).
 * O refino "de verdade" (capitalização por dias úteis / base 252) é um ótimo
 * good first issue — veja o CONTRIBUTING.
 */
export function simularCDB(p: ParamsCDB): ResultadoSimulacao {
  const taxaAnual = p.cdiAnual * (p.percentualCDI / 100);
  return simularRendaFixa({
    principal: p.principal,
    aporteMensal: p.aporteMensal,
    taxaAnual,
    meses: p.meses,
    isento: false,
  });
}
