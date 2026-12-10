import { describe, it, expect } from "vitest";
import { aliquotaIRPorDias, aliquotaIRPorMeses, aliquotaIOFPorDias } from "./impostos";

describe("IR regressivo", () => {
  it("respeita as 4 faixas por dias (nas bordas)", () => {
    expect(aliquotaIRPorDias(180)).toBe(0.225);
    expect(aliquotaIRPorDias(181)).toBe(0.2);
    expect(aliquotaIRPorDias(360)).toBe(0.2);
    expect(aliquotaIRPorDias(361)).toBe(0.175);
    expect(aliquotaIRPorDias(720)).toBe(0.175);
    expect(aliquotaIRPorDias(721)).toBe(0.15);
  });

  it("converte faixas por meses", () => {
    expect(aliquotaIRPorMeses(6)).toBe(0.225);
    expect(aliquotaIRPorMeses(12)).toBe(0.2);
    expect(aliquotaIRPorMeses(24)).toBe(0.175);
    expect(aliquotaIRPorMeses(25)).toBe(0.15);
  });
});

describe("IOF regressivo", () => {
  it("é zero a partir de 30 dias", () => {
    expect(aliquotaIOFPorDias(30)).toBe(0);
    expect(aliquotaIOFPorDias(60)).toBe(0);
  });

  it("morde 96% no dia 1 e 3% no dia 29", () => {
    expect(aliquotaIOFPorDias(1)).toBeCloseTo(0.96, 10);
    expect(aliquotaIOFPorDias(29)).toBeCloseTo(0.03, 10);
  });
});
