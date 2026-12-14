import { buildDemoSnapshot } from "@/lib/demo-data";
import { DemoBadge, Section } from "./ui";

export function ControlCenter() {
  const snap = buildDemoSnapshot();
  const max = Math.max(...snap.alertsByDay);
  const maxLat = Math.max(...snap.latency.map((l) => l.ms));

  return (
    <Section
      id="control"
      alt
      eyebrow="Pantalla 5 · Centro de control"
      title="Así se vería el tablero de un piloto"
      lead="Indicadores generados de forma sintética y determinista. No representan operaciones, clientes ni métricas de Openbank."
    >
      <p className="note warn" style={{ marginBottom: 16 }}>
        Datos de demostración: ninguna fuente real está conectada.
      </p>
      <div className="grid g3">
        {snap.metrics.map((m) => (
          <div className="card metric" key={m.id}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span className="label">{m.label}</span>
              <DemoBadge />
            </div>
            <div className="value">{m.value}</div>
            <span className="small muted">{m.note}</span>
          </div>
        ))}
      </div>
      <div className="grid g2" style={{ marginTop: 16 }}>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <h3>Latencia p50 / p95 / p99</h3>
            <DemoBadge />
          </div>
          {snap.latency.map((l) => (
            <div key={l.label} style={{ display: "grid", gridTemplateColumns: "48px 1fr 70px", alignItems: "center", gap: 10, margin: "10px 0" }}>
              <strong>{l.label}</strong>
              <div style={{ background: "#eef3fb", borderRadius: 6, height: 14 }}>
                <div style={{ width: `${(l.ms / maxLat) * 100}%`, height: "100%", borderRadius: 6, background: "var(--navy-2)" }} />
              </div>
              <span className="small">{l.ms.toFixed(0)} ms</span>
            </div>
          ))}
          <p className="small muted" style={{ margin: 0 }}>
            Distribución log-normal sintética (5,000 muestras). Una medición real requiere entorno, carga y condiciones
            documentadas.
          </p>
        </div>
        <div className="card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
            <h3>Alertas clasificadas por día (14 días)</h3>
            <DemoBadge />
          </div>
          <div className="bars" role="img" aria-label="Gráfico de barras sintético de alertas por día">
            {snap.alertsByDay.map((v, i) => (
              <div key={i} style={{ height: `${(v / max) * 100}%` }} title={`Día ${i + 1}: ${v}`} />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
