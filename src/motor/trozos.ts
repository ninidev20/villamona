// Un barrio es una sola malla grande. Aquí se ordena por cuadros del piso, para dibujar nada más los que se ven.
export interface Trozo { de: number; n: number; caja: [number, number, number, number, number, number] }
const LADO = 6, AIRE = 0.45;
/** Reordena los triángulos de `i` (de a tres) por cuadro, y dice qué tramo y qué caja le toca a cada uno. `x` da el lugar de un vértice. */
export function trocear(i: number[], lugar: (v: number) => [number, number, number]): Trozo[] {
	const cajones = new Map<string, number[]>();
	for (let k = 0; k < i.length; k += 3) {
		const [a, b, c] = [lugar(i[k]), lugar(i[k + 1]), lugar(i[k + 2])], q = `${Math.floor((a[0] + b[0] + c[0]) / 3 / LADO)},${Math.floor((a[2] + b[2] + c[2]) / 3 / LADO)}`;
		let l = cajones.get(q); if (!l) cajones.set(q, (l = [])); l.push(i[k], i[k + 1], i[k + 2]);
	}
	const r: Trozo[] = []; let p = 0;
	// Por filas: los cuadros vecinos quedan seguidos y se dibujan de un tirón.
	for (const [, l] of [...cajones].map(([q, l]) => [q.split(',').map(Number), l] as const).sort((a, b) => a[0][1] - b[0][1] || a[0][0] - b[0][0])) {
		const caja: Trozo['caja'] = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const v of l) { const e = lugar(v); for (let k = 0; k < 3; k++) { caja[k] = Math.min(caja[k], e[k] - AIRE); caja[k + 3] = Math.max(caja[k + 3], e[k] + AIRE); } }
		r.push({ de: p, n: l.length, caja }); for (const v of l) i[p++] = v;
	}
	return r;
}
/** ¿Algo de esta caja cae dentro de la vista? Solo dice que no cuando está entera de un lado. */
export function seVe(m: ArrayLike<number>, c: Trozo['caja']): boolean {
	const f = [0, 0, 0, 0, 0, 0];
	for (let k = 0; k < 8; k++) {
		const x = c[k & 1 ? 3 : 0], y = c[k & 2 ? 4 : 1], z = c[k & 4 ? 5 : 2], w = m[3] * x + m[7] * y + m[11] * z + m[15];
		for (let e = 0; e < 3; e++) { const v = m[e] * x + m[4 + e] * y + m[8 + e] * z + m[12 + e]; if (v < -w) f[e * 2]++; if (v > w) f[e * 2 + 1]++; }
	}
	return !f.some((n) => n === 8);
}
/** Los tramos que tocan, juntando los que van seguidos. */
export function tramos(l: Trozo[], m: ArrayLike<number>): [number, number][] {
	const r: [number, number][] = []; for (const t of l) { if (!seVe(m, t.caja)) continue; const u = r[r.length - 1]; if (u && u[0] + u[1] === t.de) u[1] += t.n; else r.push([t.de, t.n]); } return r;
}
