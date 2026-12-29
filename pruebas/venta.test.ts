import { expect, test } from 'bun:test';
import { existsSync } from 'node:fs';
import { pagina, RUTAS } from '../src/venta/pagina';
const es = pagina('es'), en = pagina('en'), marcas = (h: string) => [...h.matchAll(/<(section|article|h[123]|li|tr|dt|dd|img|a)\b/g)].map((q) => q[1]).join();
test('la página de venta trae lo mismo en los dos idiomas', () => {
	expect(marcas(en)).toBe(marcas(es)); const numeros = (h: string) => h.slice(h.indexOf('<main>'), h.indexOf('id="faq"')).replace(/<[^>]*>/g, ' ').match(/\d+/g); expect(numeros(en)).toEqual(numeros(es));
	expect(en.slice(en.indexOf('<main>')).replace(/<[^>]*>/g, ' ')).not.toMatch(/[¿¡]|\b(tu|con|para|del)\b/); expect(es + en).not.toMatch(/undefined|NaN/);
});
test('no dice un precio: lo pregunta, y mientras no se venda dice «Muy pronto»', () => {
	for (const h of [es, en]) { expect(h.slice(h.indexOf('<body>'))).not.toMatch(/\d+[.,]\d\d|USD|\$\d/); expect(h).toContain('/cuenta/api/yo'); expect([...h.matchAll(/<a class="boton compra"[^>]*>/g)].every(([q]) => q.includes(' hidden')) && h.includes('boton compra')).toBe(true); }
	expect(es).toContain('Muy pronto'); expect(en).toContain('Coming soon');
});
test('cada foto y cada enlace a otra página existe', () => {
	for (const h of [es, en]) for (const [, id] of h.matchAll(/\/(\w+)\.webp/g)) expect(existsSync(`src/venta/fotos/${id}.webp`)).toBe(true);
	const ruta = (l: 'es' | 'en') => new URL(RUTAS[l].replace('index.html', ''), 'https://x/v/'); const va = (h: string, l: 'es' | 'en') => new URL(h.match(/<a href="([^"]*)" hreflang/)![1], ruta(l)).href;
	expect(va(es, 'es')).toBe(ruta('en').href); expect(va(en, 'en')).toBe(ruta('es').href);
});
