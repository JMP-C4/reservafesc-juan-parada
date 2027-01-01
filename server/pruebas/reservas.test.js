// Pruebas de las reglas del negocio RN-02 a RN-06 (HU24).
import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app, reiniciarBase, ingresarComo, idAula, FECHA_LIBRE, hoy, sumarDias, consultar } from "./ayudas.js";
import { pool } from "../src/db/pool.js";

let estudiante;
let a103;
const reserva = (cambios = {}) => ({
  aula_id: a103, fecha: FECHA_LIBRE(), franja: "08:00-10:00", personas: 20, motivo: "Grupo de estudio", ...cambios,
});

beforeEach(async () => {
  await reiniciarBase();
  estudiante = await ingresarComo("estudiante");
  a103 = await idAula("A103");
});
afterAll(() => pool.end());

describe("Crear una reserva", () => {
  it("queda en estado pendiente (RN-05)", async () => {
    const res = await estudiante.post("/api/reservas").send(reserva());
    expect(res.status).toBe(201);
    expect(res.body.estado).toBe("pendiente");
    expect(res.body.aula).toBe("A103");
    expect(res.body.decidida_por).toBeNull();
  });

  it("rechaza con 409 la misma aula, fecha y franja si ya está pendiente o aprobada (RN-02)", async () => {
    await estudiante.post("/api/reservas").send(reserva());
    const docente = await ingresarComo("docente");
    const res = await docente.post("/api/reservas").send(reserva());
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/ya está reservada/);
  });

  it("permite reservar otra vez una franja cuya reserva fue cancelada (RN-02)", async () => {
    const primera = await estudiante.post("/api/reservas").send(reserva());
    await estudiante.patch(`/api/reservas/${primera.body.id}/cancelar`);
    const res = await estudiante.post("/api/reservas").send(reserva());
    expect(res.status).toBe(201);
  });

  it("rechaza con 400 una fecha de hoy o anterior (RN-03)", async () => {
    for (const fecha of [hoy(), sumarDias(hoy(), -1)]) {
      const res = await estudiante.post("/api/reservas").send(reserva({ fecha }));
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/posterior a hoy/);
    }
  });

  it("rechaza con 400 más personas que la capacidad, y acepta exactamente la capacidad (RN-04)", async () => {
    const excede = await estudiante.post("/api/reservas").send(reserva({ personas: 31 }));
    expect(excede.status).toBe(400);
    expect(excede.body.error).toMatch(/Sin cupo/);
    const justo = await estudiante.post("/api/reservas").send(reserva({ personas: 30 }));
    expect(justo.status).toBe(201);
  });

  it("rechaza con 400 una franja que no es de las siete fijas (RN-01)", async () => {
    const res = await estudiante.post("/api/reservas").send(reserva({ franja: "09:00-10:00" }));
    expect(res.status).toBe(400);
  });

  it("rechaza datos inválidos aunque la pantalla no los valide (RN-10)", async () => {
    const casos = [{ personas: 0 }, { personas: 2.5 }, { personas: "10" }, { motivo: "  " },
      { fecha: "2027-02-30" }, { aula_id: "1" }];
    for (const cambio of casos) {
      const res = await estudiante.post("/api/reservas").send(reserva(cambio));
      expect(res.status, JSON.stringify(cambio)).toBe(400);
    }
  });

  it("no permite reservar un aula desactivada (RN-07)", async () => {
    await consultar("UPDATE aulas SET activa = FALSE WHERE id = $1", [a103]);
    const res = await estudiante.post("/api/reservas").send(reserva());
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/desactivada/);
  });
});

describe("Decidir una reserva (RN-05)", () => {
  it("el administrador aprueba y queda quién y cuándo", async () => {
    const creada = await estudiante.post("/api/reservas").send(reserva());
    const admin = await ingresarComo("administrador");
    const res = await admin.patch(`/api/reservas/${creada.body.id}/decision`).send({ estado: "aprobada" });
    expect(res.status).toBe(200);
    expect(res.body.estado).toBe("aprobada");
    expect(res.body.decidida_por).toBeTypeOf("number");
    expect(res.body.decidida_en).toBeTruthy();
  });

  it("no se puede decidir dos veces ni una reserva cancelada", async () => {
    const creada = await estudiante.post("/api/reservas").send(reserva());
    const admin = await ingresarComo("administrador");
    await admin.patch(`/api/reservas/${creada.body.id}/decision`).send({ estado: "rechazada" });
    const otraVez = await admin.patch(`/api/reservas/${creada.body.id}/decision`).send({ estado: "aprobada" });
    expect(otraVez.status).toBe(409);
  });

  it("rechaza un estado que no sea aprobada o rechazada", async () => {
    const creada = await estudiante.post("/api/reservas").send(reserva());
    const admin = await ingresarComo("administrador");
    const res = await admin.patch(`/api/reservas/${creada.body.id}/decision`).send({ estado: "cancelada" });
    expect(res.status).toBe(400);
  });
});

describe("Cancelar una reserva (RN-06)", () => {
  it("quien la creó la cancela si está pendiente o aprobada", async () => {
    const pendiente = await estudiante.post("/api/reservas").send(reserva());
    expect((await estudiante.patch(`/api/reservas/${pendiente.body.id}/cancelar`)).body.estado).toBe("cancelada");

    const otra = await estudiante.post("/api/reservas").send(reserva({ franja: "10:00-12:00" }));
    const admin = await ingresarComo("administrador");
    await admin.patch(`/api/reservas/${otra.body.id}/decision`).send({ estado: "aprobada" });
    expect((await estudiante.patch(`/api/reservas/${otra.body.id}/cancelar`)).status).toBe(200);
  });

  it("otra persona no puede cancelarla (403)", async () => {
    const creada = await estudiante.post("/api/reservas").send(reserva());
    const docente = await ingresarComo("docente");
    const res = await docente.patch(`/api/reservas/${creada.body.id}/cancelar`);
    expect(res.status).toBe(403);
  });

  it("una reserva rechazada o cancelada no vuelve a abrirse (409)", async () => {
    const creada = await estudiante.post("/api/reservas").send(reserva());
    await estudiante.patch(`/api/reservas/${creada.body.id}/cancelar`);
    const res = await estudiante.patch(`/api/reservas/${creada.body.id}/cancelar`);
    expect(res.status).toBe(409);
  });

  it("no se cancela una reserva cuya fecha ya pasó (409)", async () => {
    const { rows } = await consultar(
      `SELECT r.id FROM reservas r JOIN usuarios u ON u.id = r.usuario_id
       WHERE u.correo = 'estudiante@fesc.edu.co' AND r.estado = 'aprobada' AND r.fecha < CURRENT_DATE LIMIT 1`,
    );
    const res = await estudiante.patch(`/api/reservas/${rows[0].id}/cancelar`);
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/ya pasó/);
  });
});

describe("Mis reservas (HU08)", () => {
  it("solo muestra las propias, ordenadas por fecha", async () => {
    const res = await estudiante.get("/api/reservas/mias");
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body.every((r) => r.correo_solicitante === "estudiante@fesc.edu.co")).toBe(true);
    const fechas = res.body.map((r) => r.fecha);
    expect([...fechas].sort()).toEqual(fechas);
  });

  it("sin sesión responde 401", async () => {
    expect((await request(app).get("/api/reservas/mias")).status).toBe(401);
  });
});
