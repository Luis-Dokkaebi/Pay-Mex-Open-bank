import { describe, expect, test } from "vitest";
import {
  computeAllScenarios,
  computeScenario,
  EMPTY_INPUT,
  EXAMPLE_INPUT,
  sanitizeInput,
} from "@/lib/calculator";

describe("calculadora de impacto", () => {
  test("calcula horas liberadas = casos elegibles × minutos ahorrados / 60", () => {
    const r = computeScenario(EXAMPLE_INPUT, "Alto", 1);
    // 10,000 × 40% = 4,000 casos; (30 − 18) = 12 min → 800 h
    expect(r.eligibleCases).toBe(4000);
    expect(r.minutesSavedPerCase).toBe(12);
    expect(r.hoursFreedMonthly).toBeCloseTo(800);
  });

  test("ahorro operativo = casos elegibles × reducción de coste por caso", () => {
    const r = computeScenario(EXAMPLE_INPUT, "Alto", 1);
    // reducción = 100 × 12/30 = 40 → 4,000 × 40 = 160,000
    expect(r.costReductionPerCase).toBeCloseTo(40);
    expect(r.operationalSavingMonthly).toBeCloseTo(160000);
  });

  test("ROI = (beneficio − coste) / coste, y payback = inversión / beneficio neto mensual", () => {
    const r = computeScenario(EXAMPLE_INPUT, "Alto", 1);
    // reproceso: 4,000 × 3% × 100 = 12,000 → bruto 172,000; coste mensual 100,000; neto 72,000
    expect(r.grossBenefitMonthly).toBeCloseTo(172000);
    expect(r.netBenefitMonthly).toBeCloseTo(72000);
    const cost = 1000000 + 100000 * 12;
    expect(r.roiFirstYear).toBeCloseTo((172000 * 12 - cost) / cost);
    expect(r.paybackMonths).toBeCloseTo(1000000 / 72000);
  });

  test("escenarios ordenados: conservador ≤ base ≤ alto", () => {
    const [c, b, a] = computeAllScenarios(EXAMPLE_INPUT);
    expect(c.grossBenefitMonthly).toBeLessThanOrEqual(b.grossBenefitMonthly);
    expect(b.grossBenefitMonthly).toBeLessThanOrEqual(a.grossBenefitMonthly);
  });

  test("no hay payback cuando el beneficio neto no es positivo", () => {
    const r = computeScenario({ ...EXAMPLE_INPUT, monthlyLicenseCost: 1e9 }, "Base", 0.7);
    expect(r.paybackMonths).toBeNull();
  });

  test("ROI indefinido (null) con coste total cero y sin NaN con entradas vacías", () => {
    const r = computeScenario(EMPTY_INPUT, "Base", 0.7);
    expect(r.roiFirstYear).toBeNull();
    expect(Number.isNaN(r.hoursFreedMonthly)).toBe(false);
    expect(r.grossBenefitMonthly).toBe(0);
  });

  test("sanea entradas negativas, NaN y porcentajes fuera de rango", () => {
    const clean = sanitizeInput({
      ...EXAMPLE_INPUT,
      monthlyCases: -5,
      costPerCase: Number.NaN,
      eligiblePct: 150,
      targetMinutes: 99,
      targetErrorPct: 50,
    });
    expect(clean.monthlyCases).toBe(0);
    expect(clean.costPerCase).toBe(0);
    expect(clean.eligiblePct).toBe(100);
    expect(clean.targetMinutes).toBe(30);
    expect(clean.targetErrorPct).toBe(8);
  });
});
