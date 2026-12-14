import type { AutonomyLevel } from "./types";

export type ArchLayer = {
  readonly id: string;
  readonly title: string;
  readonly short: string;
  readonly items: readonly string[];
};

export const ARCH_LAYERS: readonly ArchLayer[] = [
  {
    id: "fuentes",
    title: "Capa 1 · Fuentes y conectores",
    short: "Fuentes autorizadas",
    items: [
      "APIs autorizadas",
      "Eventos de sistemas",
      "CRM y gestión de casos",
      "Plataformas de pagos y conciliación",
      "Sistemas de identidad",
      "Telemetría de aplicaciones",
      "Documentos y repositorios autorizados",
      "Datos de riesgo y crédito con base legal y permisos",
    ],
  },
  {
    id: "datos",
    title: "Capa 2 · Gobernanza y calidad de datos",
    short: "Capa de datos",
    items: [
      "Catálogo de datos",
      "Clasificación de sensibilidad",
      "Linaje",
      "Validación de esquemas",
      "Calidad y reconciliación",
      "Minimización y retención",
      "Políticas de acceso",
      "Anonimización o seudonimización",
    ],
  },
  {
    id: "semantica",
    title: "Capa 3 · Inteligencia semántica",
    short: "Inteligencia semántica",
    items: [
      "OCR y extracción documental",
      "Clasificación",
      "Resolución de entidades",
      "Grafos de relaciones",
      "Recuperación contextual",
      "Reglas deterministas",
      "Modelos estadísticos",
      "Agentes especializados",
    ],
  },
  {
    id: "orquestacion",
    title: "Capa 4 · Orquestación de agentes",
    short: "Orquestador de agentes",
    items: [
      "Arquitectura objetivo declarada: hasta 1,137 agentes semánticos recursivos",
      "No se ejecutan todos a la vez ni en cada transacción",
      "Flujo mínimo de agentes según complejidad y riesgo",
      "Verificador independiente",
      "Motor de políticas",
      "Aprobación humana para acciones sensibles",
    ],
  },
  {
    id: "ejecucion",
    title: "Capa 5 · Ejecución y servicios",
    short: "Servicios Rust · Analítica ROOT · Reglas",
    items: [
      "Rust donde seguridad de memoria, concurrencia y rendimiento sean relevantes",
      "C++ solo si benchmarks demuestran ventaja",
      "Python para investigación y prototipos",
      "ROOT (CERN) para análisis estadístico; no es base de datos ni motor transaccional",
      "APIs versionadas y contratos claros",
      "Colas y procesamiento de eventos",
      "Persistencia transaccional en sistemas adecuados",
      "Observabilidad y monitoreo",
    ],
  },
  {
    id: "control",
    title: "Capa 6 · Control, seguridad y auditoría",
    short: "Seguridad y auditoría",
    items: [
      "IAM y mínimo privilegio",
      "Segregación de funciones",
      "Cifrado en tránsito y reposo",
      "Gestión de secretos y llaves",
      "SBOM y escaneo de dependencias",
      "Protección contra prompt injection y exfiltración",
      "Límites de tasa y validación de entradas",
      "Pruebas de penetración",
      "Registro de auditoría, kill switch, rollback",
      "Respuesta a incidentes",
    ],
  },
];

export const ORCHESTRATION_STEPS: readonly string[] = [
  "El orquestador recibe una tarea autorizada.",
  "Clasifica complejidad y riesgo.",
  "Selecciona el flujo mínimo de agentes necesario.",
  "Asigna especialistas.",
  "Cada agente devuelve resultado, evidencia, confianza y límites.",
  "Un verificador independiente comprueba consistencia.",
  "Un motor de políticas decide si el resultado puede avanzar.",
  "Las acciones sensibles requieren aprobación humana o sistema responsable.",
  "Se registra el proceso completo.",
  "Se monitorea desempeño y deriva.",
];

export type AgentNode = {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly inputs: string;
  readonly process: string;
  readonly outputs: string;
  readonly validations: string;
  readonly permissions: string;
  readonly evidence: string;
  readonly status: string;
  readonly autonomy: AutonomyLevel;
};

export const AUTONOMY_LEVELS: readonly AutonomyLevel[] = [
  "Observación",
  "Recomendación",
  "Aprobación requerida",
  "Ejecución autorizada",
  "Bloqueado por política",
];

export const ORCHESTRATOR: AgentNode = {
  id: "orq",
  name: "Orquestador",
  role: "Recibe tareas autorizadas y arma el flujo mínimo de agentes.",
  inputs: "Tarea autorizada + contexto de permisos",
  process: "Clasifica riesgo/complejidad, selecciona especialistas, agrega resultados",
  outputs: "Plan de ejecución y resultado consolidado",
  validations: "Política de enrutamiento versionada",
  permissions: "Sin acceso directo a datos; delega con alcance mínimo",
  evidence: "Traza completa del plan",
  status: "Diseño de referencia (demo)",
  autonomy: "Recomendación",
};

export const AGENTS: readonly AgentNode[] = [
  {
    id: "clasif",
    name: "Clasificador semántico",
    role: "Identifica tipo de solicitud y urgencia.",
    inputs: "Texto de la solicitud (sin datos innecesarios)",
    process: "Clasificación con catálogo acordado",
    outputs: "Categoría, confianza, justificación",
    validations: "Umbral de confianza; muestras auditadas",
    permissions: "Solo lectura del texto recibido",
    evidence: "Etiqueta + versión de modelo",
    status: "Diseño de referencia (demo)",
    autonomy: "Recomendación",
  },
  {
    id: "recup",
    name: "Recuperador documental",
    role: "Busca procedimientos y fuentes con permisos.",
    inputs: "Consulta + rol del usuario",
    process: "Búsqueda contextual filtrada por permisos",
    outputs: "Fragmentos citados",
    validations: "Toda respuesta con fuente",
    permissions: "Lectura de repositorios autorizados",
    evidence: "IDs de documentos citados",
    status: "Diseño de referencia (demo)",
    autonomy: "Observación",
  },
  {
    id: "correl",
    name: "Correlador de eventos",
    role: "Une eventos de pago por identificador de correlación.",
    inputs: "Eventos seudonimizados",
    process: "Máquina de estados + deduplicación",
    outputs: "Línea de tiempo de la operación",
    validations: "Contraste con fuente oficial",
    permissions: "Solo lectura de eventos",
    evidence: "Eventos vinculados",
    status: "Diseño de referencia (demo)",
    autonomy: "Observación",
  },
  {
    id: "calc",
    name: "Recalculador financiero",
    role: "Recalcula rendimientos o beneficios con reglas versionadas.",
    inputs: "Parámetros y movimientos",
    process: "Cálculo decimal determinista",
    outputs: "Importe esperado vs. registrado",
    validations: "Pruebas basadas en propiedades",
    permissions: "Solo lectura",
    evidence: "Bitácora de cálculo",
    status: "Diseño de referencia (demo)",
    autonomy: "Observación",
  },
  {
    id: "riesgo",
    name: "Evaluador de riesgo",
    role: "Puntúa señales contextuales de fraude o sesión.",
    inputs: "Señales autorizadas",
    process: "Modelos de anomalía + políticas",
    outputs: "Puntuación y explicación",
    validations: "Monitoreo de deriva y sesgo",
    permissions: "Sin capacidad de bloquear o liberar",
    evidence: "Señales usadas + versión",
    status: "Diseño de referencia (demo)",
    autonomy: "Recomendación",
  },
  {
    id: "redactor",
    name: "Redactor de respuesta",
    role: "Prepara borrador de explicación para el cliente.",
    inputs: "Hallazgos verificados",
    process: "Redacción con plantillas aprobadas",
    outputs: "Borrador con citas",
    validations: "Revisión humana obligatoria",
    permissions: "No envía mensajes por sí mismo",
    evidence: "Borrador + fuentes",
    status: "Diseño de referencia (demo)",
    autonomy: "Aprobación requerida",
  },
  {
    id: "verif",
    name: "Verificador independiente",
    role: "Comprueba consistencia entre resultados de agentes.",
    inputs: "Salidas de especialistas",
    process: "Chequeos cruzados y reglas",
    outputs: "Aprobado / observaciones",
    validations: "Reglas deterministas",
    permissions: "Solo lectura",
    evidence: "Resultado de cada chequeo",
    status: "Diseño de referencia (demo)",
    autonomy: "Recomendación",
  },
  {
    id: "politicas",
    name: "Motor de políticas",
    role: "Decide si un resultado puede avanzar.",
    inputs: "Resultado + contexto + política vigente",
    process: "Evaluación de reglas versionadas",
    outputs: "Avanza / requiere aprobación / bloqueado",
    validations: "Políticas aprobadas por Openbank",
    permissions: "No ejecuta acciones financieras",
    evidence: "Regla aplicada",
    status: "Diseño de referencia (demo)",
    autonomy: "Ejecución autorizada",
  },
  {
    id: "auditor",
    name: "Registrador de auditoría",
    role: "Sella evidencia del proceso completo.",
    inputs: "Eventos del flujo",
    process: "Registro resistente a alteraciones",
    outputs: "Expediente trazable",
    validations: "Integridad verificable",
    permissions: "Solo anexar",
    evidence: "Huella del registro",
    status: "Diseño de referencia (demo)",
    autonomy: "Ejecución autorizada",
  },
  {
    id: "saldo",
    name: "Ajuste de saldo (ejemplo bloqueado)",
    role: "Ejemplo de acción que ningún agente puede ejecutar.",
    inputs: "—",
    process: "—",
    outputs: "—",
    validations: "Política: agentes no modifican saldos ni libros",
    permissions: "Ninguno",
    evidence: "Intento registrado",
    status: "Bloqueado por diseño",
    autonomy: "Bloqueado por política",
  },
];
