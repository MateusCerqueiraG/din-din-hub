import { describe, it, expect } from "vitest";
import { montanteComposto, evolucaoMensal } from "./juros";

describe("montanteComposto", () => {
  it("sem aporte, cresce por juros compostos (1000 a 1% a.m. por 12m)", () => {
    expect(montanteComposto(1000, 0, 0.01, 12)).toBeCloseTo(1126.83, 2);
  });

  it("com taxa zero, apenas soma os aportes", () => {
    expect(montanteComposto(1000, 100, 0, 10)).toBe(2000);
  });

  it("com meses zero, devolve o principal", () => {
    expect(montanteComposto(500, 100, 0.02, 0)).toBe(500);
  });

  it("bate com o último ponto da série mês a mês", () => {
    const formula = montanteComposto(1000, 200, 0.008, 24);
    const serie = evolucaoMensal(1000, 200, 0.008, 24);
    expect(serie[serie.length - 1].montante).toBeCloseTo(formula, 6);
  });
});

describe("evolucaoMensal", () => {
  it("inclui o mês 0 e tem meses+1 pontos", () => {
    const serie = evolucaoMensal(1000, 0, 0.01, 12);
    expect(serie).toHaveLength(13);
    expect(serie[0]).toEqual({ mes: 0, investido: 1000, montante: 1000, rendimento: 0 });
  });
});
