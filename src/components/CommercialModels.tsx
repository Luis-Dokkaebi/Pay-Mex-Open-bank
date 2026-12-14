"use client";

import { useSessionState } from "@/lib/useSessionState";

const MODELS: readonly { title: string; text: string }[] = [
  { title: "1 · Piloto pagado", text: "Openbank paga un alcance acotado, entregables y criterios de aceptación." },
  { title: "2 · Licencia SaaS / Enterprise", text: "Cuota por módulo, volumen, usuarios, eventos o capacidad, según el servicio." },
  { title: "3 · Implementación + mantenimiento", text: "Pago por integración, despliegue, soporte y evolución." },
  { title: "4 · Contrato por resultados", text: "Solo con métrica atribuible, auditable y acordada; grupo de control para no atribuir a Paymex efectos de otros factores." },
  { title: "5 · Alianza de desarrollo", text: "Construcción conjunta con acuerdos de PI, datos, soporte, responsabilidades y derechos de comercialización." },
];

const PRICE_FIELDS: readonly string[] = [
  "Coste del diagnóstico",
  "Coste del piloto",
  "Licencia",
  "Integración",
  "Soporte",
  "Niveles de servicio (SLA)",
  "Variable por resultados (si aplica)",
];

type PriceForm = Readonly<Record<string, string>>;
const EMPTY: PriceForm = {};

export function CommercialModels() {
  const [prices, setPrices] = useSessionState<PriceForm>("prices", EMPTY);
  return (
    <div>
      <div className="grid g3">
        {MODELS.map((m) => (
          <div className="card" key={m.title}>
            <h3>{m.title}</h3>
            <p className="small muted" style={{ margin: 0 }}>
              {m.text}
            </p>
          </div>
        ))}
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Condiciones económicas (campos editables, sin precios inventados)</h3>
        <div className="field-grid">
          {PRICE_FIELDS.map((f) => (
            <label key={f}>
              {f}
              <input
                type="text"
                maxLength={120}
                placeholder="Por definir tras diagnóstico"
                value={prices[f] ?? ""}
                onChange={(e) => setPrices({ ...prices, [f]: e.target.value.slice(0, 120) })}
              />
            </label>
          ))}
        </div>
        <p className="small muted" style={{ marginTop: 10, marginBottom: 0 }}>
          Guardado solo en esta sesión del navegador.
        </p>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <h3>Datos y propiedad intelectual</h3>
        <ul>
          <li>Openbank conserva la propiedad y el control de sus datos.</li>
          <li>La propiedad intelectual preexistente de cada parte debe identificarse.</li>
          <li>Los desarrollos nuevos requieren contrato específico.</li>
          <li>No se reutilizan datos de Openbank para otros clientes.</li>
          <li>Los modelos entrenados con datos del banco requieren autorización y reglas contractuales explícitas.</li>
        </ul>
      </div>
    </div>
  );
}
