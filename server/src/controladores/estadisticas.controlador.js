import * as estadisticas from "../servicios/estadisticas.servicio.js";

export async function resumen(req, res) {
  res.json(await estadisticas.resumen({ desde: req.query.desde, hasta: req.query.hasta }));
}
