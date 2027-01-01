// Administración de usuarios (HU14) y RN-08: nunca queda el sistema sin administrador.
import { enTransaccion } from "../db/pool.js";
import * as usuariosDatos from "../datos/usuarios.datos.js";
import { noValido, noEncontrado, conflicto } from "../utilidades/errores.js";

const ROLES = ["estudiante", "docente", "administrador"];

export function listar() {
  return usuariosDatos.listar();
}

export function cambiarRol(id, rol) {
  if (!ROLES.includes(rol)) throw noValido("El rol debe ser estudiante, docente o administrador.");
  return enTransaccion(async (cliente) => {
    // Se bloquean las filas de los administradores: si dos personas quitan permisos
    // al mismo tiempo, la segunda espera y ve el conteo actualizado.
    const administradores = await usuariosDatos.contarAdministradoresBloqueando(cliente);
    const usuario = await usuariosDatos.buscarPorIdBloqueando(cliente, id);
    if (!usuario) throw noEncontrado("El usuario no existe.");
    if (usuario.rol === rol) return usuario;
    if (usuario.rol === "administrador" && usuario.activo && administradores <= 1) {
      throw conflicto("No se puede quitar el rol al único administrador. Nombre otro administrador primero.");
    }
    return usuariosDatos.actualizarRol(cliente, id, rol);
  });
}
