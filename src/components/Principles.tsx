import { PRINCIPLES } from "@/data/governance";
import { Section } from "./ui";

export function Principles() {
  return (
    <Section
      id="tesis"
      eyebrow="Tesis en 60 segundos"
      title="Una capa complementaria, no un sustituto del core"
      lead="Openbank ya compite en experiencia digital, confianza, velocidad de respuesta, seguridad y eficiencia. Paymex propone una capa modular de inteligencia semántica y automatización controlada para resolver problemas específicos sin exigir sustituir el core bancario."
    >
      <div className="grid g3">
        {PRINCIPLES.map((p, i) => (
          <div className="card" key={p.title}>
            <div className="num">{String.fromCharCode(65 + i)}</div>
            <h3>{p.title}</h3>
            <p className="muted" style={{ margin: 0 }}>
              {p.text}
            </p>
          </div>
        ))}
        <div className="card" style={{ background: "var(--navy)", color: "#fff" }}>
          <div className="num" style={{ color: "var(--teal-2)" }}>
            CÓMO EMPEZAR
          </div>
          <h3 style={{ color: "#fff" }}>Un problema. Una línea base. Un piloto.</h3>
          <p style={{ margin: 0, color: "#cfdbf0" }}>Escalar únicamente si la evidencia lo justifica.</p>
        </div>
      </div>
    </Section>
  );
}
