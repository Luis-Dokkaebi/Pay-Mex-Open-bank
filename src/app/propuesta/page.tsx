import type { Metadata } from "next";
import { STARTUPS } from "@/data/startups";
import { StartupDetail } from "@/components/StartupDetail";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Propuesta completa · Pay-Mex-Open-bank" };

export default function Propuesta() {
  return (
    <>
      <PageHead
        eyebrow="Entregable B"
        title="Propuesta completa: las 13 startups"
        lead="Problema (hipótesis por validar), solución, arquitectura, datos, controles, KPIs y alcance de MVP de cada unidad."
      />
      <div className="container" style={{ padding: "24px 20px" }}>
        <nav className="toc" aria-label="Índice de startups">
          {STARTUPS.map((s) => (
            <a key={s.slug} className="chip" href={`#${s.slug}`}>
              {String(s.id).padStart(2, "0")} {s.name}
            </a>
          ))}
        </nav>
        {STARTUPS.map((s) => (
          <section key={s.slug} id={s.slug} className="card" style={{ marginTop: 24 }} aria-labelledby={`detail-${s.slug}`}>
            <StartupDetail s={s} />
          </section>
        ))}
      </div>
    </>
  );
}
