// Datos de prueba: cinco aulas (las mismas de los laboratorios), un usuario por rol
// y 30 reservas en varias fechas, franjas y estados. Las fechas se calculan desde hoy
// para que siempre haya reservas pasadas y futuras.
import { hoy, sumarDias } from "../utilidades/fechas.js";
import { FRANJAS } from "../utilidades/franjas.js";

export const USUARIOS_PRUEBA = [
  { correo: "estudiante@fesc.edu.co", nombre: "Laura Martín", rol: "estudiante" },
  { correo: "docente@fesc.edu.co", nombre: "Carlos Rojas", rol: "docente" },
  { correo: "admin@fesc.edu.co", nombre: "Administración FESC", rol: "administrador" },
];

export const AULAS_PRUEBA = [
  { nombre: "A103", capacidad: 30, ubicacion: "Bloque A, piso 1" },
  { nombre: "B201", capacidad: 20, ubicacion: "Bloque B, piso 2" },
  { nombre: "C305", capacidad: 45, ubicacion: "Bloque C, piso 3" },
  { nombre: "D110", capacidad: 25, ubicacion: "Bloque D, piso 1" },
  { nombre: "E402", capacidad: 60, ubicacion: "Bloque E, piso 4" },
];

const MOTIVOS = ["Tutoría de programación", "Reunión de proyecto", "Clase de refuerzo",
  "Sustentación", "Grupo de estudio", "Taller de React"];

export async function sembrar(cliente) {
  const usuarios = [];
  for (const u of USUARIOS_PRUEBA) {
    const { rows } = await cliente.query(
      "INSERT INTO usuarios (correo, nombre, rol) VALUES ($1, $2, $3) RETURNING id, rol",
      [u.correo, u.nombre, u.rol],
    );
    usuarios.push(rows[0]);
  }
  const aulas = [];
  for (const a of AULAS_PRUEBA) {
    const { rows } = await cliente.query(
      "INSERT INTO aulas (nombre, capacidad, ubicacion) VALUES ($1, $2, $3) RETURNING id, capacidad",
      [a.nombre, a.capacidad, a.ubicacion],
    );
    aulas.push(rows[0]);
  }
  const admin = usuarios.find((u) => u.rol === "administrador");
  const solicitantes = usuarios;

  // 30 reservas entre 14 días atrás y 15 días adelante. Las pasadas ya están decididas;
  // las futuras mezclan estados. Ninguna cae hoy, para que las pruebas de fechas sean claras.
  const estadosPasados = ["aprobada", "aprobada", "rechazada", "aprobada", "cancelada"];
  const estadosFuturos = ["pendiente", "aprobada", "pendiente", "rechazada", "cancelada"];
  for (let i = 0; i < 30; i++) {
    const desfase = -14 + i;                       // un día distinto por reserva
    const fecha = sumarDias(hoy(), desfase === 0 ? 1 : desfase);
    const aula = aulas[i % aulas.length];
    const franja = FRANJAS[(i * 3) % FRANJAS.length];
    const usuario = solicitantes[i % solicitantes.length];
    const estado = desfase < 0 ? estadosPasados[i % 5] : estadosFuturos[i % 5];
    const decidida = estado === "aprobada" || estado === "rechazada";
    await cliente.query(
      `INSERT INTO reservas (usuario_id, aula_id, fecha, franja, personas, motivo, estado, decidida_por, decidida_en)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
      [usuario.id, aula.id, fecha, franja, Math.max(1, Math.floor(aula.capacidad * 0.6) - (i % 5)),
        MOTIVOS[i % MOTIVOS.length], estado, decidida ? admin.id : null, decidida ? new Date() : null],
    );
  }
}
