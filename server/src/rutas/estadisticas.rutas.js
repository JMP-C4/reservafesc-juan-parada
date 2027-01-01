// Dashboard: lo ven docentes y administradores, no estudiantes.
import { Router } from "express";
import * as controlador from "../controladores/estadisticas.controlador.js";
import { requiereSesion, requiereRol } from "../middlewares/sesion.js";

export const rutasEstadisticas = Router();
rutasEstadisticas.use(requiereSesion, requiereRol("docente", "administrador"));
rutasEstadisticas.get("/", controlador.resumen);
