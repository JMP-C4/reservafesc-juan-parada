import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "/Users/andres/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:4174";
const evidencia = path.resolve("diplomado/evidencias/laboratorio-4");
const capturas = path.join(evidencia, "capturas");
await fs.mkdir(capturas, { recursive: true });

const browser = await chromium.launch({ headless: true });
const resultados = [];

async function escenario(nombre, viewport, ejecutar) {
  const page = await browser.newPage({ viewport });
  const erroresConsola = [];
  const erroresPagina = [];
  page.on("console", (mensaje) => {
    if (mensaje.type() === "error") erroresConsola.push(mensaje.text());
  });
  page.on("pageerror", (error) => erroresPagina.push(error.message));

  try {
    const detalle = await ejecutar(page);
    const ancho = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      documento: document.documentElement.scrollWidth
    }));
    resultados.push({
      nombre,
      estado: "OK",
      viewport,
      ancho,
      sinDesplazamientoHorizontal: ancho.documento <= ancho.viewport,
      erroresConsola,
      erroresPagina,
      ...detalle
    });
  } catch (error) {
    resultados.push({ nombre, estado: "ERROR", viewport, error: error.message, erroresConsola, erroresPagina });
  } finally {
    await page.close();
  }
}

await escenario("listado inicial escritorio", { width: 1280, height: 900 }, async (page) => {
  await page.goto(`${baseUrl}/index.html`, { waitUntil: "networkidle" });
  const tarjetas = await page.locator("#lista-aulas .tarjeta").count();
  const estadoRegion = await page.locator("#mensaje-lista").textContent();
  await page.screenshot({ path: path.join(capturas, "listado-1280.png"), fullPage: true });
  if (tarjetas !== 5 || estadoRegion !== "5 aulas") throw new Error(`Listado inesperado: ${tarjetas}, ${estadoRegion}`);
  return { tarjetas, estadoRegion };
});

await escenario("filtro por nombre", { width: 1280, height: 900 }, async (page) => {
  await page.goto(`${baseUrl}/index.html`, { waitUntil: "networkidle" });
  await page.locator("#buscador").fill("b2");
  const titulos = await page.locator("#lista-aulas h3").allTextContents();
  if (titulos.join() !== "Aula B201") throw new Error(`Resultado inesperado: ${titulos.join()}`);
  return { entrada: "b2", titulos };
});

await escenario("filtros combinados y sin resultados", { width: 390, height: 844 }, async (page) => {
  await page.goto(`${baseUrl}/index.html`, { waitUntil: "networkidle" });
  await page.locator("#buscador").fill("1");
  await page.locator("#capacidad-minima").fill("31");
  const tarjetas = await page.locator("#lista-aulas .tarjeta").count();
  const estadoRegion = await page.locator("#mensaje-lista").textContent();
  await page.screenshot({ path: path.join(capturas, "sin-resultados-390.png"), fullPage: true });
  if (tarjetas !== 0 || estadoRegion !== "Sin resultados") throw new Error(`Estado inesperado: ${tarjetas}, ${estadoRegion}`);
  return { entradaNombre: "1", capacidadMinima: 31, tarjetas, estadoRegion };
});

for (const caso of [
  { nombre: "reserva válida", aula: "A103", personas: "20", esperado: "Reserva enviada", captura: "reserva-enviada-1280.png" },
  { nombre: "reserva sin cupo", aula: "A103", personas: "40", esperado: "Sin cupo", captura: "sin-cupo-1280.png" },
  { nombre: "aula ocupada", aula: "B201", personas: "5", esperado: "Aula ocupada", captura: "aula-ocupada-1280.png" }
]) {
  await escenario(caso.nombre, { width: 1280, height: 900 }, async (page) => {
    await page.goto(`${baseUrl}/reserva.html`, { waitUntil: "networkidle" });
    await page.locator("#aula").selectOption(caso.aula);
    await page.locator("#fecha").fill("2026-12-18");
    await page.locator("#personas").fill(caso.personas);
    await page.locator("form").evaluate((form) => form.requestSubmit());
    const mensaje = await page.locator("#mensaje").textContent();
    await page.screenshot({ path: path.join(capturas, caso.captura), fullPage: true });
    if (mensaje !== caso.esperado) throw new Error(`Mensaje inesperado: ${mensaje}`);
    return { aula: caso.aula, personas: Number(caso.personas), mensaje };
  });
}

await escenario("formulario móvil", { width: 390, height: 844 }, async (page) => {
  await page.goto(`${baseUrl}/reserva.html?aula=C305`, { waitUntil: "networkidle" });
  const aula = await page.locator("#aula").inputValue();
  await page.screenshot({ path: path.join(capturas, "reserva-390.png"), fullPage: true });
  if (aula !== "C305") throw new Error(`No conservó el aula: ${aula}`);
  return { aulaPreseleccionada: aula };
});

await browser.close();

const fallos = resultados.filter((resultado) => (
  resultado.estado !== "OK"
  || resultado.sinDesplazamientoHorizontal === false
  || resultado.erroresConsola.length > 0
  || resultado.erroresPagina.length > 0
));

const informe = {
  fecha: new Date().toISOString(),
  baseUrl,
  navegador: "Chromium mediante Playwright",
  resumen: { total: resultados.length, correctos: resultados.length - fallos.length, fallos: fallos.length },
  resultados
};
await fs.writeFile(path.join(evidencia, "resultados-pruebas.json"), `${JSON.stringify(informe, null, 2)}\n`);

if (fallos.length > 0) {
  console.error(JSON.stringify(informe, null, 2));
  process.exitCode = 1;
} else {
  console.log(`OK: ${resultados.length} escenarios sin errores de consola ni desbordamiento horizontal.`);
}
