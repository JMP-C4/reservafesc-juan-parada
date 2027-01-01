-- Esquema de ReservaFESC. Borra y crea las tablas: solo para desarrollo y pruebas.
DROP TABLE IF EXISTS reservas CASCADE;
DROP TABLE IF EXISTS aulas CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;
DROP TABLE IF EXISTS sesiones CASCADE;

CREATE TABLE usuarios (
  id         SERIAL PRIMARY KEY,
  correo     TEXT NOT NULL UNIQUE,
  nombre     TEXT NOT NULL,
  rol        TEXT NOT NULL DEFAULT 'estudiante'
             CHECK (rol IN ('estudiante', 'docente', 'administrador')),
  activo     BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE aulas (
  id         SERIAL PRIMARY KEY,
  nombre     TEXT NOT NULL UNIQUE,
  capacidad  INTEGER NOT NULL CHECK (capacidad > 0),
  ubicacion  TEXT NOT NULL DEFAULT '',
  activa     BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE reservas (
  id            SERIAL PRIMARY KEY,
  usuario_id    INTEGER NOT NULL REFERENCES usuarios(id),
  aula_id       INTEGER NOT NULL REFERENCES aulas(id),
  fecha         DATE NOT NULL,
  franja        TEXT NOT NULL CHECK (franja IN
                ('06:00-08:00', '08:00-10:00', '10:00-12:00', '14:00-16:00',
                 '16:00-18:00', '18:00-20:00', '20:00-22:00')),        -- RN-01
  personas      INTEGER NOT NULL CHECK (personas > 0),
  motivo        TEXT NOT NULL,
  estado        TEXT NOT NULL DEFAULT 'pendiente'
                CHECK (estado IN ('pendiente', 'aprobada', 'rechazada', 'cancelada')),
  creado_en     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  decidida_por  INTEGER REFERENCES usuarios(id),
  decidida_en   TIMESTAMPTZ,
  -- RN-05: una reserva aprobada o rechazada siempre registra quién y cuándo.
  CONSTRAINT decision_registrada CHECK (
    estado NOT IN ('aprobada', 'rechazada')
    OR (decidida_por IS NOT NULL AND decidida_en IS NOT NULL)
  )
);

-- RN-02: un aula no puede tener dos reservas pendientes o aprobadas en la misma fecha y franja.
CREATE UNIQUE INDEX reservas_activa_unica
  ON reservas (aula_id, fecha, franja)
  WHERE estado IN ('pendiente', 'aprobada');

-- "Mis reservas" (HU08): las reservas de un usuario ordenadas por fecha.
CREATE INDEX reservas_usuario_fecha ON reservas (usuario_id, fecha);
-- Bandeja de pendientes (HU12) y estadísticas por rango de fechas (HU17-HU19).
CREATE INDEX reservas_estado_fecha ON reservas (estado, fecha);
CREATE INDEX reservas_fecha ON reservas (fecha);

-- Sesiones de usuario (formato de connect-pg-simple). La cookie solo guarda el identificador.
CREATE TABLE sesiones (
  sid     VARCHAR PRIMARY KEY,
  sess    JSON NOT NULL,
  expire  TIMESTAMP(6) NOT NULL
);
CREATE INDEX sesiones_expira ON sesiones (expire);
