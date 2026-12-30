# Documento de backend · ReservaFESC

API REST hecha con **Node.js (20.19 o superior)** y **Express 5**. Guarda los datos en PostgreSQL (ver `docs/base-de-datos.md`).

## 1. Estructura de carpetas

```
server/
├── src/
│   ├── index.js            Punto de entrada: levanta el servidor
│   ├── app.js              Arma Express: sesión, rutas y manejo de errores
│   ├── config.js           Lee las variables de entorno
│   ├── documentacion.js    Publica openapi.yaml en /api/docs (Swagger UI)
│   ├── rutas/              Reciben la petición y aplican sesión y rol
│   ├── controladores/      Leen la petición y arman la respuesta HTTP
│   ├── servicios/          Aplican las reglas del negocio (RN-01 a RN-10)
│   ├── datos/              Consultas SQL con parámetros
│   ├── middlewares/        Sesión y rol, registro de peticiones, errores
│   ├── utilidades/         Fechas, franjas, errores con código HTTP
│   └── db/                 Conexión, esquema.sql, datos de prueba
├── pruebas/                Pruebas automáticas con Vitest y Supertest
├── openapi.yaml            Contrato de la API (OpenAPI 3)
└── .env.example            Nombres de las variables de entorno
```

Una petición recorre las capas en este orden (RNF-08):

```
ruta  →  middleware de sesión y rol  →  controlador  →  servicio  →  datos  →  PostgreSQL
```

- **Rutas** (`rutas/*.rutas.js`): dicen qué URL atiende cada controlador y qué rol puede usarla.
- **Controladores** (`controladores/*.controlador.js`): sacan los datos de `req` (parámetros, cuerpo, usuario) y responden con `res.json`. No tienen reglas del negocio.
- **Servicios** (`servicios/*.servicio.js`): validan los datos y aplican las reglas. Si algo no se cumple, lanzan un `ErrorHttp` con el código y el mensaje.
- **Datos** (`datos/*.datos.js`): solo hablan con la base. Cada función es una consulta SQL con parámetros.

## 2. Endpoints

Todas las respuestas son JSON. Los errores tienen la forma `{ "error": "mensaje para el usuario" }`.

El contrato completo, con los datos de entrada, las respuestas y los errores de cada endpoint, está en [`server/openapi.yaml`](../server/openapi.yaml). Con el servidor encendido se puede ver y probar en **http://localhost:3000/api/docs** (Swagger UI). La prueba `documentacion.test.js` llama a cada ruta del archivo y falla si alguna no existe en el servidor, para que la documentación no quede desactualizada.

| Método | Ruta | Rol | Qué hace |
| --- | --- | --- | --- |
| GET | `/api/salud` | Público | Comprueba que el servidor responde. |
| GET | `/api/franjas` | Público | Las siete franjas de RN-01. |
| GET | `/api/docs` | Público | Documentación OpenAPI (Swagger UI). `/api/docs.json` entrega el mismo contrato en JSON. |
| GET | `/api/sesion` | Público | Datos del usuario que ingresó, o `null` si no hay sesión. |
| GET | `/api/aulas` | Con sesión | Aulas activas. El administrador con `?todas=1` ve también las desactivadas. |
| GET | `/api/aulas/:id` | Con sesión | Una aula. |
| GET | `/api/aulas/:id/disponibilidad?fecha=AAAA-MM-DD` | Con sesión | Las siete franjas del aula en esa fecha, libres u ocupadas. |
| POST | `/api/aulas` | Administrador | Crea un aula. |
| PUT | `/api/aulas/:id` | Administrador | Edita un aula, o la desactiva con `activa: false`. |
| GET | `/api/reservas/mias` | Con sesión | Reservas del usuario, ordenadas por fecha y franja. |
| POST | `/api/reservas` | Con sesión | Solicita una reserva (queda pendiente). |
| PATCH | `/api/reservas/:id/cancelar` | Quien la solicitó | Cancela la reserva (RN-06). |
| GET | `/api/reservas/pendientes` | Administrador | Bandeja de reservas pendientes, ordenadas por fecha. |
| PATCH | `/api/reservas/:id/decision` | Administrador | Aprueba o rechaza una pendiente. |
| GET | `/api/estadisticas?desde=AAAA-MM-DD&hasta=AAAA-MM-DD` | Docente y administrador | Ocupación por aula, reservas por día y tasa de aprobación del rango (HU17 a HU19). Las dos fechas son obligatorias. |
| GET | `/api/usuarios` | Administrador | Lista de usuarios con su rol. |
| PATCH | `/api/usuarios/:id/rol` | Administrador | Cambia el rol de un usuario (RN-08). |
| GET | `/auth/opciones` | Público | Qué formas de ingreso están disponibles (Google, desarrollo) y el dominio permitido. |
| GET | `/auth/google` | Público | Envía al usuario a la pantalla de Google. |
| GET | `/auth/google/callback` | Público | Google devuelve aquí al usuario; se abre la sesión y se vuelve al cliente. |
| POST | `/auth/desarrollo` | Público, solo en desarrollo | Ingreso sin Google con un usuario de prueba. |
| POST | `/auth/salir` | Con sesión | Cierra la sesión. |

### Ejemplos

`GET /api/estadisticas?desde=2026-12-01&hasta=2026-12-31` responde `200` con `{ desde, hasta, dias, franjasPosibles, ocupacion: [{ id, nombre, activa, reservadas, porcentaje }], porDia: [{ fecha, cantidad }], tasaAprobacion: { aprobadas, rechazadas, decididas, porcentaje } }`. Errores: 400 si una fecha no tiene el formato `AAAA-MM-DD`, si `desde` es posterior a `hasta` o si el rango pasa de 366 días; 403 para el estudiante.

**Solicitar una reserva**

```http
POST /api/reservas
Content-Type: application/json
Cookie: reservafesc.sid=...

{ "aula_id": 1, "fecha": "2027-01-20", "franja": "08:00-10:00", "personas": 20, "motivo": "Grupo de estudio" }
```

Respuesta `201 Created`:

```json
{ "id": 31, "usuario_id": 1, "aula_id": 1, "aula": "A103", "fecha": "2027-01-20",
  "franja": "08:00-10:00", "personas": 20, "motivo": "Grupo de estudio", "estado": "pendiente",
  "creado_en": "2026-12-29T19:20:00.000Z", "decidida_por": null, "decidida_en": null,
  "solicitante": "Laura Martín", "correo_solicitante": "estudiante@fesc.edu.co" }
```

Errores posibles:

| Código | Cuándo | Mensaje de ejemplo |
| --- | --- | --- |
| 400 | Fecha de hoy o anterior (RN-03) | «La fecha de la reserva debe ser posterior a hoy.» |
| 400 | Más personas que la capacidad (RN-04) | «Sin cupo: el aula A103 tiene 30 puestos.» |
| 400 | Franja que no es de las siete (RN-01), campo vacío o con tipo incorrecto | «La franja no es válida.» |
| 400 | Aula desactivada (RN-07) | «El aula A103 está desactivada y no se puede reservar.» |
| 401 | Sin sesión | «Debe iniciar sesión.» |
| 409 | El aula ya tiene una reserva pendiente o aprobada en esa fecha y franja (RN-02) | «El aula A103 ya está reservada el 2027-01-20 en la franja 08:00-10:00.» |

**Aprobar una reserva**

```http
PATCH /api/reservas/31/decision
Content-Type: application/json

{ "estado": "aprobada" }
```

Respuesta `200 OK` con la reserva, `estado: "aprobada"`, `decidida_por` y `decidida_en` llenos. Errores: 400 si el estado no es `aprobada` ni `rechazada`, 403 si no es administrador, 404 si no existe, 409 si ya no está pendiente.

**Cancelar una reserva**

`PATCH /api/reservas/31/cancelar` responde `200` con `estado: "cancelada"`. Errores: 403 si es de otra persona, 409 si ya está rechazada o cancelada, o si la fecha ya pasó.

**Cambiar un rol**

`PATCH /api/usuarios/2/rol` con `{ "rol": "administrador" }` responde `200` con el usuario. Errores: 400 si el rol no existe, 404 si el usuario no existe, 409 si se intenta quitar el rol al único administrador: «No se puede quitar el rol al único administrador. Nombre otro administrador primero.»

**Crear un aula**

`POST /api/aulas` con `{ "nombre": "F101", "capacidad": 15, "ubicacion": "Bloque F" }` responde `201`. Errores: 400 si falta el nombre o la capacidad no es un entero entre 1 y 500, 409 si el nombre ya existe.

## 3. Autenticación

### Ingreso con Google, paso a paso

El código está en `servicios/autenticacion.servicio.js` y `controladores/autenticacion.controlador.js`, y usa la librería oficial `google-auth-library` (OAuth 2.0 con OpenID Connect).

1. En la pantalla de ingreso, el usuario pulsa **Ingresar con Google**. El navegador va a `GET /auth/google`.
2. El servidor crea un `state` aleatorio, lo guarda en la sesión y redirige a Google pidiendo `openid email profile`. Le pasa `hd=fesc.edu.co` para que Google muestre las cuentas institucionales, pero eso solo es una sugerencia.
3. El usuario elige su cuenta y Google lo devuelve a `GET /auth/google/callback?code=...&state=...`.
4. El servidor comprueba que el `state` sea el mismo que guardó. Si no coincide, vuelve al ingreso con `?error=estado`.
5. Cambia el `code` por un `id_token` y **verifica su firma** con las claves de Google y que fue emitido para nuestro `GOOGLE_CLIENT_ID`.
6. **RN-09, en el servidor:** si `email_verified` no es `true`, o el dominio del correo no es exactamente `DOMINIO_PERMITIDO`, vuelve al ingreso con `?error=no-verificado` o `?error=dominio`. **No se crea ningún usuario.**
7. Busca al usuario por correo. Si no existe, lo crea con rol **estudiante** (HU01). Si existe pero está inactivo, vuelve con `?error=inactivo`.
8. Abre la sesión y redirige al cliente (`CLIENT_URL`). El cliente convierte cada `?error=...` en un mensaje claro (HU02).

Si `GOOGLE_CLIENT_ID` o `GOOGLE_CLIENT_SECRET` están vacíos, `/auth/google` vuelve al ingreso con `?error=google-no-configurado`.

### Configurar Google

1. En [Google Cloud Console](https://console.cloud.google.com), crear un proyecto y configurar la pantalla de consentimiento en modo **de prueba**, agregando como usuarios de prueba los correos del equipo (hasta 100).
2. Crear credenciales **OAuth 2.0 · Aplicación web** con la URI de redirección `http://localhost:3000/auth/google/callback`.
3. Copiar el ID y el secreto en `server/.env` (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`). Ese archivo no se sube a Git.

### Sesión

La sesión se guarda en el servidor (tabla `sesiones`) y el navegador solo recibe una cookie `reservafesc.sid` con estas opciones (RNF-04):

| Opción | Valor | Para qué |
| --- | --- | --- |
| `httpOnly` | `true` | El JavaScript de la página no puede leer la cookie. |
| `sameSite` | `lax` | El navegador no la envía en formularios POST de otros sitios. |
| `secure` | `true` en producción | Solo viaja por HTTPS. |
| `maxAge` | 8 horas | La sesión vence sola. |

Al ingresar, `req.session.regenerate` cambia el identificador de la sesión, y en la sesión se guarda **solo el id del usuario**.

**Ingreso de desarrollo.** `POST /auth/desarrollo` con `{ "correo": "admin@fesc.edu.co" }` abre la sesión de un usuario de prueba sin pasar por Google. Solo existe si `PERMITIR_INGRESO_DESARROLLO=true` **y** `NODE_ENV` no es `production`. Si no, la ruta no se registra y responde 404.

## 4. Autorización

- `requiereSesion` (en `middlewares/sesion.js`) busca al usuario en la base **en cada petición**. El rol nunca se toma de la cookie ni de lo que envía el navegador, así que un cambio de rol aplica en la siguiente petición. Si no hay sesión, o el usuario ya no existe o está inactivo, responde **401**.
- `requiereRol("administrador")` deja pasar solo a esos roles y a los demás les responde **403**, aunque escriban la dirección a mano.
- La regla «solo quien la solicitó puede cancelarla» se revisa en el servicio, porque depende de la reserva.
- **RN-08:** al cambiar un rol, `usuarios.servicio.js` abre una transacción y bloquea (`FOR UPDATE`) las filas de los administradores activos. Si el usuario es el único administrador, responde 409. El bloqueo evita que dos cambios al mismo tiempo dejen el sistema sin administrador.

## 5. Validaciones y manejo de errores

El servidor repite todas las validaciones aunque la pantalla ya las haya hecho (RN-10). Los servicios lanzan un `ErrorHttp(código, mensaje)` y el middleware `manejarErrores` lo convierte en la respuesta JSON.

| Código | Se devuelve cuando |
| --- | --- |
| 400 | Datos inválidos: tipo incorrecto, campo vacío, fecha no válida o no futura, franja que no existe, personas fuera de rango, aula desactivada, JSON mal formado, id que no es un número. |
| 401 | No hay sesión, o venció. |
| 403 | El rol no tiene permiso, o la reserva es de otra persona. |
| 404 | El aula, la reserva o la ruta no existen. |
| 409 | Choque de horario (RN-02), nombre de aula repetido, reserva que ya no está en un estado que permita la acción. |
| 500 | Error inesperado. El usuario ve «Ocurrió un error en el servidor» y el detalle queda en la consola. |

Los números deben llegar como números en el JSON (`"personas": 10`, no `"10"`).

La fecha de «hoy» se calcula con la hora de Colombia (`America/Bogota`), para que RN-03 y RN-06 no dependan de la zona horaria del servidor.

**Registro (RNF-09).** Cada petición se escribe en la consola con fecha, método, ruta, código y duración, por ejemplo `2026-12-29T19:20:00.000Z POST /api/reservas 201 12ms`. Los errores 500 se escriben con su detalle.

## 6. Variables de entorno

Están en `server/.env.example`. El archivo `.env` real no se sube al repositorio (RNF-03).

| Variable | Para qué sirve | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto del servidor. | `3000` |
| `DATABASE_URL` | Conexión a PostgreSQL. | `postgres://reservafesc:reservafesc@localhost:5433/reservafesc` |
| `SESSION_SECRET` | Firma la cookie de sesión. Debe ser largo y aleatorio. | `un-texto-largo-y-aleatorio` |
| `GOOGLE_CLIENT_ID` | ID del cliente OAuth de Google. | `123-abc.apps.googleusercontent.com` |
| `GOOGLE_CLIENT_SECRET` | Secreto del cliente OAuth. | `GOCSPX-...` |
| `GOOGLE_REDIRECT_URI` | Dirección a la que Google devuelve al usuario. | `http://localhost:3000/auth/google/callback` |
| `DOMINIO_PERMITIDO` | Dominio de correo que puede ingresar (RN-09). | `fesc.edu.co` |
| `CLIENT_URL` | Dirección del cliente React. | `http://localhost:5173` |
| `PERMITIR_INGRESO_DESARROLLO` | Habilita `POST /auth/desarrollo`. Nunca en producción. | `true` |

## 7. Cómo ejecutar el servidor y sus pruebas

```
docker compose up -d          # desde la raíz del repositorio: PostgreSQL en el puerto 5433
cd server
cp .env.example .env          # en Windows: copy .env.example .env
npm install
npm run db:crear              # tablas y datos de prueba
npm run dev                   # servidor en http://localhost:3000, se reinicia al guardar
npm test                      # pruebas automáticas
```

Las pruebas usan la base `reservafesc_pruebas`, que se borra y se vuelve a crear antes de cada prueba, así que no tocan los datos de desarrollo. Con otra base se indica en `DATABASE_URL_PRUEBAS`.

| Archivo | Qué prueba |
| --- | --- |
| `pruebas/reservas.test.js` | RN-01 a RN-07 y RN-10: crear, choque de horario, fecha, capacidad, datos inválidos, aula desactivada, aprobar, rechazar, cancelar y «mis reservas». |
| `pruebas/permisos.test.js` | 403 para estudiante y docente en las rutas de administrador, 401 sin sesión, cierre de sesión. |
| `pruebas/autenticacion.test.js` | RN-09 (dominio y correo verificado, sin crear usuario), usuario nuevo como estudiante, `state` inválido, cookie httpOnly, cambio de rol, RN-08. |
| `pruebas/estadisticas.test.js` | Cada cifra del dashboard contra un conteo manual en SQL, rango inválido (400) y estudiante sin permiso (403). |
| `pruebas/documentacion.test.js` | `/api/docs` responde y cada ruta de `openapi.yaml` existe en el servidor. |
| `pruebas/aulas.test.js` | Listado, creación con nombre repetido, desactivación con historial y disponibilidad por franja. |

Resultado al 29 de diciembre de 2026: **45 pruebas, 45 aprobadas**.
