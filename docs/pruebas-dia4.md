# Pruebas y documentación del Día 4 · JavaScript y el DOM

## Arquitectura del módulo JavaScript

Todos los scripts se cargan con `defer` en el `<head>` siguiendo el orden exigido por la guía:

- **`index.html`:** `js/datos.js` → `js/app.js` → `js/filtro.js`.
- **`reserva.html`:** `js/datos.js` → `js/reserva.js`.

| Archivo | Responsabilidad |
| --- | --- |
| `js/datos.js` | Arreglo compartido `aulas` (`A103`, `B201`, `C305`, `D110`, `E402`). |
| `js/app.js` | Renderizado dinámico `mostrar(listaDeAulas)` con `createElement` y `textContent`, contador singular/plural (`#contador-aulas`, Parte B3) y mensaje vacío (`#mensaje-lista`, Parte A). |
| `js/filtro.js` | Función única `aplicarFiltros()` que combina búsqueda por nombre (sin distinguir mayúsculas) y capacidad mínima (Parte A). |
| `js/reserva.js` | Validación en `submit` con `preventDefault()`, validación de campos vacíos/inválidos, `find()` con `===`, `Number()` y mensajes en `#mensaje`. |

## Auditoría estática

- `js/datos.js`: sin `innerHTML`, sin `==` / `!=`, sin `var`.
- `js/app.js`: sin `innerHTML`, sin `==` / `!=`, sin `var`.
- `js/filtro.js`: sin `innerHTML`, sin `==` / `!=`, sin `var`.
- `js/reserva.js`: sin `innerHTML`, sin `==` / `!=`, sin `var`.

## Casos de prueba automatizados (22/22 PASS)

| Área | Caso | Entrada | Resultado esperado | Estado |
| --- | --- | --- | --- | --- |
| Listado | Carga inicial | Sin filtros | 5 aulas, contador `"5 aulas"`, mensaje vacío | PASS |
| Filtro | Buscar `"1"` | Nombre = `"1"` | `A103`, `B201`, `D110`, contador `"3 aulas"` | PASS |
| Filtro | Buscar `"b2"` | Nombre = `"b2"` | `B201`, contador `"1 aula"` (singular) | PASS |
| Filtro | Sin resultados | Nombre = `"zzz"` | 0 aulas, `"0 aulas"`, `"Sin resultados para los filtros seleccionados."` | PASS |
| Filtro | Capacidad mínima | Mínimo = `35` | `C305`, `E402`, contador `"2 aulas"` | PASS |
| Filtro | Combinado | `"a"` + `30` | `A103`, contador `"1 aula"` | PASS |
| Filtro | Limpiar filtros | `""` + `""` | Restaura 5 aulas, `"5 aulas"`, limpia mensaje | PASS |
| Reserva | Fecha vacía | `A103`, `""`, `10` | `preventDefault()`, `"Seleccione una fecha"` | PASS |
| Reserva | Personas vacía | `A103`, `2026-12-20`, `""` | `preventDefault()`, `"Ingrese la cantidad de personas"` | PASS |
| Reserva | Personas inválida | `A103`, `2026-12-20`, `0` | `preventDefault()`, `"Ingrese una cantidad válida de personas"` | PASS |
| Reserva | Aula ocupada | `B201`, `2026-12-20`, `5` | `preventDefault()`, `"Aula ocupada"` | PASS |
| Reserva | Sin cupo | `A103`, `2026-12-20`, `40` | `preventDefault()`, `"Sin cupo"` | PASS |
| Reserva | Límite exacto | `A103`, `2026-12-20`, `30` | `preventDefault()`, `"Reserva enviada"` | PASS |
| Reserva | Caso válido | `A103`, `2026-12-20`, `20` | `preventDefault()`, `"Reserva enviada"` | PASS |

## Parte B3 · Contador dinámico con singular y plural

`formatearContador(cantidad)` devuelve `"1 aula"` cuando `cantidad === 1` y `` `${cantidad} aulas` `` en todos los demás casos (`"0 aulas"`, `"2 aulas"`, `"3 aulas"`, `"5 aulas"`). Al ejecutarse dentro de `mostrar(listaDeAulas)`, siempre permanece sincronizado con el listado filtrado.

## Parte C · Daily para la próxima sesión

- **Qué hice:** separé datos (`js/datos.js`), renderizado (`js/app.js`), filtros combinados con mensaje sin resultados (`js/filtro.js`), validación completa del formulario (`js/reserva.js`) y contador singular/plural (Parte B3), verificando 22/22 casos en Node.js y capturas reales en Firefox.
- **Qué me bloquea:** se requiere la revisión y aprobación de otro integrante del equipo para fusionar el PR de Día 3 y luego el de Día 4.
- **Qué haré:** iniciar la migración a React, publicar en GitHub Pages y preparar la demostración del Sprint 1.

## Parte D · Versiones del entorno

- `node --version`: `v26.12.1`
- `npm --version`: `11.20.0`
