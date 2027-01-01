// Todas las llamadas a la API pasan por aquí. Envía la cookie de sesión y convierte
// cualquier error en un mensaje que se puede mostrar (HU23).
export class ErrorApi extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

const MENSAJES = {
  401: "Su sesión terminó. Ingrese de nuevo.",
  403: "No tiene permiso para esta acción.",
  404: "No se encontró lo que buscaba.",
  500: "Ocurrió un error en el servidor. Intente de nuevo.",
};

let alPerderSesion = () => {};
export function cuandoSePierdaLaSesion(funcion) {
  alPerderSesion = funcion;
}

export async function api(ruta, { metodo = "GET", datos } = {}) {
  let respuesta;
  try {
    respuesta = await fetch(ruta, {
      method: metodo,
      credentials: "same-origin",
      headers: datos ? { "Content-Type": "application/json" } : undefined,
      body: datos ? JSON.stringify(datos) : undefined,
    });
  } catch {
    throw new ErrorApi(0, "No hay conexión con el servidor. Revise que esté encendido.");
  }
  if (respuesta.status === 204) return null;
  const cuerpo = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    if (respuesta.status === 401 && ruta !== "/api/sesion") alPerderSesion();
    throw new ErrorApi(respuesta.status, cuerpo?.error ?? MENSAJES[respuesta.status] ?? MENSAJES[500]);
  }
  return cuerpo;
}
