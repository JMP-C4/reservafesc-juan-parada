import * as usuariosDatos from "../datos/usuarios.datos.js";
import { noValido, sinSesion } from "../utilidades/errores.js";

// Abre la sesión: guarda solo el id del usuario. El rol se consulta en cada petición.
export function abrirSesion(req, usuario) {
  return new Promise((resolver, rechazar) => {
    // regenerate cambia el identificador de la sesión al ingresar (evita fijación de sesión).
    req.session.regenerate((error) => {
      if (error) return rechazar(error);
      req.session.usuarioId = usuario.id;
      req.session.save((errorGuardar) => (errorGuardar ? rechazar(errorGuardar) : resolver()));
    });
  });
}

// GET /api/sesion: datos del usuario que tiene la sesión abierta.
export function sesionActual(req, res) {
  const { id, correo, nombre, rol } = req.usuario;
  res.json({ id, correo, nombre, rol });
}

// POST /auth/salir (HU03)
export function salir(req, res) {
  req.session.destroy(() => {
    res.clearCookie("reservafesc.sid");
    res.status(204).end();
  });
}

// POST /auth/desarrollo: ingreso sin Google para probar en el computador local.
// Solo existe si PERMITIR_INGRESO_DESARROLLO=true y NODE_ENV no es "production".
export async function ingresoDesarrollo(req, res) {
  const correo = String(req.body?.correo ?? "").trim().toLowerCase();
  if (!correo) throw noValido("Escriba el correo de un usuario de prueba.");
  const usuario = await usuariosDatos.buscarPorCorreo(correo);
  if (!usuario || !usuario.activo) throw sinSesion("Ese usuario de prueba no existe.");
  await abrirSesion(req, usuario);
  res.json({ id: usuario.id, correo: usuario.correo, nombre: usuario.nombre, rol: usuario.rol });
}
