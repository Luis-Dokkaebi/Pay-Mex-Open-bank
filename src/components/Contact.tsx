"use client";

import { useState } from "react";
import { useSessionState } from "@/lib/useSessionState";
import { Section } from "./ui";

type ContactForm = { name: string; role: string; org: string; problem: string };
const EMPTY: ContactForm = { name: "", role: "", org: "", problem: "" };
const LIMITS: Readonly<Record<keyof ContactForm, number>> = { name: 80, role: 80, org: 80, problem: 600 };

export function Contact() {
  const [form, setForm] = useSessionState<ContactForm>("contact", EMPTY);
  const [msg, setMsg] = useState<string | null>(null);

  const set = (k: keyof ContactForm, v: string) => setForm({ ...form, [k]: v.slice(0, LIMITS[k]) });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.problem.trim().length < 10) {
      setMsg("Describe el problema candidato con al menos 10 caracteres.");
      return;
    }
    setMsg("Guardado solo en esta sesión del navegador. No se envió a nadie.");
  };

  return (
    <Section id="contacto" eyebrow="Pantalla 10 · Siguiente paso" title="Seleccionemos un problema, definamos una línea base y demostremos valor con un piloto controlado.">
      <div className="grid g2">
        <div>
          <p className="quote">
            “Paymex propone colaborar con Openbank para convertir problemas operativos concretos en oportunidades de
            inteligencia, automatización y confianza. Trece startups especializadas comparten una arquitectura común;
            cada una puede probarse de forma independiente, con datos autorizados, métricas verificables y gobernanza
            bancaria. Empecemos por un problema. Midamos el resultado. Escalemos únicamente si la evidencia lo
            justifica.”
          </p>
        </div>
        <form className="card" onSubmit={submit} noValidate>
          <h3>Ficha de siguiente paso (editable)</h3>
          <p className="small muted">Sin backend: nada se envía a Openbank ni a terceros.</p>
          <div className="field-grid">
            <label>
              Nombre del contacto
              <input value={form.name} maxLength={LIMITS.name} onChange={(e) => set("name", e.target.value)} placeholder="Por definir" />
            </label>
            <label>
              Cargo
              <input value={form.role} maxLength={LIMITS.role} onChange={(e) => set("role", e.target.value)} placeholder="Por definir" />
            </label>
            <label>
              Organización / área
              <input value={form.org} maxLength={LIMITS.org} onChange={(e) => set("org", e.target.value)} placeholder="Por definir" />
            </label>
          </div>
          <label style={{ marginTop: 12 }}>
            Problema candidato para el piloto
            <textarea value={form.problem} maxLength={LIMITS.problem} onChange={(e) => set("problem", e.target.value)} placeholder="Ej.: tiempo de resolución de consultas que requieren revisar varios sistemas" />
          </label>
          <div className="btn-row" style={{ marginTop: 12 }}>
            <button type="submit" className="btn btn-primary">
              Guardar en esta sesión
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => { setForm(EMPTY); setMsg(null); }}>
              Limpiar
            </button>
          </div>
          {msg ? (
            <p role="status" className="small" style={{ marginTop: 10, color: "var(--navy)" }}>
              {msg}
            </p>
          ) : null}
        </form>
      </div>
    </Section>
  );
}
