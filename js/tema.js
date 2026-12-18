// Selector de tema claro / oscuro.
// Solo cambia el atributo data-tema en <html>; los colores salen
// de las variables definidas en css/styles.css.
const raiz = document.documentElement;
const botones = document.querySelectorAll("[data-tema-opcion]");

function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  botones.forEach((boton) => {
    boton.setAttribute("aria-pressed", String(boton.dataset.temaOpcion === tema));
  });
  localStorage.setItem("tema", tema);
}

aplicarTema(localStorage.getItem("tema") || "claro");

botones.forEach((boton) => {
  boton.addEventListener("click", () => aplicarTema(boton.dataset.temaOpcion));
});
