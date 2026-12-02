/**
 * Evaluador Saber Pro · Persistencia pura en Storage (localStorage o compatible en memoria).
 * Nunca lanza excepciones si Storage falla o contiene JSON corrupto.
 */

export const PREFIJO_ESTADO = 'saberpro:v2:';
export const CLAVE_ULTIMO = 'saberpro:v2:ultimo';
export const CLAVE_TEMA = 'saberpro:v2:tema';

/**
 * Crea un estado vacío normalizado.
 * @returns {{ respuestas: Record<string, string>, marcadas: Record<string, boolean>, segundos: number, actualizado: number }}
 */
export function estadoVacio() {
  return {
    respuestas: {},
    marcadas: {},
    segundos: 0,
    actualizado: 0,
  };
}

function claveEstado(id) {
  return `${PREFIJO_ESTADO}${id}`;
}

function esObjetoPlano(valor) {
  return Boolean(valor) && typeof valor === 'object' && !Array.isArray(valor);
}

function normalizarRespuestas(crudo) {
  const salida = {};
  if (!esObjetoPlano(crudo)) return salida;
  for (const [k, v] of Object.entries(crudo)) {
    if (typeof v === 'string' && v.length > 0) {
      salida[String(k)] = v;
    }
  }
  return salida;
}

function normalizarMarcadas(crudo) {
  const salida = {};
  if (!esObjetoPlano(crudo)) return salida;
  for (const [k, v] of Object.entries(crudo)) {
    if (v === true) {
      salida[String(k)] = true;
    }
  }
  return salida;
}

function normalizarSegundos(valor) {
  if (typeof valor === 'boolean' || valor === null || valor === undefined || valor === '') return 0;
  const num = Number(valor);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.floor(num);
}

function normalizarActualizado(valor, porDefecto = 0) {
  if (typeof valor === 'boolean' || valor === null || valor === undefined || valor === '') return porDefecto;
  const num = Number(valor);
  if (!Number.isFinite(num) || num < 0) return porDefecto;
  return Math.floor(num);
}

function normalizarEstado(crudo) {
  if (!esObjetoPlano(crudo)) return estadoVacio();
  return {
    respuestas: normalizarRespuestas(crudo.respuestas),
    marcadas: normalizarMarcadas(crudo.marcadas),
    segundos: normalizarSegundos(crudo.segundos),
    actualizado: normalizarActualizado(crudo.actualizado, 0),
  };
}

function leerSeguro(storage, clave) {
  if (!storage || typeof storage.getItem !== 'function') return null;
  try {
    return storage.getItem(clave);
  } catch {
    return null;
  }
}

function escribirSeguro(storage, clave, valor) {
  if (!storage || typeof storage.setItem !== 'function') return false;
  try {
    storage.setItem(clave, valor);
    return true;
  } catch {
    return false;
  }
}

/**
 * Carga el estado v2 guardado para un cuadernillo.
 * Si no existe, es corrupto o Storage falla, devuelve un estado vacío.
 * @param {Storage} storage
 * @param {string} id
 */
export function cargarEstado(storage, id) {
  if (!id || typeof id !== 'string') return estadoVacio();
  const bruto = leerSeguro(storage, claveEstado(id));
  if (!bruto) return estadoVacio();

  try {
    const analizado = JSON.parse(bruto);
    return normalizarEstado(analizado);
  } catch {
    return estadoVacio();
  }
}

/**
 * Guarda el estado v2 de un cuadernillo en Storage.
 * Devuelve `true` si se escribió correctamente, `false` en caso contrario.
 * @param {Storage} storage
 * @param {string} id
 * @param {object} estado
 * @returns {boolean}
 */
export function guardarEstado(storage, id, estado) {
  if (!id || typeof id !== 'string') return false;
  const datos = esObjetoPlano(estado) ? estado : {};
  const carga = {
    respuestas: normalizarRespuestas(datos.respuestas),
    marcadas: normalizarMarcadas(datos.marcadas),
    segundos: normalizarSegundos(datos.segundos),
    actualizado: normalizarActualizado(datos.actualizado, Date.now()),
  };

  try {
    return escribirSeguro(storage, claveEstado(id), JSON.stringify(carga));
  } catch {
    return false;
  }
}

/**
 * Lee el último cuadernillo seleccionado.
 * @param {Storage} storage
 * @returns {string|null}
 */
export function cargarUltimo(storage) {
  const valor = leerSeguro(storage, CLAVE_ULTIMO);
  return typeof valor === 'string' && valor.length > 0 ? valor : null;
}

/**
 * Guarda el identificador del último cuadernillo seleccionado.
 * @param {Storage} storage
 * @param {string} id
 * @returns {boolean}
 */
export function guardarUltimo(storage, id) {
  if (!id || typeof id !== 'string') return false;
  return escribirSeguro(storage, CLAVE_ULTIMO, id);
}

/**
 * Lee la preferencia de tema (`light`, `dark` o `system`).
 * @param {Storage} storage
 * @returns {'light'|'dark'|'system'}
 */
export function cargarTema(storage) {
  const valor = leerSeguro(storage, CLAVE_TEMA);
  if (valor === 'light' || valor === 'dark' || valor === 'system') return valor;
  return 'system';
}

/**
 * Guarda la preferencia de tema.
 * @param {Storage} storage
 * @param {'light'|'dark'|'system'} tema
 * @returns {boolean}
 */
export function guardarTema(storage, tema) {
  if (tema !== 'light' && tema !== 'dark' && tema !== 'system') return false;
  return escribirSeguro(storage, CLAVE_TEMA, tema);
}
