// Consultas de las estadísticas (HU17, HU18, HU19). Todas reciben el rango [desde, hasta]
// de la fecha de la reserva, ambos días incluidos.
import { consultar } from "../db/pool.js";

// HU17: reservas APROBADAS de cada aula en el rango. Se incluyen todas las aulas,
// también las que no tienen reservas (LEFT JOIN), para que aparezcan con 0 %.
export async function ocupacionPorAula(desde, hasta) {
  const { rows } = await consultar(
    `SELECT a.id, a.nombre, a.activa,
            COUNT(r.id) FILTER (WHERE r.estado = 'aprobada')::int AS reservadas
     FROM aulas a
     LEFT JOIN reservas r ON r.aula_id = a.id AND r.fecha BETWEEN $1 AND $2
     GROUP BY a.id
     ORDER BY a.nombre`,
    [desde, hasta],
  );
  return rows;
}

// HU18: reservas solicitadas por día (todas menos las canceladas). generate_series
// crea una fila por cada día del rango, así los días sin reservas salen con 0.
export async function reservasPorDia(desde, hasta) {
  const { rows } = await consultar(
    `SELECT dia::date AS fecha, COUNT(r.id)::int AS cantidad
     FROM generate_series($1::date, $2::date, INTERVAL '1 day') AS dia
     LEFT JOIN reservas r ON r.fecha = dia::date AND r.estado <> 'cancelada'
     GROUP BY dia
     ORDER BY dia`,
    [desde, hasta],
  );
  return rows;
}

// HU19: cuántas reservas del rango se aprobaron y cuántas se rechazaron.
export async function decisiones(desde, hasta) {
  const { rows } = await consultar(
    `SELECT COUNT(*) FILTER (WHERE estado = 'aprobada')::int  AS aprobadas,
            COUNT(*) FILTER (WHERE estado = 'rechazada')::int AS rechazadas
     FROM reservas
     WHERE fecha BETWEEN $1 AND $2`,
    [desde, hasta],
  );
  return rows[0];
}
