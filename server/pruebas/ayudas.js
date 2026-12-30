import request from "supertest";
import { crearApp } from "../src/app.js";
import { reiniciarBase } from "../src/db/reiniciar.js";
import { consultar } from "../src/db/pool.js";
import { hoy, sumarDias } from "../src/utilidades/fechas.js";

export const app = crearApp();
export { reiniciarBase, consultar, hoy, sumarDias };

export const CORREOS = {
  estudiante: "estudiante@fesc.edu.co",
  docente: "docente@fesc.edu.co",
  administrador: "admin@fesc.edu.co",
};

// Devuelve un agente de Supertest con la sesión abierta del rol indicado.
export async function ingresarComo(rol) {
  const agente = request.agent(app);
  const respuesta = await agente.post("/auth/desarrollo").send({ correo: CORREOS[rol] });
  if (respuesta.status !== 200) throw new Error(`No se pudo ingresar como ${rol}`);
  return agente;
}

export async function idAula(nombre) {
  const { rows } = await consultar("SELECT id FROM aulas WHERE nombre = $1", [nombre]);
  return rows[0].id;
}

// Una fecha futura y una franja sin reservas en los datos de prueba.
export const FECHA_LIBRE = () => sumarDias(hoy(), 40);
