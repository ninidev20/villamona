// Lo que baja quien abre el juego. En la web, los trabajos llegan aparte cuando ya se está jugando: lo que cuenta es
// la página, y no puede pasar de 300 KB comprimidos. La versión de un solo archivo es la de la página de prueba: lleva todo
// adentro, crece con el contenido y no es la que se publica; su tope solo avisa si algo pesado se coló.
import { readdirSync } from 'node:fs';
import { brotliCompressSync, gzipSync } from 'node:zlib';
const kb = (n: number) => `${(n / 1024).toFixed(1)} KB`, nube = process.argv.includes('nube'), raiz = nube ? '.cloudflare/output/v1/workers/default/assets/villamona' : 'dist', tope = nube ? 300 : 640;
const d = Buffer.from(await Bun.file(`${raiz}/index.html`).arrayBuffer()), g = gzipSync(d).length;
console.log(`${nube ? 'Primera carga' : 'Todo en un archivo'}: ${kb(g)} con gzip, ${kb(brotliCompressSync(d).length)} con brotli`);
if (nube) for (const f of readdirSync(`${raiz}/assets`)) console.log(`Llega después, ${f}: ${kb(gzipSync(Buffer.from(await Bun.file(`${raiz}/assets/${f}`).arrayBuffer())).length)} con gzip`);
if (g > tope * 1024) { console.error(`Pasa de ${tope} KB`); process.exit(1); }
