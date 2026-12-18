const campoBuscador = document.querySelector("#buscador");
const campoCapacidadMinima = document.querySelector("#capacidad-minima");

function aplicarFiltros() {
  const texto = campoBuscador ? campoBuscador.value.trim().toLowerCase() : "";
  const valorCapacidad = campoCapacidadMinima
    ? campoCapacidadMinima.value.trim()
    : "";
  const capacidadMinima = valorCapacidad === "" ? 0 : Number(valorCapacidad);

  const filtradas = aulas.filter((aula) => {
    const coincideNombre = aula.nombre.toLowerCase().includes(texto);
    const coincideCapacidad =
      Number.isNaN(capacidadMinima) || aula.capacidad >= capacidadMinima;
    return coincideNombre && coincideCapacidad;
  });

  mostrar(filtradas);
}

if (campoBuscador) {
  campoBuscador.addEventListener("input", aplicarFiltros);
}

if (campoCapacidadMinima) {
  campoCapacidadMinima.addEventListener("input", aplicarFiltros);
}
