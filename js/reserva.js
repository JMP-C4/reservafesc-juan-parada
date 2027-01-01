"use strict";

const formulario = document.querySelector("form");
const selectorAula = document.querySelector("#aula");
const campoPersonas = document.querySelector("#personas");
const mensaje = document.querySelector("#mensaje");

function cargarAulas() {
  aulas.forEach((aula) => {
    const opcion = document.createElement("option");
    opcion.value = aula.nombre;
    opcion.textContent = `${aula.nombre} - ${aula.capacidad} puestos`;
    selectorAula.append(opcion);
  });

  const aulaSolicitada = new URLSearchParams(window.location.search).get("aula");
  if (aulas.some((aula) => aula.nombre === aulaSolicitada)) {
    selectorAula.value = aulaSolicitada;
  }
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const aulaElegida = aulas.find((aula) => aula.nombre === selectorAula.value);
  const personas = Number(campoPersonas.value);

  if (!aulaElegida || !Number.isInteger(personas) || personas < 1) {
    mensaje.textContent = "Revise los datos de la reserva";
  } else if (aulaElegida.libre === false) {
    mensaje.textContent = "Aula ocupada";
  } else if (personas > aulaElegida.capacidad) {
    mensaje.textContent = "Sin cupo";
  } else {
    mensaje.textContent = "Reserva enviada";
  }
});

cargarAulas();
