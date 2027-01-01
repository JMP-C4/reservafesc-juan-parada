// Manejo central de errores: convierte cualquier error en una respuesta JSON
// con un mensaje claro (HU23) y registra el detalle de los errores inesperados (RNF-09).
import { ErrorHttp } from "../utilidades/errores.js";

export function rutaNoEncontrada(req, res) {
  res.status(404).json({ error: "La ruta no existe." });
}

// eslint-disable-next-line no-unused-vars
export function manejarErrores(error, req, res, next) {
  if (error instanceof ErrorHttp) {
    return res.status(error.estado).json({ error: error.message });
  }
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({ error: "El cuerpo de la petición no es un JSON válido." });
  }
  console.error(`Error en ${req.method} ${req.originalUrl}:`, error);
  res.status(500).json({ error: "Ocurrió un error en el servidor. Intente de nuevo." });
}
