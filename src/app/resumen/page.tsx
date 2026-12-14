import type { Metadata } from "next";
import Link from "next/link";
import { PRINCIPLES } from "@/data/governance";
import { PILOT_CANDIDATES, STARTUPS, findStartup } from "@/data/startups";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Resumen ejecutivo · Pay-Mex-Open-bank" };

export default function Resumen() {
  return (
    <>
      <PageHead eyebrow="Entregable A" title="Resumen ejecutivo para el CEO" lead="Una página. Tres minutos." />
      <div className="container section prose" style={{ borderTop: 0 }}>
        <h2>La tesis</h2>
        <p>
          Paymex propone construir una <strong>capa de inteligencia, control y automatización</strong> para la banca
          digital: un ecosistema modular de 13 startups especializadas que puede ayudar a mejorar la experiencia del
          cliente, reducir fricción operativa, elevar la calidad de los datos, fortalecer controles y acelerar la
          resolución de incidencias.
        </p>
        <p className="quote">
          Paymex no busca reemplazar la banca de Openbank. Busca darle una nueva capa de inteligencia operativa,
          matemática y semántica.
        </p>
        <h2>Qué no es</h2>
        <ul>
          <li>No sustituye el core bancario ni sus sistemas de registro.</li>
          <li>No accede a sistemas ni datos sin autorización formal.</li>
          <li>No delega en agentes decisiones sobre saldos, libros, límites, datos maestros o decisiones reguladas.</li>
          <li>No afirma problemas de Openbank: todas las oportunidades son hipótesis por validar.</li>
        </ul>
        <h2>Cinco principios</h2>
        <ul>
          {PRINCIPLES.map((p) => (
            <li key={p.title}>
              <strong>{p.title}.</strong> {p.text}
            </li>
          ))}
        </ul>
        <h2>El ecosistema</h2>
        <p>{STARTUPS.map((s) => s.name).join(" · ")}.</p>
        <p className="small muted">
          Capacidades declaradas por Paymex: un núcleo de 137 matemáticos puros y aplicados (cifra declarada, pendiente
          de acreditación) y una arquitectura objetivo de hasta 1,137 agentes semánticos recursivos (no desplegados en
          producción).
        </p>
        <h2>Cómo empezar</h2>
        <p>Un solo problema, con línea base y piloto controlado. Candidatos iniciales para conversar:</p>
        <ul>
          {PILOT_CANDIDATES.map((c) => (
            <li key={c.slug}>
              <strong>{findStartup(c.slug)?.name}:</strong> {c.why}
            </li>
          ))}
        </ul>
        <p>
          Fases: Diagnóstico (2–4 sem) → Datos sintéticos (2–4 sem) → Piloto controlado (6–12 sem) → Decisión de
          escalamiento. Duraciones orientativas.
        </p>
        <h2>La petición</h2>
        <p className="quote">
          En lugar de pedirle a Openbank que apueste por 13 proyectos, proponemos que elija un problema concreto y nos
          permita demostrar, con evidencia, si Paymex puede resolverlo.
        </p>
        <div className="btn-row">
          <Link className="btn btn-primary" href="/#ecosistema">
            Ver las 13 startups
          </Link>
          <Link className="btn btn-ghost" href="/#piloto">
            Ver plan de piloto
          </Link>
        </div>
      </div>
    </>
  );
}
