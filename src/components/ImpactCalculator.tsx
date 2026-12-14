"use client";

import {
  computeAllScenarios,
  DEFAULT_SCENARIO_FACTORS,
  EMPTY_INPUT,
  EXAMPLE_INPUT,
  type CalculatorInput,
  type ScenarioName,
} from "@/lib/calculator";
import { useSessionState } from "@/lib/useSessionState";

const FIELDS: readonly { key: keyof CalculatorInput; label: string; unit: string }[] = [
  { key: "monthlyCases", label: "Volumen mensual de casos", unit: "casos" },
  { key: "costPerCase", label: "Coste medio por caso", unit: "MXN" },
  { key: "currentMinutes", label: "Tiempo promedio actual", unit: "min" },
  { key: "targetMinutes", label: "Tiempo objetivo", unit: "min" },
  { key: "eligiblePct", label: "Casos elegibles", unit: "%" },
  { key: "currentErrorPct", label: "Tasa de error actual", unit: "%" },
  { key: "targetErrorPct", label: "Tasa de error objetivo", unit: "%" },
  { key: "integrationCost", label: "Coste de integración (único)", unit: "MXN" },
  { key: "monthlyOpCost", label: "Coste mensual de operación", unit: "MXN/mes" },
  { key: "monthlyLicenseCost", label: "Coste mensual de licencia", unit: "MXN/mes" },
];

const money = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });
const num = new Intl.NumberFormat("es-MX", { maximumFractionDigits: 1 });

export function ImpactCalculator() {
  const [input, setInput] = useSessionState<CalculatorInput>("calc", EXAMPLE_INPUT);
  const [factors, setFactors] = useSessionState<Readonly<Record<ScenarioName, number>>>("factors", DEFAULT_SCENARIO_FACTORS);
  const results = computeAllScenarios(input, factors);

  const rows: { label: string; get: (r: (typeof results)[number]) => string }[] = [
    { label: "Casos elegibles / mes", get: (r) => num.format(r.eligibleCases) },
    { label: "Minutos ahorrados por caso", get: (r) => num.format(r.minutesSavedPerCase) },
    { label: "Horas liberadas / mes", get: (r) => num.format(r.hoursFreedMonthly) },
    { label: "Ahorro operativo / mes", get: (r) => money.format(r.operationalSavingMonthly) },
    { label: "Reprocesos evitados / mes", get: (r) => money.format(r.reworkAvoidedMonthly) },
    { label: "Beneficio bruto / mes", get: (r) => money.format(r.grossBenefitMonthly) },
    { label: "Coste recurrente / mes", get: (r) => money.format(r.monthlyCost) },
    { label: "Beneficio neto / mes", get: (r) => money.format(r.netBenefitMonthly) },
    { label: "ROI estimado (año 1)", get: (r) => (r.roiFirstYear === null ? "Indefinido" : `${num.format(r.roiFirstYear * 100)}%`) },
    { label: "Periodo de recuperación", get: (r) => (r.paybackMonths === null ? "No se recupera" : `${num.format(r.paybackMonths)} meses`) },
  ];

  return (
    <div>
      <p className="note warn">
        Simulación, no promesa. Los valores precargados son un ejemplo hipotético: no son cifras de Openbank. No se
        monetiza reducción de fraude ni pérdidas evitadas sin metodología y datos aprobados.
      </p>
      <div className="grid g2" style={{ marginTop: 20, alignItems: "start" }}>
        <div className="card">
          <h3>Supuestos editables</h3>
          <div className="field-grid">
            {FIELDS.map((f) => (
              <label key={f.key}>
                {f.label} ({f.unit})
                <input
                  type="number"
                  min={0}
                  step="any"
                  value={input[f.key]}
                  onChange={(e) => setInput({ ...input, [f.key]: Number(e.target.value) })}
                />
              </label>
            ))}
          </div>
          <h3 style={{ marginTop: 18 }}>Fracción de la mejora alcanzada por escenario (0–1)</h3>
          <div className="field-grid">
            {(Object.keys(factors) as ScenarioName[]).map((k) => (
              <label key={k}>
                {k}
                <input
                  type="number"
                  min={0}
                  max={1}
                  step={0.05}
                  value={factors[k]}
                  onChange={(e) => setFactors({ ...factors, [k]: Math.min(1, Math.max(0, Number(e.target.value))) })}
                />
              </label>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-ghost" onClick={() => setInput(EXAMPLE_INPUT)}>
              Cargar ejemplo hipotético
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => setInput(EMPTY_INPUT)}>
              Vaciar
            </button>
          </div>
        </div>
        <div>
          <div className="table-wrap">
            <table>
              <caption className="sr-only">Resultados por escenario</caption>
              <thead>
                <tr>
                  <th scope="col">Indicador</th>
                  {results.map((r) => (
                    <th scope="col" key={r.scenario}>
                      {r.scenario}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td>{row.label}</td>
                    {results.map((r) => (
                      <td key={r.scenario}>{row.get(r)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="card" style={{ marginTop: 16 }}>
            <h3>Fórmulas y supuestos</h3>
            <ul className="small">
              <li>Casos elegibles = volumen × % elegible.</li>
              <li>Minutos ahorrados = (tiempo actual − tiempo objetivo) × fracción del escenario.</li>
              <li>Horas liberadas = casos elegibles × minutos ahorrados / 60.</li>
              <li>Reducción de coste por caso = coste por caso × minutos ahorrados / tiempo actual (supuesto: coste proporcional al tiempo).</li>
              <li>Ahorro operativo = casos elegibles × reducción de coste por caso.</li>
              <li>Reprocesos evitados = casos elegibles × (error actual − objetivo) × fracción × coste por caso.</li>
              <li>ROI = (beneficio 12 meses − coste año 1) / coste año 1; coste año 1 = integración + 12 × coste mensual.</li>
              <li>Recuperación = inversión inicial / beneficio neto mensual.</li>
            </ul>
            <p className="small muted" style={{ margin: 0 }}>
              Fuente de datos necesaria: línea base de Openbank (Fase 0). Validación: comparación contra grupo de control
              en el piloto.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
