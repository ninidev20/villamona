// Los interiores se ven como casa de muñecas: cada pared es una pieza aparte y se esconde la que estorba.
import { Forma, P } from './forma';
import { T } from './losas';
import { mediasParedes, type Sitio } from '../nucleo/casa';

/** Tinta 1: papel de la pared. Tinta 2: madera del piso y zócalos. */
export interface Pieza { forma: Forma; cuarto: number; /** Hacia dónde da la espalda: se esconde si la cámara está de ese lado. */ nx: number; nz: number; que: 'piso' | 'pared' | 'media' | 'lejos' }
const CR = 0xfff6e6, G = 0.14;
/** Cerca de palitos, del color de la pared de ese cuarto. */
function cerca(f: Forma, x0: number, z0: number, x1: number, z1: number) {
	const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / 0.21), g = -Math.atan2(z1 - z0, x1 - x0);
	f.en(x0, 0, z0, 0, g, 0, () => f.tela(T.madera, 32, () => {
		for (const y of [0.24, 0.56]) f.caja(l / 2, y, 0, l, 0.07, 0.035, P(1, 0.9), 0.008);
		for (let k = 0; k <= n; k++) { const x = (k / n) * l; if (k % 6 === 0) { f.caja(x, 0.42, 0, 0.11, 0.84, 0.11, P(1), 0.015); f.bola(x, 0.88, 0, 0.075, P(1), 1, 1, 9); } else f.caja(x, 0.38, 0.022, 0.1, 0.7, 0.03, P(1), 0.02); }
	}));
}
/** Lo verde que asoma detrás de la cerca. */
function jardin(a: number, b: number, s: Sitio): Forma {
	const f = new Forma(), V = [0x3f9d57, 0x5fb457, 0x86cf5b], F = [0xff7fa4, 0xffd98a, 0xfff6e6, 0xa57be8], mata = (x: number, z: number, r: number, k: number) => { f.tela(T.grama, 32, () => { f.bola(x, r * 0.55, z, r, V[k % 3], 0.95, 1, 11); f.bola(x + r * 0.7, r * 0.4, z, r * 0.65, V[(k + 1) % 3], 0.95, 1, 9); }); for (let e = 0; e < 6; e++) f.bola(x + Math.cos(e * 2.4) * r * 0.7, r * (0.75 + (e % 3) * 0.2), z + 0.75 * r * Math.abs(Math.sin(e * 2.4)), 0.05, F[(k + e) % 4], 0.9, 1, 6); };
	for (let k = 0; k * 0.95 < b - a - 0.5; k++) mata(a + 0.6 + k * 0.95, s.z0 - 0.55, 0.42 + (k % 3) * 0.1, k);
	return f;
}
/** Pared de vidrio con marco: detrás se ve la ciudad. */
function ventanal(f: Forma, a: number, b: number, s: Sitio) {
	const m = (a + b) / 2, l = b - a, n = Math.round(l / 1.65), z = s.z0;
	f.tela(T.listones, 32, () => f.tabla(m, 0.2, z - 0.05, l, 0.4, 0.12, P(1))); f.tela(T.madera, 32, () => { f.caja(m, 0.42, z, l, 0.07, 0.24, CR, 0.015); f.caja(m, s.alto - 0.1, z - 0.03, l, 0.2, 0.16, CR, 0.012); for (let k = 0; k <= n; k++) f.caja(a + (k / n) * l, s.alto / 2 + 0.1, z - 0.03, 0.08, s.alto - 0.3, 0.12, CR, 0.012); f.caja(m, 1.78, z - 0.03, l, 0.05, 0.08, CR, 0.01); });
}
/** La ciudad allá abajo, vista desde un cuarto piso. */
function ciudad(s: Sitio): Forma {
	const f = new Forma(), C = [0xffb0c0, 0xaee6dc, 0xffe3a6, 0xc4d8ff, 0xffc9a3, 0xd8c0ff, 0xffd98a, 0xaddcff], B = [0xa57be8, 0xef3f6b, 0x35c3b8, 0xffb52e, 0x2c62c9, 0xef7b45];
	const casa = (x: number, z: number, w: number, h: number, k: number) => { const y0 = s.alta ? -24 : -9, al = h - y0; f.tela(k % 3 ? T.tablon : T.ladrillo, 24, () => f.tabla(x, y0 + al / 2, z, w, al, w * 0.9, C[k % C.length])); f.tabla(x, h + 0.08, z, w + 0.2, 0.2, w * 0.9 + 0.2, 0xfff6e6); const n = Math.max(2, Math.round(w / 0.85)); for (let e = 0; e < (s.alta ? 14 : 5); e++) for (let q = 0; q < n; q++) f.luce(0.45, () => f.tabla(x - w / 2 + (w * (q + 0.5)) / n, h - 0.75 - e * 1.15, z + w * 0.45 + 0.02, 0.4, 0.62, 0.04, P(7))); if (k % 2) { f.en(x + w * 0.2, h + 0.18, z, 0, 0, 0, () => { f.tela(T.listones, 24, () => f.torno([[0, 0.25], [0.3, 0.25], [0.3, 0.75], [0, 0.85]], 0xdba869, 10)); f.torno([[0.36, 0.72], [0, 1.0]], B[k % 6], 10); }); } else f.tela(T.grama, 24, () => { for (let e = 0; e < 3; e++) f.bola(x - w * 0.3 + e * w * 0.25, h + 0.25, z + w * 0.25, 0.26, [0x5fb457, 0x86cf5b, 0x3f9d57][e], 0.9, 1, 8); }); };
	for (let k = 0; k < 11; k++) casa(s.x0 - 5 + k * 2.65, s.z0 - 5.4 - (k % 3) * 0.8, 2.1 + (k % 3) * 0.25, -1.5 + ((k * 5) % 4) * 0.55, k);
	for (let k = 0; k < 10; k++) casa(s.x0 - 6 + k * 3.3, s.z0 - 10 - (k % 2) * 1.4, 2.7, 0.4 + ((k * 7) % 5) * 0.62, k + 3);
	for (let k = 0; k < 9; k++) f.tela(T.grama, 8, () => f.bola(s.x0 - 12 + k * 5.4, -1.5, s.z0 - 19, 5 + (k % 3), [0x5fae5b, 0x4f9e63, 0x67b75d][k % 3], 0.72, 0.4, 14, 0));
	return f;
}
/** El piso de un cuarto, partido alrededor de un hueco. */
function sinHueco(a: number, c: number, b: number, d: number, h?: number[]): number[][] {
	const x0 = Math.max(a, h?.[0] ?? b), z0 = Math.max(c, h?.[1] ?? d), x1 = Math.min(b, h?.[2] ?? b), z1 = Math.min(d, h?.[3] ?? d); if (!h || x0 >= x1 || z0 >= z1) return [[a, c, b, d]];
	return [[a, c, x0, d], [x1, c, b, d], [x0, c, x1, z0], [x0, z1, x1, d]].filter(([p, u, q, v]) => q - p > 0.001 && v - u > 0.001);
}
/** `h` es un hueco en el piso: x0, z0, x1, z1. */
export function interior(s: Sitio, h?: [number, number, number, number]): Pieza[] {
	const r: Pieza[] = [], bordes = [s.x0, ...(s.cortes ?? []).map((q) => q[0]), s.x1], tramos = bordes.slice(1).map((b, k): [number, number, number] => [bordes[k], b, k]);
	const pared = (g: (f: Forma) => void, cuarto: number, nx: number, nz: number) => { const f = new Forma(); g(f); r.push({ forma: f, cuarto, nx, nz, que: 'pared' }); };
	/** Un paño de pared de `a` a `b` a lo largo de su eje, desde `y0`. La cara de adentro mira a (−nx, −nz). */
	const pano = (f: Forma, a: number, b: number, y0: number, nx: number, nz: number) => {
		const m = (a + b) / 2, l = b - a, h = s.alto - y0, y = y0 + h / 2, x = nx ? (nx > 0 ? s.x1 : s.x0) : m, z = nz ? (nz > 0 ? s.z1 : s.z0) : m, giro = nx ? (nx > 0 ? -Math.PI / 2 : Math.PI / 2) : nz > 0 ? Math.PI : 0;
		f.tela(T.pared, 32, () => { const i = f.v.length / 16; for (const [u, v] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) f.vert(x + (nx ? 0 : (u * l) / 2), y + (v * h) / 2, z + (nx ? (u * l) / 2 : 0), -nx, 0, -nz, P(1)); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); });
		f.tabla(x + (nx * G) / 2 + nx * 0.002, y, z + (nz * G) / 2 + nz * 0.002, nx ? G : l + 0.001, h, nx ? l + 0.001 : G, 0xf0dfe6);
		f.en(x, 0, z, 0, giro, 0, () => { f.tela(T.madera, 32, () => { if (!y0) f.caja(0, 0.07, 0.014, l, 0.14, 0.03, CR, 0.008); f.caja(0, s.alto - 0.04, 0.016, l, 0.08, 0.035, CR, 0.008); }); f.caja(0, s.alto + 0.025, -G / 2, l + (nx ? 0 : 0), 0.05, G + 0.05, CR, 0.012); });
	};
	for (const [a, b, k] of tramos) {
		const f = new Forma(); f.tela(T.tablas, 32, () => { for (const [p, u, q, v] of sinHueco(a, s.z0, b, s.z1, h)) { const i = f.v.length / 16; for (const [x, z] of [[p, u], [p, v], [q, v], [q, u]]) f.vert(x, 0, z, 0, 1, 0, P(2)); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } });
		// El canto del piso, que se ve desde el frente.
		f.tabla((a + b) / 2, -0.12, s.z1 + 0.02, b - a + (k === tramos.length - 1 ? 0.1 : 0), 0.24, 0.1, 0xb97a45);
		r.push({ forma: f, cuarto: k, nx: 0, nz: 0, que: 'piso' });
		if (s.fuera && k === tramos.length - 1) { pared((g) => cerca(g, a + 0.12, s.z0, b, s.z0), k, 0, -1); pared((g) => cerca(g, a + 0.12, s.z1, b, s.z1), k, 0, 1); pared((g) => cerca(g, b, s.z0, b, s.z1), k, 1, 0); if (!s.alta) r.push({ forma: jardin(a, b, s), cuarto: k, nx: 0, nz: 0, que: 'media' }); continue; }
		if (s.ventanal && s.ventanal[0] < b && s.ventanal[1] > a) { const [v0, v1] = s.ventanal; pared((g) => { pano(g, a, v0, 0, 0, -1); pano(g, v1, b, 0, 0, -1); ventanal(g, v0, v1, s); }, k, 0, -1); }
		else pared((g) => pano(g, a, b, 0, 0, -1), k, 0, -1);
		pared((g) => {
			if (s.puerta > a && s.puerta < b) { pano(g, a, s.puerta - 0.5, 0, 0, 1); pano(g, s.puerta + 0.5, b, 0, 0, 1); pano(g, s.puerta - 0.5, s.puerta + 0.5, 1.95, 0, 1); g.tela(T.madera, 32, () => { for (const e of [-1, 1]) g.caja(s.puerta + e * 0.52, 0.98, s.z1 - 0.01, 0.09, 1.96, 0.12, CR, 0.012); g.caja(s.puerta, 1.98, s.z1 - 0.01, 1.13, 0.1, 0.12, CR, 0.012); g.caja(s.puerta, 0.97, s.z1 + 0.07, 0.98, 1.94, 0.05, 0x148a94, 0.01); }); g.bola(s.puerta - 0.36, 0.95, s.z1 + 0.02, 0.04, 0xffcf5a, 1, 1, 9); }
			else pano(g, a, b, 0, 0, 1);
		}, k, 0, 1);
	}
	pared((g) => pano(g, s.z0, s.z1, 0, -1, 0), 0, -1, 0);
	if (!s.fuera) pared((g) => pano(g, s.z0, s.z1, 0, 1, 0), tramos.length - 1, 1, 0);
	for (const m of mediasParedes(s)) { const f = new Forma(); f.tela(T.listones, 32, () => f.tabla(m.x, 0.42, m.z, 0.1, 0.84, m.d, CR)); f.tela(T.madera, 32, () => { f.cojin(m.x, 0.87, m.z, 0.2, 0.06, m.d + 0.06, P(2), 0.02, 2); f.caja(m.x, 0.62, m.z + m.d / 2, 0.17, 1.24, 0.17, P(2), 0.02); f.bola(m.x, 1.29, m.z + m.d / 2, 0.09, P(2), 1, 1, 10); }); r.push({ forma: f, cuarto: 0, nx: 0, nz: 0, que: 'media' }); }
	if (s.ventanal) r.push({ forma: ciudad(s), cuarto: 0, nx: 0, nz: 0, que: 'lejos' });
	if (s.alta) return r;
	// Tapete de la entrada.
	const t = new Forma(); t.tela(T.rayas, 24, () => t.caja(s.puerta, 0.01, s.z1 - 0.32, 0.86, 0.02, 0.5, 0x35c3b8, 0.006)); r.push({ forma: t, cuarto: 0, nx: 0, nz: 0, que: 'media' });
	return r;
}
