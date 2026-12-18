# Pruebas del Día 4

Fecha de ejecución: 18 de diciembre de 2026.

Base verificada: cabeza `b27a02a` del PR #20 (`feature/laboratorio-3`). La integración del Laboratorio 4 se construyó en `feature/laboratorio-4`, sin modificar `main`.

## Entorno

- Servidor local: `python3 -m http.server 4174 --bind 127.0.0.1`.
- Navegador automatizado: Chromium mediante Playwright.
- Resoluciones verificadas: 1280 × 900 y 390 × 844 px.
- Registro completo: `diplomado/evidencias/laboratorio-4/resultados-pruebas.json`.

## Casos funcionales

| Caso | Entrada | Resultado esperado | Resultado observado |
|---|---|---|---|
| Listado inicial | Abrir `index.html` | Cinco tarjetas generadas desde `aulas` | Correcto: cinco tarjetas y estado “5 aulas” |
| Filtro por nombre | `b2` | Solo B201, sin distinguir mayúsculas | Correcto |
| Filtros combinados | Nombre `1`, capacidad mínima `31` | Lista vacía y “Sin resultados” | Correcto |
| Reserva válida | A103, 20 personas | “Reserva enviada” | Correcto |
| Sin cupo | A103, 40 personas | “Sin cupo” | Correcto |
| Aula ocupada | B201, 5 personas | “Aula ocupada” | Correcto |
| Enlace de tarjeta | `reserva.html?aula=C305` | C305 preseleccionada | Correcto |

## Calidad y responsive

- Siete de siete escenarios terminaron correctamente.
- Ningún escenario produjo errores de consola ni excepciones de página.
- No hubo desplazamiento horizontal a 390 ni a 1280 px.
- Los mensajes dinámicos usan `role="status"` y `aria-live="polite"`.
- Los scripts cargan con `defer` y respetan el orden `datos.js`, `app.js`, `filtro.js` en el listado, y `datos.js`, `reserva.js` en el formulario.

## Pendientes externos

- Los PR #20, #21, #22 y #23 requieren revisión de otra persona.
- No se registran aprobaciones ni fusiones propias como si fueran externas.
- `main` permanece sin cambios del Laboratorio 4.
