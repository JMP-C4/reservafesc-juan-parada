// La documentación OpenAPI debe describir lo que el servidor realmente hace.
import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./ayudas.js";
import { especificacion } from "../src/documentacion.js";

describe("Documentación OpenAPI", () => {
  it("se publica en /api/docs.json y en /api/docs", async () => {
    const json = await request(app).get("/api/docs.json");
    expect(json.status).toBe(200);
    expect(json.body.openapi).toMatch(/^3\./);
    const pagina = await request(app).get("/api/docs/");
    expect(pagina.status).toBe(200);
    expect(pagina.text).toContain("swagger");
  });

  it("cada ruta documentada existe en el servidor (no responde 404 de ruta)", async () => {
    const faltan = [];
    for (const [ruta, operaciones] of Object.entries(especificacion.paths)) {
      for (const metodo of Object.keys(operaciones).filter((m) => m !== "parameters")) {
        const res = await request(app)[metodo](ruta.replace("{id}", "1"));
        // Sin sesión las rutas protegidas responden 401; una ruta que no existe responde
        // 404 con el mensaje de rutaNoEncontrada.
        if (res.body?.error === "La ruta no existe.") {
          faltan.push(`${metodo.toUpperCase()} ${ruta}`);
        }
      }
    }
    expect(faltan).toEqual([]);
  });
});
