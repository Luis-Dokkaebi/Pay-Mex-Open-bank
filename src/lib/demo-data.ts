/**
 * Generador determinista de DATOS DE DEMOSTRACIÓN (sintéticos).
 * No representa operaciones, clientes ni métricas reales de Openbank.
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type DemoMetric = { readonly id: string; readonly label: string; readonly value: string; readonly note: string };

export type DemoSnapshot = {
  readonly metrics: readonly DemoMetric[];
  readonly latency: readonly { readonly label: string; readonly ms: number }[];
  readonly alertsByDay: readonly number[];
};

function percentile(sorted: readonly number[], p: number): number {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

/** Latencias sintéticas log-normales para ilustrar percentiles. */
export function syntheticLatencies(seed: number, n: number): readonly number[] {
  const rnd = mulberry32(seed);
  const out: number[] = [];
  for (let i = 0; i < n; i += 1) {
    const u1 = Math.max(rnd(), 1e-9);
    const u2 = rnd();
    const z = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    out.push(Math.exp(3.4 + 0.55 * z));
  }
  return out;
}

export function buildDemoSnapshot(seed = 2026): DemoSnapshot {
  const rnd = mulberry32(seed);
  const ops = 40000 + Math.floor(rnd() * 20000);
  const alerts = Math.floor(ops * (0.01 + rnd() * 0.01));
  const pending = 20 + Math.floor(rnd() * 60);
  const mtta = 8 + rnd() * 10;
  const disc = 5 + Math.floor(rnd() * 40);
  const evidence = 80 + rnd() * 18;
  const lat = [...syntheticLatencies(seed + 1, 5000)].sort((a, b) => a - b);
  const fmt = new Intl.NumberFormat("es-MX");

  return {
    metrics: [
      { id: "ops", label: "Operaciones analizadas", value: fmt.format(ops), note: "Eventos sintéticos" },
      { id: "alerts", label: "Alertas clasificadas", value: fmt.format(alerts), note: "Simulación" },
      { id: "pending", label: "Casos pendientes", value: fmt.format(pending), note: "Simulación" },
      { id: "mtta", label: "Tiempo medio de atención", value: `${mtta.toFixed(1)} min`, note: "Simulación" },
      { id: "disc", label: "Discrepancias detectadas", value: fmt.format(disc), note: "Simulación" },
      { id: "evidence", label: "Evidencia completa", value: `${evidence.toFixed(1)}%`, note: "Simulación" },
    ],
    latency: [
      { label: "p50", ms: percentile(lat, 50) },
      { label: "p95", ms: percentile(lat, 95) },
      { label: "p99", ms: percentile(lat, 99) },
    ],
    alertsByDay: Array.from({ length: 14 }, () => Math.floor(200 + rnd() * 400)),
  };
}

export { percentile };
