// Listado dinámico y buscador de aulas (index.html).
// Los datos están en js/datos.js; aquí solo se decide cómo se ven.
// Todo el texto se pone con textContent (nunca como HTML), así lo
// que escribe el usuario no puede inyectar HTML en la página.
const contenedorAulas = document.querySelector("#lista-aulas");
const buscadorAulas = document.querySelector("#buscar-aula");
const avisoSinResultados = document.querySelector("#sin-resultados");

// Crea un elemento con su clase y su texto en una sola línea,
// para no repetir createElement + className + textContent.
function crearElemento(etiqueta, clase, texto = "") {
  const elemento = document.createElement(etiqueta);
  elemento.className = clase;
  elemento.textContent = texto;
  return elemento;
}

function crearTarjeta(aula) {
  const tarjeta = crearElemento("article", "tarjeta");

  // La ilustración es decorativa: los colores salen del CSS según aula.estilo.
  const imagen = crearElemento("div", `tarjeta__imagen tarjeta__imagen--${aula.estilo}`);
  imagen.setAttribute("aria-hidden", "true");
  imagen.append(crearElemento("span", "tarjeta__numero", String(aula.id).padStart(2, "0")));

  const cuerpo = crearElemento("div", "tarjeta__cuerpo");
  const acciones = crearElemento("div", "tarjeta__acciones");
  const detalles = crearElemento("a", "enlace-flecha", "Ver detalles");
  detalles.href = "#";
  const reservar = crearElemento("a", "boton boton--pequeno", "Reservar →");
  // El formulario lee ?aula= para dejar el aula ya elegida.
  reservar.href = `reserva.html?aula=${aula.id}`;
  acciones.append(detalles, reservar);

  cuerpo.append(
    crearElemento("span", "etiqueta", aula.tipo),
    crearElemento("h3", "tarjeta__titulo", aula.nombre),
    crearElemento("p", "tarjeta__dato", `Hasta ${aula.capacidad} personas`),
    acciones
  );

  tarjeta.append(imagen, cuerpo);
  return tarjeta;
}

// Pinta la lista que reciba (todas o las filtradas). Es la única
// función que modifica el contenedor, por eso se reutiliza.
function mostrar(lista) {
  contenedorAulas.replaceChildren(...lista.map(crearTarjeta));

  const hayResultados = lista.length > 0;
  avisoSinResultados.hidden = hayResultados;
  if (!hayResultados) {
    avisoSinResultados.textContent =
      `No encontramos aulas con «${buscadorAulas.value.trim()}». Prueba con otro nombre o borra la búsqueda.`;
  }
}

// Minúsculas y sin tildes: «AULA», «aula» y «Aúla» cuentan igual.
// normalize("NFD") separa la tilde de la letra y el replace la quita.
function normalizar(texto) {
  return texto.trim().toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function filtrarPorNombre(consulta) {
  const buscado = normalizar(consulta);
  return aulas.filter((aula) => normalizar(aula.nombre).includes(buscado));
}

// "input" se dispara con cada tecla y también al borrar con la X del campo.
buscadorAulas.addEventListener("input", () => {
  mostrar(filtrarPorNombre(buscadorAulas.value));
});

mostrar(aulas);
