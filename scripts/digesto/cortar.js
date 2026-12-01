// Corta el Digesto (PDF largo) en un PDF por norma.
//
// El digesto tiene 2 hojas impresas por página del PDF (página doble de 992pt):
// la hoja N está en la página floor(N/2)+1 — las pares a la izquierda y las impares
// a la derecha. Cada hoja se recorta a su mitad, así el PDF de una norma no arrastra
// media hoja de la norma vecina.
//
// Uso:
//   node scripts/digesto/cortar.js "<digesto.pdf>" "<carpeta de salida>"
//
// Lee scripts/digesto/normas.json (hoja de inicio de cada norma, tomada del índice
// del digesto). Cada norma termina en la hoja anterior al inicio de la siguiente.
// Además de los PDFs escribe <salida>/normas.json con el detalle de cada archivo.
import fs from 'node:fs';
import path from 'node:path';
import { PDFDocument, PDFPage } from 'pdf-lib';
import { cargarNormas, nombreNorma, rangoHojas, slugNorma } from './comun.js';

const [, , origen, salida] = process.argv;
if (!origen || !salida) {
  console.error('Uso: node scripts/digesto/cortar.js "<digesto.pdf>" "<carpeta de salida>"');
  process.exit(1);
}

// Hoja impresa → { pagina (índice 0), mitad: 'izq' | 'der' | null }
function ubicarHoja(hoja, totalPaginas) {
  if (hoja === 1) return { pagina: 0, mitad: null };
  const pagina = Math.floor(hoja / 2);
  if (pagina >= totalPaginas) throw new Error(`La hoja ${hoja} no existe en el PDF`);
  return { pagina, mitad: hoja % 2 === 0 ? 'izq' : 'der' };
}

async function main() {
  const normas = cargarNormas();
  console.log(`Leyendo ${origen}...`);
  const digesto = await PDFDocument.load(fs.readFileSync(origen));
  const total = digesto.getPageCount();
  fs.mkdirSync(salida, { recursive: true });

  const resultado = [];
  for (const [i, n] of normas.entries()) {
    const [desde, hasta] = rangoHojas(normas, i);
    if (hasta < desde) throw new Error(`Rango inválido para ${nombreNorma(n)}: ${desde}-${hasta}`);

    const doc = await PDFDocument.create();
    const hojas = [];
    for (let hoja = desde; hoja <= hasta; hoja++) hojas.push(ubicarHoja(hoja, total));

    // Cada página del digesto se copia UNA sola vez (en una sola llamada, así también se
    // comparten las fuentes). Si sus dos mitades pertenecen a esta norma, la segunda mitad
    // reutiliza el mismo contenido e imágenes en vez de duplicarlos.
    const unicas = [...new Set(hojas.map((h) => h.pagina))];
    const copiadas = new Map((await doc.copyPages(digesto, unicas)).map((p, k) => [unicas[k], p]));
    // Medidas de la página doble completa, tomadas ANTES de recortar (el clon de la segunda
    // mitad hereda el recorte de la primera, así que no sirve leerlas del clon).
    const cajas = new Map([...copiadas].map(([pag, p]) => [pag, p.getMediaBox()]));
    const usadas = new Set();

    for (const { pagina, mitad } of hojas) {
      let copia = copiadas.get(pagina);
      if (usadas.has(pagina)) {
        const nodo = copia.node.clone();
        copia = PDFPage.of(nodo, doc.context.register(nodo), doc);
      }
      usadas.add(pagina);
      const { x, y, width, height } = cajas.get(pagina);
      if (mitad && width > height) {
        const ancho = width / 2;
        const x0 = mitad === 'izq' ? x : x + ancho;
        copia.setMediaBox(x0, y, ancho, height);
        copia.setCropBox(x0, y, ancho, height);
      }
      doc.addPage(copia);
    }

    const nombre = nombreNorma(n);
    doc.setTitle(`${nombre} — ${n.titulo}`);
    doc.setSubject(`Digesto del Sistema Educativo Provincial de Tucumán (2015), págs. ${desde} a ${hasta}`);
    doc.setProducer('Portal Docente ATEP Tucumán');

    const archivo = `${slugNorma(n)}.pdf`;
    const bytes = await doc.save();
    fs.writeFileSync(path.join(salida, archivo), bytes);
    resultado.push({ ...n, nombre, hoja_desde: desde, hoja_hasta: hasta, paginas: hasta - desde + 1, archivo, kb: Math.round(bytes.length / 1024) });
    console.log(`${String(i + 1).padStart(3)}. ${nombre.padEnd(36)} hojas ${desde}-${hasta}  →  ${archivo}`);
  }

  fs.writeFileSync(path.join(salida, 'normas.json'), JSON.stringify(resultado, null, 2));
  console.log(`\nListo: ${resultado.length} PDFs en ${salida}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
