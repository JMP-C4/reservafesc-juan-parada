// Acceso a datos: tabla reservas.
import { consultar } from "../db/pool.js";

// Datos de la reserva junto con el nombre del aula y del solicitante, para mostrarlos.
const SELECCION = `
  SELECT r.id, r.usuario_id, r.aula_id, a.nombre AS aula, r.fecha, r.franja, r.personas,
         r.motivo, r.estado, r.creado_en, r.decidida_por, r.decidida_en,
         u.nombre AS solicitante, u.correo AS correo_solicitante
  FROM reservas r
  JOIN aulas a ON a.id = r.aula_id
  JOIN usuarios u ON u.id = r.usuario_id`;

export async function buscarPorId(id) {
  const { rows } = await consultar(`${SELECCION} WHERE r.id = $1`, [id]);
  return rows[0] ?? null;
}

export async function listarDeUsuario(usuarioId) {
  const { rows } = await consultar(
    `${SELECCION} WHERE r.usuario_id = $1 ORDER BY r.fecha, r.franja`, [usuarioId],
  );
  return rows;
}

export async function listarPendientes() {
  const { rows } = await consultar(
    `${SELECCION} WHERE r.estado = 'pendiente' ORDER BY r.fecha, r.franja`,
  );
  return rows;
}

export async function crear({ usuarioId, aulaId, fecha, franja, personas, motivo }) {
  const { rows } = await consultar(
    `INSERT INTO reservas (usuario_id, aula_id, fecha, franja, personas, motivo)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
    [usuarioId, aulaId, fecha, franja, personas, motivo],
  );
  return buscarPorId(rows[0].id);
}

// Cambia el estado solo si la reserva está en uno de los estados de origen permitidos.
// Si devuelve null, la reserva no estaba en ese estado (otra persona ya la cambió).
export async function cambiarEstado(id, { desde, hacia, decididaPor = null }) {
  const { rows } = await consultar(
    `UPDATE reservas
     SET estado = $2,
         decidida_por = COALESCE($4, decidida_por),
         decidida_en  = CASE WHEN $4::int IS NULL THEN decidida_en ELSE NOW() END
     WHERE id = $1 AND estado = ANY($3::text[])
     RETURNING id`,
    [id, hacia, desde, decididaPor],
  );
  return rows[0] ? buscarPorId(id) : null;
}
