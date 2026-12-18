# Pruebas del Laboratorio 2

Fecha de ejecución: 17 de diciembre de 2026.

Rama base probada: `main`, commit `25c8f76`.

## Alcance

Se probaron `index.html` y `reserva.html` después de que los PR #12 y #13 fueran aprobados por `JMP-C4` y fusionados en `main` por esa misma cuenta.

## Resultados

| Prueba | Resultado | Observación |
| --- | --- | --- |
| Abrir `index.html` desde un servidor local | Aprobada | Respondió HTTP 200 y mostró el listado de tres aulas. |
| Abrir `reserva.html` desde un servidor local | Aprobada | Respondió HTTP 200 y mostró aula, fecha, franja y botón de envío. |
| Enlace `Aulas` | Aprobada | La ruta `index.html` respondió HTTP 200. |
| Enlace `Reservar` del menú | Aprobada | La ruta `reserva.html` respondió HTTP 200. |
| Enlaces `Reservar` de las tres aulas | Aprobada | Los tres apuntan a `reserva.html`. |
| Enlace `Ingresar` | Resultado esperado | `login.html` respondió HTTP 404 porque la guía indica que se creará después. |
| Encabezado y pie compartidos | Aprobada | Ambas páginas contienen el mismo menú y el texto `Contacto: reservas@ejemplo.com`. |
| Validación W3C de `index.html` | Aprobada | Cero errores y cero advertencias. |
| Validación W3C de `reserva.html` | Aprobada | Cero errores y cero advertencias. |

## Hallazgos

- No se encontraron errores en las rutas que deben funcionar durante el Laboratorio 2.
- El error de `login.html` es conocido y aceptado por la guía.
- El formulario usa `action="/reservas"`; no existe un servidor para procesarlo en esta etapa, por lo que no se considera un defecto del laboratorio.

## Pendiente ajeno a estas pruebas

El README aún no contiene un enlace real de Figma. Debe agregarlo un integrante que tenga acceso al archivo del equipo y pueda confirmar el permiso de visualización.
