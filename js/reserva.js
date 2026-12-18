const formularioReserva = document.querySelector(".formulario");
const selectAula = document.querySelector("#aula");
const inputFecha = document.querySelector("#fecha");
const inputPersonas = document.querySelector("#personas");
const mensajeReserva = document.querySelector("#mensaje");

function escribirMensaje(texto, estado) {
  if (!mensajeReserva) {
    return;
  }

  mensajeReserva.textContent = texto;
  mensajeReserva.dataset.estado = estado;
}

if (formularioReserva) {
  formularioReserva.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nombreAula = selectAula ? selectAula.value.trim() : "";
    const fecha = inputFecha ? inputFecha.value.trim() : "";
    const personasTexto = inputPersonas ? inputPersonas.value.trim() : "";

    if (nombreAula === "") {
      escribirMensaje("Seleccione un aula válida", "error");
      return;
    }

    if (fecha === "") {
      escribirMensaje("Seleccione una fecha", "error");
      return;
    }

    if (personasTexto === "") {
      escribirMensaje("Ingrese la cantidad de personas", "error");
      return;
    }

    const personas = Number(personasTexto);
    if (Number.isNaN(personas) || personas < 1) {
      escribirMensaje("Ingrese una cantidad válida de personas", "error");
      return;
    }

    const aulaElegida = aulas.find((aula) => aula.nombre === nombreAula);
    if (!aulaElegida) {
      escribirMensaje("Aula no encontrada", "error");
      return;
    }

    if (!aulaElegida.libre) {
      escribirMensaje("Aula ocupada", "error");
      return;
    }

    if (personas > aulaElegida.capacidad) {
      escribirMensaje("Sin cupo", "error");
      return;
    }

    escribirMensaje("Reserva enviada", "ok");
  });
}
