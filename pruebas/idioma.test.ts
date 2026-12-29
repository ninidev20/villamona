import { expect, test } from 'bun:test';
import { parseAst } from 'vite';
import { seLee, traducir } from '../herramientas/idioma';
import EN from '../src/idiomas/en.json';
const pasa = (c: string, d: Record<string, string>) => { const f = new Set<string>(); return [traducir(c, parseAst(c), d, new Set(), f), [...f]] as const; };
test('cambia los textos y deja quieto el código', () => {
	const d = { 'Hola, {}': 'Hi, {0}', '{} de {}': '{1}, {0}', Casa: 'House', 'Tu casa': 'Your house', ' monedas': ' coins', Cerrar: 'Close' };
	expect(pasa('const Casa={Casa:"Casa"},a=`Hola, ${n("Casa")}`;', d)).toEqual(['const Casa={Casa:"House"},a=`Hi, ${n("House")}`;', []]);
	expect(pasa('x=`${a} de ${b}`', d)[0]).toBe('x=`${b}, ${a}`');
	expect(pasa('x("monedas"," monedas")', d)[0]).toBe('x("monedas"," coins")');
	expect(pasa('t(`<p class="Casa" aria-label="Cerrar"> Tu casa <b></b></p>`)', d)[0]).toBe('t(`<p class="Casa" aria-label="Close"> Your house <b></b></p>`)');
	expect(eval(pasa('`a\\`${"Casa"}\\n\\\\`', d)[0])).toBe('a`House\n\\');
});
test('avisa de lo que falta y no de lo técnico', () => { expect(pasa('f("Una frase nueva","¡Ya!","KeyE","boton chico","rojo",`mapa|${x}`)', {})[1]).toEqual(['Una frase nueva', '¡Ya!']); expect(seLee(', luego ')).toBe(true); expect(seLee('translate({}px, {}px)')).toBe(false); });
test('cada traducción lleva los mismos huecos y nada quedó en español', () => {
	const malos: string[] = [], nombres = /Doña|Toño|Simón|piñata|Patacón|Algodón|Tilín|Rábano|Pío|Guayacán|Chácara|jalapeño|Español/gi;
	for (const [k, v] of Object.entries(EN as Record<string, string>)) { const n = k.split('{}').length - 1, h = [...new Set(v.match(/\{\d\}/g))].sort().join(); if (h !== Array.from({ length: n }, (_, i) => `{${i}}`).join()) malos.push(`${k} -> ${v}`); if (!v.trim() || /[áíóúñ¿¡«»]/i.test(v.replace(nombres, ''))) malos.push(`${k} -> ${v}`); }
	expect(malos).toEqual([]);
});
