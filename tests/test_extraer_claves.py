"""Pruebas del extractor de claves y de los datos generados.

    python3 -m unittest discover -s tests
"""
import json
import sys
import unittest
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(RAIZ / "tools"))

import extraer_claves as ec  # noqa: E402


class FilaDeTabla(unittest.TestCase):
    def test_fila_simple(self):
        self.assertEqual(ec.fila("   8                         A"), [(8, "A", "", "")])

    def test_fila_con_afirmacion_en_medio(self):
        n, letra, texto, nivel = ec.fila("  4   naturaleza con base en observaciones, patrones y     D")[0]
        self.assertEqual((n, letra, nivel), (4, "D", ""))
        self.assertTrue(texto.startswith("naturaleza"))

    def test_fila_a_dos_columnas(self):
        self.assertEqual(ec.fila("  1    B         26    A"), [(1, "B", "", ""), (26, "A", "", "")])

    def test_fila_con_nivel_mcer(self):
        self.assertEqual(ec.fila("     4          B         Pre A1"), [(4, "B", "", "Pre A1")])

    def test_opciones_hasta_h(self):
        self.assertEqual(ec.fila("     3          F           A1")[0][1], "F")

    def test_numero_y_letra_en_lineas_distintas(self):
        # Producción Pecuaria 2018, pregunta 15: la letra queda una línea arriba.
        self.assertEqual(ec.fila("          15         reproductivos para el mejoramiento animal y la"), [])
        self.assertEqual(ec.NUMERO_SIN_LETRA.match("          15         reproductivos para el").group(1), "15")
        self.assertTrue(ec.LETRA_SOLA.match("                                     C"))
        self.assertIsNone(ec.NUMERO_SIN_LETRA.match("   43"))

    def test_no_es_fila(self):
        self.assertEqual(ec.fila("Calle 26 N.º 69-76, Torre 2"), [])
        self.assertEqual(ec.fila("   43"), [])


class DatosGenerados(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.datos = json.loads((RAIZ / "data" / "cuadernillos.json").read_text(encoding="utf-8"))
        cls.fuentes = json.loads((RAIZ / "tools" / "fuentes.json").read_text(encoding="utf-8"))

    def test_un_cuadernillo_por_fuente(self):
        self.assertEqual([b["id"] for b in self.datos["booklets"]],
                         [f["id"] for f in self.fuentes["cuadernillos"]])

    def test_ids_unicos(self):
        ids = [b["id"] for b in self.datos["booklets"]]
        self.assertEqual(len(ids), len(set(ids)))

    def test_claves_completas_y_validas(self):
        for b in self.datos["booklets"]:
            with self.subTest(b["id"]):
                self.assertEqual(len(b["questions"]), b["total_questions"])
                numeros = [q["n"] for q in b["questions"]]
                self.assertEqual(numeros, list(range(numeros[0], numeros[0] + len(numeros))) if numeros else [])
                for q in b["questions"]:
                    self.assertIn(q["key"], q["options"])

    def test_url_y_huella_de_cada_cuadernillo(self):
        for b in self.datos["booklets"]:
            with self.subTest(b["id"]):
                self.assertRegex(b["url"], r"^https://www\.icfes\.gov\.co/.+\.pdf$")
                self.assertRegex(b["sha256"], r"^[0-9a-f]{64}$")

    def test_js_igual_al_json(self):
        js = (RAIZ / "data" / "cuadernillos.js").read_text(encoding="utf-8")
        cuerpo = js.split("window.CUADERNILLOS_DATA = ", 1)[1].rstrip().rstrip(";")
        self.assertEqual(json.loads(cuerpo), self.datos)


class ClavesConocidas(unittest.TestCase):
    """Valores comprobados a mano contra la tabla de cada PDF."""

    @classmethod
    def setUpClass(cls):
        datos = json.loads((RAIZ / "data" / "cuadernillos.json").read_text(encoding="utf-8"))
        cls.por_id = {b["id"]: b for b in datos["booklets"]}

    def pregunta(self, booklet, n):
        return next(q for q in self.por_id[booklet]["questions"] if q["n"] == n)

    def test_grupos(self):
        grupos = {b["group"] for b in self.por_id.values()}
        self.assertEqual(grupos, {"Competencias genéricas", "Competencias específicas"})

    def test_comunicacion_escrita_es_abierta(self):
        b = self.por_id["comunicacion_escrita_2018"]
        self.assertEqual((b["kind"], b["total_questions"], b["questions"]), ("abierta", 0, []))

    def test_ingles_parte_1_va_de_a_a_h(self):
        self.assertEqual(self.pregunta("ingles_2018", 5), {"n": 5, "key": "H", "options": list("ABCDEFGH")})
        self.assertEqual(self.pregunta("ingles_2024", 6)["options"], list("ABC"))

    def test_letra_en_otra_linea(self):
        # Producción Pecuaria 2018: la clave de la pregunta 15 queda una línea arriba del número.
        self.assertEqual(self.pregunta("produccion_pecuaria_2018", 15)["key"], "C")

    def test_afirmaciones_completas_o_ninguna(self):
        for b in self.por_id.values():
            with self.subTest(b["id"]):
                con = sum("afirmacion" in q for q in b["questions"])
                self.assertIn(con, (0, len(b["questions"])))


if __name__ == "__main__":
    unittest.main()
