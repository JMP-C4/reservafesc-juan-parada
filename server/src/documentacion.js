// Documentación de la API con OpenAPI (Swagger). El contrato está en server/openapi.yaml;
// aquí solo se lee y se publica en /api/docs (página) y /api/docs.json (el JSON).
import { readFileSync } from "node:fs";
import { Router } from "express";
import swaggerUi from "swagger-ui-express";
import { parse } from "yaml";

const ruta = new URL("../openapi.yaml", import.meta.url);
export const especificacion = parse(readFileSync(ruta, "utf8"));

export const rutasDocumentacion = Router();
rutasDocumentacion.get("/docs.json", (req, res) => res.json(especificacion));
rutasDocumentacion.use("/docs", swaggerUi.serve, swaggerUi.setup(especificacion, {
  customSiteTitle: "ReservaFESC API",
}));
