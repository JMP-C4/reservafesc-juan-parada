// Ingreso con Google (HU01, HU02, RN-09). El servidor decide quién entra: la pantalla no basta.
import { randomBytes } from "node:crypto";
import { OAuth2Client } from "google-auth-library";
import { config } from "../config.js";
import * as usuariosDatos from "../datos/usuarios.datos.js";
import { ErrorHttp } from "../utilidades/errores.js";

export const googleConfigurado = () => Boolean(config.google.idCliente && config.google.secretoCliente);

function clienteGoogle() {
  return new OAuth2Client(config.google.idCliente, config.google.secretoCliente, config.google.redireccion);
}

// Error de ingreso con un código corto que el cliente convierte en un mensaje claro.
export class ErrorIngreso extends ErrorHttp {
  constructor(codigo, mensaje) {
    super(403, mensaje);
    this.codigo = codigo;
  }
}

// Paso 1: dirección de Google a la que se envía al usuario. El "state" aleatorio se guarda
// en la sesión y se compara al volver, para que nadie pueda inyectar un ingreso ajeno.
export function urlDeIngreso() {
  const estado = randomBytes(24).toString("hex");
  const url = clienteGoogle().generateAuthUrl({
    scope: ["openid", "email", "profile"],
    state: estado,
    hd: config.dominioPermitido,   // sugiere a Google mostrar solo cuentas del dominio (no basta)
    prompt: "select_account",
  });
  return { url, estado };
}

// Paso 2: cambia el código que devolvió Google por el id_token y verifica su firma.
export async function verificarCodigo(codigo) {
  const cliente = clienteGoogle();
  const { tokens } = await cliente.getToken(codigo);
  const ticket = await cliente.verifyIdToken({ idToken: tokens.id_token, audience: config.google.idCliente });
  return ticket.getPayload();
}

// Paso 3 (RN-09): solo correos verificados del dominio institucional. Si no cumple,
// se rechaza ANTES de crear el usuario.
export function validarCuenta(datosGoogle, dominio = config.dominioPermitido) {
  const correo = String(datosGoogle?.email ?? "").toLowerCase();
  if (!correo || datosGoogle.email_verified !== true) {
    throw new ErrorIngreso("no-verificado", "Su correo de Google no está verificado.");
  }
  const dominioCorreo = correo.split("@")[1];
  if (dominioCorreo !== dominio) {
    throw new ErrorIngreso("dominio", `Solo pueden ingresar cuentas @${dominio}.`);
  }
  return { correo, nombre: String(datosGoogle.name ?? correo.split("@")[0]).slice(0, 100) };
}

// Paso 4: busca el usuario o lo crea con rol de estudiante (HU01).
export async function ingresar(datosGoogle) {
  const { correo, nombre } = validarCuenta(datosGoogle);
  const usuario = (await usuariosDatos.buscarPorCorreo(correo)) ?? (await usuariosDatos.crear({ correo, nombre }));
  if (!usuario.activo) throw new ErrorIngreso("inactivo", "Su cuenta está desactivada. Hable con un administrador.");
  return usuario;
}
