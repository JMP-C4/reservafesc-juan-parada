// Pruebas de permisos por rol (HU04, HU24): una ruta sin permiso responde 403
// aunque se llame directamente, y sin sesión responde 401.
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import request from "supertest";
import { app, reiniciarBase, ingresarComo } from "./ayudas.js";
import { pool } from "../src/db/pool.js";

beforeAll(() => reiniciarBase());
afterAll(() => pool.end());

const RUTAS_ADMIN = [
  ["get", "/api/reservas/pendientes"],
  ["post", "/api/aulas", { nombre: "Z999", capacidad: 10 }],
  ["put", "/api/aulas/1", { capacidad: 10 }],
  ["patch", "/api/reservas/1/decision", { estado: "aprobada" }],
];

describe("Permisos", () => {
  for (const rol of ["estudiante", "docente"]) {
    it(`el rol ${rol} recibe 403 en las rutas de administrador`, async () => {
      const agente = await ingresarComo(rol);
      for (const [metodo, ruta, cuerpo] of RUTAS_ADMIN) {
        const res = await agente[metodo](ruta).send(cuerpo);
        expect(res.status, `${metodo} ${ruta}`).toBe(403);
      }
    });
  }

  it("sin sesión todas las rutas protegidas responden 401", async () => {
    for (const [metodo, ruta, cuerpo] of [["get", "/api/aulas"], ["get", "/api/reservas/mias"], ["get", "/api/usuarios"], ...RUTAS_ADMIN]) {
      const res = await request(app)[metodo](ruta).send(cuerpo);
      expect(res.status, `${metodo} ${ruta}`).toBe(401);
    }
  });

  it("el administrador sí accede a la bandeja de pendientes", async () => {
    const admin = await ingresarComo("administrador");
    const res = await admin.get("/api/reservas/pendientes");
    expect(res.status).toBe(200);
    expect(res.body.every((r) => r.estado === "pendiente")).toBe(true);
  });

  it("después de cerrar sesión las rutas protegidas responden 401 (HU03)", async () => {
    const agente = await ingresarComo("estudiante");
    expect((await agente.get("/api/reservas/mias")).status).toBe(200);
    expect((await agente.post("/auth/salir")).status).toBe(204);
    expect((await agente.get("/api/reservas/mias")).status).toBe(401);
    expect((await agente.get("/api/sesion")).body).toBeNull();
  });
});
