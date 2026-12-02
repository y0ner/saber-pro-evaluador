import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  cargarEstado,
  guardarEstado,
  cargarUltimo,
  guardarUltimo,
  cargarTema,
  guardarTema,
  estadoVacio,
  PREFIJO_ESTADO,
  CLAVE_ULTIMO,
  CLAVE_TEMA,
} from '../assets/js/almacen.js';

class MemoriaStorage {
  constructor(inicial = {}) {
    this.mapa = new Map(Object.entries(inicial));
  }
  getItem(clave) {
    return this.mapa.has(clave) ? this.mapa.get(clave) : null;
  }
  setItem(clave, valor) {
    this.mapa.set(clave, String(valor));
  }
}

class StorageFallido {
  getItem() {
    throw new Error('Acceso denegado');
  }
  setItem() {
    throw new Error('Cuota excedida');
  }
}

describe('almacen v2', () => {
  it('usa el prefijo saberpro:v2: en todas las claves públicas', () => {
    assert.equal(PREFIJO_ESTADO, 'saberpro:v2:');
    assert.equal(CLAVE_ULTIMO, 'saberpro:v2:ultimo');
    assert.equal(CLAVE_TEMA, 'saberpro:v2:tema');
  });

  it('guarda y carga el estado con la clave saberpro:v2:<id>', () => {
    const storage = new MemoriaStorage();
    const ok = guardarEstado(storage, 'lectura_critica_2026', {
      respuestas: { 1: 'A', 2: 'B' },
      marcadas: { 2: true },
      segundos: 125,
      actualizado: 1700000000000,
    });

    assert.equal(ok, true);
    const crudo = JSON.parse(storage.getItem('saberpro:v2:lectura_critica_2026'));
    assert.deepEqual(crudo, {
      respuestas: { 1: 'A', 2: 'B' },
      marcadas: { 2: true },
      segundos: 125,
      actualizado: 1700000000000,
    });

    const cargado = cargarEstado(storage, 'lectura_critica_2026');
    assert.deepEqual(cargado, crudo);
  });

  it('guarda y recupera solo el cronómetro en cuadernillo abierto', () => {
    const storage = new MemoriaStorage();
    const ok = guardarEstado(storage, 'comunicacion_escrita_2018', {
      respuestas: {},
      marcadas: {},
      segundos: 940,
      actualizado: 1700000000123,
    });

    assert.equal(ok, true);
    assert.deepEqual(cargarEstado(storage, 'comunicacion_escrita_2018'), {
      respuestas: {},
      marcadas: {},
      segundos: 940,
      actualizado: 1700000000123,
    });
  });

  it('devuelve estado vacío ante JSON corrupto o tipos inválidos sin lanzar error', () => {
    const storage = new MemoriaStorage({
      'saberpro:v2:roto': '{no es json',
      'saberpro:v2:nulo': 'null',
      'saberpro:v2:lista': '[1, 2, 3]',
    });

    assert.deepEqual(cargarEstado(storage, 'inexistente'), estadoVacio());
    assert.deepEqual(cargarEstado(storage, 'roto'), estadoVacio());
    assert.deepEqual(cargarEstado(storage, 'nulo'), estadoVacio());
    assert.deepEqual(cargarEstado(storage, 'lista'), estadoVacio());
    assert.deepEqual(cargarEstado(storage, ''), estadoVacio());
  });

  it('normaliza campos inválidos al guardar y cargar estado', () => {
    const storage = new MemoriaStorage({
      'saberpro:v2:sucio': JSON.stringify({
        respuestas: { 1: 'A', 2: '', 3: 42 },
        marcadas: { 1: true, 2: false, 3: 'si' },
        segundos: -15,
        actualizado: 'no',
      }),
    });

    assert.deepEqual(cargarEstado(storage, 'sucio'), {
      respuestas: { 1: 'A' },
      marcadas: { 1: true },
      segundos: 0,
      actualizado: 0,
    });
  });

  it('no lanza errores cuando Storage falla al leer o escribir', () => {
    const roto = new StorageFallido();
    assert.deepEqual(cargarEstado(roto, 'lectura_critica_2026'), estadoVacio());
    assert.equal(guardarEstado(roto, 'lectura_critica_2026', { respuestas: { 1: 'A' } }), false);
    assert.equal(cargarUltimo(roto), null);
    assert.equal(guardarUltimo(roto, 'lectura_critica_2026'), false);
    assert.equal(cargarTema(roto), 'system');
    assert.equal(guardarTema(roto, 'dark'), false);
  });

  it('guarda y recupera la última elección de cuadernillo y el tema', () => {
    const storage = new MemoriaStorage();
    assert.equal(guardarUltimo(storage, 'ingles_2024'), true);
    assert.equal(cargarUltimo(storage), 'ingles_2024');
    assert.equal(storage.getItem('saberpro:v2:ultimo'), 'ingles_2024');
    assert.equal(guardarUltimo(storage, ''), false);

    assert.equal(cargarTema(storage), 'system');
    assert.equal(guardarTema(storage, 'dark'), true);
    assert.equal(cargarTema(storage), 'dark');
    assert.equal(storage.getItem('saberpro:v2:tema'), 'dark');
    assert.equal(guardarTema(storage, 'invalido'), false);
  });
});
