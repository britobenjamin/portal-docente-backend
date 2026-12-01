// Funciones compartidas por los scripts del digesto.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = path.dirname(fileURLToPath(import.meta.url));

// 866-868 son hojas en blanco y contratapa; 863-865 el cierre del digesto.
export const ULTIMA_HOJA_CON_CONTENIDO = 865;

const TIPO_NOMBRE = { ley: 'Ley', estatuto: 'Ley', decreto: 'Decreto', resolucion: 'Resolución' };

export function cargarNormas() {
  return JSON.parse(fs.readFileSync(path.join(AQUI, 'normas.json'), 'utf8'));
}

export function slugify(texto) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** "Ley N° 3780", "Decreto Acuerdo N° 83/1", "Resolución N° 1224/5 (MEd)" */
export function nombreNorma(n) {
  const tipo = n.acuerdo ? 'Decreto Acuerdo' : TIPO_NOMBRE[n.tipo];
  return `${tipo} N° ${n.numero}`;
}

/** "ley-3780", "decreto-acuerdo-83-1", "resolucion-1224-5-med" (slug de la URL y nombre del PDF) */
export function slugNorma(n) {
  return slugify(nombreNorma(n).replace('N° ', ''));
}

/** Rango de hojas [desde, hasta] de la norma i del catálogo. */
export function rangoHojas(normas, i) {
  const n = normas[i];
  // "hasta" explícito: para no arrastrar la hoja en blanco y la portada de capítulo que hay
  // entre la última norma de un capítulo y la primera del siguiente (y el cierre del digesto).
  const hasta = n.hasta ?? (i < normas.length - 1 ? normas[i + 1].hoja - 1 : ULTIMA_HOJA_CON_CONTENIDO);
  return [n.hoja, hasta];
}
