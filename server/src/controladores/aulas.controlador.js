// Controlador: traduce la petición HTTP a una llamada al servicio y arma la respuesta.
import * as aulas from "../servicios/aulas.servicio.js";
import { leerId } from "../utilidades/id.js";

export async function listar(req, res) {
  res.json(await aulas.listar(req.usuario, { todas: req.query.todas === "1" }));
}

export async function obtener(req, res) {
  res.json(await aulas.obtener(leerId(req.params.id)));
}

export async function crear(req, res) {
  res.status(201).json(await aulas.crear(req.body ?? {}));
}

export async function actualizar(req, res) {
  res.json(await aulas.actualizar(leerId(req.params.id), req.body ?? {}));
}

export async function disponibilidad(req, res) {
  res.json(await aulas.disponibilidad(leerId(req.params.id), req.query.fecha));
}
