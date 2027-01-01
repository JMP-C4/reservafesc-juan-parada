// Funciones puras de presentación. Se prueban en src/utilidades/textos.test.js.

export const ROLES = { estudiante: "Estudiante", docente: "Docente", administrador: "Administrador" };

export const ESTADOS = {
  pendiente: "Pendiente", aprobada: "Aprobada", rechazada: "Rechazada", cancelada: "Cancelada",
};

// Del Laboratorio 5 (opción B2): «1 aula» o «3 aulas».
export function contarAulas(total) {
  return `${total} ${total === 1 ? "aula" : "aulas"}`;
}

// Del Laboratorio 4: minúsculas y sin tildes, para que «AULA», «aula» y «Aúla» cuenten igual.
export function normalizar(texto) {
  return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

// HU06: filtra por nombre (sin distinguir mayúsculas ni tildes) y capacidad mínima.
// Un filtro vacío deja pasar todo, así un filtro no anula al otro (Tarea 4).
export function filtrarAulas(aulas, { nombre = "", capacidad = "" }) {
  const texto = normalizar(nombre);
  const minimo = capacidad === "" ? 0 : Number(capacidad);
  return aulas.filter((aula) =>
    normalizar(aula.nombre + " " + aula.ubicacion).includes(texto) && aula.capacidad >= minimo);
}

export function iniciales(nombre = "") {
  return nombre.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

// "2027-01-20" → "mié. 20 ene. 2027", sin depender de la zona horaria del navegador.
export function fechaLegible(fecha) {
  const [a, m, d] = fecha.split("-").map(Number);
  return new Date(Date.UTC(a, m - 1, d)).toLocaleDateString("es-CO", {
    weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });
}

// Fecha de hoy en Colombia, en formato AAAA-MM-DD.
export function hoy() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(new Date());
}

export function sumarDias(fecha, dias) {
  const d = new Date(`${fecha}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

// Mensajes de los errores de ingreso que devuelve el servidor en ?error= (HU02).
export const ERRORES_INGRESO = {
  dominio: "Solo pueden ingresar cuentas del correo institucional de la FESC.",
  "no-verificado": "Su correo de Google no está verificado.",
  inactivo: "Su cuenta está desactivada. Hable con un administrador.",
  cancelado: "Canceló el ingreso con Google.",
  estado: "El ingreso no se pudo completar. Intente de nuevo.",
  google: "Google no respondió. Intente de nuevo en unos minutos.",
  "google-no-configurado": "El ingreso con Google todavía no está configurado en este servidor.",
};
