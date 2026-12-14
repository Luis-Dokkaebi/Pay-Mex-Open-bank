import { DATA_ACCESS_PHASES, SECURITY_CONTROLS } from "@/data/governance";
import { Section } from "./ui";

export function Governance() {
  return (
    <Section
      id="gobernanza"
      alt
      eyebrow="Pantalla 7 · Seguridad y gobernanza"
      title="Controles desde el diseño"
      lead="Ningún agente modifica saldos, libros contables, límites de crédito, datos maestros ni decisiones reguladas. Toda acción sensible requiere control explícito, autorización, registro y reversión."
    >
      <div className="grid g4">
        {SECURITY_CONTROLS.map((c) => (
          <div className="card" key={c.title}>
            <h3>{c.title}</h3>
            <p className="small muted" style={{ margin: 0 }}>
              {c.text}
            </p>
          </div>
        ))}
      </div>
      <h3 style={{ marginTop: 32 }}>Acceso a datos por fases</h3>
      <div className="grid g4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))" }}>
        {DATA_ACCESS_PHASES.map((p) => (
          <div className="card" key={p.code}>
            <div className="num">FASE {p.code}</div>
            <strong>{p.title}</strong>
            <p className="small muted" style={{ margin: "6px 0 0" }}>
              {p.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
