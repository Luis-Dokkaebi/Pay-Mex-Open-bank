export type MathMethod = {
  readonly name: string;
  readonly question: string;
  readonly data: string;
  readonly decision: string;
  readonly validation: string;
  readonly limits: string;
};

export const MATH_METHODS: readonly MathMethod[] = [
  { name: "Teoría de grafos", question: "¿Qué cuentas, dispositivos y entidades están relacionados?", data: "Relaciones seudonimizadas", decision: "Priorizar investigación de redes", validation: "Casos etiquetados", limits: "Relación no implica fraude" },
  { name: "Estadística bayesiana", question: "¿Cómo cambia la probabilidad con nueva evidencia?", data: "Priors documentados + eventos", decision: "Actualizar riesgo de una alerta", validation: "Calibración", limits: "Sensible a priors mal elegidos" },
  { name: "Detección de anomalías", question: "¿Qué se sale del patrón habitual?", data: "Histórico de comportamiento", decision: "Generar alerta para revisión", validation: "Precisión/recall vs. etiquetas", limits: "Anomalía ≠ ilícito" },
  { name: "Teoría de colas", question: "¿Cuánta capacidad se necesita para un nivel de espera?", data: "Llegadas y tiempos de servicio", decision: "Dimensionar servicios y equipos", validation: "Comparar con mediciones reales", limits: "Supuestos de distribución" },
  { name: "Procesos estocásticos", question: "¿Cómo evoluciona una variable incierta?", data: "Series históricas", decision: "Modelar flujos e incertidumbre", validation: "Backtesting", limits: "Cambios de régimen" },
  { name: "Simulación Monte Carlo", question: "¿Qué rango de resultados es plausible?", data: "Distribuciones de entrada", decision: "Escenarios de liquidez y riesgo", validation: "Convergencia y backtesting", limits: "Calidad de las entradas" },
  { name: "Optimización convexa y robusta", question: "¿Cuál es la mejor asignación bajo restricciones?", data: "Objetivos y límites", decision: "Propuestas de asignación", validation: "Factibilidad y sensibilidad", limits: "Modelo simplifica la realidad" },
  { name: "Teoría de control", question: "¿Cómo mantener estable un sistema ante perturbaciones?", data: "Métricas de sistema", decision: "Backpressure, límites y reintentos", validation: "Pruebas de carga", limits: "Requiere modelo del sistema" },
  { name: "Series temporales", question: "¿Qué tendencia y estacionalidad hay?", data: "Series históricas", decision: "Pronóstico de volumen/liquidez", validation: "Error fuera de muestra", limits: "Eventos no vistos" },
  { name: "Teoría de la información", question: "¿Qué señal reduce más la incertidumbre?", data: "Señales candidatas", decision: "Seleccionar variables", validation: "Ganancia de información", limits: "No implica causalidad" },
  { name: "Detección de cambio de régimen", question: "¿Cambió el comportamiento?", data: "Series de métricas", decision: "Recalibrar modelos o alertar", validation: "Tiempo de detección vs. falsas alarmas", limits: "Retardo de detección" },
  { name: "Inferencia causal", question: "¿El cambio produjo el efecto?", data: "Diseño con grupo de control", decision: "Atribuir impacto del piloto", validation: "Pruebas de robustez", limits: "Solo si el diseño lo permite" },
  { name: "Pruebas formales y basadas en propiedades", question: "¿El software cumple invariantes?", data: "Especificación", decision: "Liberar componentes críticos", validation: "Cobertura de propiedades", limits: "Solo prueba lo especificado" },
];

export const CEO_SCRIPT: readonly { minute: string; title: string; text: string }[] = [
  { minute: "0:00", title: "Apertura", text: "“Openbank no necesita sustituir su core para explorar nuevas formas de inteligencia operativa.”" },
  { minute: "0:45", title: "Contexto", text: "La banca digital compite en confianza, experiencia, resiliencia, eficiencia y capacidad de respuesta." },
  { minute: "1:45", title: "Propuesta", text: "Paymex propone 13 unidades tecnológicas especializadas sobre una arquitectura compartida. Cada una se prueba por separado." },
  { minute: "3:00", title: "Diferenciación", text: "Agentes semánticos, reglas verificables, análisis cuantitativo, integración modular y gobernanza bancaria." },
  { minute: "4:15", title: "Ejemplos", text: "Tres flujos: un cliente reporta una transferencia no identificada (RecurseDesk), se correlacionan eventos (HyperLedger Root) y se arma el expediente (AuditRoot)." },
  { minute: "6:00", title: "Riesgo", text: "No proponemos autonomía irrestricta. Automatización gradual con permisos, límites, supervisión y kill switch." },
  { minute: "7:00", title: "Piloto", text: "Elegir un problema, medir la línea base, probar con datos sintéticos y luego autorizados." },
  { minute: "8:15", title: "Cierre", text: "“En lugar de pedirle a Openbank que apueste por 13 proyectos, proponemos que elija un problema concreto y nos permita demostrar, con evidencia, si Paymex puede resolverlo.”" },
];

export type HardQuestion = { readonly q: string; readonly a: string; readonly evidence?: readonly string[] };

export const HARD_QUESTIONS: readonly HardQuestion[] = [
  { q: "¿Qué tienen construido hoy y qué es solo una propuesta?", a: "Hoy existe esta plataforma de demostración con datos sintéticos. Las 13 startups se presentan en estado “Concepto” hasta que Paymex aporte evidencia de prototipos o productos.", evidence: ["Inventario de componentes con repositorio y demo", "Clasificación por estado: existente, prototipo, propuesta"] },
  { q: "¿Dónde está funcionando en producción?", a: "No se afirma ninguna implementación en producción. Si existe, debe acreditarse con referencias verificables.", evidence: ["Referencias de clientes con autorización", "Casos documentados"] },
  { q: "¿Qué evidencia existe de los 137 matemáticos y 1,137 agentes?", a: "Son cifras declaradas por el planteamiento de Paymex: 137 como núcleo declarado y 1,137 como arquitectura objetivo. No se afirma que estén contratados ni desplegados.", evidence: ["Listado de equipo con roles y dedicación", "Catálogo de agentes con estado real"] },
  { q: "¿Cómo se integra sin tocar el core?", a: "Por APIs, eventos, colas y archivos controlados en modo lectura o shadow mode. Los sistemas de registro de Openbank siguen siendo la fuente de verdad." },
  { q: "¿Qué datos necesita Paymex?", a: "Los mínimos por módulo, en fases: sintéticos, seudonimizados, entorno de pruebas, piloto con permisos expresos." },
  { q: "¿Cómo se evita que un agente filtre datos?", a: "Mínimo privilegio, filtrado por permisos, defensas contra prompt injection, sin salida a internet no autorizada, DLP y registro de accesos.", evidence: ["Resultados de pruebas de exfiltración y red team"] },
  { q: "¿Qué ocurre si un agente se equivoca?", a: "El verificador y el motor de políticas detienen el avance; las acciones sensibles requieren humano; todo es reversible y queda registrado." },
  { q: "¿Quién autoriza una acción crítica?", a: "El responsable autorizado de Openbank o el sistema de registro correspondiente. Nunca un agente." },
  { q: "¿Cómo se revierte una modificación?", a: "Versionado de reglas, modelos y servicios con plan de rollback probado y kill switch por módulo." },
  { q: "¿Cómo se mide el falso positivo?", a: "Con una definición acordada por tipología, etiquetas validadas por Openbank y comparación contra línea base." },
  { q: "¿Qué latencia se ha medido y bajo qué carga?", a: "Ninguna medición real se presenta. Las cifras de la demo son sintéticas. Se medirán p50/p95/p99 en entorno de pruebas con condiciones documentadas.", evidence: ["Informe de benchmark reproducible"] },
  { q: "¿Qué ocurre durante una caída de proveedor?", a: "Los módulos fallan en modo seguro: Openbank sigue operando sin ellos. Circuit breakers y plan de continuidad.", evidence: ["Plan de continuidad y DRP de Paymex"] },
  { q: "¿Cómo se prueba la seguridad?", a: "SAST/DAST, SBOM, escaneo de dependencias, pentest independiente y revisión del CISO.", evidence: ["Informe de pentest independiente", "Políticas de seguridad de Paymex"] },
  { q: "¿Cómo se gobiernan los modelos?", a: "Inventario, versionado, validación independiente, monitoreo de deriva y aprobación por el comité correspondiente." },
  { q: "¿Cómo se evita sesgo en crédito y fraude?", a: "Variables prohibidas excluidas, pruebas de desempeño por segmentos permitidos, explicabilidad y revisión humana." },
  { q: "¿Qué regulación aplica a cada módulo?", a: "Ver matriz de revisión legal. No es dictamen: Openbank debe validarla con sus áreas jurídicas y de cumplimiento." },
  { q: "¿Quién conserva los datos y la propiedad intelectual?", a: "Openbank conserva sus datos. La PI preexistente se identifica; desarrollos nuevos requieren contrato; no se reutilizan datos de Openbank con otros clientes." },
  { q: "¿Qué coste total tendría operar cada módulo?", a: "No se presentan precios. Se estimará tras el diagnóstico con la calculadora de escenarios.", evidence: ["Propuesta económica por módulo"] },
  { q: "¿Qué pasa si el piloto no alcanza sus objetivos?", a: "Se cierra con informe final y lecciones aprendidas. No hay obligación de escalar." },
  { q: "¿Por qué Paymex y no desarrollo interno?", a: "Paymex propone aportar especialización y una arquitectura reutilizable. Debe demostrarse con el piloto; la decisión es de Openbank." },
];

export const PENDING_EVIDENCE: readonly { item: string; why: string }[] = [
  { item: "Inventario de capacidades existentes vs. prototipos vs. propuestas", why: "Distinguir lo real de lo aspiracional." },
  { item: "Acreditación del núcleo de 137 matemáticos (roles, dedicación, contratos)", why: "Cifra declarada; no verificada." },
  { item: "Catálogo de agentes con estado real (activo, prototipo, diseño)", why: "1,137 es arquitectura objetivo declarada." },
  { item: "Benchmarks reproducibles de latencia y throughput", why: "Ninguna cifra de rendimiento está demostrada." },
  { item: "Informe de pentest independiente y SBOM", why: "Requisito del CISO." },
  { item: "Certificaciones (p. ej. ISO 27001, SOC 2) si existen", why: "No se declara ninguna sin evidencia." },
  { item: "Políticas de privacidad, retención y respuesta a incidentes", why: "Evaluación de proveedor." },
  { item: "Plan de continuidad y DRP de Paymex", why: "Tercerización y continuidad." },
  { item: "Referencias de clientes o pilotos previos", why: "No se afirma ningún cliente." },
  { item: "Estructura legal, seguros y capacidad financiera de Paymex", why: "Due diligence de proveedor." },
  { item: "Modelo de PI y licenciamiento", why: "Alianza y contrato." },
  { item: "Metodología de evaluación del piloto con tercero independiente", why: "Evidencia antes que promesas." },
];
