"use client";

import Link from "next/link";
import { useState } from "react";
import { PILOT_DELIVERABLES, PILOT_ROLES } from "@/data/governance";
import { PILOT_CANDIDATES, STARTUPS, findStartup } from "@/data/startups";
import { useSessionState } from "@/lib/useSessionState";
import { HypBadge, List, Section } from "./ui";

type PilotForm = Readonly<Record<string, string>>;
const EMPTY_FORM: PilotForm = {};
const MAX_LEN = 200;

export function PilotPlanner() {
  const [slug, setSlug] = useState<string>(PILOT_CANDIDATES[0].slug);
  const [form, setForm] = useSessionState<PilotForm>("pilot-roles", EMPTY_FORM);
  const [saved, setSaved] = useState(false);
  const s = findStartup(slug) ?? STARTUPS[0];

  const setField = (k: string, v: string) => {
    setSaved(false);
    setForm({ ...form, [k]: v.slice(0, MAX_LEN) });
  };

  return (
    <Section
      id="piloto"
      eyebrow="Pantalla 8 · Piloto"
      title="Elige un módulo y visualiza su piloto"
      lead="No proponemos las 13 startups a la vez. Proponemos un problema, una línea base y un piloto controlado."
    >
      <div className="grid g3" style={{ marginBottom: 20 }}>
        {PILOT_CANDIDATES.map((c, i) => {
          const st = findStartup(c.slug);
          return (
            <button
              type="button"
              key={c.slug}
              className="card"
              style={{ textAlign: "left", cursor: "pointer", font: "inherit", borderColor: slug === c.slug ? "var(--navy)" : undefined }}
              aria-pressed={slug === c.slug}
              onClick={() => setSlug(c.slug)}
            >
              <div className="num">CANDIDATO {String.fromCharCode(65 + i)}</div>
              <h3>{st?.name}</h3>
              <p className="small muted" style={{ margin: 0 }}>
                {c.why}
              </p>
            </button>
          );
        })}
      </div>
      <p className="note" style={{ marginBottom: 16 }}>
        Candidatos iniciales para conversar, no diagnóstico de Openbank. El diagnóstico puede cambiar la selección (ver{" "}
        <Link href="/priorizacion">matriz de priorización</Link>).
      </p>
      <label style={{ maxWidth: 420, marginBottom: 20 }}>
        Módulo del piloto
        <select value={slug} onChange={(e) => setSlug(e.target.value)}>
          {STARTUPS.map((x) => (
            <option key={x.slug} value={x.slug}>
              {String(x.id).padStart(2, "0")} · {x.name}
            </option>
          ))}
        </select>
      </label>
      <div className="grid g3">
        <div className="card">
          <h3>Objetivo</h3>
          <p>{s.valueProposition}</p>
          <HypBadge />
          <h3 style={{ marginTop: 14 }}>Duración orientativa</h3>
          <p style={{ margin: 0 }}>Fase 0: 2–4 sem · Fase 1: 2–4 sem · Fase 2: 6–12 sem (sujeto a alcance y aprobación)</p>
        </div>
        <div className="card">
          <h3>Datos necesarios</h3>
          <List items={s.minimumData} />
          <h3 style={{ marginTop: 14 }}>Sistemas a integrar</h3>
          <List items={s.pilotSystems} />
        </div>
        <div className="card">
          <h3>KPIs</h3>
          <List items={s.kpis} />
        </div>
        <div className="card">
          <h3>Riesgos y controles</h3>
          <List items={s.controls} />
          <p className="rule small" style={{ marginTop: 10 }}>
            {s.rule}
          </p>
        </div>
        <div className="card">
          <h3>Criterios de aceptación</h3>
          <List items={s.acceptanceCriteria} />
          <p className="small muted" style={{ marginTop: 10 }}>
            Umbrales exactos a acordar con Openbank en la Fase 0.
          </p>
        </div>
        <div className="card">
          <h3>Entregables</h3>
          <List items={PILOT_DELIVERABLES} />
        </div>
      </div>
      <form
        className="card"
        style={{ marginTop: 20 }}
        onSubmit={(e) => {
          e.preventDefault();
          setSaved(true);
        }}
        aria-describedby="pilot-form-note"
      >
        <h3>Responsables del piloto (campos editables)</h3>
        <p id="pilot-form-note" className="small muted">
          Este formulario no envía información a Openbank ni a terceros: no hay backend. Los datos se guardan solo en la
          sesión local de este navegador y se borran al cerrarla. No escribas datos personales sensibles.
        </p>
        <div className="field-grid">
          {PILOT_ROLES.map((r) => (
            <label key={r}>
              {r}
              <input
                type="text"
                maxLength={MAX_LEN}
                placeholder="Rol / área (por definir)"
                value={form[r] ?? ""}
                onChange={(e) => setField(r, e.target.value)}
              />
            </label>
          ))}
        </div>
        <div className="btn-row" style={{ marginTop: 14 }}>
          <button type="submit" className="btn btn-primary">
            Guardar en esta sesión
          </button>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              setForm(EMPTY_FORM);
              setSaved(false);
            }}
          >
            Limpiar
          </button>
          {saved ? (
            <span role="status" className="badge teal" style={{ alignSelf: "center" }}>
              Guardado localmente (no enviado)
            </span>
          ) : null}
        </div>
      </form>
    </Section>
  );
}
