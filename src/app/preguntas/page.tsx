import type { Metadata } from "next";
import { HARD_QUESTIONS } from "@/data/knowledge";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Preguntas difíciles · Pay-Mex-Open-bank" };

export default function Preguntas() {
  return (
    <>
      <PageHead
        eyebrow="Anticipación"
        title="20 preguntas difíciles y respuestas honestas"
        lead="Donde la respuesta requiere evidencia que aún no existe, se indica qué documento debe preparar Paymex."
      />
      <div className="container" style={{ padding: "32px 20px 64px", display: "grid", gap: 12 }}>
        {HARD_QUESTIONS.map((q, i) => (
          <details className="card" key={q.q}>
            <summary style={{ cursor: "pointer", fontWeight: 700, color: "var(--navy)" }}>
              {i + 1}. {q.q}
            </summary>
            <p style={{ marginTop: 10 }}>{q.a}</p>
            {q.evidence ? (
              <>
                <span className="badge demo">Evidencia pendiente</span>
                <ul style={{ marginTop: 8 }}>
                  {q.evidence.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </>
            ) : null}
          </details>
        ))}
      </div>
    </>
  );
}
