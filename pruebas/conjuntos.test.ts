import { describe, expect, test } from 'bun:test';
import { comprarConjunto, conConjunto, CONJUNTO, CONJUNTOS, cuestaDe, faltaDe, llevaConjunto } from '../src/nucleo/conjuntos';
import { ropaEnDemo } from '../src/nucleo/demo';
import { nuevaPartida, tieneRopa } from '../src/nucleo/partida';
import { ASPECTO, PRENDA, precioDe } from '../src/nucleo/ropa';
import { TELAS } from '../src/nucleo/colores';
describe('los conjuntos', () => {
	test('cada uno viste de verdad: prendas que existen, una por lugar, y ninguno repetido', () => {
		expect(CONJUNTO.size).toBe(CONJUNTOS.length); expect(new Set(CONJUNTOS.map((q) => q.nombre)).size).toBe(CONJUNTOS.length); expect(new Set(CONJUNTOS.map((q) => q.lleva.map((e) => e.id).sort().join())).size).toBe(CONJUNTOS.length);
		for (const q of CONJUNTOS) { const l = q.lleva.map((e) => PRENDA.get(e.id)!); expect(l.length).toBeGreaterThan(2); const partes = l.map((e) => e.parte); expect(new Set(partes).size).toBe(l.length); expect(partes).toContain('arriba'); expect(partes).toContain('zapatos'); if (!l.some((e) => e.entero)) expect(partes).toContain('abajo'); else expect(partes).not.toContain('abajo'); expect(cuestaDe(nuevaPartida('a'), q)).toBeGreaterThan(0); }
	});
	test('los colores se pueden volver a escoger, salvo los propios de la prenda', () => { for (const q of CONJUNTOS) for (const e of q.lleva) { const m = PRENDA.get(e.id)!; for (const k of ['a', 'b'] as const) if (e[k] !== m[k]) expect([...TELAS, 0xffcf5a]).toContain(e[k]); if (e.d !== (m.d ?? 'liso')) expect(m.tela).toBe(true); } });
	test('cuesta lo que falta, se compra entero o nada, y lo que ya es suyo no se cobra otra vez', () => {
		const p = nuevaPartida('a'), q = CONJUNTO.get('paseo')!; expect(faltaDe(p, q)).toEqual(['doblado', 'gorra', 'mochila']); expect(cuestaDe(p, q)).toBe(250);
		p.dinero = 249; expect(comprarConjunto(p, q)).toBe(false); expect(p.dinero).toBe(249); expect(p.ropa).toEqual([]);
		p.ropa.push('gorra'); expect(cuestaDe(p, q)).toBe(250 - precioDe('gorra')); expect(comprarConjunto(p, q)).toBe(true); expect(p.dinero).toBe(59); expect(q.lleva.every((e) => tieneRopa(p, e.id))).toBe(true); expect(p.ropa.filter((e) => e === 'gorra').length).toBe(1);
		expect(comprarConjunto(p, q)).toBe(false); expect(p.dinero).toBe(59);
	});
	test('se pone entero, sin tocar la cara ni el pelo, y se quita lo que no es del conjunto', () => {
		const a = structuredClone(ASPECTO); a.puesto.espalda = { id: 'alas', a: 0, b: 0, d: 'liso' }; const n = conConjunto(a, CONJUNTO.get('buceo')!); expect(n.puesto.espalda).toBeUndefined(); expect(n.puesto.lentes?.id).toBe('buceo'); expect(n.pelo).toBe(a.pelo); expect(n.piel).toBe(a.piel); expect(n.puesto.abajo).toEqual(a.puesto.abajo); expect(a.puesto.espalda).toBeDefined();
		expect(llevaConjunto(n, CONJUNTO.get('buceo')!)).toBe(true); expect(llevaConjunto(a, CONJUNTO.get('buceo')!)).toBe(false); n.puesto.arriba!.a = 0x35c3b8; expect(llevaConjunto(n, CONJUNTO.get('buceo')!)).toBe(true);
	});
	test('en la demo se pueden completar once, y salen primero', () => { const l = CONJUNTOS.map((q) => q.lleva.every((e) => ropaEnDemo(e.id))); expect(l.filter(Boolean).length).toBe(11); expect(l.slice(0, 11).every(Boolean)).toBe(true); });
});
