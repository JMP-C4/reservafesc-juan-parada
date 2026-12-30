import * as usuariosDatos from "../datos/usuarios.datos.js";
import * as autenticacion from "../servicios/autenticacion.servicio.js";
import { noValido, sinSesion } from "../utilidades/errores.js";
import { config } from "../config.js";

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

const volverAlCliente = (res, ruta) => res.redirect(`${config.urlCliente}${ruta}`);

// GET /auth/opciones: qué formas de ingreso están disponibles, para que la pantalla las muestre.
export function opciones(req, res) {
  res.json({ google: autenticacion.googleConfigurado(), desarrollo: config.ingresoDesarrollo, dominio: config.dominioPermitido });
}

// GET /auth/google: envía al usuario a la pantalla de Google.
export function irAGoogle(req, res) {
  if (!autenticacion.googleConfigurado()) return volverAlCliente(res, "/ingreso?error=google-no-configurado");
  const { url, estado } = autenticacion.urlDeIngreso();
  req.session.estadoOAuth = estado;
  req.session.save(() => res.redirect(url));
}

// GET /auth/google/callback: Google devuelve al usuario aquí con un código.
export async function volverDeGoogle(req, res) {
  const esperado = req.session.estadoOAuth;
  delete req.session.estadoOAuth;
  if (req.query.error) return volverAlCliente(res, "/ingreso?error=cancelado");
  if (!esperado || req.query.state !== esperado || typeof req.query.code !== "string") {
    return volverAlCliente(res, "/ingreso?error=estado");
  }
  try {
    const datosGoogle = await autenticacion.verificarCodigo(req.query.code);
    const usuario = await autenticacion.ingresar(datosGoogle);
    await abrirSesion(req, usuario);
    volverAlCliente(res, "/");
  } catch (error) {
    if (error instanceof autenticacion.ErrorIngreso) return volverAlCliente(res, `/ingreso?error=${error.codigo}`);
    console.error("Error en el ingreso con Google:", error);
    volverAlCliente(res, "/ingreso?error=google");
  }
}

// GET /api/sesion: datos del usuario que tiene la sesión abierta, o null si no hay sesión.
// Es pública para que el cliente pregunte "¿hay alguien?" al abrir sin provocar un 401.
export async function sesionActual(req, res) {
  const usuario = req.session?.usuarioId ? await usuariosDatos.buscarPorId(req.session.usuarioId) : null;
  if (!usuario?.activo) return res.json(null);
  const { id, correo, nombre, rol } = usuario;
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
