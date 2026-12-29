import { expect, test } from 'bun:test';
import { CANCIONES, piezaDe } from '../src/juego/canciones';
test('cada canción tiene ocho compases, no se sale de su tono y no choca en los golpes fuertes', () => {
	const TONO: Record<string, number[]> = { calle: [5, 7, 9, 10, 0, 2, 4], casa: [5, 7, 9, 10, 0, 2, 4], cerro: [5, 7, 9, 10, 0, 2, 4], centro: [0, 2, 4, 5, 7, 9, 11], noche: [0, 2, 4, 5, 7, 9, 11], fiesta: [0, 2, 4, 5, 7, 9, 11], playa: [7, 9, 11, 0, 2, 4, 6] };
	for (const [id, c] of Object.entries(CANCIONES)) {
		expect(c.canta.length).toBe(64); expect(c.acordes.length).toBe(4); for (const n of [...c.canta.filter(Boolean), ...c.acordes.flat()]) expect(TONO[id]).toContain(n % 12);
		c.canta.forEach((n, p) => { if (!n) return; expect(n).toBeGreaterThan(59); expect(n).toBeLessThan(85); if (p % 8 === 0 && id !== 'calle') { const a = c.acordes[Math.floor(p / 8) % 4].map((q) => q % 12); expect({ id, p, si: a.includes(n % 12) }).toEqual({ id, p, si: true }); } });
		// Lo que suena a la vez que el acorde nunca queda a medio tono de él.
		c.canta.forEach((n, p) => { if (n && p % 4 === 2) for (const q of c.acordes[Math.floor(p / 8) % 4].slice(1)) expect({ id, p, d: Math.abs(n - q) }).not.toEqual({ id, p, d: 1 }); });
	}
	expect(new Set(Object.values(CANCIONES).map((c) => c.canta.join())).size).toBe(7);
});
test('la música sigue al barrio, a la hora y a la fiesta', () => { expect(piezaDe('playa', 12, false, false)).toBe('playa'); expect(piezaDe('playa', 22, false, false)).toBe('noche'); expect(piezaDe('centro', 22, true, false)).toBe('fiesta'); expect(piezaDe('casa', 22, false, false)).toBe('casa'); expect(piezaDe('casa', 22, true, false)).toBe('fiesta'); expect(piezaDe('pueblito', 9, false, false)).toBe('calle'); expect(piezaDe('calle', 9, false, true)).toBe('centro'); });
