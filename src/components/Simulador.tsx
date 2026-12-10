import { useMemo, useState } from "react";
import { simularCDB } from "../lib/finance";
import { brl, pct } from "../lib/format";
import { Evolucao } from "./Evolucao";

interface CampoProps {
  label: string;
  sufixo?: string;
  prefixo?: string;
  value: number;
  step?: number;
  min?: number;
  onChange: (v: number) => void;
}

function Campo({ label, sufixo, prefixo, value, step = 1, min = 0, onChange }: CampoProps) {
  return (
    <label className="campo">
      <span className="campo-label">{label}</span>
      <div className="campo-input">
        {prefixo && <span className="campo-fix">{prefixo}</span>}
        <input
          type="number"
          value={Number.isFinite(value) ? value : ""}
          step={step}
          min={min}
          onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
        />
        {sufixo && <span className="campo-fix">{sufixo}</span>}
      </div>
    </label>
  );
}

export function Simulador() {
  const [principal, setPrincipal] = useState(5000);
  const [aporte, setAporte] = useState(300);
  const [percentualCDI, setPercentualCDI] = useState(125);
  const [cdiAnualPct, setCdiAnualPct] = useState(10.65);
  const [meses, setMeses] = useState(24);

  const r = useMemo(
    () =>
      simularCDB({
        principal,
        aporteMensal: aporte,
        cdiAnual: cdiAnualPct / 100,
        percentualCDI,
        meses,
      }),
    [principal, aporte, percentualCDI, cdiAnualPct, meses],
  );

  const anos = (meses / 12).toLocaleString("pt-BR", { maximumFractionDigits: 1 });

  return (
    <section className="sim">
      <div className="sim-form card">
        <div className="card-tag">// PARÂMETROS</div>
        <Campo label="Valor inicial" prefixo="R$" value={principal} step={100} onChange={setPrincipal} />
        <Campo label="Aporte mensal" prefixo="R$" value={aporte} step={50} onChange={setAporte} />
        <Campo label="% do CDI" sufixo="%" value={percentualCDI} step={5} onChange={setPercentualCDI} />
        <Campo label="CDI atual (a.a.)" sufixo="%" value={cdiAnualPct} step={0.05} onChange={setCdiAnualPct} />

        <label className="campo">
          <span className="campo-label">
            Prazo <strong>{meses} meses</strong> <em>({anos} anos)</em>
          </span>
          <input
            className="slider"
            type="range"
            min={1}
            max={120}
            value={meses}
            onChange={(e) => setMeses(parseInt(e.target.value, 10))}
          />
        </label>
      </div>

      <div className="sim-out">
        <div className="hero card">
          <div className="card-tag">// MONTANTE LÍQUIDO</div>
          <div className="hero-valor">{brl(r.montanteLiquido)}</div>
          <div className="hero-sub">
            depois de IR ({pct(r.aliquotaIR)}) {r.iof > 0 ? "e IOF" : ""} · em {meses} meses
          </div>
          <Evolucao serie={r.evolucao} />
          <div className="legenda">
            <span className="dot verde" /> montante
            <span className="dot cinza" /> total investido
          </div>
        </div>

        <div className="kpis">
          <Kpi tag="TOTAL INVESTIDO" valor={brl(r.totalInvestido)} />
          <Kpi tag="RENDIMENTO LÍQUIDO" valor={brl(r.rendimentoLiquido)} destaque />
          <Kpi tag="IMPOSTO DE RENDA" valor={`− ${brl(r.ir)}`} />
          <Kpi tag="MONTANTE BRUTO" valor={brl(r.montanteBruto)} />
        </div>
      </div>
    </section>
  );
}

function Kpi({ tag, valor, destaque }: { tag: string; valor: string; destaque?: boolean }) {
  return (
    <div className={`kpi card${destaque ? " kpi-destaque" : ""}`}>
      <div className="card-tag">{tag}</div>
      <div className="kpi-valor">{valor}</div>
    </div>
  );
}
