export const PRINCIPLES: readonly { title: string; text: string }[] = [
  { title: "Interoperabilidad", text: "APIs, eventos, colas, archivos controlados y entornos de prueba. Sin migración integral." },
  { title: "Modularidad", text: "Cada startup resuelve un problema delimitado. Openbank prueba una, varias o ninguna." },
  { title: "Seguridad por diseño", text: "Privacidad, minimización, cifrado, control de acceso, segregación, trazabilidad y aprobación humana." },
  { title: "Evidencia antes que promesas", text: "Línea base, indicadores, criterios de aceptación, grupo de comparación y evaluación independiente." },
  { title: "Gobernanza", text: "Agentes sugieren, clasifican, explican y preparan. Las decisiones críticas son de Openbank." },
];

export const SECURITY_CONTROLS: readonly { title: string; text: string }[] = [
  { title: "Mínimo privilegio", text: "Cada agente y servicio recibe solo los permisos de su tarea." },
  { title: "Cifrado", text: "En tránsito y en reposo; llaves gestionadas en HSM/KMS aprobado." },
  { title: "Segregación de funciones", text: "Quien propone no aprueba; quien aprueba no ejecuta." },
  { title: "Trazabilidad", text: "Cada decisión registra entradas, reglas, versión de modelo y responsable." },
  { title: "Aprobación humana", text: "Acciones sensibles requieren responsable autorizado o sistema de registro." },
  { title: "Control de cambios", text: "Reglas, modelos y código pasan por revisión y aprobación formal." },
  { title: "Pruebas", text: "Unitarias, de propiedades, de carga, de seguridad y pentest independiente." },
  { title: "Rollback", text: "Toda versión de regla, modelo o servicio tiene reversión documentada." },
  { title: "Kill switch", text: "Desactivación inmediata de un módulo sin afectar sistemas de Openbank." },
  { title: "Privacidad", text: "Minimización, seudonimización y retención limitada; datos siguen siendo de Openbank." },
  { title: "Auditoría", text: "Registro resistente a alteraciones y exportación solo bajo autorización." },
];

export const DATA_ACCESS_PHASES: readonly { code: string; title: string; text: string }[] = [
  { code: "A", title: "Datos sintéticos", text: "Sin datos de clientes. Prototipo aislado." },
  { code: "B", title: "Datos anonimizados o seudonimizados", text: "Solo con autorización y minimización." },
  { code: "C", title: "Entorno de pruebas de Openbank", text: "Integración técnica sin efectos en producción." },
  { code: "D", title: "Piloto controlado", text: "Datos y permisos expresos; shadow mode cuando aplique." },
  { code: "E", title: "Producción", text: "Solo tras aprobación formal y evaluación de riesgos." },
];

export const REGULATORY_MATRIX: readonly { area: string; scope: string; owner: string }[] = [
  { area: "Regulación bancaria y disposiciones de la CNBV", scope: "Todos los módulos", owner: "Cumplimiento normativo / Jurídico" },
  { area: "Disposiciones de Banxico sobre pagos y SPEI", scope: "HyperLedger Root, speiFast Quantum, OmniBranch Bridge", owner: "Pagos / Cumplimiento" },
  { area: "PLD/FT", scope: "RustGuard Semantic, AuditRoot Sentinel", owner: "Oficial de cumplimiento PLD" },
  { area: "Protección de datos personales", scope: "Todos los módulos con datos de clientes", owner: "Oficial de privacidad / DPO" },
  { area: "Secreto bancario y confidencialidad", scope: "Todos los módulos", owner: "Jurídico" },
  { area: "Conservación de registros y evidencia", scope: "AuditRoot Sentinel, CondusefShield", owner: "Auditoría interna / Cumplimiento" },
  { area: "Tercerización y gestión de proveedores", scope: "Contrato marco con Paymex", owner: "Compras / Riesgo de terceros" },
  { area: "Continuidad de negocio y DRP", scope: "Módulos en producción", owner: "Continuidad / Tecnología" },
  { area: "Seguridad de la información", scope: "Todos los módulos", owner: "CISO" },
  { area: "Gestión de incidentes", scope: "Todos los módulos", owner: "CISO / Operaciones" },
  { area: "Atención a usuarios y reclamaciones (CONDUSEF)", scope: "CondusefShield, RecurseDesk AI", owner: "UNE / Cumplimiento" },
  { area: "Gobierno de modelos de riesgo y datos", scope: "CreditPulse Dynamic, RustGuard Semantic", owner: "CRO / Validación de modelos" },
];

export const PILOT_PHASES: readonly { phase: string; title: string; duration: string; items: readonly string[] }[] = [
  {
    phase: "Fase 0",
    title: "Descubrimiento y diagnóstico",
    duration: "2–4 semanas (orientativo)",
    items: [
      "Entrevistas con negocio, operaciones, tecnología, riesgo y cumplimiento",
      "Selección de un problema",
      "Mapa de proceso actual y línea base",
      "Inventario de datos y sistemas",
      "Evaluación de riesgos",
      "Definición de éxito y criterios de salida",
    ],
  },
  {
    phase: "Fase 1",
    title: "Prueba con datos sintéticos",
    duration: "2–4 semanas (orientativo)",
    items: [
      "Prototipo aislado",
      "Pruebas funcionales",
      "Medición de rendimiento",
      "Demostración de trazabilidad",
      "Pruebas de seguridad iniciales",
    ],
  },
  {
    phase: "Fase 2",
    title: "Piloto controlado",
    duration: "6–12 semanas, sujeto a alcance y aprobación",
    items: [
      "Datos autorizados e integración limitada",
      "Shadow mode cuando aplique",
      "Sin modificar decisiones críticas",
      "Evaluación frente a línea base",
      "Revisión de falsos positivos, errores y excepciones",
    ],
  },
  {
    phase: "Fase 3",
    title: "Decisión de escalamiento",
    duration: "Tras informe final",
    items: [
      "Evaluación conjunta y auditoría de resultados",
      "Revisión de seguridad y cumplimiento",
      "Análisis de coste total",
      "Plan de continuidad",
      "Aprobación del dueño de proceso",
    ],
  },
];

export const PILOT_ROLES: readonly string[] = [
  "Responsable de negocio",
  "Responsable técnico",
  "Responsable de seguridad",
  "Responsable de datos",
  "Responsable de cumplimiento",
];

export const RACI: readonly { activity: string; openbank: string; paymex: string }[] = [
  { activity: "Selección del problema y línea base", openbank: "A / R", paymex: "C" },
  { activity: "Autorización de datos y accesos", openbank: "A / R", paymex: "I" },
  { activity: "Construcción del prototipo", openbank: "C", paymex: "A / R" },
  { activity: "Pruebas de seguridad", openbank: "A", paymex: "R" },
  { activity: "Evaluación de resultados", openbank: "A / R", paymex: "C" },
  { activity: "Decisión de escalamiento", openbank: "A / R", paymex: "I" },
];

export const PILOT_DELIVERABLES: readonly string[] = [
  "Informe de diagnóstico y línea base",
  "Prototipo con datos sintéticos",
  "Plan de pruebas y resultados",
  "Matriz RACI y criterios de aceptación firmados",
  "Plan de rollback",
  "Registro de incidentes",
  "Informe final con recomendación de escalar, ajustar o cerrar",
];
