// Los interiores se ven como casa de muñecas: cada pared es una pieza aparte y se esconde la que estorba.
import { Forma, P } from './forma';
import { T } from './losas';
import { mediasParedes, type Sitio } from '../nucleo/casa';

/** Tinta 1: papel de la pared. Tinta 2: madera del piso y zócalos. */
export interface Pieza { forma: Forma; cuarto: number; /** Hacia dónde da la espalda: se esconde si la cámara está de ese lado. */ nx: number; nz: number; que: 'piso' | 'pared' | 'media' }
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
export function interior(s: Sitio): Pieza[] {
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
		const f = new Forma(); f.tela(T.tablas, 32, () => { const i = f.v.length / 16; for (const [x, z] of [[a, s.z0], [a, s.z1], [b, s.z1], [b, s.z0]]) f.vert(x, 0, z, 0, 1, 0, P(2)); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); });
		// El canto del piso, que se ve desde el frente.
		f.tabla((a + b) / 2, -0.12, s.z1 + 0.02, b - a + (k === tramos.length - 1 ? 0.1 : 0), 0.24, 0.1, 0xb97a45);
		r.push({ forma: f, cuarto: k, nx: 0, nz: 0, que: 'piso' });
		if (s.fuera && k === tramos.length - 1) { pared((g) => cerca(g, a + 0.12, s.z0, b, s.z0), k, 0, -1); pared((g) => cerca(g, a + 0.12, s.z1, b, s.z1), k, 0, 1); pared((g) => cerca(g, b, s.z0, b, s.z1), k, 1, 0); r.push({ forma: jardin(a, b, s), cuarto: k, nx: 0, nz: 0, que: 'media' }); continue; }
		pared((g) => pano(g, a, b, 0, 0, -1), k, 0, -1);
		pared((g) => {
			if (s.puerta > a && s.puerta < b) { pano(g, a, s.puerta - 0.5, 0, 0, 1); pano(g, s.puerta + 0.5, b, 0, 0, 1); pano(g, s.puerta - 0.5, s.puerta + 0.5, 1.95, 0, 1); g.tela(T.madera, 32, () => { for (const e of [-1, 1]) g.caja(s.puerta + e * 0.52, 0.98, s.z1 - 0.01, 0.09, 1.96, 0.12, CR, 0.012); g.caja(s.puerta, 1.98, s.z1 - 0.01, 1.13, 0.1, 0.12, CR, 0.012); g.caja(s.puerta, 0.97, s.z1 + 0.07, 0.98, 1.94, 0.05, 0x148a94, 0.01); }); g.bola(s.puerta - 0.36, 0.95, s.z1 + 0.02, 0.04, 0xffcf5a, 1, 1, 9); }
			else pano(g, a, b, 0, 0, 1);
		}, k, 0, 1);
	}
	pared((g) => pano(g, s.z0, s.z1, 0, -1, 0), 0, -1, 0);
	if (!s.fuera) pared((g) => pano(g, s.z0, s.z1, 0, 1, 0), tramos.length - 1, 1, 0);
	for (const m of mediasParedes(s)) { const f = new Forma(); f.tela(T.listones, 32, () => f.tabla(m.x, 0.42, m.z, 0.1, 0.84, m.d, CR)); f.tela(T.madera, 32, () => { f.cojin(m.x, 0.87, m.z, 0.2, 0.06, m.d + 0.06, P(2), 0.02, 2); f.caja(m.x, 0.62, m.z + m.d / 2, 0.17, 1.24, 0.17, P(2), 0.02); f.bola(m.x, 1.29, m.z + m.d / 2, 0.09, P(2), 1, 1, 10); }); r.push({ forma: f, cuarto: 0, nx: 0, nz: 0, que: 'media' }); }
	// Tapete de la entrada.
	const t = new Forma(); t.tela(T.rayas, 24, () => t.caja(s.puerta, 0.01, s.z1 - 0.32, 0.86, 0.02, 0.5, 0x35c3b8, 0.006)); r.push({ forma: t, cuarto: 0, nx: 0, nz: 0, que: 'media' });
	return r;
}
