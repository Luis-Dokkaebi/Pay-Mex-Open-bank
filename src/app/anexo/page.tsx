import type { Metadata } from "next";
import { ARCH_LAYERS, ORCHESTRATION_STEPS } from "@/data/architecture";
import { RACI, REGULATORY_MATRIX } from "@/data/governance";
import { MATH_METHODS } from "@/data/knowledge";
import { List, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Anexo técnico · Pay-Mex-Open-bank" };

const STACK: readonly string[] = [
  "Rust: servicios donde seguridad de memoria, concurrencia y rendimiento sean relevantes. Garantiza seguridad de memoria en código seguro; no elimina errores lógicos, de configuración, de dependencias ni de infraestructura.",
  "C++: solo donde benchmarks demuestren una ventaja justificada.",
  "Python: investigación, prototipos, ciencia de datos y experimentación.",
  "ROOT (ecosistema CERN): análisis estadístico, histogramas, ajustes y exploración de distribuciones. No es motor transaccional, base de datos ni sustituto de Kafka o streaming.",
  "Mensajería y eventos: colas con idempotencia, backpressure y reintentos controlados.",
  "Persistencia transaccional en sistemas adecuados; APIs versionadas con contratos claros.",
];

const TESTING: readonly string[] = [
  "Pruebas unitarias, de integración y E2E",
  "Pruebas basadas en propiedades para cálculos financieros",
  "Pruebas de carga con percentiles p50/p95/p99/p99.9 y condiciones documentadas",
  "Caos controlado solo en entornos autorizados",
  "SAST, DAST, SBOM y escaneo de dependencias",
  "Red team de agentes: prompt injection y exfiltración",
  "Pentest independiente antes de cualquier fase con datos reales",
];

const OBSERVABILITY: readonly string[] = [
  "Trazas distribuidas con identificadores de correlación",
  "Métricas de latencia, error, saturación y colas",
  "Monitoreo de deriva de modelos y calidad de datos",
  "Alertas con runbooks y responsables",
  "Registro de auditoría resistente a alteraciones",
];

export default function Anexo() {
  return (
    <>
      <PageHead
        eyebrow="Entregable I"
        title="Anexo técnico, matemático y regulatorio"
        lead="Seguridad, arquitectura, stack, pruebas, observabilidad y gobernanza, para CTO, CISO, CRO, COO, auditoría y cumplimiento."
      />
      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <h2>Arquitectura transversal</h2>
        <div className="grid g3">
          {ARCH_LAYERS.map((l) => (
            <div className="card" key={l.id}>
              <h3>{l.title}</h3>
              <List items={l.items} />
            </div>
          ))}
        </div>
        <h2 style={{ marginTop: 40 }}>Patrón de orquestación</h2>
        <ol className="steps card">
          {ORCHESTRATION_STEPS.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <h2 style={{ marginTop: 40 }}>Stack</h2>
        <div className="card">
          <List items={STACK} />
        </div>
        <div className="grid g2" style={{ marginTop: 16 }}>
          <div className="card">
            <h3>Pruebas</h3>
            <List items={TESTING} />
          </div>
          <div className="card">
            <h3>Observabilidad</h3>
            <List items={OBSERVABILITY} />
          </div>
        </div>
        <h2 style={{ marginTop: 40 }}>Marco matemático</h2>
        <p className="muted">Ningún teorema garantiza rentabilidad, elimina el fraude ni hace infalible un modelo.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Método</th>
                <th scope="col">Pregunta que responde</th>
                <th scope="col">Datos</th>
                <th scope="col">Decisión que apoya</th>
                <th scope="col">Validación</th>
                <th scope="col">Limitaciones</th>
              </tr>
            </thead>
            <tbody>
              {MATH_METHODS.map((m) => (
                <tr key={m.name}>
                  <td>
                    <strong>{m.name}</strong>
                  </td>
                  <td>{m.question}</td>
                  <td>{m.data}</td>
                  <td>{m.decision}</td>
                  <td>{m.validation}</td>
                  <td className="muted">{m.limits}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ marginTop: 40 }}>Matriz de revisión legal y de cumplimiento</h2>
        <p className="note warn">
          No es un dictamen jurídico ni declara cumplimiento automático. Openbank debe validarla con sus áreas
          especializadas.
        </p>
        <div className="table-wrap" style={{ marginTop: 12 }}>
          <table>
            <thead>
              <tr>
                <th scope="col">Ámbito</th>
                <th scope="col">Módulos</th>
                <th scope="col">Responsable de validar (Openbank)</th>
              </tr>
            </thead>
            <tbody>
              {REGULATORY_MATRIX.map((r) => (
                <tr key={r.area}>
                  <td>{r.area}</td>
                  <td>{r.scope}</td>
                  <td>{r.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2 style={{ marginTop: 40 }}>RACI del piloto (propuesta)</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Actividad</th>
                <th scope="col">Openbank</th>
                <th scope="col">Paymex</th>
              </tr>
            </thead>
            <tbody>
              {RACI.map((r) => (
                <tr key={r.activity}>
                  <td>{r.activity}</td>
                  <td>{r.openbank}</td>
                  <td>{r.paymex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="small muted" style={{ marginTop: 8 }}>
          R = responsable de ejecutar · A = aprueba · C = consultado · I = informado.
        </p>
      </div>
    </>
  );
}
