# Pay-Mex-Open-bank

**Paymex × Openbank: una nueva capa de inteligencia para la banca digital.**

Esta es la propuesta ejecutiva y la plataforma web de demostración de 13 startups modulares de Paymex, construidas sobre una
arquitectura compartida y pensadas para presentarse a la dirección de Openbank México.

> Es una propuesta conceptual sujeta a diagnóstico, validación técnica y aprobación de Openbank. Todos los indicadores son
> **datos de demostración** (sintéticos y deterministas) o supuestos que se pueden editar. La plataforma no se conecta a ningún
> sistema de Openbank y no ejecuta acciones bancarias.

## Entregables y dónde encontrarlos

| Entregable | Ruta |
|---|---|
| A. Resumen ejecutivo (1 página) | `/resumen` |
| B. Propuesta completa (13 startups) | `/propuesta` |
| C. Plataforma web (10 pantallas) | `/` (portada, ecosistema, arquitectura, agentes, centro de control, caso de uso, gobernanza, piloto, roadmap, contacto) |
| D. Diagrama de arquitectura | `/#arquitectura`, `/anexo` y el diagrama de abajo |
| E. Matriz de priorización con pesos editables | `/priorizacion` |
| F. Plan de piloto | `/#piloto`, `/#roadmap`, `/anexo` (RACI) |
| G. Modelo económico y calculadora | `/modelo` |
| H. Guion para CEO (7–10 min) | `/guion` |
| I. Anexo técnico, matemático y regulatorio | `/anexo` |
| J. Evidencias pendientes | `/evidencias` |
| Preguntas difíciles (20) | `/preguntas` |

## Reglas de veracidad aplicadas

- Las problemáticas aparecen como **hipótesis por validar**. No se afirman fallas, quejas ni cifras de Openbank.
- El estado de cada startup empieza en "Concepto" y se puede editar en la sesión. No se inventa ningún estado.
- 137 matemáticos es una **cifra declarada**. 1,137 agentes es la **arquitectura objetivo declarada**, no algo desplegado.
- No hay precios, ROI, latencias ni clientes inventados. La calculadora muestra sus fórmulas y supuestos.
- "speiFast Quantum" es un nombre comercial y no implica computación cuántica.
- ROOT (CERN) se usa solo para análisis estadístico, no como motor transaccional.
- Los agentes no modifican saldos, libros, límites, datos maestros ni decisiones reguladas.

## Arquitectura de la demo

```mermaid
flowchart TB
  subgraph Navegador["Navegador (sin backend)"]
    UI["Next.js App Router · React 19 · TypeScript"]
    SS[("sessionStorage<br/>estado editable local")]
    UI <--> SS
  end
  subgraph Build["Contenido estático en build"]
    D["src/data/* · contenido de propuesta"]
    L["src/lib/* · calculadora, priorización,<br/>generador determinista de datos demo"]
  end
  D --> UI
  L --> UI
  UI -. "sin conexión" .-x OB["Sistemas de Openbank"]
```

## Arquitectura propuesta (resumen)

```text
┌──────────── Perímetro Paymex (capa complementaria) ─────────────┐       ┌──── Límite de confianza ────┐
│ Aplicaciones: 13 startups                                       │       │ Core bancario y sistemas de │
│ C6 Control, seguridad y auditoría (IAM, cifrado, kill switch)   │ APIs  │ registro de Openbank        │
│ C5 Ejecución: Rust · Python · ROOT (análisis) · reglas · colas  │◄─────►│ (bajo control de Openbank;  │
│ C4 Orquestación de agentes (verificador + motor de políticas)   │eventos│ Paymex no escribe saldos)   │
│ C3 Inteligencia semántica                                       │ colas │                             │
│ C2 Gobernanza y calidad de datos                                │       └─────────────────────────────┘
│ C1 Fuentes y conectores autorizados                             │
└─────────────────────────────────────────────────────────────────┘
```

## Instalación y ejecución

Necesitas Node.js 20 o superior.

```bash
npm install
```

```bash
npm run dev
```

Abre http://localhost:3000.

## Pruebas

```bash
npm test
```

Son pruebas unitarias e integrales con Vitest. Cubren la calculadora, la priorización, la integridad del contenido y los datos de demo.

```bash
npm run lint
```

Hace la comprobación de tipos de TypeScript.

La prueba E2E de humo usa Playwright. Recorre escritorio y móvil, los botones, las etiquetas de demo, el desbordamiento horizontal y los errores de consola:

```bash
npm run build && npx next start -p 3123 &
```

```bash
BASE_URL=http://localhost:3123 npm run test:e2e
```

## Variables de entorno

Revisa `.env.example`. La demo no necesita variables. Si se añade un backend, sus secretos van solo en las variables de entorno de
Vercel y nunca en el repositorio ni en el frontend. Una clave `service_role` de Supabase nunca debe llegar al navegador. También
hay que activar RLS y separar los datos de demo de los reales.

## Despliegue en Vercel

1. Importa el repositorio en Vercel. El framework es Next.js y la configuración por defecto sirve.
2. El nombre del proyecto es `pay-mex-open-bank`.
3. Las previews de cada rama están habilitadas por defecto.
4. No se necesitan variables de entorno. Si se añaden en el futuro, se gestionan en Project Settings → Environment Variables.

También puedes desplegar desde la CLI:

```bash
npx vercel deploy --prod
```

## Inventario de dependencias

| Paquete | Uso |
|---|---|
| `next` 15, `react` 19, `react-dom` 19 | Framework y UI |
| `typescript` 5 (dev) | Tipado |
| `vitest` (dev) | Pruebas unitarias e integrales |
| `playwright` (externo, preinstalado) | Prueba E2E de humo (`scripts/smoke.mjs`) |

No hay librerías de terceros en runtime aparte de Next/React. Las fuentes son del sistema, así que no hay llamadas a CDN.

## Logotipos

Los logos de Paymex (isotipo y wordmark "PAYMEX BTC") están recreados en vector (`src/components/Logo.tsx`,
`src/app/icon.svg`, `public/brand/paymex-isotipo.svg`) a partir de las imágenes proporcionadas. Si se colocan los originales en
`public/brand/`, pueden sustituir al vector. No se usa la identidad visual de Openbank.

## Limitaciones conocidas

- No hay backend: los formularios y los estados editables viven solo en `sessionStorage` y se pierden al cerrar la pestaña.
- Las métricas, latencias y gráficos son sintéticos. No representan mediciones reales.
- La matriz regulatoria no es un dictamen jurídico.
- El wordmark usa tipografía del sistema, así que puede variar ligeramente entre plataformas.
- No hay internacionalización: el contenido está solo en español (es-MX).
