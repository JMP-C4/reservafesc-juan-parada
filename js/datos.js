// Datos de las aulas de ReservaFESC.
// Este archivo solo guarda datos: no toca el DOM. Lo usan
// js/listado.js (index.html) y js/reserva.js (reserva.html).
// Se carga como script clásico (no módulo) para que funcione
// también abriendo el HTML con doble clic (file://).
const aulas = [
  { id: 1, nombre: "Aula Nube", tipo: "Colaborativa", capacidad: 12, estilo: "nube" },
  { id: 2, nombre: "Aula Olivo", tipo: "Versátil", capacidad: 24, estilo: "olivo" },
  { id: 3, nombre: "Aula Horizonte", tipo: "Amplia", capacidad: 40, estilo: "horizonte" },
  { id: 4, nombre: "Laboratorio B201", tipo: "Cómputo", capacidad: 30, estilo: "nube" },
  { id: 5, nombre: "Sala B205", tipo: "Reuniones", capacidad: 8, estilo: "olivo" },
  { id: 6, nombre: "Auditorio A1", tipo: "Auditorio", capacidad: 120, estilo: "horizonte" },
  { id: 7, nombre: "Aula Bosque", tipo: "Colaborativa", capacidad: 16, estilo: "olivo" },
  { id: 8, nombre: "Sala de estudio A3", tipo: "Silenciosa", capacidad: 6, estilo: "nube" },
];
