# Brief SP-01 · Adaptar la interfaz aprobada a Saber Pro

- **Rama:** `feat/interfaz` · **Base:** `chore/oleada-1`
- **Lee primero:** `AGENTS.md`, este brief, `data/cuadernillos.json` (esquema v2) y `docs/DISENO.md`.
- **Punto de partida:** el primer commit de esta rama ya copió, sin cambios, la interfaz aprobada por el humano en `saber11-evaluador` 2.0.0 (`index.html`, `assets/`, `tests/*.test.js`, `package.json`, `vercel.json`, `docs/DISENO.md`). El diseño está **aprobado y congelado**: no cambies tokens, tipografía, espaciados, radios ni la disposición. Solo adáptalo a Saber Pro.
- **Referencia de solo lectura:** `~/Desktop/Projects/saber11-evaluador` (el original). No lo modifiques.

## Qué cambia frente a Saber 11

1. **Nombre y metadatos.** "Evaluador Saber Pro" en `<title>`, `h1.brand-name`, `meta description`, `og:title`, `og:description` y `og:url` (`https://saber-pro-evaluador.vercel.app/`). Descripción: "Hoja de respuestas digital para practicar con cuadernillos oficiales del Icfes Saber Pro y verificar tus aciertos con las claves publicadas." Pie de página: enlaces a `https://github.com/y0ner/saber-pro-evaluador`, `.../blob/main/docs/FUENTES.md` y `.../blob/main/LICENSE`. Comentarios de cabecera de los módulos: "Evaluador Saber Pro".
2. **Almacenamiento.** Prefijo `saberpro:v2:` (`saberpro:v2:<id>`, `saberpro:v2:ultimo`, `saberpro:v2:tema`), también en el script de tema de `index.html`. **No hay datos heredados:** elimina `migrarLegado`, las constantes `PREFIJO_LEGADO`/`CLAVE_ULTIMO_LEGADO`, el borrado de la base IndexedDB `Saber11_DB` y sus pruebas. `cargarEstado`, `guardarEstado` y la validación de respuestas se quedan con sus pruebas.
3. **Selector de cuadernillos (42 entradas).** Agrupa por el campo `group` con `<optgroup>`, en este orden: "Competencias genéricas" y luego "Competencias específicas". Dentro de genéricas, el orden de `data/cuadernillos.json`; dentro de específicas, orden alfabético por `area` con `localeCompare(..., 'es')`. Texto de cada opción: `${area} · ${edition}`. Sin `group` → al final, en un grupo "Otros". Por defecto (sin `saberpro:v2:ultimo` válido) se abre el primer cuadernillo de genéricas.
4. **Cuadernillo abierto (`kind: "abierta"`).** Comunicación Escrita 2018 no tiene clave (`questions: []`, `total_questions: 0`, `note`). Para ese cuadernillo:
   - Se muestran la tarjeta de cabecera (título, edición, enlace "Abrir cuadernillo oficial") y el cronómetro, que sigue guardándose en `saberpro:v2:<id>`.
   - Bajo la cabecera, un aviso sobrio con el texto de `note` y una línea: "Redacta tu texto en papel o en un editor y controla el tiempo con el cronómetro." Sin icono de alerta llamativo: mismo estilo de texto secundario.
   - Se ocultan (atributo `hidden`, no solo CSS) el contador de respondidas/dudosas, la barra de progreso, las pestañas de vista, los filtros, la hoja, la vista por pregunta, los botones Limpiar y Calificar (escritorio y barra inferior móvil) y la sección de resultados. Al cambiar a otro cuadernillo todo vuelve a mostrarse.
   - Los atajos de teclado de marcar no hacen nada en este cuadernillo y no hay errores de consola.
   - La lógica de "¿es abierto?" vive en un módulo sin DOM (p. ej. `esAbierto(booklet)` en `assets/js/calificar.js`) con su prueba.
5. **Cuadernillos sin afirmaciones** (Inglés, Diseño de Sistemas Mecánicos 2018, Gestión Financiera 2026, Producción Pecuaria 2018): la sección "Desglose" y la columna "Afirmación" no aparecen. Ya funciona así en Saber 11: verifica que siga igual.
6. **Nombres de área largos** (hasta 58 caracteres, p. ej. "Cuidado de Enfermería en los Ámbitos Clínico y Comunitario"): el título de la tarjeta debe partir línea con naturalidad (`text-wrap: balance` si hace falta) y el `<select>` truncar con puntos suspensivos. Sin desborde horizontal a 320, 360, 412 ni 1366 px.
7. **Texto introductorio:** el mismo de Saber 11 ("Elige un cuadernillo, abre el PDF oficial y marca tus respuestas aquí; se guardan automáticamente en este navegador.").
8. **`package.json`:** `"name": "saber-pro-evaluador"`.
9. **Pruebas copiadas.** `tests/calificar.test.js` y `tests/almacen.test.js` vienen de Saber 11 y fallan (10 de 17) porque usan ids de cuadernillos de Saber 11 y `migrarLegado`. Reescríbelas contra `data/cuadernillos.json` de Saber Pro (p. ej. `lectura_critica_2026`, `ingles_2024` con A–H en la parte 1, `comunicacion_escrita_2018` abierto), quita las de migración y añade las de `esAbierto` y del orden del selector (función pura, p. ej. `agruparCuadernillos(booklets)`).
10. **`docs/DISENO.md`:** cambia el nombre del producto y documenta la vista del cuadernillo abierto y el agrupamiento del selector. Los tokens no cambian.

## Archivos permitidos

- `index.html`, `assets/css/app.css`, `assets/js/app.js`, `assets/js/calificar.js`, `assets/js/almacen.js`
- `tests/calificar.test.js`, `tests/almacen.test.js`
- `package.json`, `docs/DISENO.md`

## Criterios de aceptación

- [ ] `npm test` en verde (Node y Python).
- [ ] `grep -rniE "saber ?11|saber11" index.html assets tests/*.test.js package.json docs/DISENO.md` no devuelve nada.
- [ ] `grep -rn "migrarLegado\|IndexedDB\|indexedDB\|PREFIJO_LEGADO" assets tests` no devuelve nada.
- [ ] El selector tiene 2 `<optgroup>` ("Competencias genéricas" con 7 opciones y "Competencias específicas" con 35), en el orden pedido.
- [ ] Con Comunicación Escrita seleccionada, solo se ven cabecera, aviso y cronómetro; al volver a Lectura Crítica todo reaparece y califica.
- [ ] Inglés 2024 ofrece A–H en las preguntas de la parte 1 y no muestra desglose.
- [ ] Sin emojis, sin `TODO`, sin `catch` vacíos, sin dependencias.
- [ ] `git diff --stat` contra la base solo muestra archivos permitidos.
