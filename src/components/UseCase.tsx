"use client";

import { useState } from "react";
import { Section } from "./ui";

type Step = { title: string; module: string; text: string; log: readonly string[] };

const STEPS: readonly Step[] = [
  { title: "Cliente reporta transferencia no identificada", module: "Canal de atención", text: "Un cliente ficticio indica que no reconoce un abono recibido. Identidad verificada por el canal existente.", log: ["caso SIM-0001 creado (ficticio)", "identidad: verificada por canal (simulado)"] },
  { title: "Clasificación de la consulta", module: "RecurseDesk AI", text: "El clasificador semántico etiqueta el caso como “movimiento no reconocido · abono” y recupera el procedimiento aplicable.", log: ["categoría=movimiento_no_reconocido confianza=0.91 (sintético)", "procedimiento PROC-DEMO-12 citado"] },
  { title: "Correlación de eventos", module: "HyperLedger Root", text: "Se correlacionan eventos sintéticos por identificador de correlación. No se consulta SPEI real ni se modifica ningún estado.", log: ["3 eventos sintéticos vinculados", "estado según fuente oficial simulada: LIQUIDADO", "sin duplicados detectados"] },
  { title: "Organización de evidencia", module: "AuditRoot Sentinel", text: "El expediente reúne eventos, regla aplicada, versión de modelo y fuentes citadas.", log: ["expediente EXP-SIM-0001 sellado (demo)", "evidencia: 5/5 elementos"] },
  { title: "Preparación de explicación", module: "Redactor + verificador", text: "Se redacta un borrador de respuesta con citas. El verificador independiente confirma consistencia.", log: ["borrador listo", "verificador: consistente", "política: requiere aprobación humana"] },
  { title: "Validación por responsable autorizado", module: "Responsable de Openbank (simulado)", text: "Una persona autorizada revisa y aprueba o corrige el borrador. Ningún agente envía mensajes por su cuenta.", log: ["pendiente de aprobación humana"] },
  { title: "Cierre tras confirmación del sistema", module: "Sistema responsable (simulado)", text: "El caso se cierra solo después de recibir confirmación del sistema correspondiente. No se modifica ningún saldo ni se envía ninguna transferencia.", log: ["pendiente de confirmación del sistema"] },
];

export function UseCase() {
  const [idx, setIdx] = useState(0);
  const [approved, setApproved] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const step = STEPS[idx];
  const blocked = (idx === 5 && !approved) || idx === 6;

  const reset = () => {
    setIdx(0);
    setApproved(false);
    setConfirmed(false);
  };

  return (
    <Section
      id="caso"
      eyebrow="Pantalla 6 · Caso de uso interactivo"
      title="Simulación: una transferencia no identificada"
      lead="Recorrido ficticio con datos sintéticos que muestra cómo tres startups colaboran con control humano."
    >
      <p className="note warn" style={{ marginBottom: 16 }}>
        SIMULACIÓN. No se consulta ningún sistema real, no se modifica ningún saldo y no se envía ninguna transferencia.
      </p>
      <div className="stepper">
        <ol className="step-list" aria-label="Pasos del caso">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-current={i === idx ? "step" : undefined}
                className={i < idx ? "done" : undefined}
                disabled={i > idx}
                onClick={() => setIdx(i)}
              >
                {i + 1}. {s.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="card" aria-live="polite">
          <span className="badge teal">{step.module}</span>
          <h3 style={{ marginTop: 10 }}>
            Paso {idx + 1} de {STEPS.length}: {step.title}
          </h3>
          <p>{step.text}</p>
          <div className="log" role="log">
            {step.log.map((l) => (
              <div key={l}>› {l}</div>
            ))}
            {idx === 5 && approved ? <div className="ok">› aprobado por responsable (simulado)</div> : null}
            {idx === 6 && confirmed ? <div className="ok">› confirmación recibida (simulada) · caso cerrado</div> : null}
            {idx === 6 && !confirmed ? <div className="warn">› el caso NO puede cerrarse sin confirmación</div> : null}
          </div>
          <div className="btn-row" style={{ marginTop: 14 }}>
            <button type="button" className="btn btn-ghost" onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0}>
              Anterior
            </button>
            {idx === 5 ? (
              <button type="button" className="btn btn-teal" onClick={() => setApproved(true)} disabled={approved}>
                Validar respuesta (simulado)
              </button>
            ) : null}
            {idx === 6 ? (
              <button type="button" className="btn btn-teal" onClick={() => setConfirmed(true)} disabled={confirmed}>
                Registrar confirmación del sistema (simulado)
              </button>
            ) : null}
            {idx < STEPS.length - 1 ? (
              <button type="button" className="btn btn-primary" onClick={() => setIdx(idx + 1)} disabled={blocked}>
                Siguiente
              </button>
            ) : (
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Reiniciar simulación
              </button>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}
