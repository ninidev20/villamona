// Los vehículos: miran hacia +Z, con las ruedas en y = 0. Tinta 1: el cuerpo; tinta 2: el detalle.
// Las ruedas van en piezas aparte para que giren.
import { Forma, P, type Color } from './forma';
import { T } from './losas';
const OS = 0x3a2c48, ME = 0xc9d3dc, CR = 0xfff6e6, DO = 0xffcf5a, TAU = Math.PI * 2;
/** Rueda parada en el plano YZ, con su centro en el origen. */
function rueda(f: Forma, r: number, g: number, c: Color, rayos = 0) {
	f.en(0, 0, 0, 0, 0, Math.PI / 2, () => {
		const p: [number, number][] = []; for (let k = 0; k <= 6; k++) { const q = (k / 6) * TAU; p.push([r - g + Math.cos(q) * g, Math.sin(q) * g]); }
		f.torno(p, OS, 18);
		if (rayos) { f.torno([[r - g * 1.7, -g * 0.4], [r - g * 1.35, 0], [r - g * 1.7, g * 0.4]], ME, 22); f.torno([[0, -0.035], [0.022, -0.035], [0.022, 0.035], [0, 0.035]], ME, 8); for (let k = 0; k < rayos; k++) { const q = (k / rayos) * TAU; f.palo([0, 0, 0], [Math.cos(q) * (r - g * 1.4), 0, Math.sin(q) * (r - g * 1.4)], 0.004, ME, 4); } }
		else { f.torno([[0, -g * 0.8], [r * 0.45, -g * 0.8], [r - g * 1.2, -g * 0.5], [r - g * 1.2, g * 0.5], [r * 0.45, g * 0.8], [0, g * 0.8]], c, 18); for (let k = 0; k < 5; k++) { const q = (k / 5) * TAU; for (const s of [-1, 1]) f.bola(Math.cos(q) * r * 0.42, s * g * 0.8, Math.sin(q) * r * 0.42, 0.018, ME, 0.5, 1, 6); } }
	});
}
import type { Vehiculo } from '../nucleo/vehiculos';
/** Dónde van las ruedas: altura del eje (el radio) y posición adelante. */
export const RUEDAS: Record<Vehiculo, { r: number; z: number[] }> = { patines: { r: 0.03, z: [] }, bici: { r: 0.2, z: [0.36, -0.34] }, moto: { r: 0.15, z: [0.4, -0.36] } };
export function cuerpo(v: Vehiculo): Forma {
	const f = new Forma(), A = P(1), A2 = P(1, 0.82), B = P(2);
	if (v === 'patines') {
		// Un patín: va pegado a cada pie, con el origen en el piso.
		f.cojin(0, 0.075, 0.02, 0.085, 0.03, 0.17, A, 0.012, 2); f.caja(0, 0.052, 0.02, 0.03, 0.03, 0.15, ME, 0.005);
		for (const z of [-0.05, 0.02, 0.09]) f.en(0, 0.028, z, 0, 0, Math.PI / 2, () => f.torno([[0, -0.014], [0.028, -0.014], [0.028, 0.014], [0, 0.014]], B, 10));
		f.bola(0, 0.06, 0.12, 0.022, B, 0.8, 1, 7);
		return f;
	}
	if (v === 'bici') {
		const e: number[] = [0, 0.2, -0.34], h = [0, 0.2, 0.36], pe = [0, 0.17, -0.03], si = [0, 0.31, -0.14], c = 0.02;
		f.palo(pe, si, c, A, 9); f.palo(pe, [0, 0.34, 0.25], c * 1.25, A, 9); f.palo([0, 0.28, -0.125], [0, 0.37, 0.24], c, A, 9);
		for (const s of [-1, 1]) { f.palo([s * 0.03, pe[1], pe[2]], [s * 0.035, e[1], e[2]], 0.011, A, 7); f.palo([s * 0.022, 0.29, -0.13], [s * 0.035, e[1], e[2]], 0.011, A, 7); f.palo([s * 0.034, 0.3, 0.29], [s * 0.034, h[1], h[2]], 0.012, A2, 7); }
		f.caja(0, 0.305, 0.285, 0.09, 0.025, 0.035, A2, 0.008); f.palo([0, 0.3, 0.285], [0, 0.52, 0.2], 0.017, A2, 9);
		// Manubrio con canasta y timbre.
		for (const s of [-1, 1]) { f.palo([0, 0.52, 0.2], [s * 0.15, 0.555, 0.13], 0.012, ME, 7); f.palo([s * 0.15, 0.555, 0.13], [s * 0.18, 0.555, 0.05], 0.018, B, 8); }
		f.bola(0.09, 0.56, 0.16, 0.022, DO, 0.7, 1, 8);
		f.tela(T.mimbre, 48, () => { f.en(0, 0.4, 0.37, 0, 0, 0, () => { f.torno([[0, 0], [0.085, 0], [0.115, 0.13], [0.1, 0.13], [0.075, 0.015], [0, 0.015]], 0xdba869, 14, false, 1.2, 0.8); }); });
		f.bola(-0.03, 0.53, 0.37, 0.035, 0xff7fa4, 0.8, 1, 8); f.bola(0.05, 0.525, 0.35, 0.03, 0xffd98a, 0.8, 1, 8); f.bola(0.01, 0.53, 0.4, 0.028, CR, 0.8, 1, 8);
		// Asiento, guardabarros y platillo.
		f.cojin(0, 0.335, -0.17, 0.13, 0.05, 0.19, B, 0.025, 3);
		for (const [z, a, b] of [[0.36, -0.3, 1.5], [-0.34, 1.2, 2.9]]) for (let k = 0; k < 7; k++) { const q = (t: number) => { const g = a + (b - a) * t; return [0, 0.2 + Math.sin(g) * 0.225, z + Math.cos(g) * 0.225]; }; f.palo(q(k / 7), q((k + 1) / 7), 0.018, B, 7); }
		f.en(0.035, pe[1], pe[2], 0, 0, Math.PI / 2, () => f.torno([[0, -0.006], [0.05, -0.006], [0.05, 0.006], [0, 0.006]], ME, 14));
		f.luce(0.5, () => f.bola(0, 0.45, 0.27, 0.028, 0xfff2c4, 1, 1, 8));
		return f;
	}
	// La moto: chiquita y redonda, de las de pasear.
	f.tela(T.metal, 32, () => {
		f.cojin(0, 0.28, -0.29, 0.27, 0.2, 0.46, A, 0.095, 4); f.cojin(0, 0.16, 0.02, 0.26, 0.05, 0.36, A2, 0.02, 2); f.en(0, 0.35, 0.25, -0.22, 0, 0, () => f.cojin(0, 0, 0, 0.3, 0.4, 0.08, A, 0.035, 3));
		f.en(0, 0.21, 0.4, 0, 0, 0, () => f.torno([[0.0, 0.1], [0.08, 0.09], [0.135, 0.03], [0.14, -0.03]], A, 16, true, 0.62, 1.25));
		f.bola(0, 0.575, 0.265, 0.08, A, 0.85, 0.85, 14);
	});
	f.cojin(0, 0.39, -0.24, 0.2, 0.06, 0.42, B, 0.028, 3); f.cojin(0, 0.31, 0.301, 0.06, 0.22, 0.02, B, 0.008, 2);
	for (const s of [-1, 1]) { f.palo([0, 0.58, 0.23], [s * 0.14, 0.59, 0.14], 0.014, ME, 8); f.palo([s * 0.13, 0.59, 0.145], [s * 0.185, 0.59, 0.08], 0.02, OS, 8); f.palo([s * 0.12, 0.6, 0.17], [s * 0.17, 0.7, 0.2], 0.007, ME, 6); f.en(s * 0.175, 0.72, 0.2, Math.PI / 2, 0, 0, () => f.torno([[0, -0.01], [0.035, -0.01], [0.035, 0.01], [0, 0.01]], ME, 12)); f.palo([s * 0.05, 0.42, 0.33], [s * 0.05, 0.15, 0.4], 0.014, ME, 7); }
	f.luce(0.75, () => f.en(0, 0.58, 0.322, Math.PI / 2, 0, 0, () => f.torno([[0.05, 0], [0.04, 0.02], [0, 0.026]], 0xfff2c4, 14))); f.en(0, 0.58, 0.318, Math.PI / 2, 0, 0, () => f.torno([[0.05, -0.02], [0.062, 0], [0.05, 0.016]], ME, 14));
	f.luce(0.5, () => f.cojin(0, 0.3, -0.525, 0.1, 0.05, 0.03, 0xef3f6b, 0.012, 2)); f.palo([0.12, 0.13, -0.18], [0.13, 0.15, -0.5], 0.026, ME, 9); f.palo([0.08, 0.2, -0.05], [0.12, 0, -0.02], 0.009, OS, 5);
	return f;
}
export function ruedaDe(v: Vehiculo): Forma { const f = new Forma(); if (v === 'bici') rueda(f, 0.2, 0.017, OS, 10); else rueda(f, 0.15, 0.045, P(2)); return f; }
/** Los platos y pedales de la bici, con el origen en el eje. */
export function pedales(): Forma { const f = new Forma(); for (const s of [-1, 1]) { f.palo([s * 0.045, 0, 0], [s * 0.05, -s * 0.065, 0], 0.009, ME, 6); f.caja(s * 0.075, -s * 0.065, 0, 0.055, 0.016, 0.05, OS, 0.005); } return f; }
/** Para el garaje y la vitrina: el vehículo entero en una sola pieza. */
export function entero(v: Vehiculo): Forma {
	const f = cuerpo(v);
	if (v === 'patines') { const g = new Forma(); for (const s of [-1, 1]) g.en(s * 0.07, 0, s * 0.03, 0, s * 0.12, 0, () => { const i = g.v.length / 16; for (let k = 0; k < f.v.length; k += 16) { const q = f.v.slice(k, k + 16); g.tela(q[12], q[13], () => g.vert(q[0], q[1], q[2], q[3], q[4], q[5], q[9] ? P(q[9], q[6]) : (Math.round(q[6] * 255) << 16) | (Math.round(q[7] * 255) << 8) | Math.round(q[8] * 255), q[14], q[15])); } for (const e of f.i) g.i.push(e + i); }); return g; }
	const pega = (o: Forma, x: number, y: number, z: number) => { const i = f.v.length / 16; for (let k = 0; k < o.v.length; k += 16) { const q = o.v.slice(k, k + 16); q[0] += x; q[1] += y; q[2] += z; f.v.push(...q); } for (const e of o.i) f.i.push(e + i); };
	const { r, z } = RUEDAS[v], R = ruedaDe(v); for (const q of z) pega(R, 0, r, q); if (v === 'bici') pega(pedales(), 0, 0.17, -0.03);
	return f;
}
