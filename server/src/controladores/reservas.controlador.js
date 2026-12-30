import * as reservas from "../servicios/reservas.servicio.js";
import { leerId } from "../utilidades/id.js";
import { FRANJAS } from "../utilidades/franjas.js";

export function franjas(req, res) {
  res.json(FRANJAS);
}

export async function crear(req, res) {
  res.status(201).json(await reservas.crear(req.usuario, req.body));
}

export async function mias(req, res) {
  res.json(await reservas.listarMias(req.usuario));
}

export async function pendientes(req, res) {
  res.json(await reservas.listarPendientes());
}

export async function cancelar(req, res) {
  res.json(await reservas.cancelar(req.usuario, leerId(req.params.id)));
}

export async function decidir(req, res) {
  res.json(await reservas.decidir(req.usuario, leerId(req.params.id), req.body?.estado));
}
