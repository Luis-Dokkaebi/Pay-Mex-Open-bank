import type { Metadata } from "next";
import { PrioritizationMatrix } from "@/components/PrioritizationMatrix";
import { PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Matriz de priorización · Pay-Mex-Open-bank" };

export default function Priorizacion() {
  return (
    <>
      <PageHead
        eyebrow="Entregable E"
        title="Matriz de priorización con pesos editables"
        lead="Ocho criterios para decidir qué probar primero. El orden se recalcula al instante; las tres primeras filas se resaltan."
      />
      <div className="container" style={{ padding: "32px 20px 64px" }}>
        <PrioritizationMatrix />
      </div>
    </>
  );
}
