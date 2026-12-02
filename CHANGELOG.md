# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-XX

### Added

- Official answer-key extractor (`tools/extraer_claves.py`, `tools/fuentes.json`) with SHA-256 verification and `--verificar` check mode, generating `data/cuadernillos.json`, `data/cuadernillos.js` (v2 schema), and `docs/FUENTES.md`.
- Initial catalog of 42 official Icfes Saber Pro booklets across the 2018, 2024, 2025, and 2026 editions: 7 generic competency booklets (Lectura Crítica 2026 and 2018, Razonamiento Cuantitativo 2018, Competencias Ciudadanas 2018, Comunicación Escrita 2018, and Inglés 2024 and 2018; 150 keyed questions across 6 gradable booklets plus 1 open-ended prompt) and 35 specific competency booklets (806 questions), totaling 956 keyed questions.
- Per-question valid option sets (`options`) supporting `A`–`D` in 39 gradable booklets and `A`–`H` (questions 1–5) and `A`–`C` (questions 6–25) in English booklets, plus official statement (`afirmacion`) breakdowns when all statement rows validate cleanly (Inglés 2024 and 2018, Diseño de Sistemas Mecánicos 2018, Gestión Financiera 2026, and Producción Pecuaria 2018 grade without breakdown).
- Open-ended booklet support (`kind: "abierta"`, `esAbierto`) for Comunicación Escrita 2018, showing the booklet header, official PDF link, writing prompt notice, and saved timer while hiding the answer sheet, progress indicators, and grading controls.
- Zero-dependency static web interface (`index.html`, `assets/css/app.css`, `assets/js/app.js`) adapted from the sister project [saber11-evaluador](https://github.com/y0ner/saber11-evaluador), with a paper-inspired palette, inline SVG icons, SVG favicon (`assets/img/favicon.svg`), `<optgroup>` booklet selector grouped into `Competencias genéricas` and `Competencias específicas` (sorted alphabetically in Spanish), OMR grid view with filters, question-by-question focus mode with keyboard shortcuts (`A`–`H`, `1`–`8`, arrow keys, `M` to flag) and minimap, elapsed timer, native `<dialog>` clear confirmation, and honest results summary and detail table.
- Light, Dark, and System (`prefers-color-scheme`) theme selector with flash-free startup and locally bundled Public Sans font (`assets/fonts/`, SIL Open Font License 1.1).
- Local browser persistence via `localStorage` using the `saberpro:v2:` key prefix (`saberpro:v2:<id>`, `saberpro:v2:ultimo`, `saberpro:v2:tema`), with no analytics, third-party cookies, or external CDN requests and direct links to official Icfes PDF URLs (`target="_blank" rel="noopener"`).
- Pure DOM-free ES modules (`assets/js/calificar.js`, `assets/js/almacen.js`) and automated unit tests (`tests/test_extraer_claves.py`, `tests/calificar.test.js`, `tests/almacen.test.js`).
- Static deployment configuration (`vercel.json` with cache and security headers, `.vercelignore`) and project governance and documentation files (`README.md`, `README.es.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `LICENSE`, `AGENTS.md`, `docs/DISENO.md`, `.github/pull_request_template.md`).

[Unreleased]: https://github.com/y0ner/saber-pro-evaluador/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/y0ner/saber-pro-evaluador/releases/tag/v1.0.0
