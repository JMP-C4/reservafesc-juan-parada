// Dashboard: valida el rango y calcula los porcentajes.
import * as datos from "../datos/estadisticas.datos.js";
import { noValido } from "../utilidades/errores.js";
import { esFechaValida } from "../utilidades/fechas.js";
import { FRANJAS } from "../utilidades/franjas.js";

const MAXIMO_DIAS = 366;
const porcentaje = (parte, total) => (total === 0 ? 0 : Math.round((parte / total) * 1000) / 10);

function diasEntre(desde, hasta) {
  return Math.round((Date.parse(`${hasta}T00:00:00Z`) - Date.parse(`${desde}T00:00:00Z`)) / 864e5) + 1;
}

export async function resumen({ desde, hasta }) {
  if (!esFechaValida(desde) || !esFechaValida(hasta)) {
    throw noValido("Las fechas del rango deben tener el formato AAAA-MM-DD.");
  }
  if (desde > hasta) throw noValido("La fecha inicial no puede ser posterior a la final.");
  const dias = diasEntre(desde, hasta);
  if (dias > MAXIMO_DIAS) throw noValido("El rango no puede ser de más de un año.");

  const [aulas, porDia, decididas] = await Promise.all([
    datos.ocupacionPorAula(desde, hasta),
    datos.reservasPorDia(desde, hasta),
    datos.decisiones(desde, hasta),
  ]);

  // Ocupación = franjas aprobadas / franjas posibles (días del rango × 7 franjas).
  const franjasPosibles = dias * FRANJAS.length;
  const total = decididas.aprobadas + decididas.rechazadas;

  return {
    desde, hasta, dias, franjasPosibles,
    ocupacion: aulas.map((a) => ({ ...a, porcentaje: porcentaje(a.reservadas, franjasPosibles) })),
    porDia,
    tasaAprobacion: { ...decididas, decididas: total, porcentaje: porcentaje(decididas.aprobadas, total) },
  };
}
