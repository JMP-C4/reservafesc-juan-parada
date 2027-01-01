// Pruebas del dashboard (HU17-HU19): cada cifra se compara con una consulta manual.
import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { reiniciarBase, ingresarComo, consultar, hoy, sumarDias } from "./ayudas.js";
import { pool } from "../src/db/pool.js";

const desde = () => sumarDias(hoy(), -14);
const hasta = () => sumarDias(hoy(), 15);
const contar = async (sql, params) => Number((await consultar(sql, params)).rows[0].count);

beforeAll(() => reiniciarBase());
afterAll(() => pool.end());

describe("Estadísticas", () => {
  it("la ocupación por aula coincide con una consulta manual (HU17)", async () => {
    const docente = await ingresarComo("docente");
    const res = await docente.get(`/api/estadisticas?desde=${desde()}&hasta=${hasta()}`);
    expect(res.status).toBe(200);
    expect(res.body.dias).toBe(30);
    expect(res.body.franjasPosibles).toBe(210);
    for (const aula of res.body.ocupacion) {
      const manual = await contar(
        "SELECT count(*) FROM reservas WHERE aula_id = $1 AND estado = 'aprobada' AND fecha BETWEEN $2 AND $3",
        [aula.id, desde(), hasta()],
      );
      expect(aula.reservadas, aula.nombre).toBe(manual);
      expect(aula.porcentaje).toBe(Math.round((manual / 210) * 1000) / 10);
    }
  });

  it("las reservas por día tienen una fila por día y suman lo mismo que la consulta manual (HU18)", async () => {
    const admin = await ingresarComo("administrador");
    const { body } = await admin.get(`/api/estadisticas?desde=${desde()}&hasta=${hasta()}`);
    expect(body.porDia).toHaveLength(30);
    const suma = body.porDia.reduce((total, d) => total + d.cantidad, 0);
    expect(suma).toBe(await contar(
      "SELECT count(*) FROM reservas WHERE estado <> 'cancelada' AND fecha BETWEEN $1 AND $2", [desde(), hasta()],
    ));
  });

  it("la tasa de aprobación es aprobadas sobre decididas (HU19)", async () => {
    const admin = await ingresarComo("administrador");
    const { body } = await admin.get(`/api/estadisticas?desde=${desde()}&hasta=${hasta()}`);
    const { aprobadas, rechazadas, decididas, porcentaje } = body.tasaAprobacion;
    expect(decididas).toBe(aprobadas + rechazadas);
    expect(aprobadas).toBe(12);
    expect(rechazadas).toBe(6);
    expect(porcentaje).toBe(66.7);
  });

  it("un rango sin reservas da 0 % sin dividir por cero", async () => {
    const admin = await ingresarComo("administrador");
    const { body } = await admin.get("/api/estadisticas?desde=2020-01-01&hasta=2020-01-31");
    expect(body.tasaAprobacion.porcentaje).toBe(0);
    expect(body.ocupacion.every((a) => a.porcentaje === 0)).toBe(true);
  });

  it("valida el rango y no lo muestra a estudiantes", async () => {
    const admin = await ingresarComo("administrador");
    expect((await admin.get("/api/estadisticas?desde=2027-02-01&hasta=2027-01-01")).status).toBe(400);
    expect((await admin.get("/api/estadisticas?desde=hoy&hasta=2027-01-01")).status).toBe(400);
    expect((await admin.get("/api/estadisticas?desde=2020-01-01&hasta=2027-01-01")).status).toBe(400);
    const estudiante = await ingresarComo("estudiante");
    expect((await estudiante.get(`/api/estadisticas?desde=${desde()}&hasta=${hasta()}`)).status).toBe(403);
  });
});
