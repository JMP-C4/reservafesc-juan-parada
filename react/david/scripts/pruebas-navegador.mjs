import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const aqui = path.dirname(fileURLToPath(import.meta.url));
const evidencias = path.resolve(aqui, "../../../diplomado/evidencias/laboratorio-5");
const capturas = path.join(evidencias, "capturas");
await fs.mkdir(capturas, { recursive: true });

const browser = await chromium.launch();
const resultados = [];

async function probar(nombre, viewport, acciones) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const erroresConsola = [];
  const erroresPagina = [];
  page.on("console", (mensaje) => {
    if (mensaje.type() === "error") erroresConsola.push(mensaje.text());
  });
  page.on("pageerror", (error) => erroresPagina.push(error.message));
  await page.goto("http://127.0.0.1:4173", { waitUntil: "networkidle" });
  const detalle = await acciones(page);
  const anchoDocumento = await page.evaluate(() => document.documentElement.scrollWidth);
  await page.screenshot({ path: path.join(capturas, `${nombre}.png`), fullPage: true });
  resultados.push({
    nombre,
    viewport,
    anchoDocumento,
    sinDesbordamientoHorizontal: anchoDocumento <= viewport.width,
    erroresConsola,
    erroresPagina,
    ...detalle,
  });
  await context.close();
}

await probar("react-1280-inicial", { width: 1280, height: 900 }, async (page) => ({
  tarjetas: await page.locator(".tarjeta").count(),
  estado: await page.getByRole("status").textContent(),
}));

await probar("react-1280-b2", { width: 1280, height: 900 }, async (page) => {
  await page.getByLabel("Buscar aula").fill("b2");
  return {
    tarjetas: await page.locator(".tarjeta").count(),
    aulas: await page.locator(".tarjeta h2").allTextContents(),
    estado: await page.getByRole("status").textContent(),
  };
});

await probar("react-1280-uno", { width: 1280, height: 900 }, async (page) => {
  await page.getByLabel("Buscar aula").fill("1");
  return {
    tarjetas: await page.locator(".tarjeta").count(),
    aulas: await page.locator(".tarjeta h2").allTextContents(),
    estado: await page.getByRole("status").textContent(),
  };
});

await probar("react-390-sin-resultados", { width: 390, height: 844 }, async (page) => {
  await page.getByLabel("Buscar aula").fill("zzz");
  return {
    tarjetas: await page.locator(".tarjeta").count(),
    estado: await page.getByRole("status").textContent(),
    columnas: await page.locator(".aulas").evaluate((elemento) => getComputedStyle(elemento).gridTemplateColumns),
  };
});

await probar("react-390-inicial", { width: 390, height: 844 }, async (page) => ({
  tarjetas: await page.locator(".tarjeta").count(),
  estado: await page.getByRole("status").textContent(),
  columnas: await page.locator(".aulas").evaluate((elemento) => getComputedStyle(elemento).gridTemplateColumns),
}));

await browser.close();

const fallos = resultados.filter((resultado) =>
  resultado.erroresConsola.length > 0 ||
  resultado.erroresPagina.length > 0 ||
  !resultado.sinDesbordamientoHorizontal,
);

const informe = {
  ejecutadoEn: new Date().toISOString(),
  url: "http://127.0.0.1:4173",
  navegador: "Chromium mediante Playwright",
  resultados,
  resumen: { escenarios: resultados.length, fallos: fallos.length },
};

await fs.writeFile(path.join(evidencias, "resultados-pruebas.json"), `${JSON.stringify(informe, null, 2)}\n`);

if (fallos.length > 0) {
  throw new Error(`Fallaron ${fallos.length} escenarios de navegador.`);
}

console.log(JSON.stringify(informe.resumen));
