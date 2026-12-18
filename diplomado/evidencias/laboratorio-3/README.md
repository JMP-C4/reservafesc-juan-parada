# Laboratorio 3 - CSS moderno y diseño responsive

Fecha de ejecución: 17 de diciembre de 2026, zona horaria America/Bogota.

## Resultado implementado

- `css/styles.css` con cinco secciones, variables, `box-sizing`, diseño mobile-first y unidades relativas.
- Encabezado y navegación con Flexbox.
- Tarjetas de aulas con Grid, `auto-fit` y `minmax` desde 768 px.
- Botones reutilizables, formulario de reserva y foco de teclado visible.
- `login.html` con correo, contraseña y botón, reutilizando la misma hoja CSS.
- Pruebas reales en Chrome a 390, 768 y 1280 px para las tres páginas.
- Opción B4 completada mediante verificación documentada de contraste.

## Ramas y pull requests

| Rol | Rama | PR | Estado al cierre |
|---|---|---|---|
| Base y menú | `feature/css-base` | #16 | Abierto, revisión solicitada a `JMP-C4` |
| Tarjetas | `feature/css-tarjetas` | #17 | Abierto y apilado sobre la base |
| Formulario | `feature/css-formulario` | #18 | Abierto y apilado sobre la base |
| Responsive | `feature/css-responsive` | #19 | Abierto y apilado sobre la base |
| Integración, login y evidencias | `feature/laboratorio-3` | pendiente al redactar este archivo | Requiere revisión ajena |

Ningún PR fue aprobado ni fusionado por su propia autora. La rama de integración permite verificar el resultado combinado sin alterar `main`.

## Pruebas

- `validacion-html.txt`: ejecución de `html-validate` sin hallazgos; el archivo queda vacío porque la herramienta no reportó errores.
- `pruebas-layout.json`: hoja CSS cargada, contenido esperado, foco visible y ausencia de desbordamiento horizontal en las nueve combinaciones página/ancho.
- `capturas/`: nueve capturas PNG auténticas tomadas con Chrome headless.
- `contraste.md`: opción B4 y relaciones de contraste.

## Criterios de terminado

- La implementación completa está en la rama de integración y funciona en el navegador.
- Las cinco secciones CSS están presentes.
- Las tres páginas pasan validación HTML y pruebas responsive.
- Los PR y el Project están en revisión, no en Done, porque falta aprobación y fusión por otra persona.

## Faltante externo

No existe un enlace verificable al mockup de Figma. No se inventó uno. La paleta y jerarquía aplicadas siguen los requisitos explícitos y el ejemplo visual de la guía; la fidelidad exacta a un mockup externo queda pendiente hasta que el equipo facilite acceso.
