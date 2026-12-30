// Autenticación y autorización (RNF-04, HU04).
import * as usuariosDatos from "../datos/usuarios.datos.js";
import { sinSesion, sinPermiso } from "../utilidades/errores.js";

// Exige una sesión abierta. El usuario y su rol se leen SIEMPRE de la base de datos,
// nunca de la cookie: si un administrador cambia el rol, aplica en la siguiente petición.
export async function requiereSesion(req, res, next) {
  const id = req.session?.usuarioId;
  if (!id) throw sinSesion();
  const usuario = await usuariosDatos.buscarPorId(id);
  if (!usuario || !usuario.activo) {
    req.session.destroy(() => {});
    throw sinSesion("Su sesión ya no es válida. Ingrese de nuevo.");
  }
  req.usuario = usuario;
  next();
}

// Permite el paso solo a los roles indicados; a los demás responde 403.
export function requiereRol(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.usuario.rol)) throw sinPermiso();
    next();
  };
}
