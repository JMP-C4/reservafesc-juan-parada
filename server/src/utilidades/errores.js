// Error con código HTTP y un mensaje que se puede mostrar al usuario (HU23).
export class ErrorHttp extends Error {
  constructor(estado, mensaje) {
    super(mensaje);
    this.estado = estado;
  }
}

export const noValido = (mensaje) => new ErrorHttp(400, mensaje);
export const noEncontrado = (mensaje) => new ErrorHttp(404, mensaje);
export const conflicto = (mensaje) => new ErrorHttp(409, mensaje);
export const sinPermiso = (mensaje = "No tiene permiso para esta acción.") => new ErrorHttp(403, mensaje);
export const sinSesion = (mensaje = "Debe iniciar sesión.") => new ErrorHttp(401, mensaje);
