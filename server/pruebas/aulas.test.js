// Pruebas de aulas: listado (HU05), administración (HU11) y RN-07.
import { describe, it, expect, beforeEach, afterAll } from "vitest";
import { reiniciarBase, ingresarComo, idAula, FECHA_LIBRE } from "./ayudas.js";
import { pool } from "../src/db/pool.js";

beforeEach(() => reiniciarBase());
afterAll(() => pool.end());

describe("Aulas", () => {
  it("lista las cinco aulas de prueba con nombre, capacidad y activa", async () => {
    const estudiante = await ingresarComo("estudiante");
    const res = await estudiante.get("/api/aulas");
    expect(res.status).toBe(200);
    expect(res.body.map((a) => a.nombre)).toEqual(["A103", "B201", "C305", "D110", "E402"]);
    expect(res.body[0]).toMatchObject({ capacidad: 30, activa: true });
  });

  it("el administrador crea un aula y no permite nombres repetidos", async () => {
    const admin = await ingresarComo("administrador");
    const nueva = await admin.post("/api/aulas").send({ nombre: "F101", capacidad: 15, ubicacion: "Bloque F" });
    expect(nueva.status).toBe(201);
    const repetida = await admin.post("/api/aulas").send({ nombre: "F101", capacidad: 15 });
    expect(repetida.status).toBe(409);
    const invalida = await admin.post("/api/aulas").send({ nombre: "F102", capacidad: 0 });
    expect(invalida.status).toBe(400);
  });

  it("un aula desactivada deja de listarse para reservar pero conserva su historial (RN-07)", async () => {
    const admin = await ingresarComo("administrador");
    const a103 = await idAula("A103");
    const res = await admin.put(`/api/aulas/${a103}`).send({ activa: false });
    expect(res.body.activa).toBe(false);

    const estudiante = await ingresarComo("estudiante");
    const lista = await estudiante.get("/api/aulas");
    expect(lista.body.map((a) => a.nombre)).not.toContain("A103");

    const todas = await admin.get("/api/aulas?todas=1");
    expect(todas.body.map((a) => a.nombre)).toContain("A103");

    const mias = await estudiante.get("/api/reservas/mias");
    expect(mias.body.some((r) => r.aula === "A103")).toBe(true);
  });

  it("muestra las siete franjas de un aula con su estado (HU10)", async () => {
    const estudiante = await ingresarComo("estudiante");
    const a103 = await idAula("A103");
    await estudiante.post("/api/reservas").send({
      aula_id: a103, fecha: FECHA_LIBRE(), franja: "14:00-16:00", personas: 5, motivo: "Tutoría",
    });
    const res = await estudiante.get(`/api/aulas/${a103}/disponibilidad?fecha=${FECHA_LIBRE()}`);
    expect(res.body).toHaveLength(7);
    expect(res.body.find((f) => f.franja === "14:00-16:00").libre).toBe(false);
    expect(res.body.filter((f) => f.libre)).toHaveLength(6);
  });
});
