import { expect, test } from 'bun:test';
import { huesosNuevos, posar } from '../src/motor/animar';
import { K } from '../src/motor/pelo';
import { H } from '../src/motor/persona';
import { MUEBLES } from '../src/nucleo/muebles';
const camas = MUEBLES.filter((m) => m.cama !== undefined);
test('en todas las camas y todos los giros, la cabeza queda encima de la almohada y dentro de la cama', () => {
	expect(camas.length).toBeGreaterThanOrEqual(14);
	for (const m of camas) for (let g = 0; g < 8; g++) {
		const a = (g * Math.PI) / 4, z = m.almohada ?? -0.53, h = huesosNuevos(); posar({ x: z * Math.sin(a), y: m.cama!, z: z * Math.cos(a), giro: a, marcha: 0, fase: 0, gesto: 'acostado', tg: 1, t: 2 }, h);
		const c = h.subarray(H.cabeza * 16), p = [0, 1, 2].map((k) => c[4 + k] * K.y + c[12 + k]), largo = p[0] * Math.sin(a) + p[2] * Math.cos(a), lado = p[0] * Math.cos(a) - p[2] * Math.sin(a);
		expect(p[1]).toBeGreaterThan(m.cama! + 0.2); expect(Math.abs(lado)).toBeLessThan(0.01); expect(largo).toBeLessThan(0); expect(largo - K.h / 2).toBeGreaterThan(-m.d / 2 - 0.01); expect(largo + 1.05).toBeLessThan(m.d / 2 + 0.02);
		// La cara mira al techo y el cuerpo no se dibuja: va bajo la cobija.
		expect(c[9]).toBeGreaterThan(0.8); expect(h.subarray(H.torso * 16, H.torso * 16 + 16).every((v) => v === 0)).toBe(true);
	}
});
