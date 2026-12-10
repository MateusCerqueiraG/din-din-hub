import { useEffect, useRef } from "react";
import type { PontoEvolucao } from "../lib/finance";

/** Mini-gráfico (canvas) da evolução do montante vs. total investido. */
export function Evolucao({ serie }: { serie: PontoEvolucao[] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || serie.length < 2) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const pad = 6;
    const maxV = Math.max(...serie.map((p) => p.montante));
    const x = (i: number) => pad + (i / (serie.length - 1)) * (w - pad * 2);
    const y = (v: number) => h - pad - (v / maxV) * (h - pad * 2);

    const traco = (sel: (p: PontoEvolucao) => number, cor: string, glow: number) => {
      ctx.beginPath();
      serie.forEach((p, i) => (i ? ctx.lineTo(x(i), y(sel(p))) : ctx.moveTo(x(i), y(sel(p)))));
      ctx.strokeStyle = cor;
      ctx.lineWidth = 2;
      ctx.shadowColor = cor;
      ctx.shadowBlur = glow;
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    // Área sob o montante
    ctx.beginPath();
    serie.forEach((p, i) => (i ? ctx.lineTo(x(i), y(p.montante)) : ctx.moveTo(x(i), y(p.montante))));
    ctx.lineTo(x(serie.length - 1), h - pad);
    ctx.lineTo(x(0), h - pad);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "rgba(57,255,20,0.28)");
    grad.addColorStop(1, "rgba(57,255,20,0)");
    ctx.fillStyle = grad;
    ctx.fill();

    traco((p) => p.investido, "rgba(110,120,160,0.9)", 0); // total investido
    traco((p) => p.montante, "#39ff14", 10); // montante
  }, [serie]);

  return <canvas ref={ref} className="evolucao" aria-label="Gráfico de evolução do investimento" />;
}
