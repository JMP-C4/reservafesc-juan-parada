# Documento de frontend · ReservaFESC

El cliente está hecho con **React 19 y Vite**, y usa **React Router 7** para las rutas. Es la evolución de lo que se construyó en el Módulo 1:

| Laboratorio | Qué se reutilizó |
| --- | --- |
| Laboratorio 3 (CSS) | `css/styles.css` se copió sin cambios como `client/src/estilos/base.css`: variables, barra lateral, tarjetas con ilustración, filtros, franjas, mensajes y tema claro/oscuro del mockup de Figma. |
| Laboratorio 4 (JavaScript) | El filtro sin mayúsculas ni tildes (`normalizar`), la combinación de filtros sin que uno anule al otro, `novalidate` y los mensajes propios del formulario. |
| Laboratorio 5 (React) | `TarjetaAula` recibe el aula por props, la lista se genera con `map` y `key`, el contador «1 aula / 3 aulas» se calcula a partir de la lista filtrada y el formulario usa `useState`, `preventDefault` y `find`. |

La diferencia es que ahora los datos vienen de la API y no de `datos.js`.

## 1. Estructura de carpetas

```
client/
├── index.html
├── vite.config.js          Proxy de /api y /auth al servidor en desarrollo
└── src/
    ├── main.jsx            Monta React con el router y la sesión
    ├── App.jsx             Mapa de rutas
    ├── componentes/        Piezas reutilizables (marco, tarjeta, mensajes…)
    ├── paginas/            Una pantalla por archivo
    │   └── admin/          Pantallas solo para el administrador
    ├── servicios/          Llamadas a la API y estado de la sesión
    ├── utilidades/         Funciones puras: filtros, textos, fechas (con pruebas)
    └── estilos/            base.css (Laboratorio 3) y app.css (lo nuevo)
```

## 2. Mapa de pantallas y rutas

| Ruta | Pantalla | Protegida | Roles |
| --- | --- | --- | --- |
| `/ingreso` | Ingreso con Google (y usuarios de prueba en desarrollo) | No | — |
| `/` | Explorar aulas con filtros | Sí | Todos |
| `/reservar` | Nueva reserva, con franjas libres u ocupadas | Sí | Todos |
| `/mis-reservas` | Mis reservas y cancelación | Sí | Todos |
| `/estadisticas` | Dashboard: ocupación por aula, reservas por día y tasa de aprobación | Sí | Docente y administrador |
| `/admin/pendientes` | Bandeja de pendientes: aprobar o rechazar | Sí | Administrador |
| `/admin/aulas` | Crear, editar, activar y desactivar aulas | Sí | Administrador |
| `/admin/usuarios` | Usuarios y cambio de rol | Sí | Administrador |
| cualquier otra | «Esta página no existe» | Sí | Todos |

- `RutaProtegida` sin roles exige sesión: si no la hay, lleva a `/ingreso`.
- `RutaProtegida roles={["administrador"]}` muestra «No tienes permiso» a los demás roles, aunque escriban la dirección a mano.
- El menú lateral (`MENU` en `Marco.jsx`) solo muestra las opciones del rol del usuario (HU04).
- **Esto solo ayuda al usuario.** La seguridad real está en el servidor, que responde 401 o 403 en cada ruta de la API.

## 3. Componentes principales

| Componente | Qué hace | Qué recibe |
| --- | --- | --- |
| `Marco` | Estructura de las pantallas con sesión: barra lateral con el menú según el rol, usuario, tema y cerrar sesión. Las páginas se pintan en su `<Outlet />`. | Lee el usuario de `useSesion()`. |
| `RutaProtegida` | Deja pasar, lleva al ingreso o muestra «sin permiso». | `roles` (opcional). |
| `TarjetaAula` | Tarjeta del aula con la ilustración del Laboratorio 3 y el botón «Reservar». | `aula` (`id`, `nombre`, `capacidad`, `ubicacion`, `activa`). |
| `Mensaje` | Aviso de error (`role="alert"`) o de éxito (`role="status"`). | `tipo`, `titulo`, `children`. |
| `EstadoReserva` | Insignia de color según el estado. | `estado`. |
| `Encabezado` | Título y descripción de cada pantalla. | `titulo`, `descripcion`, `children`. |
| `SelectorTema` | Botones de tema claro y oscuro. Lo recuerda en `localStorage`. | — |
| `Dashboard` (página) | Filtros de fecha, tres recuadros de cifras y dos gráficos de barras (Recharts) con su tabla de datos. | Pide `/api/estadisticas` cada vez que cambia el rango. |
| `useColorGrafico` | Hook que lee los colores del gráfico desde las variables CSS y los vuelve a leer al cambiar de tema. | — |
| `FormularioAula` (en `AdministrarAulas.jsx`) | Formulario para crear o editar un aula. | `inicial`, `textoBoton`, `alGuardar`, `alCancelar`. |

## 4. Manejo del estado

| Dato | Dónde vive | Por qué |
| --- | --- | --- |
| Usuario con sesión (`usuario`, `cargando`) | Contexto `ProveedorSesion` en `servicios/sesion.jsx` | Lo usan el menú, las rutas protegidas y varias pantallas. Así no se pasa por props de pantalla en pantalla. |
| Lista de aulas, reservas, usuarios | `useState` en cada página | Solo lo usa esa pantalla, y se vuelve a pedir a la API al entrar para tener datos frescos. |
| Filtros de aulas | `useState` en `Aulas` | Campos controlados (`value` + `onChange`). |
| Lista filtrada y contador | **No es estado**: se calcula en cada render con `filtrarAulas(aulas, filtros)` | Si se guardara aparte, podría quedar distinta de la lista (Laboratorio 5, opción B2). |
| Datos del formulario de reserva | Un objeto en `useState` en `NuevaReserva` | Un solo `cambiar` actualiza cualquier campo por su `name`. |
| Franjas libres u ocupadas | `useState` en `NuevaReserva`, con un `useEffect` que se repite al cambiar aula o fecha | Dependen de dos campos y vienen de la API. |
| Rango de fechas del dashboard | `useState` en `Dashboard`, con un `useEffect` que pide los datos al cambiar | Los botones rápidos solo cambian este estado. |
| Tema claro u oscuro | `useState` en `SelectorTema` y `localStorage` | Se recuerda al volver. |

## 5. Cómo se consume la API

- Todas las llamadas pasan por `api(ruta, { metodo, datos })` en `servicios/api.js`. Envía la cookie de sesión, convierte el cuerpo a JSON y, si la respuesta es un error, lanza un `ErrorApi` con el mensaje del servidor (`{ error: "..." }`).
- Si el servidor no responde, el mensaje es «No hay conexión con el servidor». Si responde 401 en medio del uso, la sesión se borra y el usuario vuelve al ingreso.
- **Carga:** cada página muestra «Cargando…» mientras el dato vale `null`, y un mensaje cuando la lista llega vacía.
- **Errores (HU23):** se muestran con el componente `Mensaje`, con el texto que envía el servidor, por ejemplo «Sin cupo: el aula A103 tiene 30 puestos.» Nunca se muestra un código como «409».
- **Validación:** el formulario valida en la pantalla para ayudar (campo vacío, fecha, capacidad), pero el servidor repite todas las validaciones (RN-10).
- En desarrollo, `vite.config.js` reenvía `/api` y `/auth` a `http://localhost:3000`. Así el navegador habla con un solo origen y la cookie viaja sin configurar CORS.

## 6. Guía de estilos

Es la del mockup de Figma del Laboratorio 3. Los valores están en las variables de `base.css`.

| Elemento | Tema claro | Tema oscuro |
| --- | --- | --- |
| Fondo | `#f2f5f3` | `#1d201e` |
| Superficie (tarjetas, paneles) | `#ffffff` | `#282c29` |
| Texto | `#1b2b24` | `#f1f4f2` |
| Primario (botones, logo) | `#1f4d3d` | `#a6dcbf` |
| Éxito | `#2f8a5b` | `#7fd1a5` |
| Error | `#b3261e` | `#f4b8b3` |

- **Tipografía:** Inter, con respaldo Segoe UI, Roboto y Arial. Escala de 11 a 28 px (`--texto-xs` a `--texto-xl`).
- **Espaciado:** de 4 a 32 px (`--espacio-xs` a `--espacio-xl`). **Bordes redondeados:** de 8 a 16 px.
- **Diseño adaptable, mobile-first:** los estilos base son para celular. Con una sola media query de 768 px (`48rem`) aparece la barra lateral fija y las filas pasan de columna a renglón. Las tarjetas usan `grid` con `auto-fit` y `minmax(min(13rem, 100%), 1fr)` (Laboratorio 3).
- Las listas de reservas, aulas y usuarios son **filas apiladas** y no tablas, para que no haya desplazamiento lateral a 390 px.
- `app.css` agrega lo nuevo (ingreso, filas, insignias de estado, formulario en línea) usando las mismas variables, así funciona igual en los dos temas.

### Dashboard

- **Formas:** la tasa de aprobación es un solo número, así que se muestra como recuadro y no como gráfico. La ocupación es una barra horizontal por aula (nombres legibles) y las reservas por día son barras verticales en orden de fecha.
- **Color:** una sola serie por gráfico, así que no hay leyenda. El color `--color-grafico` es `#2f8a5b` en claro y `#4fae7c` en oscuro. Se probaron con un validador de paletas: el primario de la marca (`#1f4d3d` / `#a6dcbf`) tenía buen contraste pero quedaba fuera de la banda de claridad para gráficos, por eso se usa el verde de éxito, que sí pasa.
- **Accesibilidad:** cada gráfico tiene un recuadro «Ver los datos en tabla» y un globo al pasar el mouse con el valor exacto. El texto usa los colores de texto, nunca el color de la barra.
- **Carga diferida:** Recharts pesa unos 430 kB, así que `Dashboard` se carga con `React.lazy` solo cuando alguien abre `/estadisticas`. El resto de la app no lo descarga.
- Las barras se dibujan sin animación (`isAnimationActive={false}`): con la animación, las capturas y los lectores de pantalla podían encontrar el gráfico vacío.

## 7. Accesibilidad y compatibilidad

**Qué se revisó (RNF-06):**
- Todo campo tiene `<label>`. Los selectores de rol de la lista de usuarios tienen una etiqueta solo para lectores de pantalla (`solo-lector`).
- Las franjas son botones de radio dentro de un `<fieldset>` con `<legend>`, y se recorren con el teclado.
- Los mensajes usan `role="alert"` o `role="status"`, y el contador de aulas usa `aria-live="polite"`, para que los lectores de pantalla los anuncien.
- El menú es un `<nav>` con `aria-label`, la opción activa se marca con `NavLink`, y los íconos decorativos llevan `aria-hidden="true"`.
- Los colores son los del Laboratorio 3, donde se revisó el contraste.

**Cómo se probó (RNF-07):** con una prueba automática en Microsoft Edge (motor Chromium, el mismo de Chrome) a 1280 y a 390 px:
- Se recorrieron todas las pantallas con los tres roles.
- Se comprobó que en ninguna pantalla `scrollWidth` supera el ancho de la ventana a 390 px, es decir, que no hay desplazamiento lateral (HU22).
- Las capturas están en `docs/evidencias-proyecto/`.

**Falta:** Firefox no se probó de forma automática. Hay que abrirlo a mano antes de la sustentación.

## 8. Cómo ejecutar el cliente

Primero el servidor (ver `docs/backend.md`). Luego:

```
cd client
npm install
npm run dev        # http://localhost:5173
npm test           # pruebas de los filtros y textos
npm run build      # versión de producción en client/dist (no se sube a Git)
```

Con `PERMITIR_INGRESO_DESARROLLO=true` en el servidor, la pantalla de ingreso muestra botones para entrar como estudiante, docente o administrador sin Google.
