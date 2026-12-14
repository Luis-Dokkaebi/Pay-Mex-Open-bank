"use client";

import { useState } from "react";
import { AGENTS, AUTONOMY_LEVELS, ORCHESTRATION_STEPS, ORCHESTRATOR, type AgentNode } from "@/data/architecture";
import type { AutonomyLevel } from "@/data/types";
import { Section } from "./ui";

const COLORS: Readonly<Record<AutonomyLevel, string>> = {
  Observación: "#7aa2d6",
  Recomendación: "#19c3b1",
  "Aprobación requerida": "#e0a526",
  "Ejecución autorizada": "#133d7e",
  "Bloqueado por política": "#c0392b",
};

const W = 520;
const H = 420;
const CX = W / 2;
const CY = H / 2;
const R = 160;

function NodeView({ a, x, y, r, active, onSelect }: { a: AgentNode; x: number; y: number; r: number; active: boolean; onSelect: () => void }) {
  return (
    <g
      className="node"
      role="button"
      tabIndex={0}
      aria-label={`${a.name}. Nivel: ${a.autonomy}`}
      aria-pressed={active}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <circle cx={x} cy={y} r={r} fill={COLORS[a.autonomy]} stroke={active ? "#0b2a5b" : "#fff"} strokeWidth={active ? 4 : 2} />
      <text x={x} y={y + r + 14} textAnchor="middle">
        {a.name.length > 24 ? `${a.name.slice(0, 22)}…` : a.name}
      </text>
    </g>
  );
}

export function AgentNetwork() {
  const [sel, setSel] = useState<AgentNode>(ORCHESTRATOR);
  const pos = AGENTS.map((a, i) => {
    const ang = (i / AGENTS.length) * Math.PI * 2 - Math.PI / 2;
    return { a, x: CX + R * Math.cos(ang), y: CY + R * 0.82 * Math.sin(ang) };
  });

  const rows: [string, string][] = [
    ["Función", sel.role],
    ["Entradas", sel.inputs],
    ["Proceso", sel.process],
    ["Salidas", sel.outputs],
    ["Validaciones", sel.validations],
    ["Permisos", sel.permissions],
    ["Evidencia", sel.evidence],
    ["Estado", sel.status],
  ];

  return (
    <Section
      id="agentes"
      eyebrow="Pantalla 4 · Red de agentes"
      title="Un orquestador, especialistas y controles"
      lead="Los agentes sugieren, clasifican, explican y preparan acciones. Las decisiones críticas quedan en manos de responsables y sistemas de Openbank."
    >
      <div className="agents">
        <div>
          <svg className="graph" viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Grafo de agentes (selecciona un nodo)">
            {pos.map((p) => (
              <line key={p.a.id} x1={CX} y1={CY} x2={p.x} y2={p.y} stroke="#cfdcf1" strokeWidth={1.5} />
            ))}
            {pos.map((p) => (
              <NodeView key={p.a.id} a={p.a} x={p.x} y={p.y} r={16} active={sel.id === p.a.id} onSelect={() => setSel(p.a)} />
            ))}
            <NodeView a={ORCHESTRATOR} x={CX} y={CY} r={30} active={sel.id === ORCHESTRATOR.id} onSelect={() => setSel(ORCHESTRATOR)} />
          </svg>
          <div className="legend" aria-label="Niveles de autonomía">
            {AUTONOMY_LEVELS.map((l) => (
              <span key={l}>
                <i className="dot" style={{ background: COLORS[l] }} aria-hidden="true" /> {l}
              </span>
            ))}
          </div>
          <div className="card" style={{ marginTop: 16 }}>
            <div className="big-stat">1,137</div>
            <p style={{ margin: "6px 0 0" }}>
              <strong>Arquitectura objetivo declarada</strong> por Paymex: hasta 1,137 agentes semánticos recursivos.
              No son agentes activos en producción ni se ejecutan todos a la vez; el grafo muestra un diseño de
              referencia.
            </p>
          </div>
        </div>
        <div className="card" aria-live="polite">
          <div className="meta" style={{ display: "flex", justifyContent: "space-between", gap: 8, flexWrap: "wrap" }}>
            <h3 style={{ margin: 0 }}>{sel.name}</h3>
            <span className={`badge ${sel.autonomy === "Bloqueado por política" ? "block" : "teal"}`}>{sel.autonomy}</span>
          </div>
          <dl className="kv" style={{ marginTop: 12 }}>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <details>
            <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--navy)" }}>Patrón de ejecución (10 pasos)</summary>
            <ol className="steps" style={{ marginTop: 10 }}>
              {ORCHESTRATION_STEPS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </details>
        </div>
      </div>
    </Section>
  );
}
