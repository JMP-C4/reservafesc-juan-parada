# ReservaFESC - Equipo Juan Parada

Aplicación web para reservar las aulas de la FESC. Estudiantes y docentes ingresan con su cuenta institucional de Google, ven las aulas y sus franjas libres y solicitan reservas; la administración las aprueba o rechaza, mantiene las aulas y los roles, y docentes y administradores ven estadísticas de uso.

### Integrantes

- Juan Marco Parada
- David Gonzalez
- Camilo Ramirez Acevedo
- Nicolas Armando Gamboa Meneses

## Tecnologías

React 19 + Vite + React Router + Recharts · Node.js + Express 5 · PostgreSQL 16 · Google OAuth 2.0 · Vitest + Supertest · OpenAPI (Swagger) · GitHub Actions.

## Cómo instalarlo y ejecutarlo

**Requisitos:** Node.js 20.19 o superior, Docker Desktop y Git.

```bash
git clone https://github.com/JMP-C4/reservafesc-juan-parada.git
cd reservafesc-juan-parada

# 1. Base de datos (PostgreSQL en Docker, puerto 5433)
docker compose up -d

# 2. Servidor
cd server
npm install
cp .env.example .env        # en Windows (PowerShell): Copy-Item .env.example .env
npm run db:crear            # crea las tablas y carga los datos de prueba
npm run dev                 # API en http://localhost:3000

# 3. Cliente (en otra terminal)
cd client
npm install
npm run dev                 # abrir http://localhost:5173
```

En desarrollo, la pantalla de ingreso muestra tres usuarios de prueba (estudiante, docente y administrador), así que se puede usar todo sin configurar Google. Para el ingreso real con Google, complete `GOOGLE_CLIENT_ID` y `GOOGLE_CLIENT_SECRET` en `server/.env` siguiendo [docs/backend.md](docs/backend.md#configurar-google).

`npm run db:crear` **borra y vuelve a crear** la base de desarrollo. Úselo para empezar de cero.

## Pruebas

```bash
cd server && npm test       # API y reglas del negocio, contra una base aparte (reservafesc_pruebas)
cd client && npm test       # funciones del cliente
```

Las pruebas también se ejecutan en GitHub Actions en cada pull request hacia `main` ([.github/workflows/ci.yml](.github/workflows/ci.yml)).

## Documentación

| Documento | Contenido |
| --- | --- |
| [docs/ingenieria.md](docs/ingenieria.md) | Visión, historias de usuario hechas, arquitectura, decisiones, seguridad, pruebas y limitaciones |
| [docs/base-de-datos.md](docs/base-de-datos.md) | Diagrama entidad-relación, diccionario de datos, reglas, índices y consultas del dashboard |
| [docs/backend.md](docs/backend.md) | Endpoints, ingreso con Google, roles, validaciones y variables de entorno |
| [docs/frontend.md](docs/frontend.md) | Pantallas, componentes, estado, guía de estilos y accesibilidad |
| http://localhost:3000/api/docs | Documentación interactiva de la API (Swagger), con el servidor encendido |
| [docs/bitacora-ia.md](docs/bitacora-ia.md) | Registro del uso de inteligencia artificial |

## Diseño

El equipo debe agregar aquí el enlace de Figma con permiso de visualización. El enlace no está registrado todavía en el repositorio, su historial, las historias de usuario ni el GitHub Project, por lo que no se incluye uno sin verificación.
