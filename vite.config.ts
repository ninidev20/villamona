import { cloudflare } from '@cloudflare/vite-plugin';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { mkdirSync, readdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { NOMBRE } from './src/nombre';

const titulo = (): Plugin => ({ name: 'casas:titulo', transformIndexHtml: (h) => h.replaceAll('%NOMBRE%', NOMBRE) });
/** Todo tamaño de letra se multiplica por el que se escogió en los ajustes. */
const conLetra = (c: string) => c.replace(/(font-size:|font:\d+ )(\d+)px/g, '$1calc($2px*var(--z,1))');
/** Mete el estilo y el código dentro de la página: un solo viaje a la red y ya se puede jugar (de Pumzaka).
 *  Con `partida`, lo que no hace falta para empezar queda en archivos aparte que el juego trae ya andando. Rollup
 *  los entrega como CommonJS para que un pedazo vea siempre el valor de hoy del otro, no una copia. */
function enUnaPagina(partida: boolean): Plugin {
	return {
		name: 'casas:en-una-pagina', apply: 'build', enforce: 'post', applyToEnvironment: (e) => e.name === 'client',
		renderDynamicImport: () => (partida ? { left: '__trae(', right: ')' } : null),
		generateBundle(_o, b) {
			const pagina = b['index.html']; if (pagina?.type !== 'asset') return; let h = String(pagina.source); const escapa = (n: string) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
			for (const [n, a] of Object.entries(b)) if (n.endsWith('.css') && a.type === 'asset') { h = h.replace(new RegExp(`<link[^>]*${escapa(n)}[^>]*>`), ''); h = h.replace('</head>', () => `<style>${conLetra(String(a.source))}</style>\n</head>`); delete b[n]; }
			const entradas = new Set(Object.values(b).flatMap((a) => (a.type === 'chunk' && a.isEntry ? [a.fileName] : [])));
			for (const [n, a] of Object.entries(b)) if (a.type === 'chunk') {
				if (/import\.meta|^export |\nexport /.test(a.code)) this.error('El código de la página no puede ser un módulo');
				if (!a.isEntry) { if (!partida) this.error(`Sobra un pedazo: ${n}`); const ajeno = a.imports.find((i) => !entradas.has(i)); if (ajeno) this.error(`${n} necesita ${ajeno}, y nadie lo trae antes`); a.code = `__pone(${JSON.stringify(n.split('/').pop())},function(require,exports){"use strict";${a.code}\n});`; continue; }
				const donde = n.replace(/[^/]*$/, ''), trae = partida ? `const __m={},__q={},require=(n)=>__m[n.split("/").pop()]??exports,__trae=(n)=>{const k=n.split("/").pop();return __m[k]?Promise.resolve(__m[k]):__q[k]??=new Promise((s,f)=>{const e=document.createElement("script");e.src=${JSON.stringify(`./${donde}`)}+k;e.onload=()=>s(__m[k]);e.onerror=()=>{delete __q[k];e.remove();f(new Error(k))};document.head.append(e)})};globalThis.__pone=(k,f)=>{const x={};f(require,x);__m[k]=x};` : '';
				h = h.replace(new RegExp(`<script[^>]*${escapa(n)}[^>]*></script>`), '').replace('</body>', () => `<script>(()=>{"use strict";const exports={};${trae}${a.code.replace(/<\/script/g, '<\\/script')}})()</script>\n</body>`); delete b[n];
			}
			pagina.source = h;
		}
	};
}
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
const DEMO_EN_VIVO = false;
// `bun run build` deja dist/index.html, sin nada en línea. `bun run build:cf` arma lo que iría en ninidev20.dev/villamona.
export default defineConfig(({ mode }) => {
	const nube = mode === 'cloudflare';
	return { base: nube ? `/${RUTA}/` : './', define: { __VERSION__: JSON.stringify(VERSION), ...(nube ? { 'import.meta.env.VITE_SALAS': JSON.stringify(`/${RUTA}`), 'import.meta.env.VITE_DEMO': JSON.stringify(DEMO_EN_VIVO ? '1' : '') } : {}) }, plugins: [svelte(), titulo(), enUnaPagina(nube), ...(nube ? [cloudflare(), bajoLaRuta()] : [])], build: { target: 'es2022', modulePreload: false, assetsInlineLimit: 100000, chunkSizeWarningLimit: 900 }, environments: { client: { build: { rollupOptions: { output: nube ? { format: 'cjs', chunkFileNames: 'assets/[name]-[hash].js' } : { format: 'cjs', inlineDynamicImports: true } } } } } };
});
