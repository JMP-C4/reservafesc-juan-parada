import { Router } from "express";
import * as controlador from "../controladores/autenticacion.controlador.js";
import { config } from "../config.js";

export const rutasAutenticacion = Router();
rutasAutenticacion.get("/opciones", controlador.opciones);
rutasAutenticacion.get("/google", controlador.irAGoogle);
rutasAutenticacion.get("/google/callback", controlador.volverDeGoogle);
rutasAutenticacion.post("/salir", controlador.salir);
if (config.ingresoDesarrollo) {
  rutasAutenticacion.post("/desarrollo", controlador.ingresoDesarrollo);
}
