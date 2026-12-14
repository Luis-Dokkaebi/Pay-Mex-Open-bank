import type { Metadata } from "next";
import { CommercialModels } from "@/components/CommercialModels";
import { ImpactCalculator } from "@/components/ImpactCalculator";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Modelo económico · Pay-Mex-Open-bank" };

export default function Modelo() {
  return (
    <>
      <PageHead
        eyebrow="Entregable G"
        title="Modelo comercial y calculadora de escenarios"
        lead="Alternativas de alianza, no condiciones impuestas. Sin precios ni ROI inventados: todo parte de supuestos visibles."
      />
      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <h2>Modelos de alianza</h2>
        <CommercialModels />
        <h2 style={{ marginTop: 48 }}>Calculadora de impacto</h2>
        <ImpactCalculator />
      </div>
    </>
  );
}
