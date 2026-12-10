import { describe, it, expect } from "vitest";
import { anualParaMensal, mensalParaAnual } from "./taxas";

describe("conversão de taxas", () => {
  it("12% a.a. equivale a ~0,9489% a.m.", () => {
    expect(anualParaMensal(0.12)).toBeCloseTo(0.009489, 6);
  });

  it("converter ida e volta é identidade", () => {
    expect(mensalParaAnual(anualParaMensal(0.1065))).toBeCloseTo(0.1065, 10);
  });

  it("taxa zero continua zero", () => {
    expect(anualParaMensal(0)).toBe(0);
  });
});
