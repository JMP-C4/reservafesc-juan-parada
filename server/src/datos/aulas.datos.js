// Acceso a datos: tabla aulas.
import { consultar } from "../db/pool.js";

const CAMPOS = "id, nombre, capacidad, ubicacion, activa";

export async function listar({ incluirInactivas }) {
  const { rows } = await consultar(
    `SELECT ${CAMPOS} FROM aulas ${incluirInactivas ? "" : "WHERE activa"} ORDER BY nombre`,
  );
  return rows;
}

export async function buscarPorId(id) {
  const { rows } = await consultar(`SELECT ${CAMPOS} FROM aulas WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function crear({ nombre, capacidad, ubicacion }) {
  const { rows } = await consultar(
    `INSERT INTO aulas (nombre, capacidad, ubicacion) VALUES ($1, $2, $3) RETURNING ${CAMPOS}`,
    [nombre, capacidad, ubicacion],
  );
  return rows[0];
}

export async function actualizar(id, { nombre, capacidad, ubicacion, activa }) {
  const { rows } = await consultar(
    `UPDATE aulas SET nombre = $2, capacidad = $3, ubicacion = $4, activa = $5
     WHERE id = $1 RETURNING ${CAMPOS}`,
    [id, nombre, capacidad, ubicacion, activa],
  );
  return rows[0] ?? null;
}

// Franjas ocupadas (pendientes o aprobadas) de un aula en una fecha.
export async function franjasOcupadas(aulaId, fecha) {
  const { rows } = await consultar(
    `SELECT franja FROM reservas
     WHERE aula_id = $1 AND fecha = $2 AND estado IN ('pendiente', 'aprobada')`,
    [aulaId, fecha],
  );
  return rows.map((fila) => fila.franja);
}
