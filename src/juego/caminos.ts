// Buscar por dónde caminar hasta un punto, en una reja de un cuarto de metro.
export type Libre = (x: number, z: number) => boolean;
const P = 0.25;
export function camino(x0: number, z0: number, x1: number, z1: number, libre: Libre, tope = 9000): [number, number][] | null {
	const k = (a: number, b: number) => a * 4096 + b, ax = Math.round(x0 / P) + 1024, az = Math.round(z0 / P) + 1024, de = (n: number): [number, number] => [(Math.floor(n / 4096) - 1024) * P, ((n % 4096) - 1024) * P];
	let bx = Math.round(x1 / P) + 1024, bz = Math.round(z1 / P) + 1024;
	const ok = (a: number, b: number) => libre((a - 1024) * P, (b - 1024) * P);
	if (!ok(bx, bz)) {
		// Si no se puede pisar, lo más cerca que se pueda.
		let mejor = 1e9, m: [number, number] | null = null;
		for (let i = -7; i <= 7; i++) for (let j = -7; j <= 7; j++) { const d = i * i + j * j; if (d < mejor && ok(bx + i, bz + j)) { mejor = d; m = [bx + i, bz + j]; } }
		if (!m) return null;
		[bx, bz] = m;
	}
	const g = new Map<number, number>([[k(ax, az), 0]]), de0 = new Map<number, number>(), cola: [number, number][] = [[0, k(ax, az)]], fin = k(bx, bz), h = (a: number, b: number) => Math.hypot(a - bx, b - bz), hechos = new Set<number>();
	let n = 0;
	while (cola.length && n++ < tope) {
		// Montón binario.
		const [, c] = cola[0], u = cola.pop()!;
		if (cola.length) { cola[0] = u; let i = 0; for (;;) { const l = i * 2 + 1, r = l + 1; let m = i; if (l < cola.length && cola[l][0] < cola[m][0]) m = l; if (r < cola.length && cola[r][0] < cola[m][0]) m = r; if (m === i) break; [cola[i], cola[m]] = [cola[m], cola[i]]; i = m; } }
		if (hechos.has(c)) continue;
		hechos.add(c);
		if (c === fin) {
			const r: [number, number][] = [de(c)]; let q = c; while (de0.has(q)) { q = de0.get(q)!; r.push(de(q)); }
			return alisar([[x0, z0], ...r.reverse().slice(1)], libre);
		}
		const cx = Math.floor(c / 4096), cz = c % 4096;
		for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
			if (!i && !j) continue;
			const a = cx + i, b = cz + j, q = k(a, b);
			if (hechos.has(q) || !ok(a, b) || (i && j && (!ok(cx + i, cz) || !ok(cx, cz + j)))) continue;
			const v = g.get(c)! + (i && j ? 1.414 : 1);
			if (v >= (g.get(q) ?? 1e9)) continue;
			g.set(q, v); de0.set(q, c); cola.push([v + h(a, b), q]);
			let e = cola.length - 1; while (e) { const p = (e - 1) >> 1; if (cola[p][0] <= cola[e][0]) break; [cola[p], cola[e]] = [cola[e], cola[p]]; e = p; }
		}
	}
	return null;
}
/** Quita los puntos de más: camina derecho donde se pueda. */
function alisar(p: [number, number][], libre: Libre): [number, number][] {
	const r = [p[0]]; let i = 0;
	const recto = (a: [number, number], b: [number, number]) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / 0.1); for (let k = 1; k <= n; k++) if (!libre(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n)) return false; return true; };
	while (i < p.length - 1) { let j = p.length - 1; while (j > i + 1 && !recto(p[i], p[j])) j--; r.push(p[j]); i = j; }
	return r.slice(1);
}
/** Desde una entrada, el punto al que se puede llegar más cercano a (x, z). Nulo si desde ahí no se sale a ningún lado. */
export function alcanza(x0: number, z0: number, x: number, z: number, libre: Libre, tope = 9000): [number, number] | null {
	const q: [number, number][] = [[Math.round(x0 / P), Math.round(z0 / P)]], v = new Set([q[0].join()]); if (!libre(q[0][0] * P, q[0][1] * P)) return null; let m: [number, number] | null = null, d0 = 1e9;
	for (let n = 0; n < q.length && n < tope; n++) {
		const [a, b] = q[n], d = Math.hypot(a * P - x, b * P - z); if (d < d0) { d0 = d; m = [a * P, b * P]; }
		for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const c: [number, number] = [a + i, b + j], k = c.join(); if (!v.has(k) && libre(c[0] * P, c[1] * P)) { v.add(k); q.push(c); } }
	}
	return q.length > 12 ? m : null;
}
