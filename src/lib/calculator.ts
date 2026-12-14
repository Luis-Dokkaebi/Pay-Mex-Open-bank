/**
 * Calculadora de impacto. Todas las entradas son supuestos editables;
 * los resultados son simulaciones, no promesas ni cifras de Openbank.
 */
export type CalculatorInput = {
  readonly monthlyCases: number;
  readonly costPerCase: number;
  readonly currentMinutes: number;
  readonly targetMinutes: number;
  readonly eligiblePct: number; // 0–100
  readonly currentErrorPct: number; // 0–100
  readonly targetErrorPct: number; // 0–100
  readonly integrationCost: number;
  readonly monthlyOpCost: number;
  readonly monthlyLicenseCost: number;
};

export type ScenarioName = "Conservador" | "Base" | "Alto";

/** Fracción de la mejora objetivo que se alcanza en cada escenario (supuesto visible y editable). */
export const DEFAULT_SCENARIO_FACTORS: Readonly<Record<ScenarioName, number>> = {
  Conservador: 0.4,
  Base: 0.7,
  Alto: 1,
};

export type ScenarioResult = {
  readonly scenario: ScenarioName;
  readonly factor: number;
  readonly eligibleCases: number;
  readonly minutesSavedPerCase: number;
  readonly hoursFreedMonthly: number;
  readonly costReductionPerCase: number;
  readonly operationalSavingMonthly: number;
  readonly reworkAvoidedMonthly: number;
  readonly grossBenefitMonthly: number;
  readonly monthlyCost: number;
  readonly netBenefitMonthly: number;
  readonly firstYearCost: number;
  readonly firstYearBenefit: number;
  /** null cuando el coste total es 0 (indefinido). */
  readonly roiFirstYear: number | null;
  /** Meses; null cuando el beneficio neto mensual ≤ 0 (no se recupera). */
  readonly paybackMonths: number | null;
};

const clampPct = (v: number): number => Math.min(100, Math.max(0, v));
const nonNeg = (v: number): number => (Number.isFinite(v) && v > 0 ? v : 0);

export function sanitizeInput(input: CalculatorInput): CalculatorInput {
  return {
    monthlyCases: nonNeg(input.monthlyCases),
    costPerCase: nonNeg(input.costPerCase),
    currentMinutes: nonNeg(input.currentMinutes),
    targetMinutes: Math.min(nonNeg(input.targetMinutes), nonNeg(input.currentMinutes)),
    eligiblePct: clampPct(nonNeg(input.eligiblePct)),
    currentErrorPct: clampPct(nonNeg(input.currentErrorPct)),
    targetErrorPct: Math.min(clampPct(nonNeg(input.targetErrorPct)), clampPct(nonNeg(input.currentErrorPct))),
    integrationCost: nonNeg(input.integrationCost),
    monthlyOpCost: nonNeg(input.monthlyOpCost),
    monthlyLicenseCost: nonNeg(input.monthlyLicenseCost),
  };
}

export function computeScenario(raw: CalculatorInput, scenario: ScenarioName, factor: number): ScenarioResult {
  const i = sanitizeInput(raw);
  const f = Math.min(1, Math.max(0, Number.isFinite(factor) ? factor : 0));
  const eligibleCases = i.monthlyCases * (i.eligiblePct / 100);
  const minutesSavedPerCase = (i.currentMinutes - i.targetMinutes) * f;
  const hoursFreedMonthly = (eligibleCases * minutesSavedPerCase) / 60;
  // Supuesto: el coste por caso es proporcional al tiempo de atención.
  const timeReductionFraction = i.currentMinutes > 0 ? minutesSavedPerCase / i.currentMinutes : 0;
  const costReductionPerCase = i.costPerCase * timeReductionFraction;
  const operationalSavingMonthly = eligibleCases * costReductionPerCase;
  // Supuesto: cada error evitado ahorra un reproceso valorado en el coste por caso.
  const errorDelta = ((i.currentErrorPct - i.targetErrorPct) / 100) * f;
  const reworkAvoidedMonthly = eligibleCases * errorDelta * i.costPerCase;
  const grossBenefitMonthly = operationalSavingMonthly + reworkAvoidedMonthly;
  const monthlyCost = i.monthlyOpCost + i.monthlyLicenseCost;
  const netBenefitMonthly = grossBenefitMonthly - monthlyCost;
  const firstYearCost = i.integrationCost + monthlyCost * 12;
  const firstYearBenefit = grossBenefitMonthly * 12;
  const roiFirstYear = firstYearCost > 0 ? (firstYearBenefit - firstYearCost) / firstYearCost : null;
  const paybackMonths = netBenefitMonthly > 0 ? i.integrationCost / netBenefitMonthly : null;

  return {
    scenario,
    factor: f,
    eligibleCases,
    minutesSavedPerCase,
    hoursFreedMonthly,
    costReductionPerCase,
    operationalSavingMonthly,
    reworkAvoidedMonthly,
    grossBenefitMonthly,
    monthlyCost,
    netBenefitMonthly,
    firstYearCost,
    firstYearBenefit,
    roiFirstYear,
    paybackMonths,
  };
}

export function computeAllScenarios(
  input: CalculatorInput,
  factors: Readonly<Record<ScenarioName, number>> = DEFAULT_SCENARIO_FACTORS,
): readonly ScenarioResult[] {
  return (Object.keys(factors) as ScenarioName[]).map((name) => computeScenario(input, name, factors[name]));
}

/** Valores de ejemplo hipotéticos. No son datos de Openbank. */
export const EXAMPLE_INPUT: CalculatorInput = {
  monthlyCases: 10000,
  costPerCase: 100,
  currentMinutes: 30,
  targetMinutes: 18,
  eligiblePct: 40,
  currentErrorPct: 8,
  targetErrorPct: 5,
  integrationCost: 1000000,
  monthlyOpCost: 50000,
  monthlyLicenseCost: 50000,
};

export const EMPTY_INPUT: CalculatorInput = {
  monthlyCases: 0,
  costPerCase: 0,
  currentMinutes: 0,
  targetMinutes: 0,
  eligiblePct: 0,
  currentErrorPct: 0,
  targetErrorPct: 0,
  integrationCost: 0,
  monthlyOpCost: 0,
  monthlyLicenseCost: 0,
};
