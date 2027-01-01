// Pruebas del ingreso con Google (HU01, HU02, RN-09) y de los roles (HU14, RN-08).
import { describe, it, expect, beforeEach, afterAll } from "vitest";
import request from "supertest";
import { app, reiniciarBase, ingresarComo, consultar } from "./ayudas.js";
import { ingresar, validarCuenta } from "../src/servicios/autenticacion.servicio.js";
import { pool } from "../src/db/pool.js";

beforeEach(() => reiniciarBase());
afterAll(() => pool.end());

const cuenta = (cambios = {}) => ({ email: "nuevo@fesc.edu.co", email_verified: true, name: "Ana Nueva", ...cambios });
const contarUsuarios = async () => Number((await consultar("SELECT count(*) FROM usuarios")).rows[0].count);

describe("Ingreso con Google (RN-09)", () => {
  it("una cuenta nueva del dominio entra y queda como estudiante (HU01)", async () => {
    const usuario = await ingresar(cuenta());
    expect(usuario).toMatchObject({ correo: "nuevo@fesc.edu.co", rol: "estudiante", nombre: "Ana Nueva" });
  });

  it("una cuenta que ya existe conserva su rol", async () => {
    const usuario = await ingresar(cuenta({ email: "admin@fesc.edu.co" }));
    expect(usuario.rol).toBe("administrador");
  });

  it("una cuenta de otro dominio no entra y no se crea ningún usuario (HU02)", async () => {
    const antes = await contarUsuarios();
    for (const email of ["alguien@gmail.com", "alguien@fesc.edu.co.malo.com", "alguien@otrofesc.edu.co"]) {
      await expect(ingresar(cuenta({ email }))).rejects.toMatchObject({ codigo: "dominio" });
    }
    expect(await contarUsuarios()).toBe(antes);
  });

  it("un correo no verificado no entra", () => {
    expect(() => validarCuenta(cuenta({ email_verified: false }), "fesc.edu.co")).toThrow(/no está verificado/);
  });

  it("si Google no está configurado, /auth/google vuelve al ingreso con un aviso", async () => {
    const res = await request(app).get("/auth/google");
    expect(res.status).toBe(302);
    expect(res.headers.location).toMatch(/\/ingreso\?error=google-no-configurado$/);
  });

  it("el callback rechaza un state que no coincide", async () => {
    const res = await request(app).get("/auth/google/callback?code=abc&state=falso");
    expect(res.headers.location).toMatch(/error=estado$/);
  });

  it("la cookie de sesión es httpOnly (RNF-04)", async () => {
    const res = await request(app).post("/auth/desarrollo").send({ correo: "estudiante@fesc.edu.co" });
    expect(res.headers["set-cookie"][0]).toMatch(/HttpOnly/i);
  });
});

describe("Usuarios y roles (HU14)", () => {
  it("el administrador lista los usuarios y cambia un rol", async () => {
    const admin = await ingresarComo("administrador");
    const lista = await admin.get("/api/usuarios");
    expect(lista.body).toHaveLength(3);
    const estudiante = lista.body.find((u) => u.rol === "estudiante");
    const res = await admin.patch(`/api/usuarios/${estudiante.id}/rol`).send({ rol: "docente" });
    expect(res.status).toBe(200);
    expect(res.body.rol).toBe("docente");
  });

  it("el cambio de rol aplica en la siguiente petición, sin volver a ingresar (HU04)", async () => {
    const estudiante = await ingresarComo("estudiante");
    expect((await estudiante.get("/api/reservas/pendientes")).status).toBe(403);
    const admin = await ingresarComo("administrador");
    const id = (await estudiante.get("/api/sesion")).body.id;
    await admin.patch(`/api/usuarios/${id}/rol`).send({ rol: "administrador" });
    expect((await estudiante.get("/api/reservas/pendientes")).status).toBe(200);
  });

  it("no deja el sistema sin administrador (RN-08)", async () => {
    const admin = await ingresarComo("administrador");
    const yo = (await admin.get("/api/sesion")).body;
    const res = await admin.patch(`/api/usuarios/${yo.id}/rol`).send({ rol: "docente" });
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/único administrador/);
  });

  it("con dos administradores sí se puede quitar el rol a uno", async () => {
    const admin = await ingresarComo("administrador");
    const lista = (await admin.get("/api/usuarios")).body;
    const docente = lista.find((u) => u.rol === "docente");
    const yo = lista.find((u) => u.rol === "administrador");
    await admin.patch(`/api/usuarios/${docente.id}/rol`).send({ rol: "administrador" });
    const res = await admin.patch(`/api/usuarios/${yo.id}/rol`).send({ rol: "docente" });
    expect(res.status).toBe(200);
  });

  it("rechaza un rol que no existe y responde 403 a quien no es administrador", async () => {
    const admin = await ingresarComo("administrador");
    expect((await admin.patch("/api/usuarios/1/rol").send({ rol: "superusuario" })).status).toBe(400);
    const docente = await ingresarComo("docente");
    expect((await docente.get("/api/usuarios")).status).toBe(403);
  });
});
