<div align="center">
  <img src="assets/img/favicon.svg" alt="Icono de Evaluador Saber Pro" width="96" />
  <h2>Evaluador Saber Pro</h2>
  <h4>Herramienta web para practicar con cuadernillos oficiales del examen Saber Pro del Icfes en una hoja de respuestas tipo OMR y calificar con las claves publicadas.</h4>
  <p><a href="https://saber-pro-evaluador.vercel.app"><strong>Abrir la web</strong></a></p>
  <p>
    <a href="https://github.com/y0ner/saber-pro-evaluador/releases/latest"><img src="https://img.shields.io/github/v/release/y0ner/saber-pro-evaluador?label=Release" alt="Versión" /></a>
    <a href="LICENSE"><img src="https://img.shields.io/github/license/y0ner/saber-pro-evaluador" alt="Licencia: MIT" /></a>
  </p>
  <p><a href="README.md">English</a> · Español</p>
  <p>
    <a href="#capturas">Capturas</a> &bull;
    <a href="#funciones">Funciones</a> &bull;
    <a href="#cuadernillos">Cuadernillos</a> &bull;
    <a href="#privacidad">Privacidad</a> &bull;
    <a href="#ejecutar-en-local">Ejecutar en local</a> &bull;
    <a href="#contribuir">Contribuir</a> &bull;
    <a href="#licencia">Licencia</a>
  </p>
  <p>
    <a href="https://saber-pro-evaluador.vercel.app">Sitio web</a> ·
    <a href="https://github.com/y0ner/saber-pro-evaluador/releases">Versiones</a> ·
    <a href="CHANGELOG.md">Historial de cambios</a> ·
    <a href="docs/FUENTES.md">Fuentes</a>
  </p>
  <p>Versión actual: <strong>1.0.0</strong> &mdash; <a href="CHANGELOG.md">notas de la versión</a></p>
</div>

---

## Capturas

<p align="center">
  <img src="docs/screenshots/feature-graphic.png" width="820" alt="Evaluador Saber Pro en escritorio y celular" />
</p>

<p align="center">
  <img src="docs/screenshots/mobile/1.png" width="200" alt="Hoja de respuestas en celular con tema claro" />
  <img src="docs/screenshots/mobile/2.png" width="200" alt="Vista pregunta a pregunta con opciones de la A a la H (cuadernillo de Inglés)" />
  <img src="docs/screenshots/mobile/3.png" width="200" alt="Resultados tras calificar: correctas, incorrectas, sin responder y tiempo" />
  <img src="docs/screenshots/mobile/4.png" width="200" alt="Desglose por afirmación evaluada" />
  <br/>
  <img src="docs/screenshots/mobile/5.png" width="200" alt="Detalle por pregunta filtrado por respuestas incorrectas" />
  <img src="docs/screenshots/mobile/6.png" width="200" alt="Comunicación Escrita: cuadernillo abierto con cronómetro y sin calificación" />
  <img src="docs/screenshots/mobile/7.png" width="200" alt="Hoja de respuestas en celular con tema oscuro" />
  <img src="docs/screenshots/mobile/8.png" width="200" alt="Resultados en tema oscuro" />
</p>

<p align="center">
  <img src="docs/screenshots/desktop/1.png" width="410" alt="Hoja de respuestas en escritorio con tema claro" />
  <img src="docs/screenshots/desktop/2.png" width="410" alt="Hoja de respuestas en escritorio con tema oscuro" />
  <br/>
  <img src="docs/screenshots/desktop/3.png" width="410" alt="Resultados y desglose en escritorio con tema claro" />
  <img src="docs/screenshots/desktop/4.png" width="410" alt="Desglose y respuestas incorrectas en escritorio con tema oscuro" />
</p>

<p align="center"><em>Capturas de la aplicación web tomadas con Chrome headless a 412 px y 1366 px.</em></p>

## Acerca del proyecto

Evaluador Saber Pro está pensado para estudiantes que se preparan para el examen Saber Pro del Icfes en Colombia. Permite abrir el cuadernillo PDF oficial desde el sitio del Icfes junto a la aplicación, marcar las respuestas en una hoja OMR o pregunta a pregunta y obtener la calificación directamente en el navegador. En la prueba abierta de escritura (*Comunicación Escrita*), la aplicación abre el PDF oficial y ofrece el cronómetro sin calificar.

Al calificar, muestra el total de aciertos, porcentaje, respuestas correctas, incorrectas y sin responder, junto con el desglose por afirmación cuando el cuadernillo trae afirmaciones completas en su tabla de respuestas. No calcula puntajes oficiales del Icfes ni asigna niveles de desempeño inventados, y funciona como sitio estático en HTML, CSS y módulos ES sin dependencias externas.

Proyecto hermano de [saber11-evaluador](https://github.com/y0ner/saber11-evaluador), con la misma interfaz.

## Funciones

| Función | Detalle |
| :--- | :--- |
| Cuadernillos oficiales | 42 cuadernillos de Saber Pro del sitio del Icfes, agrupados en *Competencias genéricas* (7) y *Competencias específicas* (35, en orden alfabético). Cada uno abre su PDF oficial en otra pestaña. |
| Hoja de respuestas | Hoja tipo OMR con solo las opciones que tiene cada pregunta: A–D en 39 cuadernillos calificables, y A–H (preguntas 1–5) y A–C (preguntas 6–25) en los de Inglés. Varias columnas en escritorio, una en el celular. |
| Pregunta a pregunta | Opciones grandes, anterior y siguiente, mapa de avance y atajos de teclado (`A`–`H`, `1`–`8`, flechas, `M` para marcar dudosa). |
| Cuadernillo abierto | En *Comunicación Escrita* (sin clave de respuestas), muestra la cabecera, el enlace al PDF, un aviso breve y el cronómetro, ocultando la hoja y los controles de calificación. |
| Dudosas y filtros | Marca preguntas para revisarlas después y filtra la hoja por respondidas, pendientes o dudosas. |
| Cronómetro y progreso | Iniciar, pausar y reiniciar; el tiempo se guarda con las respuestas (también en el cuadernillo abierto). |
| Guardado automático | Las respuestas y el tiempo quedan en el navegador entre visitas (`localStorage` con el prefijo `saberpro:v2:`). |
| Calificación | Correctas, incorrectas, sin responder, porcentaje y tiempo. No se estima el puntaje ni el nivel de desempeño oficial. |
| Desglose | Aciertos por afirmación evaluada cuando el cuadernillo incluye afirmaciones completas. Inglés (2024 y 2018) y tres cuadernillos específicos (*Diseño de Sistemas Mecánicos*, *Gestión Financiera* y *Producción Pecuaria*) se califican sin desglose. |
| Detalle por pregunta | Tu respuesta junto a la clave oficial de cada pregunta, con filtros por incorrectas, correctas o sin responder. |
| Tema claro y oscuro | Sigue la configuración del sistema o una elección manual. |

## Cuadernillos

El conjunto actual reúne 42 PDF oficiales del Icfes de las ediciones 2018, 2024, 2025 y 2026: 7 de competencias genéricas (150 preguntas con clave en 6 cuadernillos, más *Comunicación Escrita* 2018 de respuesta abierta) y 35 de competencias específicas (806 preguntas), para un total de 956 preguntas calificables. Las URL oficiales, el número de páginas y las huellas SHA-256 completas figuran en [docs/FUENTES.md](docs/FUENTES.md).

### Competencias genéricas

| Área | Edición | Preguntas |
| :--- | :--- | ---: |
| Lectura Crítica | Septiembre de 2026 | 24 |
| Lectura Crítica | Diciembre de 2018 | 26 |
| Razonamiento Cuantitativo | Diciembre de 2018 | 25 |
| Competencias Ciudadanas | Diciembre de 2018 | 25 |
| Comunicación Escrita | Diciembre de 2018 | Abierta (sin clave) |
| Inglés | Septiembre de 2024 | 25 |
| Inglés | Octubre de 2018 | 25 |
| **Total (7 cuadernillos)** | | **150** |

### Competencias específicas

| Área | Edición | Preguntas |
| :--- | :--- | ---: |
| Análisis de Problemáticas Psicológicas | Diciembre de 2025 | 21 |
| Análisis Económico | Junio de 2026 | 25 |
| Atención en Salud | Marzo de 2026 | 23 |
| Comunicación Jurídica | Febrero de 2026 | 20 |
| Cuidado de Enfermería en los Ámbitos Clínico y Comunitario | Diciembre de 2025 | 17 |
| Diagnóstico y Tratamiento en Salud Oral | Diciembre de 2025 | 25 |
| Diseño de Obras de Infraestructura | Diciembre de 2018 | 21 |
| Diseño de Procesos Industriales | Diciembre de 2018 | 25 |
| Diseño de Sistemas de Control | Noviembre de 2018 | 25 |
| Diseño de Sistemas de Manejo de Impacto Ambiental | Diciembre de 2018 | 24 |
| Diseño de Sistemas Mecánicos | Noviembre de 2018 | 27 |
| Diseño de Sistemas Productivos y Logísticos | Diciembre de 2018 | 26 |
| Diseño de Sistemas, Procesos y Productos Agroindustriales | Diciembre de 2018 | 18 |
| Diseño de Software | Diciembre de 2018 | 25 |
| Enseñar | Febrero de 2026 | 25 |
| Estudio Proyectual | Diciembre de 2018 | 28 |
| Evaluar | Febrero de 2026 | 24 |
| Formar | Febrero de 2026 | 22 |
| Formulación de Proyectos de Ingeniería | Diciembre de 2018 | 22 |
| Formulación, Evaluación y Gestión de Proyectos | Febrero de 2026 | 20 |
| Fundamentación en Diagnóstico y Tratamiento Médico | Diciembre de 2025 | 22 |
| Generación de Artefactos | Diciembre de 2018 | 25 |
| Gestión de Organizaciones | Marzo de 2026 | 25 |
| Gestión del Conflicto | Febrero de 2026 | 20 |
| Gestión Financiera | Febrero de 2026 | 20 |
| Información y Control Contable | Mayo de 2026 | 20 |
| Intervención en Procesos Sociales | Diciembre de 2018 | 28 |
| Investigación en Ciencias Sociales | Marzo de 2026 | 21 |
| Investigación Jurídica | Febrero de 2026 | 20 |
| Pensamiento Científico | Marzo de 2026 | 24 |
| Procesos Comunicativos | Septiembre de 2026 | 18 |
| Producción Agrícola | Mayo de 2026 | 27 |
| Producción Pecuaria | Octubre de 2018 | 26 |
| Promoción de la Salud y Prevención de la Enfermedad | Marzo de 2026 | 25 |
| Salud y Bienestar Animal | Diciembre de 2025 | 22 |
| **Total (35 cuadernillos)** | | **806** |

## Cómo se verifican las claves

Las claves de respuesta, las opciones válidas por pregunta y las afirmaciones de `data/cuadernillos.json` y `data/cuadernillos.js` nunca se editan a mano. El script [tools/extraer_claves.py](tools/extraer_claves.py) descarga cada PDF desde la URL oficial registrada en [tools/fuentes.json](tools/fuentes.json), comprueba su SHA-256, lee la tabla de respuestas correctas de las últimas páginas y valida la numeración y opciones de cada pregunta.

Si alguna fila de afirmaciones falla la validación (por texto incompleto o lectura parcial), el extractor descarta las afirmaciones de todo el cuadernillo en lugar de publicar datos incompletos. Eso ocurre en Inglés (2024 y 2018), *Diseño de Sistemas Mecánicos* (2018), *Gestión Financiera* (2026) y *Producción Pecuaria* (2018). En *Comunicación Escrita* (2018) comprueba el SHA-256 y las páginas, y registra cero preguntas con clave.

Con `python3 tools/extraer_claves.py --verificar` se comprueba si el Icfes cambió o movió algún archivo en su sitio. Las pruebas en Python y Node (`python3 -m unittest discover -s tests` y `node --test tests/*.test.js`) verifican tanto la extracción como la lógica de calificación.

Los archivos PDF no se guardan en el repositorio. Los términos de uso del Icfes (página 3 de cada cuadernillo) autorizan su uso académico gratuito citando al autor y prohíben los fines de lucro y la transformación. Enlazar la URL oficial garantiza abrir siempre la versión vigente.

## Privacidad

- Sin cuentas de usuario, sin analítica y sin cookies de terceros.
- Las respuestas, preguntas dudosas, tiempo del cronómetro y tema elegido se guardan únicamente en el `localStorage` del navegador (claves `saberpro:v2:`).
- Toda la tipografía y los scripts se sirven de forma local, sin peticiones a CDN externos.
- El único recurso externo se solicita cuando el usuario abre el PDF oficial en el sitio del Icfes.

## Ejecutar en local

Los módulos ES no cargan mediante `file://`. Sirve la raíz del repositorio con cualquier servidor HTTP estático:

```bash
git clone https://github.com/y0ner/saber-pro-evaluador.git
cd saber-pro-evaluador
python3 -m http.server 8080
```

Abre `http://localhost:8080` en el navegador. En producción se publica como sitio estático en Vercel sin paso de compilación ([vercel.json](vercel.json)).

## Cómo actualizar las claves

Regenerar los datos requiere Python 3.10+ y `poppler-utils` (`pdftotext` y `pdfinfo`):

```bash
python3 tools/extraer_claves.py --verificar
python3 tools/extraer_claves.py
```

Si el Icfes publica una edición nueva o un módulo específico adicional, agrega su entrada en [tools/fuentes.json](tools/fuentes.json) con su `group`, URL oficial y SHA-256 (`sha256sum archivo.pdf`), regenera los datos y ejecuta las pruebas:

```bash
python3 -m unittest discover -s tests
node --test tests/*.test.js
```

## Contribuir

Se reciben aportes para reportar errores de transcripción en una clave, incorporar cuadernillos oficiales nuevos del Icfes o corregir fallos respetando la arquitectura sin dependencias. Consulta [CONTRIBUTING.md](CONTRIBUTING.md) para ver las reglas de código, pruebas y commits.

## Cómo se construyó

Un agente jefe (Claude Code) verificó cada PDF y cada clave frente al sitio del Icfes, adaptó el extractor y revisó los cambios. La interfaz se reutilizó del proyecto hermano [saber11-evaluador](https://github.com/y0ner/saber11-evaluador) y agentes trabajadores de Gemini la adaptaron a Saber Pro junto con la documentación por tareas en ramas y worktrees separados, cada uno mediante un Pull Request revisado. Las capturas del README se obtuvieron directamente de la interfaz real con Chrome headless.

## Licencia

Proyecto independiente y gratuito, sin relación con el Icfes. "Saber Pro" e "Icfes" pertenecen al Instituto Colombiano para la Evaluación de la Educación (Icfes).

- **Código fuente:** [Licencia MIT](LICENSE).
- **Fuente Public Sans (`assets/fonts/`):** SIL Open Font License 1.1 ([assets/fonts/OFL.txt](assets/fonts/OFL.txt)).
- **Cuadernillos, claves y afirmaciones:** propiedad del Icfes, utilizados con fines académicos sin ánimo de lucro bajo sus términos de uso (ver [docs/FUENTES.md](docs/FUENTES.md)).
