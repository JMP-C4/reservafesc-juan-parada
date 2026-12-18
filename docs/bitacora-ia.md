# Bitácora de uso de IA

Esta bitácora registra de forma transparente los usos de IA realizados durante el Laboratorio 1. Las acciones y resultados se comprobaron en el repositorio y en GitHub; no se atribuye a otros integrantes trabajo que no esté respaldado por el historial.

## Interpretación de la guía y preparación

- **Qué se preguntó:** Qué exige el paso 2, cuáles son sus prerrequisitos y qué cambia al participar como invitado del repositorio.
- **Qué sirvió:** Identificar que era necesario aceptar la invitación, disponer de acceso de escritura y comprobar `main`, `git status` y `git log --oneline`.
- **Qué se corrigió o verificó:** Se comprobó el repositorio clonado, el remoto SSH dedicado y la sincronización inicial con `origin/main`.

## Rama personal y pull request

- **Qué se preguntó:** Cómo ejecutar los pasos 3 y 4 para David Gonzalez siguiendo la convención de la guía.
- **Qué sirvió:** Crear `feature/david-gonzalez-integrantes`, preparar el commit, publicar la rama y abrir el pull request hacia `main` con el título y la descripción solicitados.
- **Qué se corrigió o verificó:** Se evitó duplicar el nombre de David en el README y se confirmó que la rama local y la remota apuntaban al mismo commit.

## Permisos de colaboración

- **Qué se preguntó:** Por qué GitHub rechazaba inicialmente la creación del pull request.
- **Qué sirvió:** Interpretar el error `must be a collaborator` y determinar que la cuenta invitada necesitaba permiso de colaboración aceptado.
- **Qué se corrigió o verificó:** Tras habilitar el permiso, se creó el PR #1 sin reescribir el historial.

## Resolución del conflicto

- **Qué se preguntó:** Cómo resolver de forma segura el conflicto del PR #1 después de actualizar `main`.
- **Qué sirvió:** Comparar ambos lados del conflicto, retirar los marcadores y conservar los integrantes existentes sin duplicados.
- **Qué se corrigió o verificó:** Se preservaron Juan Marco Parada, David Gonzalez y Camilo Ramirez Acevedo; el PR quedó fusionable antes de ser fusionado por otra persona.

## Auditoría final del laboratorio

- **Qué se preguntó:** Qué partes del Laboratorio 1 estaban completas y cuáles seguían pendientes según la guía y el estado real de GitHub.
- **Qué sirvió:** Contrastar ramas, commits, PR, revisiones, README, evidencias y requisitos del tablero.
- **Qué se corrigió o verificó:** Se detectó que `main` local estaba atrasada, que faltaba el formato exacto del título del README y que no existía esta bitácora.

## Cierre documental

- **Qué se preguntó:** Completar todo lo posible del Laboratorio 1 sin falsificar identidades, aprobar trabajo propio ni reescribir el historial.
- **Qué sirvió:** Actualizar `main` mediante avance rápido, trabajar en una rama nueva y documentar únicamente usos de IA respaldados por esta sesión.
- **Qué se corrigió o verificó:** Se corrigió el encabezado del README y se creó esta bitácora para revisión del equipo mediante pull request.

# Laboratorio 2

## Interpretación y auditoría inicial

- **Qué se preguntó:** Ejecutar la guía del Laboratorio 2 sin sobrescribir trabajo existente, falsificar evidencias ni suplantar revisores.
- **Qué sirvió:** Separar los entregables en las ramas `feature/html-listado`, `feature/html-formulario` y `feature/docs-diseno`, y comprobar primero el repositorio, el historial, los PR y el Project.
- **Qué se corrigió o verificó:** Se confirmó que `main` estaba sincronizada, que no existían los HTML y que la carpeta local de evidencias no rastreada debía preservarse.

## Implementación del listado de aulas

- **Qué se preguntó:** Cómo traducir HU1 a la estructura semántica y a los textos exactos exigidos por la guía.
- **Qué sirvió:** Comprobar de forma automática la presencia de un solo `h1`, tres `article`, el menú acordado y los enlaces hacia `reserva.html`.
- **Qué se corrigió o verificó:** `index.html` fue enviado al W3C Nu Validator y obtuvo cero errores y cero advertencias.

## Implementación del formulario

- **Qué se preguntó:** Cómo construir HU3 respetando el orden de los campos, la relación entre etiquetas y controles, y el envío `POST` solicitado.
- **Qué sirvió:** Verificar `action`, `method`, `label for`, `id`, `name`, la fecha obligatoria y el botón de envío.
- **Qué se corrigió o verificó:** `reserva.html` fue enviado al W3C Nu Validator y obtuvo cero errores y cero advertencias.

## Documentación, evidencias y límites

- **Qué se preguntó:** Cómo completar la documentación sin inventar el enlace de Figma, aprobaciones de terceros o fusiones en `main`.
- **Qué sirvió:** Buscar el enlace en archivos, historial, issues y Project; registrar las validaciones y renders reales; y dejar explícitos los pasos que requieren otro integrante.
- **Qué se corrigió o verificó:** No se encontró un enlace de Figma verificable. Los PR quedaron preparados para revisión ajena y no se aprobaron ni fusionaron desde la cuenta autora.

# Día 3 · CSS moderno y diseño responsive

## Lo que aprendí

- Organizar `css/styles.css` en cinco secciones claras con variables en `:root` permite mantener una sola fuente de verdad para colores y espacios, e incluso crear temas completos (claro, oscuro y alto contraste) sin duplicar reglas de layout.
- Combinar Flexbox en la navegación (una sola dimensión) con CSS Grid `repeat(auto-fit, minmax(15rem, 1fr))` en `.aulas` (dos dimensiones) resuelve el diseño mobile-first con una sola media query a `768 px`.
- Usar `rem` y `:focus-visible` mejora la accesibilidad y la legibilidad en distintos tamaños de pantalla.

## Lo que no entendí (preguntas concretas)

- Cuando el equipo publique el mockup oficial de Figma, ¿conviene mantener los mismos tokens de `:root` o separar tokens semánticos de superficie y bordes por componente?
- En pantallas de `768 px` exactos, `minmax(15rem, 1fr)` acomoda 2 tarjetas arriba y 1 abajo; ¿en el Sprint 1 preferimos dejarlo así o ajustar el mínimo a `13.5rem` para mostrar 3 columnas desde tableta?

## Mi uso de la IA

1. **Prompt 1 (estructura CSS y login):** "Organiza `css/styles.css` en las cinco secciones de la guía D3 con variables en `:root`, variantes de tema para B3 y crea `login.html` para HU2 sin usar `!important` ni estilos en línea."
   - **Qué sirvió:** Base mobile-first consistente, `box-sizing: border-box`, foco visible y formulario accesible en `login.html`.
   - **Qué se corrigió o verificó:** Se ejecutó auditoría estática para confirmar cero apariciones de `!important` y `style="`.
2. **Prompt 2 (verificación de contraste WCAG):** "Calcula la relación de contraste real de los tres temas definidos en `css/styles.css` y verifica cuáles cumplen AA y AAA."
   - **Caso donde el primer resultado fue incompleto y cómo se verificó:** En el borrador inicial del tema oscuro, `--color-primario` era `#e54861` sobre `#1c2128`. Al ejecutar el cálculo matemático WCAG en Python, arrojó **`4.19:1`** (no cumplía AA para texto normal de `4.5:1`). Se corrigió a `#ff6b81`, alcanzando **`5.91:1`** (AA) sobre superficie y **`6.68:1`** dentro de `.boton`.
3. **Prompt 3 (pruebas visuales responsive):** "Captura pantallas en Firefox headless a 390, 540, 768 y 1280 px para `index.html`, `reserva.html`, `login.html` y los temas de B3."
   - **Qué sirvió:** Comprobar visualmente el ajuste del encabezado en `390 px`, la grilla de tarjetas en `540/768/1280 px` y los tres temas con variables.
   - **Qué se corrigió o verificó:** Se revisaron las capturas reales para confirmar ausencia de texto cortado o desplazamiento horizontal.

## Bloqueos

- El enlace de Figma todavía no está registrado en el repositorio ni en el tablero; se usó la paleta base de ejemplo de la guía.
- Por regla del equipo, el PR debe ser revisado y fusionado por otro integrante (sin autofusión).

# Día 4 · JavaScript y el DOM

## Lo que aprendí

- Separar `datos.js`, `app.js`, `filtro.js` y `reserva.js` con `defer` evita errores de carga del DOM y permite reutilizar `mostrar(listaDeAulas)` tanto en la carga inicial como en cada filtro.
- Usar `createElement` y `textContent` en lugar de `innerHTML` previene inyección de HTML y mantiene el código seguro y legible.
- Combinar dos filtros en una sola función `aplicarFiltros()` evita duplicar lógica y garantiza que el contador singular/plural y el mensaje `"Sin resultados..."` se actualicen incluso al borrar los filtros.

## Lo que no entendí (preguntas concretas)

- Cuando pasemos a React en el Día 5, ¿cómo reemplazaremos `mostrar(listaDeAulas)` y los `addEventListener` por estado (`useState`) y renderizado declarativo?
- ¿En qué momento conviene conectar `reserva.html` con el botón `"Reservar"` de cada tarjeta para preseleccionar automáticamente el aula elegida mediante parámetros de URL (`?aula=A103`)?

## Mi uso de la IA

1. **Prompt 1 (separación modular y DOM):** "Implementa `js/datos.js`, `js/app.js`, `js/filtro.js` y `js/reserva.js` siguiendo la guía D4, combinando filtro por nombre y capacidad mínima (Parte A) y agregando un contador singular/plural (Parte B3), sin `innerHTML` ni `==`."
   - **Qué sirvió:** Estructura modular limpia, validaciones de campos vacíos y límites exactos de capacidad.
   - **Qué se corrigió o verificó:** Se ejecutó auditoría estática para confirmar cero `innerHTML`, cero `==` y cero `var`.
2. **Prompt 2 (batería automatizada en Node.js):** "Crea una prueba en Node.js con `vm` para verificar los 22 casos de listado, filtros combinados, borrado de filtros y validación del formulario."
   - **Caso donde el primer resultado fue incompleto y cómo se verificó:** En la primera corrida del mock de prueba fallaron los casos de filtro porque el objeto simulado del DOM no vaciaba `children` cuando el código asignaba `contenedor.textContent = ""`. Se corrigió el setter `textContent` del mock y se volvió a ejecutar logrando **22/22 PASS**, además de comprobar visualmente en Firefox headless.
3. **Prompt 3 (capturas reales de estados interactivos):** "Renderiza en Firefox headless el listado inicial, el filtro con 3 aulas, el caso singular de 1 aula, el estado sin resultados y los tres mensajes del formulario."
   - **Qué sirvió:** Evidencia visual real de cada estado pedido por la guía y la rúbrica D4_07.
   - **Qué se corrigió o verificó:** Se revisaron las capturas reales para confirmar estilos de error/éxito y contraste legible.

## Bloqueos

- El PR de Día 4 depende de la revisión y fusión previa del PR de Día 3 por parte de otro integrante del equipo.
