/** Formatação pt-BR para moeda e percentual. */

export function brl(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function pct(fracao: number, casas = 1): string {
  return (
    (fracao * 100).toLocaleString("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: casas,
    }) + "%"
  );
}
