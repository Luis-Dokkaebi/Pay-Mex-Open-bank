import type { Startup } from "@/data/types";
import { HypBadge, List } from "./ui";

export function StartupDetail({ s }: { s: Startup }) {
  return (
    <div>
      <div className="num">STARTUP {String(s.id).padStart(2, "0")}</div>
      <h2 id={`detail-${s.slug}`} style={{ marginBottom: 4 }}>
        {s.name}
      </h2>
      <p className="muted">{s.theme}</p>
      <div className="grid g2" style={{ marginTop: 16 }}>
        <div>
          <h3>
            Oportunidad <HypBadge />
          </h3>
          <p>{s.hypothesis}</p>
          <h3>Beneficiarios</h3>
          <p>{s.beneficiaries}</p>
          <h3>Propuesta de valor</h3>
          <p>{s.valueProposition}</p>
        </div>
        <div>
          <h3>Flujo de funcionamiento</h3>
          <ol className="steps">
            {s.flow.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </div>
        <div>
          <h3>Arquitectura</h3>
          <List items={s.architecture} />
        </div>
        <div>
          <h3>Datos mínimos requeridos</h3>
          <List items={s.minimumData} />
          <h3 style={{ marginTop: 12 }}>Integraciones potenciales</h3>
          <List items={s.integrations} />
        </div>
        <div>
          <h3>Riesgos y controles</h3>
          <List items={s.controls} />
          <p className="rule" style={{ marginTop: 10 }}>
            Regla: {s.rule}
          </p>
        </div>
        <div>
          <h3>KPIs de piloto</h3>
          <List items={s.kpis} />
          <h3 style={{ marginTop: 12 }}>Alcance MVP (8–12 semanas, si el diagnóstico confirma viabilidad)</h3>
          <List items={s.mvpScope} />
        </div>
      </div>
    </div>
  );
}
