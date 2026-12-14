// Prueba E2E de humo: navegación, botones, etiquetas de demo y responsive.
// Uso: npm run build && (npm start &) && BASE_URL=http://localhost:3000 node scripts/smoke.mjs
import { createRequire } from "node:module";

// Playwright puede estar instalado globalmente (NODE_PATH); require lo resuelve.
const { chromium } = createRequire(import.meta.url)("playwright");

const BASE = process.env.BASE_URL ?? "http://localhost:3000";
const SHOTS = process.env.SHOTS_DIR;
const PAGES = ["/", "/resumen", "/propuesta", "/priorizacion", "/modelo", "/guion", "/preguntas", "/anexo", "/evidencias"];
const failures = [];
const check = (cond, msg) => { if (!cond) failures.push(msg); };

const browser = await chromium.launch();
for (const vp of [{ name: "desktop", width: 1366, height: 900 }, { name: "mobile", width: 390, height: 844 }]) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

  for (const path of PAGES) {
    const res = await page.goto(BASE + path, { waitUntil: "networkidle" });
    check(res?.status() === 200, `${vp.name} ${path}: status ${res?.status()}`);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    check(overflow <= 1, `${vp.name} ${path}: overflow horizontal ${overflow}px`);
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/${vp.name}${path.replace(/\//g, "_") || "_home"}.png`, fullPage: path === "/" });
  }

  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  // Ecosistema: 13 tarjetas, modal abre y cierra con Escape
  const cards = await page.getByRole("button", { name: "Ver solución" }).count();
  check(cards === 13, `${vp.name}: ${cards} tarjetas`);
  await page.getByRole("button", { name: "Ver solución" }).first().click();
  check(await page.getByRole("dialog").isVisible(), `${vp.name}: modal no abre`);
  await page.keyboard.press("Escape");
  check(!(await page.getByRole("dialog").isVisible().catch(() => false)), `${vp.name}: modal no cierra`);
  // Demo labels
  const demoBadges = await page.getByText("Datos de demostración").count();
  check(demoBadges >= 8, `${vp.name}: pocas etiquetas de demo (${demoBadges})`);
  check(await page.getByText("arquitectura objetivo declarada", { exact: false }).count() > 0, `${vp.name}: falta 1,137 declarado`);
  // Caso de uso: no se puede cerrar sin validar
  const caso = page.locator("#caso");
  for (let i = 0; i < 5; i += 1) await caso.getByRole("button", { name: "Siguiente" }).click();
  check(await caso.getByRole("button", { name: "Siguiente" }).isDisabled(), `${vp.name}: paso 6 no bloquea`);
  await caso.getByRole("button", { name: /Validar respuesta/ }).click();
  await caso.getByRole("button", { name: "Siguiente" }).click();
  await caso.getByRole("button", { name: /Registrar confirmación/ }).click();
  check(await caso.getByText("caso cerrado").isVisible(), `${vp.name}: caso no se cierra`);
  // Agentes: seleccionar nodo bloqueado
  await page.getByRole("button", { name: /Ajuste de saldo/ }).click();
  check(await page.locator("#agentes").getByText("Bloqueado por política").first().isVisible(), `${vp.name}: nodo bloqueado`);
  // Piloto: guardar local
  await page.locator("#piloto").getByRole("button", { name: "Guardar en esta sesión" }).click();
  check(await page.getByText("Guardado localmente (no enviado)").isVisible(), `${vp.name}: piloto no guarda`);
  // Menú móvil
  if (vp.name === "mobile") {
    await page.getByRole("button", { name: "Menú" }).click();
    check(await page.getByRole("navigation", { name: "Principal" }).isVisible(), "mobile: menú no abre");
  }
  // Priorización: cambiar peso recalcula
  await page.goto(BASE + "/priorizacion", { waitUntil: "networkidle" });
  const labels = ["Valor para cliente", "Impacto operativo", "Disponibilidad de datos", "Complejidad de integración", "Riesgo regulatorio", "Riesgo de seguridad", "Tiempo para demostrar valor", "Dependencia de terceros"];
  for (const l of labels) await page.getByRole("spinbutton", { name: new RegExp(`^${l}`) }).fill(l === "Valor para cliente" ? "10" : "0");
  const topScore = await page.locator("tbody tr").first().locator("td").last().innerText();
  check(topScore.trim() === "80.0", `${vp.name}: matriz no recalcula (top=${topScore})`);
  await page.getByRole("button", { name: "Restablecer pesos" }).click();
  // Calculadora
  await page.goto(BASE + "/modelo", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Vaciar" }).click();
  check(await page.getByText("Indefinido").count() === 3, `${vp.name}: ROI indefinido con vacío`);

  check(errors.length === 0, `${vp.name}: errores de consola: ${errors.join(" | ")}`);
  await ctx.close();
}
await browser.close();

if (failures.length) {
  console.error("FALLOS:\n- " + failures.join("\n- "));
  process.exit(1);
}
console.info("Smoke E2E OK");
