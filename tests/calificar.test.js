import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  agruparCuadernillos,
  calificar,
  desglose,
  esAbierto,
  esRespuestaValida,
} from '../assets/js/calificar.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const datosPath = path.resolve(__dirname, '../data/cuadernillos.json');
const datos = JSON.parse(fs.readFileSync(datosPath, 'utf8'));
const porId = new Map(datos.booklets.map((b) => [b.id, b]));

describe('esRespuestaValida', () => {
  it('acepta A–H en la parte 1 y rechaza D/H en la parte 2 de Inglés 2024', () => {
    const ingles = porId.get('ingles_2024');
    assert.ok(ingles);
    assert.equal(esRespuestaValida(ingles, 1, 'H'), true);
    assert.equal(esRespuestaValida(ingles, 1, 'A'), true);
    assert.equal(esRespuestaValida(ingles, 6, 'C'), true);
    assert.equal(esRespuestaValida(ingles, 6, 'D'), false);
    assert.equal(esRespuestaValida(ingles, 6, 'H'), false);
  });

  it('rechaza valores fuera de rango, minúsculas, entradas nulas y cuadernillo abierto', () => {
    const ingles = porId.get('ingles_2024');
    const escrita = porId.get('comunicacion_escrita_2018');
    assert.equal(esRespuestaValida(ingles, 1, 'a'), false);
    assert.equal(esRespuestaValida(ingles, 1, 'I'), false);
    assert.equal(esRespuestaValida(ingles, 1, ''), false);
    assert.equal(esRespuestaValida(ingles, 0, 'A'), false);
    assert.equal(esRespuestaValida(ingles, 99, 'A'), false);
    assert.equal(esRespuestaValida(escrita, 1, 'A'), false);
    assert.equal(esRespuestaValida(null, 1, 'A'), false);
  });
});

describe('esAbierto', () => {
  it('detecta Comunicación Escrita 2018 como cuadernillo abierto y rechaza los demás', () => {
    const escrita = porId.get('comunicacion_escrita_2018');
    const lectura = porId.get('lectura_critica_2026');
    const ingles = porId.get('ingles_2024');

    assert.equal(esAbierto(escrita), true);
    assert.equal(esAbierto(lectura), false);
    assert.equal(esAbierto(ingles), false);
  });

  it('maneja entradas nulas o sin propiedad kind', () => {
    assert.equal(esAbierto(null), false);
    assert.equal(esAbierto(undefined), false);
    assert.equal(esAbierto({}), false);
    assert.equal(esAbierto({ kind: 'abierta' }), true);
    assert.equal(esAbierto({ questions: [] }), true);
    assert.equal(esAbierto({ kind: 'cerrada', questions: [] }), false);
  });
});

describe('agruparCuadernillos', () => {
  it('agrupa las 42 entradas en genéricas (orden JSON) y específicas (orden alfabético en español)', () => {
    const grupos = agruparCuadernillos(datos.booklets);
    assert.deepEqual(
      grupos.map((g) => g.group),
      ['Competencias genéricas', 'Competencias específicas']
    );

    const genericas = grupos[0].booklets;
    const especificas = grupos[1].booklets;
    assert.equal(genericas.length, 7);
    assert.equal(especificas.length, 35);

    const ordenJsonGenericas = datos.booklets
      .filter((b) => b.group === 'Competencias genéricas')
      .map((b) => b.id);
    assert.deepEqual(
      genericas.map((b) => b.id),
      ordenJsonGenericas
    );
    assert.equal(genericas[0].id, 'lectura_critica_2026');

    const areasEspecificas = especificas.map((b) => b.area);
    const ordenEsperado = [...areasEspecificas].sort((a, b) => a.localeCompare(b, 'es'));
    assert.deepEqual(areasEspecificas, ordenEsperado);
  });

  it('coloca entradas sin group al final en "Otros" y mantiene genéricas primero', () => {
    const muestra = [
      { id: 'sin_grupo', area: 'Sin grupo' },
      { id: 'esp_z', group: 'Competencias específicas', area: 'Zoología' },
      { id: 'esp_a', group: 'Competencias específicas', area: 'Álgebra' },
      { id: 'gen_1', group: 'Competencias genéricas', area: 'Lectura Crítica' },
      { id: 'grupo_vacio', group: '   ', area: 'Vacío' },
    ];

    const grupos = agruparCuadernillos(muestra);
    assert.deepEqual(
      grupos.map((g) => g.group),
      ['Competencias genéricas', 'Competencias específicas', 'Otros']
    );
    assert.deepEqual(
      grupos[1].booklets.map((b) => b.id),
      ['esp_a', 'esp_z']
    );
    assert.deepEqual(
      grupos[2].booklets.map((b) => b.id),
      ['sin_grupo', 'grupo_vacio']
    );
    assert.deepEqual(agruparCuadernillos(null), []);
  });
});

describe('calificar', () => {
  it('califica la pregunta 8 de lectura_critica_2026 con B como correcta frente a 2018', () => {
    const lc2026 = porId.get('lectura_critica_2026');
    const lc2018 = porId.get('lectura_critica_2018');
    assert.ok(lc2026);
    assert.ok(lc2018);

    const res2026 = calificar(lc2026, { 8: 'B' });
    const q8_2026 = res2026.detalle.find((d) => d.n === 8);
    assert.equal(q8_2026.estado, 'correcta');
    assert.equal(q8_2026.respuesta, 'B');
    assert.equal(q8_2026.clave, 'B');
    assert.equal(res2026.correctas, 1);
    assert.equal(res2026.omitidas, lc2026.total_questions - 1);
    assert.equal(res2026.porcentaje, Math.round((1 / lc2026.total_questions) * 100));

    const res2018 = calificar(lc2018, { 8: 'B' });
    const q8_2018 = res2018.detalle.find((d) => d.n === 8);
    assert.equal(q8_2018.estado, 'incorrecta');
    assert.equal(q8_2018.clave, 'A');
  });

  it('devuelve porcentaje 0 cuando el cuadernillo es abierto (comunicacion_escrita_2018)', () => {
    const escrita = porId.get('comunicacion_escrita_2018');
    const res = calificar(escrita, { 1: 'A' });
    assert.deepEqual(res, {
      total: 0,
      correctas: 0,
      incorrectas: 0,
      omitidas: 0,
      porcentaje: 0,
      detalle: [],
    });
  });

  it('descarta respuestas que no pertenecen a las opciones de la pregunta', () => {
    const ingles = porId.get('ingles_2024');
    const res = calificar(ingles, { 1: 'F', 6: 'D' });
    const q1 = res.detalle.find((d) => d.n === 1);
    const q6 = res.detalle.find((d) => d.n === 6);
    assert.equal(q1.estado, 'correcta');
    assert.equal(q6.respuesta, null);
    assert.equal(q6.estado, 'omitida');
  });

  it('redondea el porcentaje a entero y suma correctamente todas las categorías', () => {
    const ingles = porId.get('ingles_2024');
    const respuestas = {};
    for (let i = 0; i < 13; i += 1) {
      respuestas[ingles.questions[i].n] = ingles.questions[i].key;
    }
    respuestas[ingles.questions[13].n] = ingles.questions[13].key === 'A' ? 'B' : 'A';

    const res = calificar(ingles, respuestas);
    assert.equal(res.total, 25);
    assert.equal(res.correctas, 13);
    assert.equal(res.incorrectas, 1);
    assert.equal(res.omitidas, 11);
    assert.equal(res.porcentaje, 52);
  });
});

describe('desglose', () => {
  it('agrupa por afirmación en Lectura Crítica 2026 sumando 24 preguntas', () => {
    const lectura = porId.get('lectura_critica_2026');
    assert.ok(lectura);

    const respuestas = {};
    lectura.questions.forEach((q, idx) => {
      if (idx % 2 === 0) respuestas[q.n] = q.key;
    });

    const resultado = calificar(lectura, respuestas);
    const grupos = desglose(resultado.detalle, 'afirmacion');

    assert.ok(grupos.length > 0);
    const totalPreguntas = grupos.reduce((acc, g) => acc + g.total, 0);
    const totalCorrectas = grupos.reduce((acc, g) => acc + g.correctas, 0);
    assert.equal(totalPreguntas, 24);
    assert.equal(totalCorrectas, 12);
    assert.equal(grupos[0].grupo, lectura.questions[0].afirmacion);
  });

  it('agrupa por nivel en orden de primera aparición cuando el detalle incluye nivel', () => {
    const detalle = [
      { n: 1, estado: 'correcta', nivel: 'Pre A1' },
      { n: 2, estado: 'incorrecta', nivel: 'A1' },
      { n: 3, estado: 'correcta', nivel: 'A1' },
      { n: 4, estado: 'omitida', nivel: 'A2' },
    ];
    const grupos = desglose(detalle, 'nivel');

    assert.deepEqual(grupos, [
      { grupo: 'Pre A1', total: 1, correctas: 1 },
      { grupo: 'A1', total: 2, correctas: 1 },
      { grupo: 'A2', total: 1, correctas: 0 },
    ]);
  });

  it('devuelve arreglo vacío en cuadernillos sin afirmaciones ni niveles', () => {
    for (const id of [
      'ingles_2024',
      'diseno_sistemas_mecanicos_2018',
      'gestion_financiera_2026',
      'produccion_pecuaria_2018',
    ]) {
      const cuadernillo = porId.get(id);
      assert.ok(cuadernillo);
      const resultado = calificar(cuadernillo, {});
      assert.deepEqual(desglose(resultado.detalle, 'afirmacion'), []);
      assert.deepEqual(desglose(resultado.detalle, 'nivel'), []);
    }
  });
});
