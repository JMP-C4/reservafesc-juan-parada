# Estrategia de publicación del Día 5

## Estado verificable

- El Laboratorio 5 parte de `feature/laboratorio-4` en `27f2848d9b1f94b482bfe874ff243f7d061a1e2a`.
- PR #25 está abierto contra `feature/laboratorio-3` y requiere revisión externa.
- No se modificaron los ajustes de GitHub Pages ni se publicó contenido desde una rama no integrada.

## Estrategia preparada

1. Revisar y fusionar externamente PR #25.
2. Revisar y fusionar externamente el PR del Laboratorio 5.
3. Confirmar que la rama objetivo contiene `index.html`, `reserva.html`, `login.html`, `css/` y `js/`.
4. Un administrador configura Pages con **Deploy from a branch**, rama integrada y carpeta `/ (root)`.
5. Registrar en README una línea `Sitio publicado: <URL>` únicamente después de abrir y verificar la URL real.
6. Verificar las tres páginas, estilos, JavaScript, enlaces, formulario y vista móvil.

## Bloqueo

Publicar ahora rompería la trazabilidad solicitada: la base del Día 4 aún no está fusionada y el autor no puede aprobar ni fusionar sus propios PR. Tampoco se debe inventar una URL pública en el README.
