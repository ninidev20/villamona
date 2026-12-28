// Lo que baja quien abre el juego. Falla si pasa de 300 KB comprimidos.
import { gzipSync, brotliCompressSync } from 'node:zlib';
const d = Buffer.from(await Bun.file('dist/index.html').arrayBuffer()), g = gzipSync(d).length, kb = (n: number) => `${(n / 1024).toFixed(1)} KB`;
console.log(`Primera carga, con todo adentro: ${kb(g)} con gzip, ${kb(brotliCompressSync(d).length)} con brotli`);
if (g > 300 * 1024) { console.error('Pasa de 300 KB'); process.exit(1); }
