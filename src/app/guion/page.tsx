import type { Metadata } from "next";
import { CEO_SCRIPT } from "@/data/knowledge";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Guion para CEO · Pay-Mex-Open-bank" };

export default function Guion() {
  return (
    <>
      <PageHead eyebrow="Entregable H" title="Guion de presentación (7–10 minutos)" lead="Seguro, directo, respetuoso y sin exageraciones." />
      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <ol className="grid" style={{ listStyle: "none", padding: 0 }}>
          {CEO_SCRIPT.map((b, i) => (
            <li className="card" key={b.title}>
              <div className="num">
                {i + 1} · MINUTO {b.minute}
              </div>
              <h3>{b.title}</h3>
              <p style={{ margin: 0 }}>{b.text}</p>
            </li>
          ))}
        </ol>
        <div className="card" style={{ marginTop: 16 }}>
          <h3>Apoyos visuales sugeridos</h3>
          <ul>
            <li>Portada y tesis → pantalla 1 y principios.</li>
            <li>Propuesta → ecosistema de 13 tarjetas.</li>
            <li>Diferenciación → mapa de arquitectura y red de agentes.</li>
            <li>Ejemplos → caso de uso interactivo (simulación).</li>
            <li>Riesgo → seguridad y gobernanza.</li>
            <li>Piloto → planificador de piloto y roadmap.</li>
          </ul>
        </div>
      </div>
    </>
  );
}
