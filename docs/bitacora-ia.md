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

## Laboratorio 3 - CSS y diseño responsive

- **Qué se pidió:** Ejecutar la guía del Día 3 con ramas por rol, CSS mobile-first, pruebas reales, evidencias y un PDF consolidado.
- **Qué aportó la IA:** Interpretó la dependencia de la rama base, preparó cambios separados por sección, construyó la integración, automatizó capturas y midió el ancho real del documento en Chrome.
- **Qué se verificó:** Los HTML ya estaban fusionados en `main`; la hoja CSS carga; no hay desplazamiento horizontal a 390, 768 ni 1280 px; el foco por teclado es visible; los HTML no presentan errores en `html-validate`.
- **Límites respetados:** No se inventó un enlace de Figma, no se aprobaron ni fusionaron PR propios y el Project no se marcó como Done mientras falta revisión externa.

## Laboratorio 4 - JavaScript y DOM

- **Qué se pidió:** Implementar el Laboratorio 4 completo sobre la cabeza verificable del PR #20, sin alterar `main` ni simular revisiones externas.
- **Qué aportó la IA:** Separó datos/listado, filtros y validación en ramas dependientes; integró las mismas modificaciones en `feature/laboratorio-4`; preparó pruebas funcionales reproducibles y consolidó evidencias.
- **Qué se verificó:** Cinco tarjetas dinámicas; filtro por nombre y capacidad; estado sin resultados; reservas válida, sin cupo y en aula ocupada; preselección desde tarjeta; responsive real a 390 y 1280 px; cero errores de consola y de página.
- **Corrección durante las pruebas:** La primera versión del arnés usó una opción incorrecta de viewport y dos campos homónimos. Se corrigió antes de aceptar resultados y se repitieron los siete escenarios con viewport móvil real.
- **Límites respetados:** No se modificó `main`, no se aprobaron ni fusionaron PR propios, no se inventaron aprobaciones ni evidencia de Figma y el Project quedó bajo revisión.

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

## Laboratorio 5 · React y publicación (Camilo Ramirez)
- **Qué se preguntó:** Cómo crear `react/camilo` con Vite, separar `TarjetaAula` y `datos.js`, filtrar con `useState` sin distinguir mayúsculas, agregar el contador (opción B2) y el formulario de reserva (tarea A), y cómo documentar la publicación en GitHub Pages.
- **Qué sirvió:** Calcular `filtradas` y el contador en cada render en lugar de guardarlos en otro estado; usar `aula.nombre` como `key`; `preventDefault` y `find` en el formulario.
- **Qué se corrigió o verificó:** Al probar en Edge apareció un 404 en la consola por `favicon.ico`, que Vite no trae en este proyecto; se agregó `<link rel="icon" href="data:,">` y la consola quedó sin errores. Se verificó que la dirección de Pages todavía responde 404 porque los PR del sitio no están fusionados, así que en el README quedó marcada como pendiente en lugar de darla por publicada. Pruebas: `b2` → 1 aula, `B2` → 1, `1` → 3 aulas, `zzz` → mensaje sin resultados; formulario A103/20 → reserva enviada, B201/10 → ocupada, A103/31 → sin cupo, campos vacíos y 0 → mensaje de validación, sin recargar la página. Capturas en `docs/evidencias-lab5-camilo/`.

## Informe del Laboratorio 5 y tarea individual (Camilo Ramirez)
- **Qué se preguntó:** Redactar el informe de evidencias del Laboratorio 5 y completar las partes C (cierre del Sprint 1) y D (bitácora final del módulo) de la tarea.
- **Qué sirvió:** La estructura del informe (igual a la del Laboratorio 4), las tablas de pruebas armadas con los resultados reales y la organización de las lecciones a partir de las entradas anteriores de esta bitácora.
- **Qué se corrigió o verificó:** Los prompts que aparecen en la bitácora final están marcados como «resumidos», porque esta bitácora guardó la idea de lo que se pidió y no el texto exacto. El estado de las historias se puso «En revisión» y no «Terminado», porque ninguna está en `main` según la definición de terminado. El texto se revisó para que coincida con lo que se puede comprobar en el repositorio.
# Laboratorio 5

## React y cierre del Sprint 1

- **Qué se preguntó:** Ejecutar el Laboratorio 5 desde la cabeza exacta del Laboratorio 4 sin alterar `main`, sin aprobar ni fusionar trabajo propio y conservando evidencia auténtica.
- **Qué sirvió:** Auditar el commit base y PR #25; crear la práctica `react/david`; preparar datos, componente, props, `map`, `key`, estado y búsqueda; automatizar lint, pruebas unitarias, build y cinco escenarios de navegador.
- **Qué se corrigió o verificó:** La primera ejecución reveló una configuración incompatible de ESLint y un aislamiento incompleto de pruebas; ambas se corrigieron. La primera prueba responsive usaba una opción incorrecta de Playwright (`viewportSize`) y detectó un falso ancho de 1280 px; se cambió por `viewport` y la repetición confirmó 390 px, una columna, cero desbordamiento y cero errores de consola.
- **Límite respetado:** No se habilitó GitHub Pages, no se inventó una URL, no se fusionó PR #25 y no se asignaron acciones a identidades del equipo sin confirmación.
