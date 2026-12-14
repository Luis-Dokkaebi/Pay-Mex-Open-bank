import { describe, expect, test } from "vitest";
import {
  clampScore,
  CRITERIA,
  DEFAULT_WEIGHTS,
  ILLUSTRATIVE_SCORES,
  rank,
  weightedScore,
  type Scores,
} from "@/lib/prioritization";

const allFive = Object.fromEntries(CRITERIA.map((c) => [c.id, 5])) as Scores;
const allOne = Object.fromEntries(CRITERIA.map((c) => [c.id, 1])) as Scores;

describe("matriz de priorización", () => {
  test("puntuación máxima = 100 y mínima = 20 con pesos iguales", () => {
    expect(weightedScore(allFive, DEFAULT_WEIGHTS)).toBe(100);
    expect(weightedScore(allOne, DEFAULT_WEIGHTS)).toBe(20);
  });

  test("devuelve 0 cuando todos los pesos son 0", () => {
    const zero = Object.fromEntries(CRITERIA.map((c) => [c.id, 0])) as typeof DEFAULT_WEIGHTS;
    expect(weightedScore(allFive, zero)).toBe(0);
  });

  test("el peso cambia el orden", () => {
    const a = { ...allOne, clientValue: 5 };
    const b = { ...allOne, regulatoryRisk: 5 };
    const w = { ...DEFAULT_WEIGHTS, clientValue: 10 };
    const r = rank({ a, b }, w);
    expect(r[0].slug).toBe("a");
  });

  test("acota puntuaciones a 1–5", () => {
    expect(clampScore(9)).toBe(5);
    expect(clampScore(-2)).toBe(1);
    expect(clampScore(Number.NaN)).toBe(1);
  });

  test("incluye las 13 startups en los valores ilustrativos", () => {
    expect(Object.keys(ILLUSTRATIVE_SCORES)).toHaveLength(13);
    expect(rank(ILLUSTRATIVE_SCORES, DEFAULT_WEIGHTS)).toHaveLength(13);
  });
});
