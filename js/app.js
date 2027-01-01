"use strict";

const listaAulas = document.querySelector("#lista-aulas");

function mostrar(listaDeAulas) {
  listaAulas.textContent = "";

  listaDeAulas.forEach((aula) => {
    const tarjeta = document.createElement("article");
    const titulo = document.createElement("h3");
    const detalle = document.createElement("p");
    const enlace = document.createElement("a");

    tarjeta.className = "tarjeta";
    titulo.textContent = `Aula ${aula.nombre}`;
    detalle.textContent = `Capacidad: ${aula.capacidad} puestos · ${aula.libre ? "Libre" : "Ocupada"}`;
    enlace.className = "boton";
    enlace.href = `reserva.html?aula=${encodeURIComponent(aula.nombre)}`;
    enlace.textContent = "Reservar";

    tarjeta.append(titulo, detalle, enlace);
    listaAulas.append(tarjeta);
  });
}

mostrar(aulas);
