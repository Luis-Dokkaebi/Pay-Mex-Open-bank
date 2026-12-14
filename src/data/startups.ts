import { STARTUPS_A } from "./startups-a";
import { STARTUPS_B } from "./startups-b";
import type { Startup } from "./types";

export const STARTUPS: readonly Startup[] = [...STARTUPS_A, ...STARTUPS_B];

export function findStartup(slug: string): Startup | undefined {
  return STARTUPS.find((s) => s.slug === slug);
}

/** Candidatos iniciales para conversar (no diagnóstico). */
export const PILOT_CANDIDATES: readonly { slug: string; why: string }[] = [
  {
    slug: "recursedesk-ai",
    why: "Puede demostrar valor en clasificación, búsqueda de evidencia, preparación de respuestas y seguimiento sin intervenir el core bancario.",
  },
  {
    slug: "hyperledger-root",
    why: "Puede demostrar trazabilidad y conciliación en un proceso delimitado, siempre que Openbank identifique una fuente de eventos y un caso autorizado.",
  },
  {
    slug: "auditroot-sentinel",
    why: "Puede generar valor transversal al organizar evidencia, reglas, versiones y decisiones para equipos de control y auditoría.",
  },
];
