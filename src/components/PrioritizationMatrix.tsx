"use client";

import { STARTUPS } from "@/data/startups";
import {
  clampScore,
  clampWeight,
  CRITERIA,
  DEFAULT_WEIGHTS,
  ILLUSTRATIVE_SCORES,
  rank,
  type CriterionId,
  type Scores,
  type Weights,
} from "@/lib/prioritization";
import { useSessionState } from "@/lib/useSessionState";

type AllScores = Readonly<Record<string, Scores>>;

export function PrioritizationMatrix() {
  const [weights, setWeights, resetWeights] = useSessionState<Weights>("weights", DEFAULT_WEIGHTS);
  const [scores, setScores, resetScores] = useSessionState<AllScores>("scores", ILLUSTRATIVE_SCORES);
  const ranked = rank(scores, weights);
  const top3 = new Set(ranked.slice(0, 3).map((r) => r.slug));
  const scoreOf = new Map(ranked.map((r) => [r.slug, r.score]));
  const nameOf = new Map(STARTUPS.map((s) => [s.slug, s.name]));

  const setScore = (slug: string, c: CriterionId, v: number) =>
    setScores({ ...scores, [slug]: { ...scores[slug], [c]: clampScore(v) } });

  return (
    <div>
      <p className="note warn">
        Puntuaciones iniciales ilustrativas de Paymex para abrir la conversación. No son diagnóstico de Openbank. Escala
        1–5 donde 5 es más favorable (en riesgos y dependencia, 5 = riesgo o dependencia baja). Los pesos deben
        acordarse con Openbank. Cambios guardados solo en esta sesión.
      </p>
      <h2 style={{ marginTop: 24 }}>Pesos por criterio (0–10)</h2>
      <div className="field-grid">
        {CRITERIA.map((c) => (
          <label key={c.id}>
            {c.label}
            <input
              type="number"
              min={0}
              max={10}
              step={1}
              value={weights[c.id]}
              onChange={(e) => setWeights({ ...weights, [c.id]: clampWeight(Number(e.target.value)) })}
            />
            <span className="small muted">{c.hint}</span>
          </label>
        ))}
      </div>
      <div className="btn-row" style={{ margin: "14px 0 24px" }}>
        <button type="button" className="btn btn-ghost" onClick={resetWeights}>
          Restablecer pesos
        </button>
        <button type="button" className="btn btn-ghost" onClick={resetScores}>
          Restablecer puntuaciones
        </button>
      </div>
      <div className="table-wrap">
        <table>
          <caption className="sr-only">Matriz de priorización de las 13 startups</caption>
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Startup</th>
              {CRITERIA.map((c) => (
                <th scope="col" key={c.id} title={c.hint}>
                  {c.label}
                </th>
              ))}
              <th scope="col">Puntuación (0–100)</th>
            </tr>
          </thead>
          <tbody>
            {ranked.map((r, i) => (
              <tr key={r.slug} className={top3.has(r.slug) ? "top" : undefined}>
                <td>{i + 1}</td>
                <th scope="row" style={{ background: "transparent", position: "static", textTransform: "none", fontSize: "0.9rem" }}>
                  {nameOf.get(r.slug)}
                </th>
                {CRITERIA.map((c) => (
                  <td key={c.id}>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      aria-label={`${nameOf.get(r.slug)} · ${c.label}`}
                      value={scores[r.slug][c.id]}
                      onChange={(e) => setScore(r.slug, c.id, Number(e.target.value))}
                    />
                  </td>
                ))}
                <td>
                  <strong>{(scoreOf.get(r.slug) ?? 0).toFixed(1)}</strong>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
