/**
 * Matriz de priorización. Puntuaciones 1–5 donde 5 = más favorable
 * (p. ej. en "Riesgo regulatorio", 5 significa riesgo bajo).
 * Los pesos deben acordarse con Openbank.
 */
export type CriterionId =
  | "clientValue"
  | "operationalImpact"
  | "dataAvailability"
  | "integrationEase"
  | "regulatoryRisk"
  | "securityRisk"
  | "timeToValue"
  | "thirdPartyIndependence";

export type Criterion = { readonly id: CriterionId; readonly label: string; readonly hint: string };

export const CRITERIA: readonly Criterion[] = [
  { id: "clientValue", label: "Valor para cliente", hint: "5 = alto valor" },
  { id: "operationalImpact", label: "Impacto operativo", hint: "5 = alto impacto" },
  { id: "dataAvailability", label: "Disponibilidad de datos", hint: "5 = datos disponibles" },
  { id: "integrationEase", label: "Complejidad de integración", hint: "5 = integración simple" },
  { id: "regulatoryRisk", label: "Riesgo regulatorio", hint: "5 = riesgo bajo" },
  { id: "securityRisk", label: "Riesgo de seguridad", hint: "5 = riesgo bajo" },
  { id: "timeToValue", label: "Tiempo para demostrar valor", hint: "5 = rápido" },
  { id: "thirdPartyIndependence", label: "Dependencia de terceros", hint: "5 = poca dependencia" },
];

export type Scores = Readonly<Record<CriterionId, number>>;
export type Weights = Readonly<Record<CriterionId, number>>;

export const DEFAULT_WEIGHTS: Weights = {
  clientValue: 1,
  operationalImpact: 1,
  dataAvailability: 1,
  integrationEase: 1,
  regulatoryRisk: 1,
  securityRisk: 1,
  timeToValue: 1,
  thirdPartyIndependence: 1,
};

const s = (...v: number[]): Scores => ({
  clientValue: v[0],
  operationalImpact: v[1],
  dataAvailability: v[2],
  integrationEase: v[3],
  regulatoryRisk: v[4],
  securityRisk: v[5],
  timeToValue: v[6],
  thirdPartyIndependence: v[7],
});

/** Valores ilustrativos de Paymex para iniciar la conversación. No son diagnóstico de Openbank. */
export const ILLUSTRATIVE_SCORES: Readonly<Record<string, Scores>> = {
  "rustguard-semantic": s(4, 4, 3, 2, 2, 2, 2, 3),
  "yieldproof-core": s(3, 3, 4, 3, 4, 4, 4, 4),
  "recursedesk-ai": s(4, 4, 4, 4, 4, 3, 4, 4),
  "cern-flow-treasury": s(2, 3, 3, 4, 4, 4, 3, 4),
  "zerolock-auth": s(4, 3, 3, 2, 2, 2, 2, 3),
  "omnibranch-bridge": s(4, 3, 2, 2, 3, 3, 2, 1),
  condusefshield: s(4, 4, 4, 3, 3, 4, 3, 4),
  "hyperledger-root": s(4, 4, 3, 3, 3, 3, 3, 3),
  "creditpulse-dynamic": s(4, 4, 3, 2, 1, 3, 2, 3),
  "selfpatch-core": s(3, 4, 4, 3, 4, 3, 3, 4),
  "promologic-verifier": s(3, 3, 4, 4, 4, 4, 4, 4),
  "speifast-quantum": s(3, 4, 3, 3, 3, 3, 3, 2),
  "auditroot-sentinel": s(3, 4, 4, 3, 4, 4, 3, 4),
};

export function clampScore(v: number): number {
  if (!Number.isFinite(v)) return 1;
  return Math.min(5, Math.max(1, Math.round(v)));
}

export function clampWeight(v: number): number {
  if (!Number.isFinite(v)) return 0;
  return Math.min(10, Math.max(0, v));
}

/** Puntuación ponderada normalizada a 0–100. Devuelve 0 si todos los pesos son 0. */
export function weightedScore(scores: Scores, weights: Weights): number {
  let num = 0;
  let den = 0;
  for (const c of CRITERIA) {
    const w = clampWeight(weights[c.id]);
    num += w * clampScore(scores[c.id]);
    den += w * 5;
  }
  return den === 0 ? 0 : (num / den) * 100;
}

export type RankedItem = { readonly slug: string; readonly score: number };

export function rank(allScores: Readonly<Record<string, Scores>>, weights: Weights): readonly RankedItem[] {
  return Object.entries(allScores)
    .map(([slug, sc]) => ({ slug, score: weightedScore(sc, weights) }))
    .sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug));
}
