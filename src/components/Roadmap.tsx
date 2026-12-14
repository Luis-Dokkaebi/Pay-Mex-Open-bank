import { PILOT_PHASES } from "@/data/governance";
import { List, Section } from "./ui";

export function Roadmap() {
  return (
    <Section
      id="roadmap"
      alt
      eyebrow="Pantalla 9 · Roadmap"
      title="Diagnóstico → Datos sintéticos → Piloto controlado → Escalamiento"
      lead="Duraciones orientativas. Cada fase tiene criterios de salida: se puede ajustar o cerrar sin obligación de escalar."
    >
      <ol className="roadmap" style={{ listStyle: "none", padding: 0 }}>
        {PILOT_PHASES.map((p) => (
          <li className="card" key={p.phase}>
            <div className="num">{p.phase.toUpperCase()}</div>
            <h3>{p.title}</h3>
            <p className="small muted">{p.duration}</p>
            <List items={p.items} />
          </li>
        ))}
      </ol>
    </Section>
  );
}
