# Laboratorio 3 · CSS moderno y diseño responsive

Diseño base: mockup de Figma "aula · espacios" (01 · Listado de aulas · HU1 y 02 · Formulario de reserva · HU3), en tema claro, oscuro y celular.

## Organización del CSS

- Un solo archivo `css/styles.css`, conectado con `<link>` en `index.html` y `reserva.html`.
- `box-sizing: border-box` para todos los elementos.
- Colores, tamaños de letra, espacios y radios definidos como variables en `:root`; los tamaños usan `rem`.
- **Tema oscuro solo con variables:** `:root[data-tema="oscuro"]` redefine los mismos nombres de variables con otros valores; ninguna regla se repite. `js/tema.js` solo cambia el atributo `data-tema`.
- Clases reutilizables con nombres descriptivos tipo BEM (`.tarjeta`, `.tarjeta__titulo`, `.boton`, `.boton--pequeno`, `.menu__enlace--activo`).
- Sin `!important` y sin atributos `style="..."` en el HTML.

## Por qué Flexbox y por qué Grid

- **Menú (Flexbox):** el menú es una lista de enlaces en un solo eje (fila de pestañas en celular, columna en la barra lateral); Flexbox solo necesita cambiar `flex-direction` para pasar de una a otra.
- **Tarjetas (Grid):** las tarjetas forman una cuadrícula de filas y columnas; `repeat(auto-fit, minmax(...))` calcula solo cuántas columnas caben (1, 2 o 3) sin media queries y mantiene la separación uniforme con `gap`.
- **Estructura general (Grid):** en escritorio, `.app` usa `grid-template-columns: 15rem 1fr` para barra lateral fija + contenido.
- **Formulario y resumen (Flexbox con `flex-wrap`):** el resumen se ubica al lado del formulario cuando hay espacio y debajo cuando no, sin otra media query.

## Responsive

Estilos escritos mobile-first con una única media query: `@media (min-width: 48rem)` (768 px), que convierte la barra superior de celular en barra lateral.

| Ancho | Resultado |
|---|---|
| 390 px | Pestañas arriba, 1 columna de tarjetas, franjas horarias apiladas, pie con usuario |
| 768 px | Barra lateral, 2 columnas de tarjetas, resumen debajo del formulario |
| 1280 px | Barra lateral, 3 columnas, resumen al lado del formulario (igual al mockup) |
| 250 px (ancho extra) | Problema encontrado y corregido (ver abajo) |

**Problema encontrado:** a 250 px aparecía desplazamiento horizontal, porque `minmax(15rem, 1fr)` obligaba a cada tarjeta a medir al menos 240 px y el espacio disponible era menor.
**Corrección:** `minmax(min(13rem, 100%), 1fr)`: la tarjeta nunca exige más que el ancho de su contenedor. Además se bajó de 15rem a 13rem para que a 768 px quepan dos columnas en vez de una. Se verificó de nuevo a 250, 300, 390 y 768 px.

## Contraste (WCAG AA: mínimo 4.5:1 para texto normal)

| Tema | Combinación | Colores | Contraste |
|---|---|---|---|
| Claro | Texto principal sobre fondo | `#1b2b24` / `#f2f5f3` | 13.49:1 |
| Claro | Texto secundario sobre tarjeta | `#5b6b63` / `#ffffff` | 5.63:1 |
| Claro | Texto secundario sobre fondo | `#5b6b63` / `#f2f5f3` | 5.13:1 |
| Claro | Texto del botón | `#ffffff` / `#1f4d3d` | 9.60:1 |
| Claro | Texto sobre banner destacado | `#1b2b24` / `#d5e9dd` | 11.66:1 |
| Oscuro | Texto principal sobre tarjeta | `#f1f4f2` / `#282c29` | 12.79:1 |
| Oscuro | Texto secundario sobre tarjeta | `#a7b2ac` / `#282c29` | 6.48:1 |
| Oscuro | Texto del botón | `#15302a` / `#a6dcbf` | 9.15:1 |
| Oscuro | Texto sobre banner destacado | `#f1f4f2` / `#3b5a49` | 6.91:1 |

Todas cumplen AA. Calculado con la fórmula de luminancia relativa de WCAG 2.1; comprobar con https://webaim.org/resources/contrastchecker/ y adjuntar captura en el PR.
