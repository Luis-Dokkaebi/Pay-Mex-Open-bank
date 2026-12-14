import Link from "next/link";
import { Isotype } from "./Logo";

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">Propuesta ejecutiva · Diciembre 2026</div>
          <h1 id="hero-title">
            Paymex <span className="x">×</span> Openbank
          </h1>
          <p className="sub">Una nueva capa de inteligencia para la banca digital.</p>
          <p className="lead">
            13 startups modulares. Una arquitectura compartida. Un modelo de implementación gradual, medible y
            gobernado.
          </p>
          <p className="quote">
            “Paymex no busca reemplazar la banca de Openbank. Busca darle una nueva capa de inteligencia operativa,
            matemática y semántica.”
          </p>
          <div className="btn-row">
            <Link className="btn btn-primary" href="/#ecosistema">
              Explorar las 13 startups
            </Link>
            <Link className="btn btn-ghost" href="/#arquitectura">
              Ver arquitectura
            </Link>
            <Link className="btn btn-teal" href="/#piloto">
              Proponer un piloto
            </Link>
            <Link className="btn btn-ghost" href="/#gobernanza">
              Ver modelo de gobernanza
            </Link>
          </div>
          <p className="note" style={{ marginTop: 20 }}>
            Propuesta conceptual sujeta a diagnóstico, validación técnica y aprobación de Openbank.
          </p>
        </div>
        <div className="hero-mark" aria-hidden="true">
          <div className="disc">
            <Isotype size={190} title="" />
          </div>
        </div>
      </div>
    </section>
  );
}
