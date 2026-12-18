"use strict";

const buscador = document.querySelector("#buscador");
const capacidadMinima = document.querySelector("#capacidad-minima");
const mensajeLista = document.querySelector("#mensaje-lista");

function filtrarAulas() {
  const texto = buscador.value.trim().toLowerCase();
  const capacidad = Number(capacidadMinima.value) || 0;
  const resultado = aulas.filter((aula) => (
    aula.nombre.toLowerCase().includes(texto)
      && aula.capacidad >= capacidad
  ));

  mostrar(resultado);
  mensajeLista.textContent = resultado.length === 0
    ? "Sin resultados"
    : `${resultado.length} ${resultado.length === 1 ? "aula" : "aulas"}`;
}

buscador.addEventListener("input", filtrarAulas);
capacidadMinima.addEventListener("input", filtrarAulas);
filtrarAulas();
