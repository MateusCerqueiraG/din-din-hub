import { describe, it, expect } from "vitest";
import { simularRendaFixa, simularCDB } from "./investimentos";

describe("simularRendaFixa", () => {
  it("desconta IR de 15% em prazo > 2 anos, sem aporte", () => {
    const r = simularRendaFixa({ principal: 1000, aporteMensal: 0, taxaAnual: 0.1, meses: 36 });
    expect(r.totalInvestido).toBe(1000);
    expect(r.montanteBruto).toBeCloseTo(1331, 2); // 1000 * 1,1^3
    expect(r.rendimentoBruto).toBeCloseTo(331, 2);
    expect(r.aliquotaIR).toBe(0.15);
    expect(r.ir).toBeCloseTo(49.65, 2); // 15% de 331
    expect(r.montanteLiquido).toBeCloseTo(1281.35, 2);
  });

  it("isento (LCI/LCA/poupança) não paga IR", () => {
    const r = simularRendaFixa({
      principal: 1000,
      aporteMensal: 0,
      taxaAnual: 0.1,
      meses: 36,
      isento: true,
    });
    expect(r.aliquotaIR).toBe(0);
    expect(r.ir).toBe(0);
    expect(r.montanteLiquido).toBeCloseTo(1331, 2);
  });
});

describe("simularCDB", () => {
  it("125% de um CDI de 10% a.a. rende como 12,5% a.a.", () => {
    const r = simularCDB({
      principal: 1000,
      aporteMensal: 0,
      cdiAnual: 0.1,
      percentualCDI: 125,
      meses: 12,
    });
    expect(r.montanteBruto).toBeCloseTo(1125, 2);
    expect(r.aliquotaIR).toBe(0.2); // 12 meses → faixa de 20%
    expect(r.ir).toBeCloseTo(25, 2); // 20% de 125
    expect(r.montanteLiquido).toBeCloseTo(1100, 2);
  });
});
