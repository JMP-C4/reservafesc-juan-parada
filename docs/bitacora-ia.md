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

## Proyecto final · Backend y base de datos (Camilo Ramirez)
- **Qué se preguntó:** Construir el servidor Express por capas, el esquema de PostgreSQL y la API de aulas y reservas con las reglas RN-01 a RN-10 de la especificación, partiendo de las aulas y validaciones de los laboratorios.
- **Qué sirvió:** El índice único parcial para RN-02, el `CHECK` para RN-05, leer el rol de la base en cada petición y calcular «hoy» con la hora de Colombia.
- **Qué se corrigió o verificó:** La base de Docker no conectaba porque en el computador ya hay un PostgreSQL 18 instalado en el puerto 5432; se movió la de Docker al 5433 en lugar de detener el servicio. Se ejecutaron las 26 pruebas automáticas contra una base aparte y todas pasaron.

## Proyecto final · Ingreso con Google y roles (Camilo Ramirez)
- **Qué se preguntó:** Implementar el ingreso con Google restringido al dominio (RN-09), la sesión con cookie httpOnly, la administración de roles y RN-08.
- **Qué sirvió:** Verificar la firma del `id_token` con `google-auth-library`, usar un `state` aleatorio y bloquear las filas de administradores con `FOR UPDATE` dentro de una transacción.
- **Qué se corrigió o verificó:** El parámetro `hd` de Google solo es una sugerencia, así que la comprobación del dominio se hace en el servidor comparando el dominio exacto del correo; se probó con `@gmail.com`, `@fesc.edu.co.malo.com` y `@otrofesc.edu.co`, y en ningún caso se crea el usuario. 38 pruebas aprobadas. El flujo real con Google no se pudo probar porque faltan las credenciales del equipo.

## Proyecto final · Cliente React (Camilo Ramirez)
- **Qué se preguntó:** Construir el cliente con React Router a partir del diseño del Laboratorio 3 y los componentes del Laboratorio 5, con pantallas por rol y administración.
- **Qué sirvió:** Copiar `css/styles.css` sin cambios y reutilizar sus clases; calcular la lista filtrada en cada render; un solo `api()` para manejar errores con mensajes claros; filas apiladas en lugar de tablas para el celular.
- **Qué se corrigió o verificó:** Se recorrió toda la app en Edge con los tres roles y 28 comprobaciones, todas aprobadas. Dos comprobaciones fallaron una vez porque la prueba miraba la lista antes de que se recargara; se corrigió la prueba, no la app. La consola mostraba 401 al abrir la página porque `/api/sesion` respondía 401 sin sesión; se cambió para que responda `null`. Los botones no heredaban la tipografía y se corrigió en `app.css`.

## Proyecto final · Dashboard de estadísticas (Camilo Ramirez)
- **Qué se preguntó:** Construir HU17 a HU19 (ocupación por aula, reservas por día y tasa de aprobación) con su endpoint, sus pruebas y la pantalla con gráficos.
- **Qué sirvió:** `generate_series` para que los días sin reservas salgan con 0, `LEFT JOIN` para que las aulas sin reservas aparezcan, y comparar cada cifra de la API con un conteo manual en SQL. Mostrar la tasa como un número grande en lugar de un gráfico.
- **Qué se corrigió o verificó:** Los colores primarios de la marca no pasaron el validador de paletas para gráficos (quedaban muy oscuros en claro y muy claros en oscuro); se eligió `#2f8a5b` / `#4fae7c`, que sí pasan. En modo claro la captura salía con los gráficos vacíos porque se tomaba durante la animación de entrada; se quitó la animación y se volvió a comprobar. Recharts hacía que el paquete pasara de 500 kB y se cargó el dashboard aparte con `React.lazy`. 43 pruebas del servidor aprobadas.

## Proyecto final · Integración continua y documentación (Camilo Ramirez)
- **Qué se preguntó:** Crear el flujo de GitHub Actions (HU25), la documentación OpenAPI de la API, el documento de ingeniería y los pasos de instalación del README, comparando cada apartado con la lista de la especificación.
- **Qué sirvió:** Un servicio de PostgreSQL dentro del flujo de CI para que las pruebas usen una base real; una prueba que llama a cada ruta de `openapi.yaml` para que la documentación no se desactualice; medir los tiempos de respuesta con `curl` en lugar de suponerlos (RNF-05).
- **Qué se corrigió o verificó:** El primer borrador de `openapi.yaml` tenía mal una franja (12:00-14:00 en lugar de 18:00-20:00) y decía que el ingreso de desarrollo responde 404 con un correo desconocido, cuando responde 401; se corrigieron comparando con el código. Se comprobó que la prueba de documentación falla si se agrega una ruta inventada. El documento de ingeniería marca como no hechas las extensiones HU15, HU16, HU20 y HU21, y deja escrito que falta probar Google con credenciales reales, probar Firefox a mano y activar la protección de `main`. 45 pruebas del servidor aprobadas.

## Proyecto final · Informe de cumplimiento de la especificación (Camilo Ramirez)
- **Qué se preguntó:** Redactar un informe en Word que compare cada apartado de la especificación del sistema con lo construido.
- **Qué sirvió:** Revisar la especificación tabla por tabla (roles, RN, modelo de datos, tecnologías, HU, RNF y documentos) y apoyar cada afirmación en una prueba o una captura del repositorio.
- **Qué se corrigió o verificó:** Al comparar se encontró que `docs/ingenieria.md` tenía cruzados los números RNF-01 a RNF-04 (el texto extraído del PDF venía desordenado); se corrigieron. El informe marca como pendientes las credenciales de Google, la protección de `main`, Firefox y las extensiones HU-15, HU-16, HU-20 y HU-21.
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
