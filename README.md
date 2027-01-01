# ReservaFESC - Equipo Juan Parada

Aplicación web para reservar aulas y equipos del programa.

## Laboratorio 5

La práctica individual de David está en [`react/david`](react/david) e incluye componente, props, `map`, `key`, estilos adaptables, estado y búsqueda.

**Sitio publicado:** pendiente de revisión externa y fusión de la cadena de pull requests. No existe todavía una URL pública verificada.

### Integrantes

- Juan Marco Parada
- David Gonzalez
- Camilo Ramirez Acevedo
- Nicolas Armando Gamboa Meneses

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
