const contenedorAulas = document.querySelector("#lista-aulas");
const mensajeLista = document.querySelector("#mensaje-lista");
const contadorAulas = document.querySelector("#contador-aulas");

function formatearContador(cantidad) {
  return cantidad === 1 ? "1 aula" : `${cantidad} aulas`;
}

function mostrar(listaDeAulas) {
  if (!contenedorAulas) {
    return;
  }

  contenedorAulas.textContent = "";

  if (contadorAulas) {
    contadorAulas.textContent = formatearContador(listaDeAulas.length);
  }

  if (mensajeLista) {
    mensajeLista.textContent =
      listaDeAulas.length === 0
        ? "Sin resultados para los filtros seleccionados."
        : "";
  }

  for (const aula of listaDeAulas) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const titulo = document.createElement("h3");
    titulo.textContent = `Aula ${aula.nombre}`;

    const estadoTexto = aula.libre ? "Libre" : "Ocupada";
    const detalle = document.createElement("p");
    detalle.textContent = `Capacidad: ${aula.capacidad} puestos · ${estadoTexto}`;
    detalle.className = aula.libre ? "estado-libre" : "estado-ocupada";

    const enlace = document.createElement("a");
    enlace.className = "boton";
    enlace.href = "reserva.html";
    enlace.textContent = "Reservar";

    tarjeta.append(titulo, detalle, enlace);
    contenedorAulas.append(tarjeta);
  }
}

mostrar(aulas);
