// RNF-09: registra en consola cada petición con método, ruta, resultado y duración.
import { config } from "../config.js";

export function registrarPeticiones(req, res, next) {
  if (config.pruebas) return next();
  const inicio = Date.now();
  res.on("finish", () => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - inicio}ms`);
  });
  next();
}
