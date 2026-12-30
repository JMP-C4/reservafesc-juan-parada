// Rutas de aulas. Todas exigen sesión; crear y editar solo el administrador.
import { Router } from "express";
import * as controlador from "../controladores/aulas.controlador.js";
import { requiereSesion, requiereRol } from "../middlewares/sesion.js";

export const rutasAulas = Router();
rutasAulas.use(requiereSesion);
rutasAulas.get("/", controlador.listar);
rutasAulas.get("/:id", controlador.obtener);
rutasAulas.get("/:id/disponibilidad", controlador.disponibilidad);
rutasAulas.post("/", requiereRol("administrador"), controlador.crear);
rutasAulas.put("/:id", requiereRol("administrador"), controlador.actualizar);
