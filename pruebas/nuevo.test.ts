import { expect, test } from 'bun:test';
import { NUEVOS, primeroLoNuevo } from '../src/nucleo/nuevo';
import { VENTA } from '../src/nucleo/muebles';
test('lo nuevo va de primero sin perder nada, y quien empieza ve lo básico', () => {
	for (const q of Object.values(NUEVOS)) { expect(q.size).toBeGreaterThan(9); expect(q.size).toBeLessThan(60); }
	const l = VENTA.filter((m) => m.clase === 'cocina' && !m.col), n = primeroLoNuevo(l, 'muebles', 9); expect(n.length).toBe(l.length); expect(new Set(n).size).toBe(l.length); expect(NUEVOS.muebles.has(n[0].id)).toBe(true); expect(NUEVOS.muebles.has(n.at(-1)!.id)).toBe(false); expect(primeroLoNuevo(l, 'muebles', 1)).toEqual(l);
});
