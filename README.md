# Evaluador Saber Pro

Web para practicar con los cuadernillos oficiales del examen Saber Pro del Icfes
y calificar las respuestas con la tabla de respuestas correctas publicada en
cada cuadernillo. En construcción: la interfaz llega en la siguiente versión.

- Datos: `data/cuadernillos.json`, generados por `tools/extraer_claves.py` a partir de `tools/fuentes.json`.
- Fuentes: [docs/FUENTES.md](docs/FUENTES.md).
- Pruebas: `python3 -m unittest discover -s tests`.
