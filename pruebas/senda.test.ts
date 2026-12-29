import { expect, test } from 'bun:test';
import { flechaPara } from '../src/juego/senda';
test('la flecha va encima de lo que se ve, y en la orilla si no se ve', () => {
	expect(flechaPara(0.5, 0.5, true, 390, 780)).toEqual({ x: 195, y: 390, giro: 0, orilla: false });
	const d = flechaPara(1.8, 0.5, true, 390, 780); expect(d.orilla).toBe(true); expect(d.x).toBe(350); expect(Math.abs(d.giro + 90)).toBeLessThan(5);
	const i = flechaPara(-2, 0.5, true, 390, 780); expect(i.x).toBe(40); expect(((i.giro % 360) + 360) % 360).toBeGreaterThan(80);
});
test('lo que queda detrás se señala hacia abajo, y nunca se sale de la pantalla', () => {
	const f = flechaPara(0.4, 0.2, false, 320, 568); expect(f.y).toBeGreaterThan(284); expect(Math.abs(f.giro)).toBeLessThan(30);
	for (const [w, h] of [[320, 568], [844, 390], [1440, 900]]) for (let u = -3; u <= 3; u += 0.37) for (let v = -3; v <= 3; v += 0.41) for (const s of [true, false]) { const q = flechaPara(u, v, s, w, h); expect(q.x).toBeGreaterThanOrEqual(0); expect(q.x).toBeLessThanOrEqual(w); expect(q.y).toBeGreaterThanOrEqual(0); expect(q.y).toBeLessThanOrEqual(h); }
});
