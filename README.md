# albita

Cosas compartidas con Albita. Web: https://nadiatecno.github.io/albita/

| Carpeta | Qué es |
|---|---|
| `menu/` | **Qué toca**: menú del día, planificador semanal y lista de la compra. Se instala en el móvil desde el navegador (Añadir a pantalla de inicio). |
| `entreno/` | **Entreno**: el plan de Javier para apuntar pesos y series, ver el progreso y copiar un resumen. Los datos se guardan solo en su móvil; la app no envía nada a nadie. También se instala en el móvil. |

## Actualizar el menú

Cuando cambie el plan hay que editar:
- `menu/plan.js`: las comidas y opciones tal como vienen en el plan (Consejos, PDF).
- `menu/recetas.js`: las cantidades de cada comida (`ING`), las equivalencias de hidratos (`CHT`) y los platos (`PLATOS`).

Los alimentos que no le gustan van en `GUSTOS.evitar` (`menu/recetas.js`).

Al publicar cambios, sube también el número de `?v=` en `menu/index.html` y `menu/sw.js`, y el de `CACHE` en `menu/sw.js`. Si se añaden, quitan o reordenan opciones, sube `rev` en `menu/plan.js` para que se ajusten los menús ya guardados.

El resto de la web no se toca.

## Actualizar el entreno

Cuando Javier mande un plan nuevo, se edita solo `entreno/plan.js` (sesiones, calentamiento, ejercicios y rangos de cada serie). Si un ejercicio mantiene su `id`, se conserva su historial.

## Añadir algo nuevo

Crea una carpeta nueva (p. ej. `recetas/`) con su `index.html` y añade una tarjeta en el `index.html` principal.
