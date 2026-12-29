import '../src/motor/prendasMas';
import { expect, test } from 'bun:test';
import { Actor, Vestidor } from '../src/juego/actor';
import type { Malla, Pintor } from '../src/motor/pintor';
import { ASPECTO, PRENDAS, type Aspecto } from '../src/nucleo/ropa';
import { VECINOS } from '../src/nucleo/vecinos';
const pintor = () => { let hechas = 0, vivas = 0; return { p: { malla: () => (hechas++, vivas++, { n: hechas } as unknown as Malla), soltar: (m: Malla) => { m.muerta = true; vivas--; }, ponerCaras: () => {} } as unknown as Pintor, cuenta: () => [hechas, vivas] }; };
test('mirar toda la ropa de la tienda no le quita el molde a nadie', () => {
	const { p, cuenta } = pintor(), v = new Vestidor(p), l = VECINOS.map((q) => new Actor(v, q.aspecto, q.nombre)), yo = new Actor(v, ASPECTO); l.push(yo);
	for (let vuelta = 0; vuelta < 2; vuelta++) for (const q of PRENDAS) v.malla({ ...ASPECTO, puesto: { [q.parte]: { id: q.id, a: 1, b: 2, d: 'liso' } } } as Aspecto);
	expect(PRENDAS.length).toBeGreaterThan(70); expect(l.filter((a) => a.figura.malla.muerta).map((a) => a.nombre)).toEqual([]);
	// Y las que ya nadie lleva sí se sueltan: no se acumulan.
	expect(cuenta()[1]).toBeLessThan(62 + l.length);
	yo.vestir({ ...ASPECTO, pelo: 'rapado' }); expect(yo.figura.malla.muerta).toBeUndefined(); const m = yo.figura.malla; yo.irse(); for (const q of PRENDAS) v.malla({ ...ASPECTO, pelo: 'bob', puesto: { [q.parte]: { id: q.id, a: 1, b: 2, d: 'liso' } } } as Aspecto); expect(m.muerta).toBe(true);
});
