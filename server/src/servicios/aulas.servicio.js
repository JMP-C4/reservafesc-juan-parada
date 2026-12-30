// Reglas del negocio de las aulas.
import * as aulasDatos from "../datos/aulas.datos.js";
import { noEncontrado, noValido, conflicto } from "../utilidades/errores.js";
import { esFechaValida } from "../utilidades/fechas.js";
import { FRANJAS } from "../utilidades/franjas.js";

export function listar(usuario, { todas }) {
  // Solo el administrador ve las aulas desactivadas (RN-07).
  return aulasDatos.listar({ incluirInactivas: usuario.rol === "administrador" && todas });
}

export async function obtener(id) {
  const aula = await aulasDatos.buscarPorId(id);
  if (!aula) throw noEncontrado("El aula no existe.");
  return aula;
}

function validarDatos({ nombre, capacidad, ubicacion = "", activa = true }) {
  const limpio = typeof nombre === "string" ? nombre.trim() : "";
  if (!limpio) throw noValido("El nombre del aula es obligatorio.");
  if (limpio.length > 60) throw noValido("El nombre del aula no puede tener más de 60 caracteres.");
  if (!Number.isInteger(capacidad) || capacidad < 1 || capacidad > 500) {
    throw noValido("La capacidad debe ser un número entero entre 1 y 500.");
  }
  if (typeof ubicacion !== "string") throw noValido("La ubicación debe ser un texto.");
  if (typeof activa !== "boolean") throw noValido("El campo activa debe ser verdadero o falso.");
  return { nombre: limpio, capacidad, ubicacion: ubicacion.trim(), activa };
}

async function guardar(accion) {
  try {
    return await accion();
  } catch (error) {
    if (error.code === "23505") throw conflicto("Ya existe un aula con ese nombre.");
    throw error;
  }
}

export function crear(datos) {
  const aula = validarDatos(datos);
  return guardar(() => aulasDatos.crear(aula));
}

export async function actualizar(id, datos) {
  const actual = await obtener(id);
  const aula = validarDatos({ ...actual, ...datos });
  return guardar(() => aulasDatos.actualizar(id, aula));
}

// Estado de las siete franjas de un aula en una fecha (HU10).
export async function disponibilidad(id, fecha) {
  await obtener(id);
  if (!esFechaValida(fecha)) throw noValido("La fecha debe tener el formato AAAA-MM-DD.");
  const ocupadas = await aulasDatos.franjasOcupadas(id, fecha);
  return FRANJAS.map((franja) => ({ franja, libre: !ocupadas.includes(franja) }));
}
