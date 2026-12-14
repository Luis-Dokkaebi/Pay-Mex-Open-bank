"use client";

import { useCallback, useState } from "react";
import { STARTUPS } from "@/data/startups";
import { STARTUP_STATUSES, type StartupStatus } from "@/data/types";
import { useSessionState } from "@/lib/useSessionState";
import { Modal } from "./Modal";
import { StartupDetail } from "./StartupDetail";
import { Section } from "./ui";

type StatusMap = Readonly<Record<string, StartupStatus>>;
const EMPTY_STATUS: StatusMap = {};

export function Ecosystem() {
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const [statuses, setStatuses] = useSessionState<StatusMap>("status", EMPTY_STATUS);
  const close = useCallback(() => setOpenSlug(null), []);
  const open = STARTUPS.find((s) => s.slug === openSlug);

  return (
    <Section
      id="ecosistema"
      eyebrow="Pantalla 2 · El ecosistema"
      title="13 startups, una arquitectura compartida"
      lead="Cada unidad resuelve un problema delimitado y reutiliza las mismas capas de datos, inteligencia, control y auditoría. Openbank puede probar una, varias o ninguna."
    >
      <p className="note warn" style={{ marginBottom: 16 }}>
        Los problemas son hipótesis de oportunidad por validar con Openbank. El estado de cada startup es editable y
        parte de “Concepto” hasta que Paymex aporte evidencia. Los cambios se guardan solo en esta sesión del navegador.
      </p>
      <div className="grid g3">
        {STARTUPS.map((s) => {
          const status = statuses[s.slug] ?? "Concepto";
          return (
            <article className="card startup-card" key={s.slug} aria-labelledby={`card-${s.slug}`}>
              <div className="meta">
                <span className="num">{String(s.id).padStart(2, "0")}</span>
                <label className="small" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span className="sr-only">Estado de {s.name}</span>
                  <select
                    value={status}
                    onChange={(e) => setStatuses({ ...statuses, [s.slug]: e.target.value as StartupStatus })}
                  >
                    {STARTUP_STATUSES.map((st) => (
                      <option key={st}>{st}</option>
                    ))}
                  </select>
                </label>
              </div>
              <h3 id={`card-${s.slug}`}>{s.name}</h3>
              <div className="grow">
                <p className="small muted" style={{ marginBottom: 6 }}>
                  <strong>Aborda:</strong> {s.theme}
                </p>
                <p className="small" style={{ margin: 0 }}>
                  <strong>Resultado esperado:</strong> {s.expectedResult}
                </p>
              </div>
              <button type="button" className="btn btn-ghost" onClick={() => setOpenSlug(s.slug)}>
                Ver solución
              </button>
            </article>
          );
        })}
      </div>
      {open ? (
        <Modal labelledBy={`detail-${open.slug}`} onClose={close}>
          <StartupDetail s={open} />
        </Modal>
      ) : null}
    </Section>
  );
}
