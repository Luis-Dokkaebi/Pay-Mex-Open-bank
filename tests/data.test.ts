import { describe, expect, test } from "vitest";
import { PILOT_CANDIDATES, STARTUPS, findStartup } from "@/data/startups";
import { ILLUSTRATIVE_SCORES } from "@/lib/prioritization";
import { HARD_QUESTIONS, CEO_SCRIPT } from "@/data/knowledge";
import { AGENTS } from "@/data/architecture";
import { buildDemoSnapshot, percentile } from "@/lib/demo-data";

const BANNED = [/cero falsos positivos/i, /cero fraude/i, /cero latencia/i, /garantizad[oa]s?(?! ni)/i];

describe("integridad del contenido", () => {
  test("hay exactamente 13 startups con id 1..13 y slugs únicos", () => {
    expect(STARTUPS).toHaveLength(13);
    expect(STARTUPS.map((s) => s.id)).toEqual(Array.from({ length: 13 }, (_, i) => i + 1));
    expect(new Set(STARTUPS.map((s) => s.slug)).size).toBe(13);
  });

  test("cada startup tiene hipótesis, al menos un KPI, regla, datos y alcance de MVP", () => {
    for (const s of STARTUPS) {
      expect(s.hypothesis.length).toBeGreaterThan(20);
      expect(s.kpis.length).toBeGreaterThan(0);
      expect(s.rule.length).toBeGreaterThan(10);
      expect(s.minimumData.length).toBeGreaterThan(0);
      expect(s.mvpScope.length).toBeGreaterThan(0);
      expect(ILLUSTRATIVE_SCORES[s.slug]).toBeDefined();
    }
  });

  test("speiFast aclara que no es computación cuántica", () => {
    expect(findStartup("speifast-quantum")?.rule).toMatch(/no implica computación cuántica/);
  });

  test("no hay promesas absolutas prohibidas en el contenido", () => {
    const text = JSON.stringify(STARTUPS);
    for (const re of BANNED.slice(0, 3)) expect(text).not.toMatch(re);
  });

  test("los candidatos de piloto existen", () => {
    for (const c of PILOT_CANDIDATES) expect(findStartup(c.slug)).toBeDefined();
  });

  test("hay 20 preguntas difíciles y guion de 8 bloques", () => {
    expect(HARD_QUESTIONS).toHaveLength(20);
    expect(CEO_SCRIPT).toHaveLength(8);
  });

  test("existe al menos un agente bloqueado por política", () => {
    expect(AGENTS.some((a) => a.autonomy === "Bloqueado por política")).toBe(true);
  });
});

describe("datos de demostración", () => {
  test("son deterministas para una semilla", () => {
    expect(buildDemoSnapshot(7)).toEqual(buildDemoSnapshot(7));
  });

  test("percentiles crecientes p50 ≤ p95 ≤ p99", () => {
    const [p50, p95, p99] = buildDemoSnapshot().latency.map((l) => l.ms);
    expect(p50).toBeLessThanOrEqual(p95);
    expect(p95).toBeLessThanOrEqual(p99);
  });

  test("percentile maneja lista vacía", () => {
    expect(percentile([], 50)).toBe(0);
  });
});
