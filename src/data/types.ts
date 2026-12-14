export type StartupStatus = "Concepto" | "Prototipo" | "En validación" | "Disponible";

export const STARTUP_STATUSES: readonly StartupStatus[] = [
  "Concepto",
  "Prototipo",
  "En validación",
  "Disponible",
] as const;

export type Startup = {
  readonly id: number;
  readonly slug: string;
  readonly name: string;
  readonly theme: string;
  /** Hipótesis de oportunidad: debe validarse con Openbank. */
  readonly hypothesis: string;
  readonly beneficiaries: string;
  readonly valueProposition: string;
  readonly expectedResult: string;
  readonly flow: readonly string[];
  readonly architecture: readonly string[];
  readonly minimumData: readonly string[];
  readonly integrations: readonly string[];
  readonly controls: readonly string[];
  readonly rule: string;
  readonly kpis: readonly string[];
  readonly mvpScope: readonly string[];
  readonly pilotSystems: readonly string[];
  readonly acceptanceCriteria: readonly string[];
};

export type AutonomyLevel =
  | "Observación"
  | "Recomendación"
  | "Aprobación requerida"
  | "Ejecución autorizada"
  | "Bloqueado por política";
