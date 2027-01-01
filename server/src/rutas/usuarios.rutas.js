// Solo el administrador ve usuarios y cambia roles.
import { Router } from "express";
import * as controlador from "../controladores/usuarios.controlador.js";
import { requiereSesion, requiereRol } from "../middlewares/sesion.js";

export const rutasUsuarios = Router();
rutasUsuarios.use(requiereSesion, requiereRol("administrador"));
rutasUsuarios.get("/", controlador.listar);
rutasUsuarios.patch("/:id/rol", controlador.cambiarRol);
