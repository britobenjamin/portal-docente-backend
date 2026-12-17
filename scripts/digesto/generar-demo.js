// Carga las normas del digesto en el MODO DEMOSTRACIÓN del frontend (VITE_DEMO=true):
// escribe leyes-frontend/src/data/demo/{leyes,categorias,niveles}.json y copia los PDFs
// cortados a leyes-frontend/public/digesto/.
//
// Uso (después de digesto:cortar):
//   node scripts/digesto/generar-demo.js "<carpeta con los PDFs cortados>"
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cargarNormas, rangoHojas, slugNorma } from './comun.js';
import { CATEGORIAS, FICHAS, NIVELES } from './fichas.js';
import { ANEXOS_DIGESTO, DEROGACIONES, LEYES_ANEXAS } from './anexas.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const FRONT = path.resolve(AQUI, '../../../leyes-frontend');
const DATA = path.join(FRONT, 'src/data/demo');
const PUBLICO = path.join(FRONT, 'public/digesto');

const [, , carpetaPdfs] = process.argv;
if (!carpetaPdfs) {
  console.error('Uso: node scripts/digesto/generar-demo.js "<carpeta con los PDFs cortados>"');
  process.exit(1);
}

const categorias = CATEGORIAS.map((nombre, i) => ({ id: i + 1, nombre }));
const niveles = NIVELES.map((nombre, i) => ({ id: i + 1, nombre }));
const porNombre = (lista, nombre) => {
  const item = lista.find((x) => x.nombre === nombre);
  if (!item) throw new Error(`No existe "${nombre}"`);
  return item;
};

const normas = cargarNormas();
const ahora = new Date().toISOString();
const faltan = normas.filter((n) => !FICHAS[n.numero]).map((n) => n.numero);
if (faltan.length) throw new Error(`Normas sin ficha en fichas.js: ${faltan.join(', ')}`);

fs.mkdirSync(PUBLICO, { recursive: true });
const leyes = normas.map((n, i) => {
  const ficha = FICHAS[n.numero];
  const slug = slugNorma(n);
  const archivo = `${slug}.pdf`;
  const origen = path.join(carpetaPdfs, archivo);
  if (!fs.existsSync(origen)) throw new Error(`Falta el PDF ${origen} (¿corriste digesto:cortar?)`);
  fs.copyFileSync(origen, path.join(PUBLICO, archivo));
  const [desde, hasta] = rangoHojas(normas, i);

  return {
    id: i + 1,
    slug,
    jurisdiccion: n.jurisdiccion ?? 'provincial',
    tipo: n.tipo,
    acuerdo: Boolean(n.acuerdo),
    numero: n.numero,
    titulo: n.titulo,
    resumen: DEROGACIONES[n.numero] ? `${DEROGACIONES[n.numero]} ${ficha.resumen}` : ficha.resumen,
    palabras_clave: ficha.palabras_clave,
    anio: Number(n.fecha.slice(0, 4)),
    fecha: n.fecha,
    digesto_paginas: desde === hasta ? `${desde}` : `${desde} a ${hasta}`,
    pdf_url: `/digesto/${archivo}`,
    pdf_download_url: `/digesto/${archivo}`,
    pdf_thumb_url: null,
    anexos: ANEXOS_DIGESTO[n.numero] ?? [],
    estado: 'vigente',
    derogada_por: null,
    categorias: ficha.categorias.map((c) => porNombre(categorias, c)),
    niveles: ficha.niveles.map((nv) => porNombre(niveles, nv)),
    creado_en: ahora,
    actualizado_en: ahora,
  };
});

// Leyes que no están en el digesto (anexas.js). Sus PDFs ya viven en public/leyes-anexas/.
const ANEXAS_PUBLICO = path.join(FRONT, 'public/leyes-anexas');
for (const a of LEYES_ANEXAS) {
  const docs = [a.pdf, ...a.anexos.map((x) => path.basename(x.url))];
  for (const d of docs) {
    if (!fs.existsSync(path.join(ANEXAS_PUBLICO, d))) throw new Error(`Falta ${d} en public/leyes-anexas/`);
  }
  const slug = slugNorma(a);
  if (leyes.some((l) => l.slug === slug)) throw new Error(`La ley ${a.numero} ya está en el digesto`);
  leyes.push({
    id: leyes.length + 1,
    slug,
    jurisdiccion: a.jurisdiccion ?? 'provincial',
    tipo: a.tipo,
    acuerdo: false,
    numero: a.numero,
    titulo: a.titulo,
    resumen: a.resumen,
    palabras_clave: a.palabras_clave,
    anio: Number(a.fecha.slice(0, 4)),
    fecha: a.fecha,
    digesto_paginas: null, // no está en el Digesto 2015
    pdf_url: `/leyes-anexas/${a.pdf}`,
    pdf_download_url: `/leyes-anexas/${a.pdf}`,
    pdf_thumb_url: null,
    anexos: a.anexos,
    estado: 'vigente',
    derogada_por: null,
    categorias: a.categorias.map((c) => porNombre(categorias, c)),
    niveles: a.niveles.map((nv) => porNombre(niveles, nv)),
    creado_en: ahora,
    actualizado_en: ahora,
  });
}

const escribir = (nombre, datos) => fs.writeFileSync(path.join(DATA, nombre), JSON.stringify(datos, null, 2) + '\n');
escribir('leyes.json', leyes);
escribir('categorias.json', [...categorias].sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')));
escribir('niveles.json', niveles);
console.log(`Listo: ${leyes.length} normas (${LEYES_ANEXAS.length} fuera del digesto) en ${DATA} y sus PDFs en ${PUBLICO}`);
