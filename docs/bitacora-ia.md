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

## Laboratorio 5 · React y publicación (Camilo Ramirez)
- **Qué se preguntó:** Cómo crear `react/camilo` con Vite, separar `TarjetaAula` y `datos.js`, filtrar con `useState` sin distinguir mayúsculas, agregar el contador (opción B2) y el formulario de reserva (tarea A), y cómo documentar la publicación en GitHub Pages.
- **Qué sirvió:** Calcular `filtradas` y el contador en cada render en lugar de guardarlos en otro estado; usar `aula.nombre` como `key`; `preventDefault` y `find` en el formulario.
- **Qué se corrigió o verificó:** Al probar en Edge apareció un 404 en la consola por `favicon.ico`, que Vite no trae en este proyecto; se agregó `<link rel="icon" href="data:,">` y la consola quedó sin errores. Se verificó que la dirección de Pages todavía responde 404 porque los PR del sitio no están fusionados, así que en el README quedó marcada como pendiente en lugar de darla por publicada. Pruebas: `b2` → 1 aula, `B2` → 1, `1` → 3 aulas, `zzz` → mensaje sin resultados; formulario A103/20 → reserva enviada, B201/10 → ocupada, A103/31 → sin cupo, campos vacíos y 0 → mensaje de validación, sin recargar la página. Capturas en `docs/evidencias-lab5-camilo/`.

## Informe del Laboratorio 5 y tarea individual (Camilo Ramirez)
- **Qué se preguntó:** Redactar el informe de evidencias del Laboratorio 5 y completar las partes C (cierre del Sprint 1) y D (bitácora final del módulo) de la tarea.
- **Qué sirvió:** La estructura del informe (igual a la del Laboratorio 4), las tablas de pruebas armadas con los resultados reales y la organización de las lecciones a partir de las entradas anteriores de esta bitácora.
- **Qué se corrigió o verificó:** Los prompts que aparecen en la bitácora final están marcados como «resumidos», porque esta bitácora guardó la idea de lo que se pidió y no el texto exacto. El estado de las historias se puso «En revisión» y no «Terminado», porque ninguna está en `main` según la definición de terminado. El texto se revisó para que coincida con lo que se puede comprobar en el repositorio.
