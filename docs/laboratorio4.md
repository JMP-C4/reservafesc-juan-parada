# Laboratorio 4 · JavaScript y el DOM

## Archivos

| Archivo | Qué hace |
|---|---|
| `js/datos.js` | Arreglo `aulas` (8 aulas: id, nombre, tipo, capacidad, estilo). Solo datos, no toca el DOM. |
| `js/listado.js` | `mostrar(lista)` pinta las tarjetas con `createElement`; el buscador filtra por nombre. |
| `js/reserva.js` | Llena el `<select>` desde los datos, actualiza el resumen y valida el formulario. |
| `js/tema.js` | Tema claro/oscuro (Lab 3). |

Orden de carga con `defer`: `tema.js` → `datos.js` → `listado.js` / `reserva.js`. Al ser scripts clásicos comparten el ámbito global, por eso `aulas` está disponible en los demás archivos.

## Listado dinámico

- `index.html` solo tiene el contenedor vacío `<div class="tarjetas" id="lista-aulas">`.
- `crearTarjeta(aula)` arma cada tarjeta; `mostrar(lista)` reemplaza el contenido del contenedor con `replaceChildren`. Se usa igual para la carga inicial y para cada búsqueda.
- El botón «Reservar» lleva a `reserva.html?aula=<id>` y el formulario deja esa aula elegida.

## Filtro

- Evento `input`: responde a cada tecla y al borrar.
- `normalizar()` pasa a minúsculas y quita tildes, así «AULA», «aula» y «auditorío» funcionan.
- Sin resultados: se muestra `#sin-resultados` con el texto buscado (puesto con `textContent`).

| Búsqueda | Resultado |
|---|---|
| `a` | 8 aulas |
| `B2` | Laboratorio B201, Sala B205 |
| `AULA` | 4 aulas (Nube, Olivo, Horizonte, Bosque) |
| `xyz` | «No encontramos aulas con «xyz»…» |
| (vacío) | vuelven las 8 |

## Validación del formulario

- `novalidate` en el `<form>` para que los mensajes sean los nuestros y no los del navegador.
- `evento.preventDefault()` evita que la página se recargue.
- `Number(campoPersonas.value)` antes de comparar: como texto, `"9" > "12"` da `true`.
- Mensajes distintos para: aula sin elegir, fecha vacía, franja sin elegir, personas vacío, personas no entero o menor que 1, y personas mayor que la capacidad.
- Los campos con error quedan con `aria-invalid="true"` (borde rojo).

| Aula (capacidad) | Personas | Resultado |
|---|---|---|
| Aula Nube (12) | 12 (igual) | Reserva lista |
| Aula Nube (12) | 5 (menor) | Reserva lista |
| Aula Nube (12) | 13 (mayor) | «Aula Nube recibe hasta 12 personas y pediste 13…» |
| Aula Nube (12) | 9 | Reserva lista (comprueba el uso de `Number`) |
| (vacío) | (vacío) | Tres mensajes: aula, fecha y personas |
| Aula Olivo (24) | 0 / 2.5 | «El número de personas debe ser un entero mayor que 0.» |

## Calidad

- Solo `const` y `let`; comparaciones con `===` / `!==`.
- Ningún `innerHTML`: todo con `createElement` + `textContent`.
- `crearElemento()` evita repetir las tres líneas de crear un nodo.
- Consola (F12) sin errores en ambas páginas.

## Ramas sugeridas

`feature/js-listado` (datos.js + listado.js), `feature/js-filtro` (buscador), `feature/js-formulario` (reserva.js + campo personas), `feature/js-estilos` (CSS de buscador y mensajes). Cada una con su PR, aprobado por otra persona.
