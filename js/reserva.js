// Formulario de nueva reserva (reserva.html).
// Llena el select con js/datos.js, mantiene el resumen al día y
// valida en el navegador antes de enviar.
const formularioReserva = document.querySelector("#form-reserva");
const campoAula = document.querySelector("#aula");
const campoFecha = document.querySelector("#fecha");
const campoPersonas = document.querySelector("#personas");
const ayudaAula = document.querySelector("#aula-ayuda");
const mensajeReserva = document.querySelector("#mensaje-reserva");
const resumen = {
  aula: document.querySelector("#resumen-aula"),
  fecha: document.querySelector("#resumen-fecha"),
  horario: document.querySelector("#resumen-horario"),
  personas: document.querySelector("#resumen-personas"),
};

// ---------- Opciones del select desde los datos ----------
aulas.forEach((aula) => {
  const opcion = document.createElement("option");
  opcion.value = String(aula.id);
  opcion.textContent = aula.nombre;
  campoAula.append(opcion);
});

// El value de un <select> siempre es texto, por eso se compara con String(id).
function aulaElegida() {
  return aulas.find((aula) => String(aula.id) === campoAula.value);
}

function franjaElegida() {
  const radio = formularioReserva.querySelector('input[name="franja"]:checked');
  return radio === null ? "" : radio.value;
}

// "2026-05-18" → "lunes, 18 de mayo de 2026". Se arma la fecha con
// año, mes y día para que la zona horaria no la corra un día.
function formatearFecha(valor) {
  const [anio, mes, dia] = valor.split("-").map(Number);
  return new Date(anio, mes - 1, dia).toLocaleDateString("es-CO", {
    weekday: "long", day: "numeric", month: "long", year: "numeric",
  });
}

// ---------- Resumen lateral ----------
function actualizarResumen() {
  const aula = aulaElegida();
  ayudaAula.textContent = aula === undefined
    ? "Elige un aula para ver su capacidad."
    : `Capacidad: ${aula.capacidad} personas · Aula ${aula.tipo.toLowerCase()}`;

  resumen.aula.textContent = aula === undefined ? "Sin elegir" : aula.nombre;
  resumen.fecha.textContent = campoFecha.value === "" ? "Sin elegir" : formatearFecha(campoFecha.value);
  resumen.horario.textContent = franjaElegida() === "" ? "Sin elegir" : franjaElegida().replace("-", " – ");
  resumen.personas.textContent = campoPersonas.value === "" ? "Sin indicar" : campoPersonas.value;
}

// ---------- Validación ----------
// Devuelve la lista de problemas; vacía significa que todo está bien.
// Cada caso tiene su propio mensaje para que el usuario sepa qué corregir.
function validar() {
  const errores = [];
  const aula = aulaElegida();

  if (aula === undefined) {
    errores.push({ campo: campoAula, texto: "Elige el aula que quieres reservar." });
  }
  if (campoFecha.value === "") {
    errores.push({ campo: campoFecha, texto: "Elige la fecha de la reserva." });
  }
  if (franjaElegida() === "") {
    errores.push({ campo: null, texto: "Elige una franja horaria." });
  }

  // Number() convierte el texto del input; sin él, "9" > "12" sería true
  // porque se compararían letras, no números.
  const personas = Number(campoPersonas.value);
  if (campoPersonas.value.trim() === "") {
    errores.push({ campo: campoPersonas, texto: "Escribe cuántas personas asistirán." });
  } else if (!Number.isInteger(personas) || personas < 1) {
    errores.push({ campo: campoPersonas, texto: "El número de personas debe ser un entero mayor que 0." });
  } else if (aula !== undefined && personas > aula.capacidad) {
    errores.push({
      campo: campoPersonas,
      texto: `${aula.nombre} recibe hasta ${aula.capacidad} personas y pediste ${personas}. Reduce el grupo o elige un aula más grande.`,
    });
  }

  return errores;
}

// Pinta el mensaje dentro de la página (no con alert).
function mostrarMensaje(tipo, titulo, detalles = []) {
  mensajeReserva.className = `mensaje mensaje--${tipo}`;
  mensajeReserva.replaceChildren();

  const encabezado = document.createElement("p");
  encabezado.className = "mensaje__titulo";
  encabezado.textContent = titulo;
  mensajeReserva.append(encabezado);

  if (detalles.length > 0) {
    const lista = document.createElement("ul");
    detalles.forEach((texto) => {
      const item = document.createElement("li");
      item.textContent = texto;
      lista.append(item);
    });
    mensajeReserva.append(lista);
  }
  mensajeReserva.hidden = false;
}

formularioReserva.addEventListener("submit", (evento) => {
  // Sin esto el navegador enviaría el formulario y recargaría la página.
  evento.preventDefault();

  const errores = validar();
  [campoAula, campoFecha, campoPersonas].forEach((campo) => {
    const tieneError = errores.some((error) => error.campo === campo);
    campo.setAttribute("aria-invalid", String(tieneError));
  });

  if (errores.length > 0) {
    mostrarMensaje("error", "Revisa estos datos antes de reservar:", errores.map((error) => error.texto));
    return;
  }

  const aula = aulaElegida();
  mostrarMensaje(
    "exito",
    `¡Listo! ${aula.nombre} reservada para ${campoPersonas.value} personas (capacidad ${aula.capacidad}).`,
    [`${formatearFecha(campoFecha.value)}, de ${franjaElegida().replace("-", " a ")}.`]
  );
});

formularioReserva.addEventListener("input", actualizarResumen);

// Si se llega desde una tarjeta (reserva.html?aula=3), el aula ya viene elegida.
const aulaDeLaUrl = new URLSearchParams(window.location.search).get("aula");
if (aulas.some((aula) => String(aula.id) === aulaDeLaUrl)) {
  campoAula.value = aulaDeLaUrl;
}
actualizarResumen();
