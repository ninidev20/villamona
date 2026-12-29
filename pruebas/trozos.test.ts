import { expect, test } from 'bun:test';
import { seVe, tramos, trocear } from '../src/motor/trozos';
test('al trocear no se pierde ni se repite un triángulo, y cada uno queda dentro de su caja', () => {
	const v: [number, number, number][] = [], i: number[] = []; let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
	for (let k = 0; k < 900; k++) { const x = r() * 60 - 30, z = r() * 40 - 20; for (let q = 0; q < 3; q++) { i.push(v.length); v.push([x + r(), r() * 4, z + r()]); } }
	const antes = new Set(Array.from({ length: 900 }, (_, k) => i.slice(k * 3, k * 3 + 3).join())), l = trocear(i, (k) => v[k]); expect(new Set(Array.from({ length: 900 }, (_, k) => i.slice(k * 3, k * 3 + 3).join()))).toEqual(antes);
	let p = 0; for (const t of l) { expect(t.de).toBe(p); p += t.n; for (let k = t.de; k < t.de + t.n; k++) for (let e = 0; e < 3; e++) { expect(v[i[k]][e]).toBeGreaterThan(t.caja[e]); expect(v[i[k]][e]).toBeLessThan(t.caja[e + 3]); } } expect(p).toBe(i.length); expect(l.length).toBeGreaterThan(20);
	// Con una vista que abarca todo, sale un solo tramo con la malla entera.
	const todo = [0.01, 0, 0, 0, 0, 0.01, 0, 0, 0, 0, 0.01, 0, 0, 0, 0, 1]; expect(tramos(l, todo)).toEqual([[0, i.length]]);
	const media = [0.01, 0, 0, 0, 0, 0.01, 0, 0, 0, 0, 0.01, 0, 1, 0, 0, 1], q = tramos(l, media).reduce((a, b) => a + b[1], 0); expect(q).toBeGreaterThan(i.length * 0.4); expect(q).toBeLessThan(i.length * 0.7);
});
test('una caja que toca la vista, o que la rodea, se dibuja', () => { const m = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; expect(seVe(m, [-9, -9, -9, 9, 9, 9])).toBe(true); expect(seVe(m, [0.9, 0, 0, 3, 1, 1])).toBe(true); expect(seVe(m, [1.1, 0, 0, 3, 1, 1])).toBe(false); });
