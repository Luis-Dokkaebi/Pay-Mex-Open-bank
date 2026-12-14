export type NavLink = { readonly href: string; readonly label: string };

export const MAIN_NAV: readonly NavLink[] = [
  { href: "/resumen", label: "Resumen" },
  { href: "/#ecosistema", label: "Ecosistema" },
  { href: "/#arquitectura", label: "Arquitectura" },
  { href: "/#agentes", label: "Agentes" },
  { href: "/#gobernanza", label: "Gobernanza" },
  { href: "/#piloto", label: "Piloto" },
  { href: "/priorizacion", label: "Priorización" },
  { href: "/modelo", label: "Modelo económico" },
];

export const DOC_NAV: readonly NavLink[] = [
  { href: "/resumen", label: "A · Resumen ejecutivo" },
  { href: "/propuesta", label: "B · Propuesta completa (13 startups)" },
  { href: "/#ecosistema", label: "C · Plataforma de demostración" },
  { href: "/#arquitectura", label: "D · Diagrama de arquitectura" },
  { href: "/priorizacion", label: "E · Matriz de priorización" },
  { href: "/#piloto", label: "F · Plan de piloto" },
  { href: "/modelo", label: "G · Modelo económico" },
  { href: "/guion", label: "H · Guion para CEO" },
  { href: "/anexo", label: "I · Anexo técnico y regulatorio" },
  { href: "/evidencias", label: "J · Evidencias pendientes" },
  { href: "/preguntas", label: "Preguntas difíciles" },
];
