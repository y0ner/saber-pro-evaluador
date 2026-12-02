# Brief SP-02 · README en inglés y español, CONTRIBUTING y CHANGELOG

- **Rama:** `docs/readme` · **Base:** `chore/oleada-1`
- **Lee primero:** `AGENTS.md`, `docs/FUENTES.md`, `tools/fuentes.json`, `data/cuadernillos.json`, `LICENSE` y `docs/agentes/briefs/SP-01-interfaz.md`.
- **Modelo aprobado (solo lectura):** `~/Desktop/Projects/saber11-evaluador/README.md`, `README.es.md`, `CONTRIBUTING.md` y `CHANGELOG.md`. Son la documentación del proyecto hermano, ya publicada y aprobada por el humano. Sigue **la misma estructura, el mismo tono y las mismas reglas**; cambia solo lo que es distinto en Saber Pro. No lo modifiques.

## Reglas de estilo (obligatorias)

- **Cero emojis** en todos los archivos y en los commits.
- **Sin insignias de relleno** y **sin banners generados** (capsule-render, typing-svg). Como máximo una insignia: la licencia MIT (`https://img.shields.io/github/license/y0ner/saber-pro-evaluador`).
- Tono sobrio y técnico, frases cortas, sin adjetivos de marketing.
- Nada inventado: cada número sale de `data/cuadernillos.json`, de este brief o del código.

## Datos del proyecto

- **Nombre visible:** Evaluador Saber Pro (repo `saber-pro-evaluador`). **Versión:** 1.0.0 (primera). **Licencia:** MIT (solo el código).
- **Qué es:** una web para practicar con los cuadernillos oficiales del examen Saber Pro del Icfes: el estudiante marca sus respuestas en una hoja tipo OMR y la app las califica con la tabla de respuestas correctas publicada en cada cuadernillo. Proyecto hermano de [saber11-evaluador](https://github.com/y0ner/saber11-evaluador), con la misma interfaz.
- **Web:** `https://saber-pro-evaluador.vercel.app` · **Repo:** `https://github.com/y0ner/saber-pro-evaluador`.
- **Cuadernillos:** 42 PDF oficiales del Icfes (ediciones 2018, 2024, 2025 y 2026): 7 de competencias genéricas (Lectura Crítica 2026 y 2018, Razonamiento Cuantitativo 2018, Competencias Ciudadanas 2018, Comunicación Escrita 2018, Inglés 2024 y 2018) y 35 de competencias específicas. Calcula tú los totales de preguntas desde `data/cuadernillos.json` y no los redondees.
- **Comunicación Escrita** no tiene clave: la app abre el PDF y ofrece el cronómetro, sin calificar (ver SP-01).
- **Afirmaciones:** el desglose por afirmación aparece cuando el cuadernillo trae afirmaciones completas en su tabla. Inglés y tres cuadernillos específicos (Diseño de Sistemas Mecánicos 2018, Gestión Financiera 2026 y Producción Pecuaria 2018) se califican sin desglose, porque el extractor descarta las afirmaciones si alguna fila sale incompleta.
- **Funciones:** las mismas de la tabla de funciones de `saber11-evaluador/README.md`, más el agrupamiento por competencias genéricas y específicas y la vista del cuadernillo abierto. Sin migración de datos de una versión anterior (no existe).
- **Cómo se verifican los datos, privacidad, por qué los PDF no están en el repo, ejecución local y despliegue:** igual que en saber11-evaluador (mismo extractor, mismos términos de uso del Icfes, `localStorage` con el prefijo `saberpro:v2:`). Pruebas: `python3 -m unittest discover -s tests` y `node --test tests/*.test.js`.
- **Cómo se construyó:** igual que en saber11-evaluador; la interfaz se reutilizó del proyecto hermano y se adaptó a Saber Pro.
- **Aviso:** proyecto independiente y gratuito, sin relación con el Icfes. "Saber Pro" e "Icfes" son de su titular.

## Imágenes (rutas fijas; el jefe las genera después)

- `docs/screenshots/desktop-light.png`, `docs/screenshots/desktop-dark.png`, `docs/screenshots/results-desktop-light.png` (1366 px)
- `docs/screenshots/mobile-sheet-light.png`, `docs/screenshots/mobile-focus-dark.png`, `docs/screenshots/mobile-results-light.png` (412 px)

Misma colocación que en saber11-evaluador.

## Archivos permitidos

- `README.md` (inglés, reescribir), `README.es.md` (**nuevo**), `CONTRIBUTING.md` (**nuevo**), `CHANGELOG.md` (**nuevo**, Keep a Changelog, en inglés)

## Qué hacer

1. **README.md** y **README.es.md** con la estructura del modelo. La sección de cuadernillos lleva dos tablas cortas (genéricas y específicas: área, edición, preguntas) y remite a `docs/FUENTES.md` para URL y SHA-256.
2. **CONTRIBUTING.md:** como el modelo, adaptado (solo PDF del sitio oficial del Icfes; cómo agregar un módulo específico nuevo en `tools/fuentes.json` con su `group`).
3. **CHANGELOG.md:** `## [Unreleased]` vacío y `## [1.0.0] - 2026-12-XX` con lo que trae la primera versión (deja la fecha literal `2026-12-XX`). Enlace al tag al final.
4. Comprueba que cada ancla interna coincida con su encabezado.

## Criterios de aceptación

- [ ] `git diff --stat` contra la base solo muestra los 4 archivos permitidos.
- [ ] `grep -nP '[\x{1F300}-\x{1FAFF}\x{2600}-\x{27BF}\x{2B50}\x{2705}\x{274C}]' README.md README.es.md CONTRIBUTING.md CHANGELOG.md` no devuelve nada.
- [ ] `grep -niE "capsule-render|readme-typing|Estado:|Mantenimiento|for-the-badge" README.md README.es.md` no devuelve nada; `grep -c "img.shields.io" README.md` es 0 o 1.
- [ ] `grep -niE "saber ?11" README.md README.es.md CONTRIBUTING.md CHANGELOG.md` solo devuelve las menciones al proyecto hermano.
- [ ] Los totales de las tablas coinciden con `data/cuadernillos.json`.
- [ ] Las seis rutas de `docs/screenshots/` están referenciadas en ambos README.
