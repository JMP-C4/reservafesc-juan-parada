# Pruebas y documentación del Día 3 · CSS moderno y diseño responsive

## Decisiones de layout (Flexbox vs. Grid)

- **Flexbox (`header` y `nav`):** se eligió Flexbox para el encabezado y el menú porque distribuyen elementos en una sola dimensión (una fila horizontal con `justify-content: space-between` y `align-items: center`), permitiendo un salto limpio (`flex-wrap: wrap`) cuando el ancho es reducido.
- **CSS Grid (`.aulas`):** se eligió Grid con `repeat(auto-fit, minmax(15rem, 1fr))` en la media query de `768 px` porque el listado de tarjetas es bidimensional y se adapta automáticamente a 1, 2 o 3 columnas según el espacio disponible, manteniendo separación uniforme (`gap`).

## Pruebas responsive

Todas las vistas fueron verificadas con **Mozilla Firefox 158.0.1 (headless)** en los anchos exigidos más un ancho intermedio (`540 px`):

| Vista | 390 px (móvil) | 540 px (intermedio) | 768 px (tableta) | 1280 px (escritorio) |
| --- | --- | --- | --- | --- |
| `index.html` | 1 columna, menú en 2 líneas sin desborde | 1 columna, menú en 1 línea | 2 columnas arriba + 1 abajo | 3 columnas uniformes |
| `reserva.html` | Formulario al 100 %, controles cómodos | — | — | — |
| `login.html` | Formulario al 100 %, controles cómodos | — | Formulario limitado a `30rem` | Formulario limitado a `30rem` |

### Ajustes realizados durante la verificación

1. **Encabezado en móvil (`390 px`):** se agregó `flex-wrap: wrap` en `header` y `nav` para que la marca `ReservaFESC` y los tres enlaces se acomoden sin generar barra de desplazamiento horizontal.
2. **Contraste en variante oscura (Parte B3):** al calcular la relación WCAG, el rojo inicial `#e54861` sobre `#1c2128` dio `4.19:1` (por debajo de AA para texto normal). Se ajustó a `#ff6b81`, alcanzando **`5.91:1`** (AA) sobre superficie oscura y **`6.68:1`** con texto `#12151a` dentro de `.boton`.

## Auditoría estática

- `index.html`: sin `!important`, sin atributos `style="..."`, enlace a `css/styles.css` presente.
- `reserva.html`: sin `!important`, sin atributos `style="..."`, enlace a `css/styles.css` presente.
- `login.html`: sin `!important`, sin atributos `style="..."`, `label for` conectado con `id`, `type="email"` y `type="password"`.
- `css/styles.css`: cinco secciones numeradas según la guía, `box-sizing: border-box`, variables en `:root`, unidades `rem` y foco visible con `:focus-visible`.

## Parte B3 · Temas con variables CSS y verificación de contraste WCAG

Los tres temas se obtienen **únicamente cambiando variables CSS** en `:root`, `:root[data-tema="oscuro"]` y `:root[data-tema="alto-contraste"]`.

| Tema | Combinación | Color texto / fondo | Relación | Nivel WCAG |
| --- | --- | --- | --- | --- |
| Claro (base) | Texto principal / fondo | `#222222` / `#f5f5f5` | `14.59:1` | AAA |
| Claro (base) | Texto principal / superficie | `#222222` / `#ffffff` | `15.91:1` | AAA |
| Claro (base) | Texto secundario / superficie | `#555555` / `#ffffff` | `7.46:1` | AAA |
| Claro (base) | Primario / superficie | `#b00020` / `#ffffff` | `7.33:1` | AAA |
| Claro (base) | Botón primario | `#ffffff` / `#b00020` | `7.33:1` | AAA |
| Oscuro (B3) | Texto principal / fondo | `#f0f3f6` / `#12151a` | `16.43:1` | AAA |
| Oscuro (B3) | Texto principal / superficie | `#f0f3f6` / `#1c2128` | `14.53:1` | AAA |
| Oscuro (B3) | Texto secundario / superficie | `#b8c0cc` / `#1c2128` | `8.82:1` | AAA |
| Oscuro (B3) | Primario / superficie | `#ff6b81` / `#1c2128` | `5.91:1` | AA |
| Oscuro (B3) | Botón primario | `#12151a` / `#ff6b81` | `6.68:1` | AA |
| Alto contraste (B3) | Texto principal / fondo | `#000000` / `#ffffff` | `21.00:1` | AAA |
| Alto contraste (B3) | Texto secundario / superficie | `#1a1a1a` / `#ffffff` | `17.40:1` | AAA |
| Alto contraste (B3) | Primario / superficie | `#7a0016` / `#ffffff` | `11.42:1` | AAA |
| Alto contraste (B3) | Botón primario | `#ffffff` / `#7a0016` | `11.42:1` | AAA |

**¿Por qué mejora la variante de alto contraste?** Eleva el texto principal al máximo teórico (`21.00:1`), elimina sombras difusas (`--sombra: none`), usa bordes negros definidos (`#000000`) y oscurece el rojo primario a `#7a0016` (`11.42:1`). Esto facilita leer la pantalla de ReservaFESC en celulares al aire libre con luz solar directa y ayuda a personas con baja visión.

## Nota sobre Figma

El enlace al mockup de Figma aún no figura registrado en `README.md`, en el historial ni en el tablero del repositorio. Se utilizó la paleta de ejemplo de la guía (`#b00020`, `#f5f5f5`, `#222222`, `#cccccc`), fácil de actualizar cambiando solo las variables en `:root` cuando el equipo comparta el enlace oficial.

## Parte C · Daily para la próxima sesión

- **Qué hice:** implementé `css/styles.css` con las cinco secciones mobile-first, creé `login.html` (HU2), agregué las variantes de tema por variables (Parte B3) y verifiqué el contraste y las vistas en 390, 540, 768 y 1280 px.
- **Qué me bloquea:** falta el enlace oficial del mockup de Figma en el repositorio y la revisión de otro integrante para fusionar el pull request.
- **Qué haré:** conectar JavaScript y el DOM (Día 4) para renderizar aulas desde datos, filtrarlas en vivo y validar el formulario de reserva.

## Parte D · Preparación de entorno

- `node --version`: `v26.12.1`
- `npm --version`: `11.20.0`
