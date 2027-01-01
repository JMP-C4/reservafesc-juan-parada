// Acceso a datos: tabla usuarios.
import { consultar } from "../db/pool.js";

const CAMPOS = "id, correo, nombre, rol, activo, creado_en";

export async function buscarPorId(id) {
  const { rows } = await consultar(`SELECT ${CAMPOS} FROM usuarios WHERE id = $1`, [id]);
  return rows[0] ?? null;
}

export async function buscarPorCorreo(correo) {
  const { rows } = await consultar(`SELECT ${CAMPOS} FROM usuarios WHERE correo = $1`, [correo]);
  return rows[0] ?? null;
}

export async function crear({ correo, nombre }) {
  // El rol no se recibe: quien entra por primera vez queda como estudiante.
  const { rows } = await consultar(
    `INSERT INTO usuarios (correo, nombre) VALUES ($1, $2)
     ON CONFLICT (correo) DO UPDATE SET correo = EXCLUDED.correo
     RETURNING ${CAMPOS}`,
    [correo, nombre],
  );
  return rows[0];
}

export async function listar() {
  const { rows } = await consultar(`SELECT ${CAMPOS} FROM usuarios ORDER BY nombre`);
  return rows;
}

// Se usa dentro de una transacción: bloquea las filas de administradores activos
// para que dos cambios simultáneos no dejen el sistema sin administrador (RN-08).
export async function contarAdministradoresBloqueando(cliente) {
  const { rows } = await cliente.query(
    "SELECT id FROM usuarios WHERE rol = 'administrador' AND activo FOR UPDATE",
  );
  return rows.length;
}

export async function buscarPorIdBloqueando(cliente, id) {
  const { rows } = await cliente.query(`SELECT ${CAMPOS} FROM usuarios WHERE id = $1 FOR UPDATE`, [id]);
  return rows[0] ?? null;
}

export async function actualizarRol(cliente, id, rol) {
  const { rows } = await cliente.query(
    `UPDATE usuarios SET rol = $2 WHERE id = $1 RETURNING ${CAMPOS}`, [id, rol],
  );
  return rows[0];
}
