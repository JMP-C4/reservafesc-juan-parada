// Rutas de reservas. Cualquier rol con sesión reserva y cancela las suyas;
// la bandeja de pendientes y las decisiones son solo del administrador.
import { Router } from "express";
import * as controlador from "../controladores/reservas.controlador.js";
import { requiereSesion, requiereRol } from "../middlewares/sesion.js";

export const rutasReservas = Router();
rutasReservas.use(requiereSesion);
rutasReservas.get("/mias", controlador.mias);
rutasReservas.get("/pendientes", requiereRol("administrador"), controlador.pendientes);
rutasReservas.post("/", controlador.crear);
rutasReservas.patch("/:id/cancelar", controlador.cancelar);
rutasReservas.patch("/:id/decision", requiereRol("administrador"), controlador.decidir);
