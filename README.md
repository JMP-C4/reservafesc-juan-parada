# ReservaFESC - Equipo Juan Parada

Aplicación web para reservar las aulas de la FESC. Estudiantes y docentes ingresan con su cuenta institucional de Google, ven las aulas y sus franjas libres y solicitan reservas; la administración las aprueba o rechaza, mantiene las aulas y los roles, y docentes y administradores ven estadísticas de uso.

## Laboratorio 5

La práctica individual de David está en [`react/david`](react/david) e incluye componente, props, `map`, `key`, estilos adaptables, estado y búsqueda.

**Sitio publicado:** pendiente de revisión externa y fusión de la cadena de pull requests. No existe todavía una URL pública verificada.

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
git switch Develop
git pull origin Develop

# 1. Base de datos (PostgreSQL en Docker, puerto 5433)
docker compose up -d

# 2. Servidor
cd server
npm install
cp .env.example .env        # en Windows (PowerShell): Copy-Item .env.example .env
npm run db:crear            # crea las tablas y carga los datos de prueba
npm run dev                 # API en http://localhost:3000

# 3. Cliente (en otra terminal, desde la raíz del repositorio)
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

## Sitio publicado

Dirección de GitHub Pages: **https://jmp-c4.github.io/reservafesc-juan-parada/**

| Página | Dirección |
| --- | --- |
| Listado de aulas | https://jmp-c4.github.io/reservafesc-juan-parada/index.html |
| Reserva | https://jmp-c4.github.io/reservafesc-juan-parada/reserva.html |
| Inicio de sesión | https://jmp-c4.github.io/reservafesc-juan-parada/login.html |

**Estado (18/12/2026):** la dirección todavía responde 404. Pages se activa cuando se cumplan estos pasos:

1. Otra persona revisa y fusiona en `main` los PR del sitio (#25 Laboratorio 4 y #26 Laboratorio 5), que traen `css/`, `js/` y `login.html`.
2. El administrador del repositorio (Juan Marco Parada) entra a **Settings > Pages**, elige **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guarda.
3. Pasados uno o dos minutos, se abre la dirección en una ventana privada, se prueban las tres páginas y se revisa en la pestaña **Network** que no haya recursos en 404.
4. Se borra esta línea de estado y se deja solo la dirección verificada.

Las rutas del sitio son relativas (`css/styles.css`, `js/...`), por eso funcionan igual en Pages, que publica dentro de la carpeta `/reservafesc-juan-parada/`.

## Cómo ejecutar la carpeta de React

Cada integrante tiene su versión en `react/<nombre>` (por ejemplo `react/camilo` o `react/david`). Se necesita [Node.js](https://nodejs.org) LTS.

```
cd react/camilo
npm install      # descarga las dependencias en node_modules (no se sube a Git)
npm run dev      # abre el servidor de desarrollo en http://localhost:5173
```

Pruebas rápidas en el buscador: `b2` muestra 1 aula, `1` muestra 3 aulas y `zzz` muestra el mensaje de que no hay resultados.

Para generar la versión de producción se usa `npm run build`, que crea la carpeta `dist/`. Esa carpeta tampoco se sube: está en `.gitignore`.
