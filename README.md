<div align="center">
  <img src="assets/img/favicon.svg" alt="Evaluador Saber Pro icon" width="96" />
  <h2>Evaluador Saber Pro</h2>
  <h4>Web tool for practicing with official Icfes Saber Pro exam booklets on an OMR-style answer sheet and grading responses against published answer keys.</h4>
  <p><a href="https://saber-pro-evaluador.vercel.app"><strong>Open the web app</strong></a></p>
  <p>
    <a href="https://github.com/y0ner/saber-pro-evaluador/releases/latest"><img src="https://img.shields.io/github/v/release/y0ner/saber-pro-evaluador?label=Release" alt="Release" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/y0ner/saber-pro-evaluador" alt="License: MIT" /></a>
  </p>
  <p>English · <a href="README.es.md">Español</a></p>
  <p>
    <a href="#screenshots">Screenshots</a> &bull;
    <a href="#features">Features</a> &bull;
    <a href="#booklets">Booklets</a> &bull;
    <a href="#privacy">Privacy</a> &bull;
    <a href="#running-locally">Running locally</a> &bull;
    <a href="#contributing">Contributing</a> &bull;
    <a href="#license">License</a>
  </p>
  <p>
    <a href="https://saber-pro-evaluador.vercel.app">Website</a> ·
    <a href="https://github.com/y0ner/saber-pro-evaluador/releases">Releases</a> ·
    <a href="CHANGELOG.md">Changelog</a> ·
    <a href="docs/FUENTES.md">Sources</a>
  </p>
  <p>Current version: <strong>1.0.0</strong> &mdash; <a href="CHANGELOG.md">release notes</a></p>
</div>

---

## Screenshots

<p align="center">
  <img src="docs/screenshots/feature-graphic.png" width="820" alt="Evaluador Saber Pro on desktop and phone" />
</p>

<p align="center">
  <img src="docs/screenshots/mobile/1.png" width="200" alt="Answer sheet on a phone, light theme" />
  <img src="docs/screenshots/mobile/2.png" width="200" alt="One question at a time with options A to H (English booklet)" />
  <img src="docs/screenshots/mobile/3.png" width="200" alt="Results after grading: correct, incorrect, unanswered and time" />
  <img src="docs/screenshots/mobile/4.png" width="200" alt="Breakdown by statement assessed (afirmación)" />
  <br/>
  <img src="docs/screenshots/mobile/5.png" width="200" alt="Question detail filtered to incorrect answers" />
  <img src="docs/screenshots/mobile/6.png" width="200" alt="Comunicación Escrita: open booklet with the timer and no grading" />
  <img src="docs/screenshots/mobile/7.png" width="200" alt="Answer sheet on a phone, dark theme" />
  <img src="docs/screenshots/mobile/8.png" width="200" alt="Results in dark theme" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop/1.png" width="410" alt="Answer sheet on desktop, light theme" />
  <img src="docs/screenshots/desktop/2.png" width="410" alt="Answer sheet on desktop, dark theme" />
  <br/>
  <img src="docs/screenshots/desktop/3.png" width="410" alt="Results and breakdown on desktop, light theme" />
  <img src="docs/screenshots/desktop/4.png" width="410" alt="Breakdown and incorrect answers on desktop, dark theme" />
</p>

<p align="center"><em>Screenshots of the web app taken with headless Chrome at 412 px and 1366 px.</em></p>

## About

Evaluador Saber Pro helps students preparing for Colombia's Saber Pro exam practice with official Icfes booklets directly in the browser. You open the official PDF from Icfes alongside the app, record your choices on a digital OMR sheet or one question at a time, and grade the attempt locally. For open-ended writing (*Comunicación Escrita*), the app opens the official PDF and provides the timer without grading.

After grading, the app reports exact correct, incorrect, and unanswered counts, the overall percentage, and a breakdown by official statement (*afirmación*) when the booklet provides complete statements in its answer key table. It never estimates official Icfes scores or invented performance tiers, and runs as plain static HTML, CSS, and ES modules with zero dependencies.

Sister project of [saber11-evaluador](https://github.com/y0ner/saber11-evaluador), sharing the same interface.

## Features

| Function | Details |
| :--- | :--- |
| Official booklets | 42 Saber Pro booklets from the Icfes website, grouped into *Competencias genéricas* (7) and *Competencias específicas* (35, sorted alphabetically). Each one opens its official PDF in a new tab. |
| Answer sheet | An OMR-style sheet with only the options each question actually has: A–D in 39 graded booklets, and A–H (questions 1–5) and A–C (questions 6–25) in the English booklets. Several columns on desktop, one on phones. |
| One question at a time | Large options, previous and next, a progress map, and keyboard shortcuts (`A`–`H`, `1`–`8`, arrow keys, `M` to flag). |
| Open-ended view | In *Comunicación Escrita* (which has no answer key), shows the booklet header, PDF link, brief writing notice, and timer while hiding answer and grading controls. |
| Flags and filters | Mark questions to review later and filter the sheet by answered, pending, or flagged. |
| Timer and progress | Start, pause, and reset; the time is saved with the answers (and during open-ended writing practice). |
| Automatic saving | Answers and timer stay in the browser between visits (`localStorage` under the `saberpro:v2:` prefix). |
| Grading | Correct, incorrect, and unanswered counts, percentage, and time. No official score or performance level is estimated. |
| Breakdown | Results per statement assessed (*afirmación*) when the booklet provides complete statements. Inglés (2024 and 2018) and three specific booklets (*Diseño de Sistemas Mecánicos*, *Gestión Financiera*, and *Producción Pecuaria*) are graded without a breakdown. |
| Question detail | Your answer next to the official key for every question, filterable by incorrect, correct, or unanswered. |
| Light and dark themes | Follows the system setting or a manual choice. |

## Booklets

The dataset includes 42 official Icfes PDFs across the 2018, 2024, 2025, and 2026 editions: 7 generic competency booklets (150 keyed questions across 6 booklets, plus *Comunicación Escrita* 2018 as an open-ended writing prompt) and 35 specific competency booklets (806 questions), totaling 956 keyed questions. Full official URLs, page counts, and SHA-256 hashes are listed in [docs/FUENTES.md](docs/FUENTES.md).

### Generic competencies

| Area | Edition | Questions |
| :--- | :--- | ---: |
| Lectura Crítica | Sept 2026 | 24 |
| Lectura Crítica | Dec 2018 | 26 |
| Razonamiento Cuantitativo | Dec 2018 | 25 |
| Competencias Ciudadanas | Dec 2018 | 25 |
| Comunicación Escrita | Dec 2018 | Open (no key) |
| Inglés | Sept 2024 | 25 |
| Inglés | Oct 2018 | 25 |
| **Total (7 booklets)** | | **150** |

### Specific competencies

| Area | Edition | Questions |
| :--- | :--- | ---: |
| Análisis de Problemáticas Psicológicas | Dec 2025 | 21 |
| Análisis Económico | June 2026 | 25 |
| Atención en Salud | March 2026 | 23 |
| Comunicación Jurídica | Feb 2026 | 20 |
| Cuidado de Enfermería en los Ámbitos Clínico y Comunitario | Dec 2025 | 17 |
| Diagnóstico y Tratamiento en Salud Oral | Dec 2025 | 25 |
| Diseño de Obras de Infraestructura | Dec 2018 | 21 |
| Diseño de Procesos Industriales | Dec 2018 | 25 |
| Diseño de Sistemas de Control | Nov 2018 | 25 |
| Diseño de Sistemas de Manejo de Impacto Ambiental | Dec 2018 | 24 |
| Diseño de Sistemas Mecánicos | Nov 2018 | 27 |
| Diseño de Sistemas Productivos y Logísticos | Dec 2018 | 26 |
| Diseño de Sistemas, Procesos y Productos Agroindustriales | Dec 2018 | 18 |
| Diseño de Software | Dec 2018 | 25 |
| Enseñar | Feb 2026 | 25 |
| Estudio Proyectual | Dec 2018 | 28 |
| Evaluar | Feb 2026 | 24 |
| Formar | Feb 2026 | 22 |
| Formulación de Proyectos de Ingeniería | Dec 2018 | 22 |
| Formulación, Evaluación y Gestión de Proyectos | Feb 2026 | 20 |
| Fundamentación en Diagnóstico y Tratamiento Médico | Dec 2025 | 22 |
| Generación de Artefactos | Dec 2018 | 25 |
| Gestión de Organizaciones | March 2026 | 25 |
| Gestión del Conflicto | Feb 2026 | 20 |
| Gestión Financiera | Feb 2026 | 20 |
| Información y Control Contable | May 2026 | 20 |
| Intervención en Procesos Sociales | Dec 2018 | 28 |
| Investigación en Ciencias Sociales | March 2026 | 21 |
| Investigación Jurídica | Feb 2026 | 20 |
| Pensamiento Científico | March 2026 | 24 |
| Procesos Comunicativos | Sept 2026 | 18 |
| Producción Agrícola | May 2026 | 27 |
| Producción Pecuaria | Oct 2018 | 26 |
| Promoción de la Salud y Prevención de la Enfermedad | March 2026 | 25 |
| Salud y Bienestar Animal | Dec 2025 | 22 |
| **Total (35 booklets)** | | **806** |

## How answer keys are verified

Answer keys, per-question option sets, and statements in `data/cuadernillos.json` and `data/cuadernillos.js` are never edited by hand. [tools/extraer_claves.py](tools/extraer_claves.py) downloads each PDF from the official URL registered in [tools/fuentes.json](tools/fuentes.json), checks its SHA-256 hash, reads the answer key table at the end of the booklet, and verifies every question number and option range.

If any statement row in a booklet table fails validation (incomplete or misread text), the extractor omits statements for that booklet rather than publishing partial values. This applies to Inglés (2024 and 2018), *Diseño de Sistemas Mecánicos* (2018), *Gestión Financiera* (2026), and *Producción Pecuaria* (2018). For *Comunicación Escrita* (2018), it checks the SHA-256 hash and page count and registers zero keyed questions.

Run `python3 tools/extraer_claves.py --verificar` to check whether any upstream PDF on the Icfes website changed or moved, and run the Python and Node test suites (`python3 -m unittest discover -s tests` and `node --test tests/*.test.js`) to validate the extracted keys and grading logic.

Official PDFs are not stored in this repository. Icfes terms of use (page 3 of each booklet) allow free academic use with attribution and forbid commercial distribution or transformation. Linking directly to the official URL ensures users always open the current publication.

## Privacy

- No user accounts, analytics scripts, or third-party cookies.
- Answers, flagged questions, timer values, and theme preference are saved only in your browser's `localStorage` (`saberpro:v2:` keys).
- All fonts and scripts are served locally with no external CDN requests.
- The only outbound request happens when you click to open an official PDF on the Icfes website.

## Running locally

The app uses ES modules, which browsers do not load over `file://`. Serve the repository root with any static HTTP server:

```bash
git clone https://github.com/y0ner/saber-pro-evaluador.git
cd saber-pro-evaluador
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser. Production deploys as a static site on Vercel with no build step ([vercel.json](vercel.json)).

## Updating the answer keys

Regenerating data requires Python 3.10+ and `poppler-utils` (`pdftotext` and `pdfinfo`):

```bash
python3 tools/extraer_claves.py --verificar
python3 tools/extraer_claves.py
```

If Icfes publishes a new booklet or revision, add an entry to [tools/fuentes.json](tools/fuentes.json) with its `group`, official URL, and SHA-256 hash (`sha256sum file.pdf`), run the extractor, and verify all tests pass:

```bash
python3 -m unittest discover -s tests
node --test tests/*.test.js
```

## Contributing

Contributions are welcome for reporting mismatched keys, adding newly published official Icfes booklets, or fixing bugs within the no-dependency architecture. See [CONTRIBUTING.md](CONTRIBUTING.md) for verification requirements, code rules, and commit guidelines.

## How it was built

A lead agent (Claude Code) verified each PDF and answer key against the Icfes website, adapted the key extractor, and reviewed pull requests. The interface was reused from the sister project [saber11-evaluador](https://github.com/y0ner/saber11-evaluador) and adapted to Saber Pro by Gemini worker agents across separate task branches and git worktrees, each reviewed via pull request. README screenshots are captured directly from the live interface using headless Chrome.

## License

This is an independent, free project with no affiliation with Icfes. "Saber Pro" and "Icfes" belong to the Instituto Colombiano para la Evaluación de la Educación (Icfes).

- **Source code:** [MIT License](LICENSE).
- **Public Sans font (`assets/fonts/`):** SIL Open Font License 1.1 ([assets/fonts/OFL.txt](assets/fonts/OFL.txt)).
- **Booklets, answer keys, and statements:** property of Icfes, used for non-commercial academic practice under its terms of use (see [docs/FUENTES.md](docs/FUENTES.md)).
