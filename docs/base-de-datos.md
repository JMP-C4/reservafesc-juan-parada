# Documento de base de datos · ReservaFESC

La base de datos es **PostgreSQL 16**. El servidor accede a ella con **SQL directo** usando la librería `pg` y consultas con parámetros (`$1`, `$2`…), nunca texto armado con datos del usuario (RNF-01).

## 1. Diagrama entidad-relación

```mermaid
erDiagram
    usuarios ||--o{ reservas : "solicita (usuario_id)"
    usuarios ||--o{ reservas : "decide (decidida_por)"
    aulas    ||--o{ reservas : "se reserva (aula_id)"

    usuarios {
        int id PK
        text correo UK
        text nombre
        text rol
        boolean activo
        timestamptz creado_en
    }
    aulas {
        int id PK
        text nombre UK
        int capacidad
        text ubicacion
        boolean activa
    }
    reservas {
        int id PK
        int usuario_id FK
        int aula_id FK
        date fecha
        text franja
        int personas
        text motivo
        text estado
        timestamptz creado_en
        int decidida_por FK
        timestamptz decidida_en
    }
```

- Un **usuario** hace muchas reservas; una reserva pertenece a un solo usuario.
- Un **aula** tiene muchas reservas; una reserva es de una sola aula.
- Un **administrador** (también un usuario) decide muchas reservas; `decidida_por` queda vacío mientras la reserva está pendiente.

La tabla `sesiones` guarda las sesiones abiertas (sección 7) y no se relaciona con las demás.

## 2. Diccionario de datos

### usuarios

| Campo | Tipo | Obligatorio | Por defecto | Significado |
| --- | --- | --- | --- | --- |
| id | SERIAL | Sí | automático | Identificador del usuario. |
| correo | TEXT | Sí | — | Correo institucional de Google. Único. |
| nombre | TEXT | Sí | — | Nombre que viene de la cuenta de Google. |
| rol | TEXT | Sí | `estudiante` | `estudiante`, `docente` o `administrador`. Solo un administrador lo cambia. |
| activo | BOOLEAN | Sí | `TRUE` | Si es `FALSE`, el usuario no puede ingresar. |
| creado_en | TIMESTAMPTZ | Sí | `NOW()` | Primer ingreso. |

### aulas

| Campo | Tipo | Obligatorio | Por defecto | Significado |
| --- | --- | --- | --- | --- |
| id | SERIAL | Sí | automático | Identificador del aula. |
| nombre | TEXT | Sí | — | Nombre del aula, por ejemplo `A103`. Único. |
| capacidad | INTEGER | Sí | — | Número máximo de personas. Mayor que 0. |
| ubicacion | TEXT | Sí | `''` | Bloque y piso. |
| activa | BOOLEAN | Sí | `TRUE` | Si es `FALSE`, no se puede reservar pero conserva su historial (RN-07). |

### reservas

| Campo | Tipo | Obligatorio | Por defecto | Significado |
| --- | --- | --- | --- | --- |
| id | SERIAL | Sí | automático | Identificador de la reserva. |
| usuario_id | INTEGER | Sí | — | Quien la solicitó. Clave foránea a `usuarios`. |
| aula_id | INTEGER | Sí | — | Aula reservada. Clave foránea a `aulas`. |
| fecha | DATE | Sí | — | Día de la reserva. |
| franja | TEXT | Sí | — | Una de las siete franjas de dos horas (RN-01). |
| personas | INTEGER | Sí | — | Número de asistentes. Mayor que 0 y no mayor que la capacidad (RN-04, se valida en el servidor). |
| motivo | TEXT | Sí | — | Para qué se usa el aula. Hasta 200 caracteres. |
| estado | TEXT | Sí | `pendiente` | `pendiente`, `aprobada`, `rechazada` o `cancelada`. |
| creado_en | TIMESTAMPTZ | Sí | `NOW()` | Cuándo se solicitó. |
| decidida_por | INTEGER | No | `NULL` | Administrador que aprobó o rechazó. Clave foránea a `usuarios`. |
| decidida_en | TIMESTAMPTZ | No | `NULL` | Cuándo se aprobó o rechazó. |

## 3. Reglas de integridad

| Regla | Cómo se garantiza en la base |
| --- | --- |
| Claves primarias | `id SERIAL PRIMARY KEY` en las tres tablas. |
| Claves foráneas | `reservas.usuario_id → usuarios.id`, `reservas.aula_id → aulas.id`, `reservas.decidida_por → usuarios.id`. |
| Campos únicos | `usuarios.correo` y `aulas.nombre`. |
| Valores permitidos | `CHECK` en `usuarios.rol`, `reservas.estado` y `reservas.franja` (las siete franjas de RN-01). |
| Números positivos | `CHECK (capacidad > 0)` y `CHECK (personas > 0)`. |
| RN-02: sin dos reservas activas iguales | Índice único **parcial** `reservas_activa_unica` sobre `(aula_id, fecha, franja)` solo `WHERE estado IN ('pendiente','aprobada')`. Una reserva cancelada o rechazada libera la franja. Si dos personas reservan al mismo tiempo, la base rechaza la segunda y el servidor responde 409. |
| RN-05: queda quién y cuándo | `CHECK decision_registrada`: si el estado es `aprobada` o `rechazada`, `decidida_por` y `decidida_en` no pueden estar vacíos. |
| RN-07: historial de aulas | Las aulas no se borran: se desactivan con `activa = FALSE`, y sus reservas siguen ahí. |

Las reglas que dependen de la fecha actual o de otra tabla (RN-03 fecha posterior a hoy, RN-04 capacidad, RN-06 cancelación) se validan en el servidor, en `server/src/servicios/reservas.servicio.js`. No se ponen como `CHECK`, porque los datos de prueba incluyen reservas en el pasado.

## 4. Índices

| Índice | Columnas | Para qué consulta |
| --- | --- | --- |
| `reservas_activa_unica` | `(aula_id, fecha, franja)` parcial | Impedir choques (RN-02) y consultar la disponibilidad de un aula en una fecha (HU10). |
| `reservas_usuario_fecha` | `(usuario_id, fecha)` | «Mis reservas» ordenadas por fecha (HU08). |
| `reservas_estado_fecha` | `(estado, fecha)` | Bandeja de pendientes (HU12) y tasa de aprobación (HU19). |
| `reservas_fecha` | `(fecha)` | Estadísticas por rango de fechas (HU17, HU18). |
| `sesiones_expira` | `(expire)` | Borrar las sesiones vencidas. |

Los campos únicos (`correo`, `nombre`) ya crean su propio índice.

## 5. Cómo crear la base desde cero

1. Levantar PostgreSQL con Docker desde la carpeta raíz del repositorio:
   ```
   docker compose up -d
   ```
   Crea las bases `reservafesc` (desarrollo) y `reservafesc_pruebas` (pruebas automáticas) en el puerto **5433** del computador. Se usa 5433 para no chocar con un PostgreSQL ya instalado en el 5432.
2. En `server/`, copiar `.env.example` como `.env`.
3. Crear las tablas y cargar los datos de prueba:
   ```
   cd server
   npm install
   npm run db:crear
   ```
   El comando ejecuta `server/src/db/esquema.sql`, que **borra y vuelve a crear** las tablas, y después `server/src/db/semilla.js`.

Sin Docker se puede usar cualquier PostgreSQL 14 o superior: se crea la base y se ajusta `DATABASE_URL` en `.env`.

### Datos de prueba

| Dato | Contenido |
| --- | --- |
| Aulas | Las cinco de los laboratorios: A103 (30), B201 (20), C305 (45), D110 (25) y E402 (60), todas activas. |
| Usuarios | `estudiante@fesc.edu.co` (Laura Martín, estudiante), `docente@fesc.edu.co` (Carlos Rojas, docente), `admin@fesc.edu.co` (Administración FESC, administrador). |
| Reservas | 30, desde 14 días antes hasta 15 días después del día en que se crea la base: 12 aprobadas, 6 pendientes, 6 rechazadas y 6 canceladas. Las pasadas ya están decididas o canceladas. |

Las fechas se calculan a partir del día en que se ejecuta `npm run db:crear`, para que siempre haya reservas pasadas y futuras.

## 6. Consultas de las estadísticas

Están en `server/src/datos/estadisticas.datos.js` y las usa `GET /api/estadisticas?desde&hasta`. Las tres filtran por la **fecha de la reserva** (no por cuándo se creó), con los dos días del rango incluidos.

| Indicador | Cómo se calcula | Consulta |
| --- | --- | --- |
| Ocupación por aula (HU17) | Reservas **aprobadas** del aula ÷ franjas posibles. Franjas posibles = días del rango × 7. | `aulas LEFT JOIN reservas` con `COUNT(...) FILTER (WHERE estado = 'aprobada')`. El `LEFT JOIN` hace que las aulas sin reservas salgan con 0 %. |
| Reservas por día (HU18) | Todas las reservas del día **menos las canceladas** (pendientes, aprobadas y rechazadas cuentan como solicitudes). | `generate_series(desde, hasta, '1 day') LEFT JOIN reservas`: así los días sin reservas salen con 0 y el gráfico no salta días. |
| Tasa de aprobación (HU19) | Aprobadas ÷ (aprobadas + rechazadas). Las pendientes y canceladas no cuentan porque no tienen decisión. | Un solo `SELECT` con dos `COUNT(...) FILTER`. |

- Los porcentajes se redondean a un decimal en el servidor. Si no hay nada que dividir (rango sin decisiones), el resultado es 0 y no un error.
- El rango máximo es de 366 días, para que una petición no recorra toda la tabla sin necesidad.
- Los índices `reservas_fecha` y `reservas_estado_fecha` (sección 4) son los que usan estas consultas para filtrar por fecha.
- **Comprobación:** `server/pruebas/estadisticas.test.js` compara cada cifra de la API con un conteo hecho a mano en SQL sobre los datos de prueba (12 aprobadas y 6 rechazadas → 66.7 %).

## 7. Cambios respecto al modelo de partida

| Cambio | Razón |
| --- | --- |
| Se agregó la tabla `sesiones` (`sid`, `sess`, `expire`). | La sesión se guarda en el servidor y la cookie solo lleva un identificador (RNF-04). Guardarla en PostgreSQL hace que sobreviva a un reinicio del servidor. |
| `ubicacion` tiene valor por defecto `''`. | Permite crear un aula sin conocer todavía su ubicación. |
| `franja` se guarda como texto con `CHECK` (por ejemplo `08:00-10:00`). | Son siete valores fijos (RN-01). El texto se lee directamente en las consultas y en la pantalla, sin una tabla aparte. |
| Las restricciones RN-02 y RN-05 están en la base, además de en el servidor. | Si dos peticiones llegan al mismo tiempo, la base es la última garantía de que no queden dos reservas activas iguales. |
