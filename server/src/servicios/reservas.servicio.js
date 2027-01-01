// Reglas del negocio de las reservas (RN-01 a RN-07). El servidor repite todas las
// validaciones aunque la pantalla ya las haya hecho (RN-10).
import * as reservasDatos from "../datos/reservas.datos.js";
import * as aulasDatos from "../datos/aulas.datos.js";
import { noValido, noEncontrado, conflicto, sinPermiso } from "../utilidades/errores.js";
import { hoy, esFechaValida } from "../utilidades/fechas.js";
import { FRANJAS } from "../utilidades/franjas.js";

export async function crear(usuario, datos) {
  const { aula_id: aulaId, fecha, franja, personas } = datos ?? {};
  const motivo = typeof datos?.motivo === "string" ? datos.motivo.trim() : "";

  if (!Number.isInteger(aulaId)) throw noValido("Seleccione un aula.");
  if (!esFechaValida(fecha)) throw noValido("La fecha debe tener el formato AAAA-MM-DD.");
  if (fecha <= hoy()) throw noValido("La fecha de la reserva debe ser posterior a hoy.");      // RN-03
  if (!FRANJAS.includes(franja)) throw noValido("La franja no es válida.");                   // RN-01
  if (!Number.isInteger(personas) || personas < 1) {
    throw noValido("El número de personas debe ser un entero mayor que 0.");
  }
  if (!motivo) throw noValido("Escriba el motivo de la reserva.");
  if (motivo.length > 200) throw noValido("El motivo no puede tener más de 200 caracteres.");

  const aula = await aulasDatos.buscarPorId(aulaId);
  if (!aula) throw noValido("El aula no existe.");
  if (!aula.activa) throw noValido(`El aula ${aula.nombre} está desactivada y no se puede reservar.`); // RN-07
  if (personas > aula.capacidad) {                                                             // RN-04
    throw noValido(`Sin cupo: el aula ${aula.nombre} tiene ${aula.capacidad} puestos.`);
  }

  try {
    // RN-05: nace en estado pendiente (valor por defecto de la columna).
    return await reservasDatos.crear({ usuarioId: usuario.id, aulaId, fecha, franja, personas, motivo });
  } catch (error) {
    // RN-02: el índice único parcial rechaza la segunda reserva activa en la misma franja.
    if (error.code === "23505") {
      throw conflicto(`El aula ${aula.nombre} ya está reservada el ${fecha} en la franja ${franja}.`);
    }
    throw error;
  }
}

export function listarMias(usuario) {
  return reservasDatos.listarDeUsuario(usuario.id);
}

export function listarPendientes() {
  return reservasDatos.listarPendientes();
}

// RN-06: solo quien la solicitó, si está pendiente o aprobada y la fecha no ha pasado.
export async function cancelar(usuario, id) {
  const reserva = await reservasDatos.buscarPorId(id);
  if (!reserva) throw noEncontrado("La reserva no existe.");
  if (reserva.usuario_id !== usuario.id) throw sinPermiso("Solo quien hizo la reserva puede cancelarla.");
  if (!["pendiente", "aprobada"].includes(reserva.estado)) {
    throw conflicto(`La reserva ya está ${reserva.estado} y no se puede cancelar.`);
  }
  if (reserva.fecha < hoy()) throw conflicto("La fecha de la reserva ya pasó.");
  const cancelada = await reservasDatos.cambiarEstado(id, { desde: ["pendiente", "aprobada"], hacia: "cancelada" });
  if (!cancelada) throw conflicto("La reserva cambió de estado. Actualice la página.");
  return cancelada;
}

// RN-05: solo un administrador pasa una pendiente a aprobada o rechazada; queda quién y cuándo.
export async function decidir(administrador, id, estado) {
  if (!["aprobada", "rechazada"].includes(estado)) {
    throw noValido("La decisión debe ser «aprobada» o «rechazada».");
  }
  const reserva = await reservasDatos.buscarPorId(id);
  if (!reserva) throw noEncontrado("La reserva no existe.");
  if (reserva.estado !== "pendiente") {
    throw conflicto(`La reserva ya está ${reserva.estado}; solo se deciden las pendientes.`);
  }
  const decidida = await reservasDatos.cambiarEstado(id, {
    desde: ["pendiente"], hacia: estado, decididaPor: administrador.id,
  });
  if (!decidida) throw conflicto("La reserva cambió de estado. Actualice la página.");
  return decidida;
}
