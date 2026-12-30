// Conexión única a PostgreSQL. Todas las consultas usan parámetros ($1, $2...), nunca
// texto armado con datos del usuario (RNF-01).
import pg from "pg";
import { config } from "../config.js";

// Las columnas DATE se devuelven como texto "AAAA-MM-DD" para no tener problemas de zona horaria.
pg.types.setTypeParser(1082, (valor) => valor);

export const pool = new pg.Pool({ connectionString: config.baseDeDatos });

export function consultar(texto, parametros) {
  return pool.query(texto, parametros);
}

// Ejecuta una función dentro de una transacción: si algo falla, se deshace todo.
export async function enTransaccion(trabajo) {
  const cliente = await pool.connect();
  try {
    await cliente.query("BEGIN");
    const resultado = await trabajo(cliente);
    await cliente.query("COMMIT");
    return resultado;
  } catch (error) {
    await cliente.query("ROLLBACK");
    throw error;
  } finally {
    cliente.release();
  }
}
