// La escalera, y lo que hace falta para que arriba se sienta arriba: el hueco con su baranda y las copas de los árboles.
import { SUBE, type Sitio } from '../nucleo/casa';
import { MUEBLE } from '../nucleo/muebles';
import { Forma, P } from './forma';
import { interior, type Pieza } from './interior';
import { T } from './losas';
import type { Hace } from './muebles';
const N = 11, CR = 0xfff6e6, CO = 0xb97a45;
/** Sube de +Z a −Z. Escalones abiertos entre dos zancas, y baranda por los dos lados. */
export const ESCALERA: Record<string, Hace> = {
	gradas: (f) => {
		const { w, d } = MUEBLE.get('gradas')!, L = d / N, H = SUBE / N, largo = Math.hypot(d, SUBE), g = Math.atan2(SUBE, d), en = (t: number): [number, number] => [SUBE * t, d / 2 - d * t];
		f.tela(T.madera, 32, () => {
			for (let k = 0; k < N; k++) f.cojin(0, H * (k + 0.72), d / 2 - L * (k + 0.5), w - 0.12, 0.07, L + 0.05, k % 2 ? P(1) : P(1, 0.93), 0.018, 2);
			for (const s of [-1, 1]) {
				f.en(s * (w / 2 - 0.035), SUBE / 2 - 0.09, 0, g, 0, 0, () => f.caja(0, 0, 0, 0.055, 0.24, largo - 0.12, P(1, 0.82), 0.012));
				for (let k = 0; k <= 5; k++) { const [y, z] = en(0.03 + (k / 5) * 0.94), gordo = k % 5 === 0; f.palo([s * (w / 2 - 0.035), y - 0.02, z], [s * (w / 2 - 0.035), y + (gordo ? 0.86 : 0.76), z], gordo ? 0.036 : 0.02, P(2), 8); if (gordo) f.bola(s * (w / 2 - 0.035), y + 0.9, z, 0.055, P(2), 1, 1, 10); }
				const [y0, z0] = en(0.03), [y1, z1] = en(0.97); f.palo([s * (w / 2 - 0.035), y0 + 0.78, z0], [s * (w / 2 - 0.035), y1 + 0.78, z1], 0.034, P(1), 9);
			}
		});
	}
};
/** El piso de arriba: los cuartos con el hueco de la escalera. `h` es el hueco (x0, z0, x1, z1) y `pie` por cuál lado se baja: −x, +x, −z o +z. */
export function altos(s: Sitio, h: [number, number, number, number], cima: [number, number]): Pieza[] {
	const l = interior(s, h), [x0, z0, x1, z1] = h, f = new Forma(), b = new Forma();
	// El pozo: cuatro paredes hasta el piso de abajo, y el canto de madera.
	const cara = (q: number[][], n: number[], c: number) => { const i = f.v.length / 16; for (const [x, y, z] of q) f.vert(x, y, z, n[0], n[1], n[2], c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	f.tela(T.listones, 32, () => { const y = -SUBE; for (const [q, n, c] of [[[[x0, 0, z0], [x0, y, z0], [x1, y, z0], [x1, 0, z0]], [0, 0, 1], 0xe6cfae], [[[x1, 0, z1], [x1, y, z1], [x0, y, z1], [x0, 0, z1]], [0, 0, -1], 0xd2b48c], [[[x0, 0, z1], [x0, y, z1], [x0, y, z0], [x0, 0, z0]], [1, 0, 0], 0xdcc19b], [[[x1, 0, z0], [x1, y, z0], [x1, y, z1], [x1, 0, z1]], [-1, 0, 0], 0xdcc19b]] as [number[][], number[], number][]) cara(q, n, c); });
	f.tela(T.tablas, 32, () => cara([[x0, -SUBE, z0], [x0, -SUBE, z1], [x1, -SUBE, z1], [x1, -SUBE, z0]], [0, 1, 0], 0xb98a56));
	l.push({ forma: f, cuarto: 0, nx: 0, nz: 0, que: 'media' });
	// La baranda va por los tres lados por donde uno se caería.
	const tramo = (a: number[], c: number[]) => { const n = Math.max(2, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 0.2)); b.tela(T.madera, 32, () => { b.palo([a[0], 0.82, a[1]], [c[0], 0.82, c[1]], 0.034, CO, 9); b.palo([a[0], 0.06, a[1]], [c[0], 0.06, c[1]], 0.026, CR, 7); for (let k = 0; k <= n; k++) { const x = a[0] + ((c[0] - a[0]) * k) / n, z = a[1] + ((c[1] - a[1]) * k) / n, punta = k === 0 || k === n; b.palo([x, 0, z], [x, punta ? 0.88 : 0.8, z], punta ? 0.042 : 0.017, CR, punta ? 9 : 6); if (punta) b.bola(x, 0.92, z, 0.062, CO, 1, 1, 10); } }); };
	const e = 0.02, A = [x0 + e, z0 + e], B = [x1 - e, z0 + e], C = [x1 - e, z1 - e], D = [x0 + e, z1 - e], [cx, cz] = cima; if (cz >= -0.5 ) tramo(A, B); if (cx <= 0.5) tramo(B, C); if (cz <= 0.5) tramo(C, D); if (cx >= -0.5) tramo(D, A);
	l.push({ forma: b, cuarto: 0, nx: 0, nz: 0, que: 'media' });
	// Desde el balcón se ven las copas.
	const m = new Forma(), V = [0x3f9d57, 0x5fb457, 0x86cf5b, 0x4f9e63], a = s.cortes!.at(-1)![0]; m.tela(T.grama, 12, () => { for (let k = 0; k < 13; k++) { const x = a - 1.5 + ((k * 2.3) % (s.x1 - a + 6)), z = s.z0 - 1.7 - ((k * 1.7) % 4), r = 0.85 + (k % 3) * 0.22; m.bola(x, -1.25 + (k % 4) * 0.2, z, r, V[k % 4], 0.92, 1, 11); m.bola(x + r * 0.7, -1.5, z + 0.3, r * 0.7, V[(k + 1) % 4], 0.92, 1, 9); } for (let k = 0; k < 6; k++) m.bola(s.x1 + 1.9 + (k % 2) * 1.1, -1.5 + (k % 3) * 0.22, s.z0 + 0.4 + k * 1.3, 0.95, V[(k + 2) % 4], 0.92, 1, 11); });
	l.push({ forma: m, cuarto: 0, nx: 0, nz: 0, que: 'lejos' });
	return l;
}
