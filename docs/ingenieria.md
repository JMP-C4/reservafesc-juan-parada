# Documento de ingeniería · ReservaFESC

Equipo Juan Parada: Juan Marco Parada, David Gonzalez, Camilo Ramirez Acevedo y Nicolas Armando Gamboa Meneses.

Los detalles de cada parte están en [base-de-datos.md](base-de-datos.md), [backend.md](backend.md) y [frontend.md](frontend.md).

## 1. Visión y alcance

Hoy, reservar un aula en la FESC depende de preguntar en persona o por mensajes, y nadie ve de forma clara qué aula está libre ni quién la pidió. ReservaFESC es una aplicación web donde estudiantes y docentes ingresan con su cuenta institucional, ven las aulas, revisan qué franjas están libres y solicitan una reserva. La administración aprueba o rechaza las solicitudes, mantiene las aulas y los roles, y los docentes y administradores ven estadísticas de uso.

**Incluye:** ingreso con Google limitado a `@fesc.edu.co`, tres roles, consulta y filtro de aulas, solicitud, consulta y cancelación de reservas, bandeja de aprobación, administración de aulas y usuarios, dashboard con tres indicadores, API REST documentada con OpenAPI, pruebas automáticas e integración continua.

**No incluye:** pagos, notificaciones, aplicación móvil nativa, varias sedes, reservas de equipos u otros recursos, ni publicación en la nube.

## 2. Requisitos

### Historias de usuario

| HU | Historia (resumen) | Prioridad | Estado | Dónde se comprueba |
| --- | --- | --- | --- | --- |
| HU-01 | Ingresar con la cuenta de Google | Núcleo | Hecha. Falta probarla con las credenciales reales del equipo (sección 7). | `autenticacion.test.js` |
| HU-02 | Solo cuentas del dominio y con correo verificado | Núcleo | Hecha | `autenticacion.test.js` (`@gmail.com`, `@fesc.edu.co.malo.com`, `@otrofesc.edu.co` y correo no verificado) |
| HU-03 | Cerrar sesión | Núcleo | Hecha | `permisos.test.js`, recorrido en Edge |
| HU-04 | Ver solo las opciones de mi rol | Núcleo | Hecha | `permisos.test.js`, recorrido en Edge |
| HU-05 | Listado de aulas en tarjetas | Núcleo | Hecha | `aulas.test.js`, recorrido en Edge |
| HU-06 | Filtrar aulas por nombre o capacidad | Núcleo | Hecha | `textos.test.js` (cliente), recorrido en Edge |
| HU-07 | Solicitar una reserva | Núcleo | Hecha | `reservas.test.js` |
| HU-08 | Ver mis reservas y su estado | Núcleo | Hecha | `reservas.test.js` |
| HU-09 | Cancelar una reserva mía | Núcleo | Hecha | `reservas.test.js` |
| HU-10 | Ver las franjas libres de un aula | Extensión | Hecha | `aulas.test.js` |
| HU-11 | Crear, editar y desactivar aulas | Núcleo | Hecha | `aulas.test.js` |
| HU-12 | Bandeja de reservas pendientes | Núcleo | Hecha | `reservas.test.js` |
| HU-13 | Aprobar o rechazar | Núcleo | Hecha | `reservas.test.js` |
| HU-14 | Ver usuarios y cambiar su rol | Núcleo | Hecha | `autenticacion.test.js` (RN-08) |
| HU-15 | Bloquear un aula por mantenimiento | Extensión | No se hizo | — |
| HU-16 | Historial de cambios de una reserva | Extensión | No se hizo | — |
| HU-17 | Ocupación por aula | Núcleo | Hecha | `estadisticas.test.js` |
| HU-18 | Reservas por día | Núcleo | Hecha | `estadisticas.test.js` |
| HU-19 | Tasa de aprobación | Núcleo | Hecha | `estadisticas.test.js` |
| HU-20 | Top cinco de personas y aulas | Extensión | No se hizo | — |
| HU-21 | Exportar las cifras a CSV | Extensión | No se hizo | — |
| HU-22 | Usar el sistema desde el celular | Núcleo | Hecha | Recorrido en Edge a 390 px en todas las pantallas |
| HU-23 | Mensajes de error claros | Núcleo | Hecha | Pruebas de cada error con su mensaje |
| HU-24 | Pruebas automáticas | Núcleo | Hecha | `npm test` en `server/` y `client/` |
| HU-25 | Integración continua | Núcleo | Hecha en el código (`.github/workflows/ci.yml`). Falta que el administrador marque los trabajos como obligatorios en GitHub. | Pestaña Actions del repositorio |

### Requisitos no funcionales

| Código | Requisito | Cómo se cumple |
| --- | --- | --- |
| RNF-01 | Consultas con parámetros | Todo el SQL usa `$1, $2…`; ver sección 5. |
| RNF-02 | Escapar los datos al mostrarlos | React escribe los datos como texto; el código no usa `innerHTML` ni `dangerouslySetInnerHTML`. |
| RNF-03 | Ningún secreto en el repositorio | `.env` está en `.gitignore`; solo se sube `.env.example` con nombres y valores de ejemplo. |
| RNF-04 | Sesión en cookie httpOnly; rutas privadas con sesión y rol | `requiereSesion` y `requiereRol` en cada ruta privada. |
| RNF-05 | Listado y dashboard en menos de 1 s | Medido con los datos de prueba: listado de aulas 7 ms, mis reservas 6 ms, pendientes 9 ms, dashboard de un año 10 ms (peor caso 34 ms en la primera llamada). |
| RNF-06 | Etiquetas, teclado y contraste | Cada campo tiene `label`; foco visible del Laboratorio 3; colores del gráfico revisados con un validador de contraste. Ver `frontend.md`. |
| RNF-07 | Chrome y Firefox, de 390 a 1280 px | Probado en Edge (mismo motor que Chrome) a 390 y 1280 px. Firefox no se probó de forma automática. |
| RNF-08 | Servidor en rutas, controladores, servicios y datos | Carpetas `rutas/`, `controladores/`, `servicios/`, `datos/`. |
| RNF-09 | Registro de peticiones y errores | `middlewares/registro.js` escribe `fecha MÉTODO ruta código ms`; los errores 500 se registran con su detalle. |
| RNF-10 | Instalar con README, `.env.example` y scripts | `docker compose up -d`, `npm run db:crear` y el README. |

## 3. Arquitectura

```mermaid
flowchart LR
  N["Navegador<br/>React + Vite<br/>(client/)"] -- "JSON por /api y /auth<br/>cookie httpOnly" --> A["API<br/>Node + Express<br/>(server/)"]
  A -- "SQL con parámetros (pg)" --> B[("PostgreSQL 16<br/>Docker")]
  N -. "ingreso" .-> G["Google OAuth 2.0<br/>(OpenID Connect)"]
  G -. "código de autorización" .-> A
  A -- "verifica el id_token" --> G
  CI["GitHub Actions"] -- "npm test y build<br/>en cada pull request" --> A
```

| Componente | Qué hace |
| --- | --- |
| Cliente (`client/`) | Muestra las pantallas según el rol, valida para ayudar al usuario y llama a la API. Nunca habla con la base. |
| API (`server/`) | Autentica, autoriza por rol, aplica las reglas RN-01 a RN-10 y repite todas las validaciones. |
| Base de datos | Guarda usuarios, aulas, reservas y sesiones, y garantiza con restricciones que no haya dos reservas activas en la misma aula, fecha y franja. |
| Google | Confirma quién es la persona. El servidor revisa la firma del token, que el correo esté verificado y el dominio. |
| GitHub Actions | Ejecuta las pruebas del servidor (con su propia base PostgreSQL) y del cliente en cada pull request. |

Dentro del servidor, una petición pasa por **ruta → middleware de sesión y rol → controlador → servicio → datos**. La ruta decide quién puede entrar, el controlador lee la petición, el servicio aplica las reglas y la capa de datos ejecuta el SQL.

## 4. Decisiones

| # | Decisión | Opción elegida | Alternativas | Razón |
| --- | --- | --- | --- | --- |
| 1 | Cómo se maneja la sesión | Sesión en el servidor, guardada en PostgreSQL (`express-session` + `connect-pg-simple`), con una cookie httpOnly que solo lleva el identificador. | JWT guardado en `localStorage`; sesión en memoria. | Un JWT en `localStorage` lo puede leer cualquier script de la página. Con la sesión en el servidor, cerrar sesión la borra de verdad, y al guardarla en la base sobrevive a un reinicio. |
| 2 | Dónde se validan los datos | En los dos lados: la pantalla valida para ayudar y el servidor repite todo (RN-10). Las reglas críticas también están en la base. | Solo en la pantalla; solo en el servidor. | La pantalla se puede saltar con Postman. La base es la última defensa si dos peticiones llegan al mismo tiempo. |
| 3 | Cómo evitar dos reservas en la misma aula, fecha y franja (RN-02) | Índice único parcial `WHERE estado IN ('pendiente','aprobada')`; si se viola, el servidor responde 409. | Consultar primero y luego insertar. | Consultar y luego insertar deja una ventana en la que dos personas reservan lo mismo. El índice lo impide en la base, y las canceladas y rechazadas no ocupan la franja. |
| 4 | Acceso a la base | SQL directo con `pg` y parámetros. | Prisma. | Son tres tablas y el equipo puede leer y explicar cada consulta. Las estadísticas usan `generate_series` y `FILTER`, que se escriben más claro en SQL. |
| 5 | De dónde sale el rol | Se lee de la base en cada petición. | Guardarlo en la sesión al ingresar. | Si el administrador cambia un rol, el cambio vale en la siguiente petición, sin esperar a que la persona vuelva a ingresar. |
| 6 | Comprobación del dominio (RN-09) | En el servidor, comparando el dominio exacto del correo verificado del `id_token`. | Confiar en el parámetro `hd` de Google. | `hd` solo es una sugerencia para la pantalla de Google y se puede quitar de la URL. |
| 7 | Base de datos en desarrollo | PostgreSQL 16 en Docker, en el puerto 5433. | Instalar PostgreSQL en cada computador. | Todos usan la misma versión con un solo comando. Se usa el 5433 porque varios computadores ya tienen un PostgreSQL instalado en el 5432. |
| 8 | Listas en pantallas pequeñas | Filas apiladas en lugar de tablas. | Tablas con desplazamiento lateral. | A 390 px una tabla de cinco columnas obliga a desplazarse de lado (HU-22). |
| 9 | Documentación de la API | Un `openapi.yaml` escrito a mano, publicado con Swagger UI en `/api/docs`, y una prueba que comprueba que cada ruta documentada existe. | Generarlo desde comentarios en el código. | El archivo se lee de una vez y la prueba avisa si la documentación y el código dejan de coincidir. |

## 5. Seguridad

| Riesgo | Cómo se evitó |
| --- | --- |
| Inyección SQL | Todas las consultas usan parámetros (`$1`). Lo único que se arma con texto son listas de columnas fijas escritas en el código, nunca datos del usuario (RNF-01). |
| Robo de la sesión con un script (XSS) | La cookie es `httpOnly`, así que JavaScript no la puede leer. React escribe los datos como texto y no se usa `innerHTML` (RNF-02 y RNF-04). |
| Peticiones falsas desde otro sitio (CSRF) | La cookie es `sameSite: lax`: el navegador no la envía en un `POST`, `PUT` o `PATCH` que venga de otro sitio. |
| Ingreso con una cuenta ajena a la FESC | El servidor verifica la firma del `id_token` con `google-auth-library`, exige `email_verified` y compara el dominio exacto. Se probó con `@gmail.com`, `@fesc.edu.co.malo.com` y `@otrofesc.edu.co`. |
| Robo del inicio de sesión a mitad de camino | Un `state` aleatorio por intento, que se compara a la vuelta de Google. Al ingresar se regenera la sesión. |
| Saltarse el menú escribiendo la dirección | Cada ruta de la API exige sesión (401) y rol (403); el menú y `RutaProtegida` solo ayudan al usuario (RNF-04). |
| Dejar el sistema sin administrador | RN-08 en una transacción con `FOR UPDATE` sobre los administradores activos. |
| Secretos en el repositorio | `.env` ignorado; `SESSION_SECRET` obligatorio al arrancar; cookie `secure` en producción (RNF-03). |
| Peticiones enormes | El cuerpo JSON se limita a 20 kB y el rango del dashboard a 366 días. |
| Ingreso de desarrollo usado en producción | `POST /auth/desarrollo` no existe si `NODE_ENV=production`, aunque la variable esté activa. |

## 6. Pruebas

| Qué | Herramienta | Cómo se ejecuta | Resultado (29 de diciembre de 2026) |
| --- | --- | --- | --- |
| API y reglas RN-01 a RN-10, permisos por rol, ingreso, estadísticas y documentación | Vitest + Supertest, contra la base `reservafesc_pruebas`, que se reinicia en cada prueba | `cd server && npm test` | **45 pruebas, 45 aprobadas** (6 archivos) |
| Funciones del cliente (filtro, contador, textos) | Vitest | `cd client && npm test` | **5 pruebas, 5 aprobadas** |
| Construcción del cliente | Vite | `cd client && npm run build` | Correcta; el dashboard se carga aparte (436 kB) y el resto pesa 289 kB |
| Recorrido completo con los tres roles | Playwright con Microsoft Edge | Script del equipo, no incluido en el repositorio | **28 comprobaciones aprobadas** en dos corridas: menús por rol, filtros, validaciones, RN-02, RN-04, RN-07, RN-08, aprobar, cancelar, 390 px y tema oscuro. Las capturas están en `docs/evidencias-proyecto/`. |
| Rendimiento (RNF-05) | `curl` con sesión de administrador | Ver sección 2 | Todas las respuestas por debajo de 35 ms |
| Integración continua | GitHub Actions | Automática en cada pull request a `main` | Se ejecutará al subir la rama |

## 7. Limitaciones conocidas y qué se haría después

- **Google real:** el flujo está programado y probado con un `id_token` simulado, pero no con las credenciales reales, porque el equipo aún no las ha creado. Hay que crearlas en Google Cloud Console, ponerlas en `server/.env` y probar con una cuenta `@fesc.edu.co` y otra que no lo sea.
- **Protección de `main`:** el flujo de CI ya existe, pero para que un pull request con pruebas fallidas no se pueda unir, el administrador del repositorio debe marcar `servidor` y `cliente` como verificaciones obligatorias.
- **Firefox:** no se probó de forma automática; falta abrir las pantallas a mano en Firefox a 390 y 1280 px.
- **Extensiones sin hacer:** HU-15 (bloqueo por mantenimiento), HU-16 (historial de cambios), HU-20 (top cinco) y HU-21 (exportar a CSV).
- **Publicación:** el sistema corre en local; no se publicó en la nube (es opcional).
- **Siguiente paso sugerido:** HU-16, porque la tabla de reservas ya guarda quién decidió y cuándo, y solo faltaría guardar cada cambio de estado en una tabla de historial.
