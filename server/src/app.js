// Arma la aplicación Express. Se exporta sin escuchar un puerto para poder probarla con Supertest.
import express from "express";
import session from "express-session";
import conectarPg from "connect-pg-simple";
import { config } from "./config.js";
import { pool } from "./db/pool.js";
import { registrarPeticiones } from "./middlewares/registro.js";
import { manejarErrores, rutaNoEncontrada } from "./middlewares/errores.js";
import { rutasAulas } from "./rutas/aulas.rutas.js";
import { rutasReservas } from "./rutas/reservas.rutas.js";
import { rutasAutenticacion } from "./rutas/autenticacion.rutas.js";
import { rutasUsuarios } from "./rutas/usuarios.rutas.js";
import { rutasEstadisticas } from "./rutas/estadisticas.rutas.js";
import * as reservasControlador from "./controladores/reservas.controlador.js";
import { sesionActual } from "./controladores/autenticacion.controlador.js";
import { rutasDocumentacion } from "./documentacion.js";

const AlmacenPg = conectarPg(session);

export function crearApp() {
  const app = express();
  app.disable("x-powered-by");
  if (config.produccion) app.set("trust proxy", 1);

  app.use(registrarPeticiones);
  app.use(express.json({ limit: "20kb" }));

  // RNF-04: la sesión viaja en una cookie httpOnly (JavaScript no la puede leer).
  // Las sesiones se guardan en PostgreSQL, en la tabla "sesiones".
  app.use(session({
    name: "reservafesc.sid",
    store: new AlmacenPg({ pool, tableName: "sesiones", createTableIfMissing: false }),
    secret: config.secretoSesion,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",          // el navegador no la envía en peticiones POST de otros sitios
      secure: config.produccion, // en producción solo por HTTPS
      maxAge: 1000 * 60 * 60 * 8, // 8 horas
    },
  }));

  app.get("/api/salud", (req, res) => res.json({ estado: "ok" }));
  app.get("/api/franjas", reservasControlador.franjas);
  app.get("/api/sesion", sesionActual);
  app.use("/api", rutasDocumentacion); // /api/docs y /api/docs.json (públicas)
  app.use("/api/aulas", rutasAulas);
  app.use("/api/reservas", rutasReservas);
  app.use("/api/usuarios", rutasUsuarios);
  app.use("/api/estadisticas", rutasEstadisticas);
  app.use("/auth", rutasAutenticacion);

  app.use(rutaNoEncontrada);
  app.use(manejarErrores);
  return app;
}
