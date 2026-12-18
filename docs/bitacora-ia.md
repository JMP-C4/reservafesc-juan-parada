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

## Laboratorio 3 · CSS y responsive
- **Qué se preguntó:** Cómo crear `css/styles.css` para `index.html` y `reserva.html` cumpliendo la rúbrica del Día 3 (variables, Flexbox, Grid, mobile-first).
- **Qué sirvió:** La estructura de variables en `:root`, el menú con Flexbox, las tarjetas con `grid` `auto-fit`/`minmax` y la media query de 768 px.
- **Qué se corrigió o verificó:** La IA no pudo abrir el archivo de Figma (es privado) y su primera versión usó colores inventados que no se parecían al mockup; se corrigió enviándole capturas del Figma (claro, oscuro y celular) y rehaciendo el CSS a partir de ellas. También dibujó mal los tres "puestos" de la ilustración de las tarjetas (salían como una barra) y se corrigió. Al probar a 250 px se encontró desplazamiento horizontal y se corrigió con `minmax(min(13rem, 100%), 1fr)`. Además, las primeras capturas en navegador sin interfaz parecían cortadas a 390 px, pero eso venía de la herramienta (la ventana no puede ser más angosta de unos 500 px), no del CSS; se verificó cargando la página en iframes de ancho fijo.

## Laboratorio 4 · JavaScript y el DOM
- **Qué se preguntó:** Cómo pasar el listado de aulas a `js/datos.js`, generarlo con `createElement`, filtrarlo por nombre y validar el formulario de reserva contra la capacidad, según la rúbrica del Día 4.
- **Qué sirvió:** Separar datos (`js/datos.js`) y presentación (`mostrar(aulas)` en `js/listado.js`), usar `textContent` en lugar de HTML y `Number()` antes de comparar personas con la capacidad.
- **Qué se corrigió o verificó:** Con `required` en los campos el navegador mostraba sus propios avisos y nunca llegaban los mensajes del JavaScript; se agregó `novalidate` al formulario. Los tres archivos se cargan como scripts clásicos y comparten nombres globales, así que se revisó que no se repitieran (`botones` ya existía en `tema.js`). Se probó en Edge: «a» (8 aulas), «B2» (2), «AULA» (4), «xyz» (mensaje sin resultados), personas 12/5/13 con capacidad 12, campos vacíos, 0 y 2.5; sin errores en consola. La prueba automática de la IA falló una vez por un error de la propia prueba, no del sitio, y se repitió.
