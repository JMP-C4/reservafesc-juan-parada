import * as usuarios from "../servicios/usuarios.servicio.js";
import { leerId } from "../utilidades/id.js";

export async function listar(req, res) {
  res.json(await usuarios.listar());
}

export async function cambiarRol(req, res) {
  res.json(await usuarios.cambiarRol(leerId(req.params.id), req.body?.rol));
}
