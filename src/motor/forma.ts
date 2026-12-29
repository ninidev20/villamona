// Moldea piezas 3D con código: cajas de canto redondo, tornos y bolas (viene de Pumzaka). Aquí cada vértice
// lleva además un tejido en pixel art: qué losa se le pega y cuántos píxeles por metro.
import { giroXYZ, por, type M4 } from './mates';
import { T } from './losas';

/** Un color fijo, o el número de un color que se puede cambiar (una «tinta»). */
export type Color = number | { p: number; k: number };
export const P = (p: number, k = 1): Color => ({ p, k });
/** Números por vértice: x y z, nx ny nz, r g b, tinta, hueso, brillo, losa, densidad, u v. Con densidad 0 manda u v. */
export const PASO = 16;

/** De un punto a otro, con su grueso. */
export type Capsula = readonly [x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, r: number];
export class Forma {
	v: number[] = [];
	i: number[] = [];
	private m: M4[] = [];
	private hueso = 0;
	private brillo = 0;
	private losa: number = T.liso;
	private den = 32;
	/** Cosas que se desvanecen enteras cuando tapan a quien juega: cada una, hecha de cápsulas. */
	sueltos: Capsula[][] = [];
	/** De qué cosa suelta es cada vértice; 0 es de ninguna. */
	de: number[] = [];
	private suya = 0;

	en(x: number, y: number, z: number, rx: number, ry: number, rz: number, f: () => void) {
		const a = giroXYZ(x, y, z, rx, ry, rz), b = this.m[this.m.length - 1];
		this.m.push(b ? por(b, a) : a);
		f();
		this.m.pop();
	}
	/** Un árbol, un poste o un arco: si tapa, se aclara completo y nunca queda cortado por la mitad. */
	suelto(c: Capsula[], f: () => void) { const a = this.suya; if (!a && this.sueltos.length < 127) this.suya = this.sueltos.push(c); f(); this.suya = a; }
	con(hueso: number, f: () => void) { const a = this.hueso; this.hueso = hueso; f(); this.hueso = a; }
	luce(b: number, f: () => void) { const a = this.brillo; this.brillo = b; f(); this.brillo = a; }
	/** Todo lo de adentro lleva esta losa. */
	tela(losa: number, den: number, f: () => void) { const a = this.losa, b = this.den; this.losa = losa; this.den = den; f(); this.losa = a; this.den = b; }

	vert(x: number, y: number, z: number, nx: number, ny: number, nz: number, c: Color, u = 0, v = 0): number {
		const m = this.m[this.m.length - 1];
		if (m) [x, y, z, nx, ny, nz] = [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14], m[0] * nx + m[4] * ny + m[8] * nz, m[1] * nx + m[5] * ny + m[9] * nz, m[2] * nx + m[6] * ny + m[10] * nz];
		const l = Math.hypot(nx, ny, nz) || 1, n = typeof c === 'number';
		const k = n ? 1 : c.k;
		this.v.push(x, y, z, nx / l, ny / l, nz / l, n ? ((c >> 16) & 255) / 255 : k, n ? ((c >> 8) & 255) / 255 : k, n ? (c & 255) / 255 : k, n ? 0 : c.p, this.hueso, this.brillo, this.losa, this.den, u, v); this.de.push(this.suya);
		return this.v.length / PASO - 1;
	}
	/** Caja de cantos vivos: pocos triángulos, para listones y paredes. */
	tabla(x: number, y: number, z: number, w: number, h: number, d: number, c: Color) {
		for (const [n, u, v] of CARAS) {
			const i = this.v.length / PASO;
			for (const [a, b] of ESQ) this.vert(x + ((n[0] + u[0] * a + v[0] * b) * w) / 2, y + ((n[1] + u[1] * a + v[1] * b) * h) / 2, z + ((n[2] + u[2] * a + v[2] * b) * d) / 2, n[0], n[1], n[2], c);
			this.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
		}
	}
	/** Caja con cantos matados. `afina` encoge la tapa de arriba. */
	caja(x: number, y: number, z: number, w: number, h: number, d: number, c: Color, bisel = 0.02, afina: [number, number] = [1, 1], corre = 0) {
		const b = Math.min(bisel, w * 0.49, h * 0.49, d * 0.49), id: number[][] = [];
		for (let k = 0; k < 8; k++) {
			const sx = k & 1 ? 1 : -1, sy = k & 2 ? 1 : -1, sz = k & 4 ? 1 : -1, t = sy > 0 ? 1 : 0;
			const px = sx * (w / 2) * (t ? afina[0] : 1), pz = sz * (d / 2) * (t ? afina[1] : 1) + (t ? corre : 0), py = sy * (h / 2);
			id.push([this.vert(x + px, y + py - sy * b, z + pz - sz * b, sx, 0, 0, c), this.vert(x + px - sx * b, y + py, z + pz - sz * b, 0, sy, 0, c), this.vert(x + px - sx * b, y + py - sy * b, z + pz, 0, 0, sz, c)]);
		}
		const q = (a: number, b: number, c: number, d: number) => this.i.push(a, b, c, a, c, d);
		q(id[1][0], id[3][0], id[7][0], id[5][0]); q(id[0][0], id[4][0], id[6][0], id[2][0]);
		q(id[2][1], id[6][1], id[7][1], id[3][1]); q(id[0][1], id[1][1], id[5][1], id[4][1]);
		q(id[4][2], id[5][2], id[7][2], id[6][2]); q(id[0][2], id[2][2], id[3][2], id[1][2]);
		for (const [a, b2, u, v] of CANTOS) q(id[a][u], id[b2][u], id[b2][v], id[a][v]);
		for (let k = 0; k < 8; k++) this.i.push(id[k][0], id[k][1], id[k][2]);
	}
	/** Cojín: una caja muy redonda, con normales de bola en las esquinas. */
	cojin(x: number, y: number, z: number, w: number, h: number, d: number, c: Color, r = 0.08, n = 3) {
		const R = Math.min(r, w / 2, h / 2, d / 2);
		for (const [nn, u, v] of CARAS) {
			const N = n * 2 + 1, base = this.v.length / PASO, me = [w / 2, h / 2, d / 2];
			// Cada cara es una rejilla: los extremos se doblan hacia la esquina.
			const paso = (k: number) => { if (k <= n) return [-1, Math.PI / 4 * (1 - k / n)]; return [1, Math.PI / 4 * ((k - n - 1) / n)]; };
			for (let a = 0; a <= N; a++) for (let b = 0; b <= N; b++) {
				const [sa, fa] = paso(a), [sb, fb] = paso(b), ta = Math.tan(fa) * sa, tb = Math.tan(fb) * sb;
				const q = [0, 1, 2].map((e) => nn[e] + u[e] * ta + v[e] * tb), l = Math.hypot(...q), nx = q.map((e) => e / l);
				const p = [0, 1, 2].map((e) => (nn[e] + u[e] * sa + v[e] * sb) * (me[e] - R) + nx[e] * R);
				this.vert(x + p[0], y + p[1], z + p[2], nx[0], nx[1], nx[2], c);
			}
			for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { const i = base + a * (N + 1) + b; this.i.push(i, i + N + 1, i + N + 2, i, i + N + 2, i + 1); }
		}
	}
	/** Gira un perfil [radio, altura] alrededor de Y. */
	torno(perfil: [number, number][], c: Color | Color[], lados = 12, liso = true, ax = 1, az = 1, de = 0, vuelta = 1) {
		// El perfil puede venir de arriba abajo o de abajo arriba: se voltea solo para que la cara buena mire hacia afuera.
		if (perfil.slice(1).reduce((n, [r, y], k) => n + (r + perfil[k][0]) ** 2 * (y - perfil[k][1]), 0) < 0) { perfil = [...perfil].reverse(); if (Array.isArray(c)) c = [...c].reverse(); }
		for (let s = 0; s < perfil.length - 1; s++) {
			const [r0, y0] = perfil[s], [r1, y1] = perfil[s + 1], col = Array.isArray(c) ? c[Math.min(s, c.length - 1)] : c;
			const nr = (a: number) => { if (!liso) return [y1 - y0, r0 - r1]; const p = perfil[Math.max(0, a - 1)], q = perfil[Math.min(perfil.length - 1, a + 1)]; return [q[1] - p[1], p[0] - q[0]]; };
			const n0 = nr(s), n1 = nr(s + 1), base = this.v.length / PASO;
			for (let k = 0; k <= lados; k++) {
				const f = (de + (k / lados) * vuelta) * Math.PI * 2, x = Math.cos(f), z = Math.sin(f);
				this.vert(x * r0 * ax, y0, z * r0 * az, (x * n0[0]) / ax, n0[1], (z * n0[0]) / az, col);
				this.vert(x * r1 * ax, y1, z * r1 * az, (x * n1[0]) / ax, n1[1], (z * n1[0]) / az, col);
			}
			for (let k = 0; k < lados; k++) { const a = base + k * 2; this.i.push(a, a + 1, a + 3, a, a + 3, a + 2); }
		}
	}
	/** Palo entre dos puntos. */
	palo(a: number[], b: number[], r: number, c: Color, lados = 7, r1 = r) {
		const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = Math.hypot(dx, dy, dz) || 1e-6;
		this.en(a[0], a[1], a[2], 0, Math.atan2(dx, dz), 0, () => this.en(0, 0, 0, Math.atan2(Math.hypot(dx, dz), dy), 0, 0, () => this.torno([[0, 0], [r, 0], [r1, l], [0, l]], c, lados, false)));
	}
	bola(x: number, y: number, z: number, r: number, c: Color, ay = 1, az = 1, lados = 12, desde = -1, hasta = 1, ax = 1) {
		const n = Math.max(3, Math.round(lados * 0.6)), p: [number, number][] = [], a = Math.asin(desde), b = Math.asin(hasta);
		for (let k = 0; k <= n; k++) { const f = a + ((b - a) * k) / n; p.push([Math.cos(f) * r, Math.sin(f) * r * ay]); }
		this.en(x, y, z, 0, 0, 0, () => this.torno(p, c, lados, true, ax, az));
	}
	/** Hoja plana por los dos lados, doblada en dos: para plantas y pétalos. */
	hoja(largo: number, ancho: number, c: Color, dobla = 0.3) {
		const f = [[0, 0, 0], [-ancho / 2, dobla * ancho, largo * 0.45], [0, 0, largo * 0.5], [ancho / 2, dobla * ancho, largo * 0.45], [0, -dobla * largo * 0.35, largo]];
		for (const s of [1, -1]) {
			const i = this.v.length / PASO;
			for (const q of f) this.vert(q[0], q[1] + s * 0.002, q[2], q[0] * 1.5, s, 0, c);
			this.i.push(i, i + 1, i + 2, i, i + 2, i + 3, i + 1, i + 4, i + 2, i + 2, i + 4, i + 3);
		}
	}
	/** Rectángulo que mira hacia +Z, con la losa completa de lado a lado si la densidad es 0. */
	cara(x: number, y: number, z: number, w: number, h: number, c: Color) {
		const i = this.v.length / PASO;
		for (const [a, b] of ESQ) this.vert(x + (a * w) / 2, y + (b * h) / 2, z, 0, 0, 1, c, (a + 1) / 2, (b + 1) / 2);
		this.i.push(i, i + 1, i + 2, i, i + 2, i + 3);
	}
}
const ESQ = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const CARAS = [[[1, 0, 0], [0, 0, -1], [0, 1, 0]], [[-1, 0, 0], [0, 0, 1], [0, 1, 0]], [[0, 0, 1], [1, 0, 0], [0, 1, 0]], [[0, 0, -1], [-1, 0, 0], [0, 1, 0]], [[0, 1, 0], [1, 0, 0], [0, 0, -1]], [[0, -1, 0], [1, 0, 0], [0, 0, 1]]];
const CANTOS = [[0, 1, 1, 2], [2, 3, 2, 1], [4, 5, 2, 1], [6, 7, 1, 2], [0, 2, 2, 0], [1, 3, 0, 2], [4, 6, 0, 2], [5, 7, 2, 0], [0, 4, 0, 1], [1, 5, 1, 0], [2, 6, 1, 0], [3, 7, 0, 1]];
