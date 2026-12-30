import { cloudflare } from '@cloudflare/vite-plugin';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { traducir } from './herramientas/idioma';
import EN from './src/idiomas/en.json';
import IGUAL from './src/idiomas/igual.json';
import { NOMBRE } from './src/nombre';
import { pagina, RUTAS, type Lengua } from './src/venta/pagina';

const titulo = (): Plugin => ({ name: 'casas:titulo', transformIndexHtml: (h) => h.replaceAll('%NOMBRE%', NOMBRE) });
/** Todo tamaño de letra se multiplica por el que se escogió en los ajustes. */
const conLetra = (c: string) => c.replace(/(font-size:|font:\d+ )(\d+)px/g, '$1calc($2px*var(--z,1))');
/** Mete el estilo y el código dentro de la página: un solo viaje a la red y ya se puede jugar (de Pumzaka).
 *  Con `partida`, lo que no hace falta para empezar queda en archivos aparte que el juego trae ya andando. Rollup
 *  los entrega como CommonJS para que un pedazo vea siempre el valor de hoy del otro, no una copia. */
function enUnaPagina(partida: boolean, idiomas: boolean): Plugin {
	return {
		name: 'casas:en-una-pagina', apply: 'build', enforce: 'post', applyToEnvironment: (e) => e.name === 'client',
		renderDynamicImport: () => (partida ? { left: '__trae(', right: ')' } : null),
		generateBundle(_o, b) {
			const pagina = b['index.html']; if (pagina?.type !== 'asset') return; let h = String(pagina.source); const escapa = (n: string) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			for (const [n, a] of Object.entries(b)) if (n.endsWith('.css') && a.type === 'asset') { h = h.replace(new RegExp(`<link[^>]*${escapa(n)}[^>]*>`), ''); h = h.replace('</head>', () => `<style>${conLetra(String(a.source))}</style>\n</head>`); delete b[n]; }
			const entradas = new Set(Object.values(b).flatMap((a) => (a.type === 'chunk' && a.isEntry ? [a.fileName] : [])));
			// La página en inglés: el mismo juego con cada texto cambiado. Si a algo le falta traducción, no se arma.
			const otra = { h: '' }, faltan = new Set<string>(), igual = new Set(IGUAL), pasa = (c: string) => traducir(c, this.parse(c), EN, igual, faltan).replaceAll('«', '“').replaceAll('»', '”');
			const ingles = new Map<string, { nombre: string; codigo: string }>(); if (idiomas) for (const [n, a] of Object.entries(b)) if (a.type === 'chunk') { const codigo = pasa(a.code); ingles.set(n, { codigo, nombre: n.replace(/\.js$/, `-en-${createHash('sha256').update(codigo).digest('hex').slice(0, 8)}.js`) }); }
			if (idiomas) otra.h = h.replace(/content="([^"]*)"/g, (t, v: string) => (Object.hasOwn(EN, v) ? `content="${(EN as Record<string, string>)[v].replaceAll('"', '&quot;')}"` : t)).replace('<html lang="es-PA">', '<html lang="en">').replace('"es_PA"', '"en_US"').replace(/(rel="canonical" href="[^"]*|property="og:url" content="[^"]*)"/g, '$1en/"');
			for (const [n, a] of Object.entries(b)) if (a.type === 'chunk') {
				if (/import\.meta|^export |\nexport /.test(a.code)) this.error('El código de la página no puede ser un módulo');
				if (!a.isEntry) { if (!partida) this.error(`Sobra un pedazo: ${n}`); const ajeno = a.imports.find((i) => !entradas.has(i)); if (ajeno) this.error(`${n} necesita ${ajeno}, y nadie lo trae antes`); const suelto = (n: string, c: string) => `__pone(${JSON.stringify(n.split('/').pop())},function(require,exports){"use strict";${c}\n});`; const i = ingles.get(n); if (i) this.emitFile({ type: 'asset', fileName: i.nombre, source: suelto(i.nombre, i.codigo) }); a.code = suelto(n, a.code); continue; }
				const donde = n.replace(/[^/]*$/, ''), trae = (sube: string) => (partida ? `const __m={},__q={},require=(n)=>__m[n.split("/").pop()]??exports,__trae=(n)=>{const k=n.split("/").pop();return __m[k]?Promise.resolve(__m[k]):__q[k]??=new Promise((s,f)=>{let v=0;const va=()=>{const e=document.createElement("script");e.src=${JSON.stringify(`${sube}${donde}`)}+k;e.onload=()=>s(__m[k]);e.onerror=()=>{e.remove();if(!v)globalThis.__falta?.(k);if(v++<2)setTimeout(va,v*1500);else{delete __q[k];f(new Error(k))}};document.head.append(e)};va()})};globalThis.__pone=(k,f)=>{const x={};f(require,x);__m[k]=x};` : '');
				const mete = (h: string, sube: string, c: string) => h.replace(new RegExp(`<script[^>]*${escapa(n)}[^>]*></script>`), '').replace('</body>', () => `<script>(()=>{"use strict";const exports={};${trae(sube)}${c.replace(/<\/script/g, '<\\/script')}})()</script>\n</body>`);
				if (idiomas) { let c = ingles.get(n)!.codigo; for (const [q, i] of ingles) c = c.replaceAll(q.split('/').pop()!, i.nombre.split('/').pop()!); otra.h = mete(otra.h, '../', c); }
				h = mete(h, './', a.code); delete b[n];
			}
			// Quien ya escogió inglés entra directo a su página.
			if (idiomas) h = h.replace('<title>', () => `<script>try{if(localStorage.getItem('nini.casas.idioma')==='en')location.replace('en/'+location.search+location.hash)}catch{}</script>\n<link rel="alternate" hreflang="en" href="https://ninidev20.dev/${RUTA}/en/">\n<title>`);
			pagina.source = h;
			if (faltan.size) this.error(`Falta pasar al inglés en src/idiomas/en.json:\n${[...faltan].map((q) => JSON.stringify(q)).join('\n')}`);
			if (idiomas) this.emitFile({ type: 'asset', fileName: 'en/index.html', source: otra.h });
		}
	};
}
/** La página de venta, en los dos idiomas, con sus fotos y sus letras. */
const paginaDeVenta = (): Plugin => ({ name: 'casas:venta', apply: 'build', applyToEnvironment: (e) => e.name === 'client', generateBundle() { for (const l of Object.keys(RUTAS) as Lengua[]) this.emitFile({ type: 'asset', fileName: RUTAS[l], source: pagina(l) }); for (const f of readdirSync('src/venta/tomas')) this.emitFile({ type: 'asset', fileName: `completo/${f}`, source: readFileSync(`src/venta/tomas/${f}`) }); for (const f of ['jersey', 'nunito']) this.emitFile({ type: 'asset', fileName: `completo/${f}.woff2`, source: readFileSync(`src/arte/${f}.woff2`) }); } });
const RUTA = 'villamona', VERSION = (JSON.parse(readFileSync('package.json', 'utf8')) as { version: string }).version;
/** Cloudflare recibe /villamona/… y busca el archivo en esa misma ruta: se mueven a su subcarpeta (de Pumzaka). */
function bajoLaRuta(): Plugin {
	let salida = '';
	return {
		name: 'casas:bajo-la-ruta', apply: 'build', applyToEnvironment: (e) => e.name === 'client',
		configResolved(c) { salida = c.environments.client?.build.outDir ?? c.build.outDir; },
		closeBundle: { order: 'post', handler() { const destino = join(salida, RUTA), piezas = readdirSync(salida).filter((f) => f !== RUTA && f !== '_headers' && !f.startsWith('.') && !f.startsWith('wrangler')); mkdirSync(destino, { recursive: true }); for (const f of piezas) renameSync(join(salida, f), join(destino, f)); writeFileSync(join(salida, '_headers'), `/${RUTA}/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n/${RUTA}/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n`); } }
	};
}
/** ¿Lo publicado es la demo? Se enciende cuando quien ya juega el completo tenga su acceso. */
const DEMO_EN_VIVO = true;
/** ¿Se publica la página de venta? Se enciende cuando el autor lo diga. */
const VENTA_EN_VIVO = false;
// `bun run build` deja dist/index.html, sin nada en línea. `bun run build:cf` arma lo que iría en ninidev20.dev/villamona.
export default defineConfig(({ mode }) => {
	const nube = mode === 'cloudflare', idiomas = nube || !!process.env.VITE_IDIOMAS, venta = !!process.env.VITE_VENTA || (nube && VENTA_EN_VIVO);
	return { base: nube ? `/${RUTA}/` : './', define: { __VERSION__: JSON.stringify(VERSION), 'import.meta.env.VITE_IDIOMAS': JSON.stringify(idiomas ? '1' : ''), ...(nube ? { 'import.meta.env.VITE_SALAS': JSON.stringify(`/${RUTA}`), 'import.meta.env.VITE_DEMO': JSON.stringify(DEMO_EN_VIVO ? '1' : '') } : {}) }, plugins: [svelte(), titulo(), enUnaPagina(nube, idiomas), ...(venta ? [paginaDeVenta()] : []), ...(nube ? [cloudflare(), bajoLaRuta()] : [])], build: { target: 'es2022', modulePreload: false, assetsInlineLimit: 100000, chunkSizeWarningLimit: 900 }, environments: { client: { build: { rollupOptions: { output: nube ? { format: 'cjs', chunkFileNames: 'assets/[name]-[hash].js' } : { format: 'cjs', inlineDynamicImports: true } } } } } };
});
