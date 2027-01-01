import { noValido } from "./errores.js";

// Convierte el :id de la ruta en número entero positivo, o responde 400.
export function leerId(texto) {
  const id = Number(texto);
  if (!Number.isInteger(id) || id < 1) throw noValido("El identificador no es válido.");
  return id;
}
