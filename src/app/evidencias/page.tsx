import type { Metadata } from "next";
import { PENDING_EVIDENCE } from "@/data/knowledge";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Evidencias pendientes · Pay-Mex-Open-bank" };

export default function Evidencias() {
  return (
    <>
      <PageHead
        eyebrow="Entregable J"
        title="Lista de evidencias pendientes"
        lead="Lo que Paymex debe demostrar antes de presentar cualquier afirmación como capacidad existente."
      />
      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Evidencia</th>
                <th scope="col">Por qué</th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {PENDING_EVIDENCE.map((e, i) => (
                <tr key={e.item}>
                  <td>{i + 1}</td>
                  <td>{e.item}</td>
                  <td className="muted">{e.why}</td>
                  <td>
                    <span className="badge demo">Pendiente</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
