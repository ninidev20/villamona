// Las piezas del café y del reparto.
import { arbusto, banca, farol, palma } from './barrio';
import { Forma, P, type Color } from './forma';
import { T } from './losas';
import { COL, FIL, FO, AN, HONDO, LARGO, MANZANAS, PARQUE, VIA } from '../nucleo/oficios/reparto';
const CR = 0xfff6e6, RO = 0xef3f6b, MA = 0xb97a45, DO = 0xffcf5a, OS = 0x33214f, ME = 0xc9d3dc, MAR = 0x35c3b8;

/** Lo que se sirve, más grande de la cuenta para que se reconozca de lejos. Descansa en y = 0. */
export function plato(id: string): Forma {
	const f = new Forma();
	if (id === 'taza') {
		f.torno([[0, 0.004], [0.09, 0.006], [0.125, 0.022], [0.12, 0.03], [0.05, 0.018]], CR, 20); f.torno([[0.045, 0.016], [0.07, 0.03], [0.086, 0.13], [0.078, 0.132], [0.07, 0.115], [0, 0.115]], [RO, RO, CR, CR, 0x7a3f1a], 20);
		for (let k = 0; k < 6; k++) { const q = (v: number) => { const g = -1.3 + (v / 6) * 2.6; return [0.078 + Math.cos(g) * 0.036, 0.074 + Math.sin(g) * 0.036, 0]; }; f.palo(q(k), q(k + 1), 0.011, RO, 6); }
		f.luce(0.35, () => { for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { const q = (v: number) => [s * 0.025 + Math.sin(v * 1.3 + s) * 0.014, 0.145 + v * 0.026, 0]; f.palo(q(k), q(k + 1), 0.009 - k * 0.0015, 0xffffff, 5); } });
	} else if (id === 'jugo') {
		f.luce(0.16, () => f.torno([[0, 0], [0.056, 0], [0.076, 0.21], [0.07, 0.21], [0.066, 0.19], [0, 0.19]], [0xff8a2c, 0xffa03c, CR, CR, 0xffc45c], 18)); f.palo([0.02, 0.12, 0], [-0.045, 0.3, 0.02], 0.009, RO, 7); f.en(0.066, 0.205, 0.02, 0, 0.4, 0, () => { f.en(0, 0, 0, Math.PI / 2, 0, 0, () => { f.torno([[0, -0.008], [0.046, -0.008], [0.046, 0.008], [0, 0.008]], [0xffd98a, 0xff8a2c, 0xffd98a], 14); }); });
	} else if (id === 'pan') {
		f.torno([[0, 0.004], [0.1, 0.006], [0.145, 0.024], [0.14, 0.032], [0.08, 0.016], [0, 0.016]], 0x9fdcf5, 22);
		f.tela(T.corcho, 32, () => { for (const [x, z, g] of [[-0.03, 0.02, 0.5], [0.04, -0.02, -0.5]] as const) f.en(x, 0.05 + (x > 0 ? 0.045 : 0), z, 0, g, 0, () => { for (let k = -3; k <= 3; k++) f.bola(k * 0.028, -Math.abs(k) * 0.004, Math.abs(k) * 0.012, 0.043 - Math.abs(k) * 0.006, k % 2 ? 0xe39a45 : 0xf0b25e, 0.8, 1, 10); }); });
	} else {
		f.torno([[0, 0.004], [0.1, 0.006], [0.145, 0.024], [0.14, 0.032], [0.08, 0.016], [0, 0.016]], 0xffd98a, 22);
		// Una tajada de torta con su cereza.
		const cuna = (y0: number, y1: number, c: Color) => { const A: [number, number][] = [[0, 0.1], [-0.082, -0.085], [0, -0.108], [0.082, -0.085]]; for (let k = 0; k < 4; k++) { const [x0, z0] = A[k], [x1, z1] = A[(k + 1) % 4], n = [z1 - z0, 0, x0 - x1], s = (n[0] * (x0 + x1) + n[2] * (z0 + z1 + 0.05)) > 0 ? 1 : -1, i = f.v.length / 16; for (const [x, y, z] of [[x0, y0, z0], [x1, y0, z1], [x1, y1, z1], [x0, y1, z0]]) f.vert(x, y, z, n[0] * s, 0, n[2] * s, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } const i = f.v.length / 16; for (const [x, z] of A) f.vert(x, y1, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
		cuna(0.02, 0.07, 0xf7c98a); cuna(0.07, 0.088, RO); cuna(0.088, 0.135, 0xf7c98a); cuna(0.135, 0.165, 0xffb3cb); f.bola(0, 0.187, -0.02, 0.028, 0xd81e3f, 1, 1, 10); f.palo([0, 0.21, -0.02], [0.02, 0.25, -0.02], 0.005, 0x3f9d57, 5);
	}
	return f;
}
/** Con qué se prepara cada cosa. El frente da a +Z. */
export function maquina(id: string): Forma {
	const f = new Forma();
	if (id === 'taza') { f.cojin(0, 0.23, -0.05, 0.5, 0.46, 0.3, RO, 0.05, 3); f.tela(T.metal, 32, () => { f.caja(0, 0.05, 0.13, 0.46, 0.06, 0.24, ME, 0.015); f.caja(0, 0.37, 0.12, 0.44, 0.09, 0.09, ME, 0.02); }); for (const s of [-1, 1]) { f.palo([s * 0.11, 0.33, 0.16], [s * 0.11, 0.27, 0.16], 0.022, OS, 8); f.palo([s * 0.11, 0.3, 0.16], [s * 0.11, 0.29, 0.27], 0.012, OS, 6); } f.luce(0.4, () => { f.cara(-0.12, 0.375, 0.167, 0.05, 0.05, DO); f.cara(0.02, 0.375, 0.167, 0.05, 0.05, MAR); }); f.torno([[0.07, 0.46], [0.085, 0.47], [0.085, 0.5], [0, 0.5]], CR, 14); }
	else if (id === 'jugo') { f.torno([[0, 0], [0.16, 0], [0.17, 0.05], [0.11, 0.12], [0.1, 0.16]], MAR, 18); f.luce(0.16, () => f.torno([[0.1, 0.16], [0.13, 0.42], [0.12, 0.42], [0.112, 0.3], [0, 0.3]], [0xffa03c, 0xffb95c, CR, 0xffc45c], 18)); f.torno([[0.135, 0.42], [0.14, 0.45], [0.04, 0.47], [0.035, 0.52], [0, 0.52]], CR, 18); for (const [x, y, z] of [[0.24, 0.07, 0.08], [0.27, 0.06, -0.06], [0.24, 0.17, 0.0]]) f.bola(x, y, z, 0.068, 0xff9a2c, 1, 1, 10); }
	else if (id === 'pan') { f.tela(T.metal, 32, () => { f.cojin(0, 0.09, 0, 0.56, 0.16, 0.36, ME, 0.03, 2); }); f.caja(0, 0.185, 0.02, 0.5, 0.03, 0.3, OS, 0.008); for (let k = 0; k < 7; k++) f.caja(-0.2 + k * 0.067, 0.202, 0.02, 0.018, 0.012, 0.28, 0x6b5a80, 0.003); f.en(0, 0.2, -0.13, -0.85, 0, 0, () => { f.cojin(0, 0.17, 0.0, 0.54, 0.34, 0.07, 0xffb52e, 0.03, 2); f.palo([-0.12, 0.3, 0.06], [0.12, 0.3, 0.06], 0.016, OS, 7); }); for (const s of [-1, 1]) f.torno([[0, 0], [0, 0]], OS, 4), f.bola(s * 0.14, 0.09, 0.185, 0.026, RO, 1, 0.6, 8); }
	else { f.torno([[0, 0], [0.13, 0], [0.04, 0.03], [0.035, 0.14], [0.2, 0.15], [0.21, 0.17], [0, 0.17]], CR, 20); f.torno([[0, 0.17], [0.165, 0.17], [0.165, 0.33], [0.15, 0.345], [0, 0.345]], [0xf7c98a, 0xffb3cb, 0xffb3cb, 0xffd3e0], 22); for (let k = 0; k < 9; k++) { const g = (k / 9) * Math.PI * 2; f.bola(Math.cos(g) * 0.125, 0.355, Math.sin(g) * 0.125, 0.025, k % 2 ? CR : RO, 0.9, 1, 8); f.bola(Math.cos(g) * 0.165, 0.2, Math.sin(g) * 0.165, 0.024, CR, 1, 1, 7); } }
	return f;
}
export function bandeja(): Forma { const f = new Forma(); f.tela(T.madera, 32, () => f.torno([[0, -0.012], [0.2, -0.01], [0.225, 0.014], [0.21, 0.016], [0.195, 0.002], [0, 0.002]], [MA, MA, DO, DO, 0xe0a468], 24)); return f; }
/** El humo de lo que se quemó: una nube fea y tierna. */
export function humo(): Forma { const f = new Forma(); f.luce(0.12, () => { for (const [x, y, z, r] of [[0, 0, 0, 0.12], [0.1, 0.05, 0.02, 0.085], [-0.1, 0.04, 0, 0.09], [0.02, 0.13, 0, 0.09]]) f.bola(x, y, z, r, 0x7a6d8f, 0.9, 1, 10); }); for (const s of [-1, 1]) f.cara(s * 0.045, 0.03, 0.118, 0.024, 0.036, 0xffffff); return f; }

// ── El reparto ──
/** El vecindario entero, quieto: calles, aceras, jardines y el parque. Las casas van aparte. */
export function vecindario(): Forma {
	const f = new Forma(), losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	const X = LARGO / 2, Z = HONDO / 2;
	f.tela(T.grama, 16, () => losa(-X - 40, -Z - 40, X + 40, Z + 40, -0.03, 0x8fd46a)); f.tela(T.arena, 32, () => losa(-X, -Z, X, Z, 0, 0x8a84a6));
	// Rayas de las calles y pasos de peatones.
	for (let a = 0; a <= FIL; a++) for (let k = 0; k < LARGO / 1.7; k++) { const z = -Z + VIA / 2 + a * (FO + VIA), x = -X + 0.8 + k * 1.7; if (Array.from({ length: COL + 1 }).some((_, q) => Math.abs(x - (-X + VIA / 2 + q * (AN + VIA))) < VIA / 2)) continue; losa(x - 0.4, z - 0.05, x + 0.4, z + 0.05, 0.006, 0xffe9b0); }
	for (let a = 0; a <= COL; a++) for (let k = 0; k < HONDO / 1.7; k++) { const x = -X + VIA / 2 + a * (AN + VIA), z = -Z + 0.8 + k * 1.7; if (Array.from({ length: FIL + 1 }).some((_, q) => Math.abs(z - (-Z + VIA / 2 + q * (FO + VIA))) < VIA / 2)) continue; losa(x - 0.05, z - 0.4, x + 0.05, z + 0.4, 0.006, 0xffe9b0); }
	for (const m of MANZANAS) for (let k = 0; k < 6; k++) { const p = -VIA / 2 + 0.55 + k * 0.54; losa(m.x0 + 0.35, m.z0 - VIA / 2 + p - 0.14, m.x0 + 1.05, m.z0 - VIA / 2 + p + 0.14, 0.007, CR); }
	// Borde: una cerquita blanca con matas.
	for (const s of [-1, 1]) { f.tela(T.madera, 32, () => { f.caja(0, 0.3, s * (Z + 0.12), LARGO + 0.5, 0.07, 0.05, CR, 0.01); f.caja(s * (X + 0.12), 0.3, 0, 0.05, 0.07, HONDO + 0.5, CR, 0.01); }); for (let k = 0; k <= LARGO / 1.1; k++) f.caja(-X + k * 1.1, 0.22, s * (Z + 0.12), 0.09, 0.44, 0.07, CR, 0.012); for (let k = 0; k <= HONDO / 1.1; k++) f.caja(s * (X + 0.12), 0.22, -Z + k * 1.1, 0.07, 0.44, 0.09, CR, 0.012); }
	for (let k = 0; k < 15; k++) { const x = -X + 1 + (k * (LARGO - 2)) / 14; if (k % 3 === 0) palma(f, x, -Z - 1.5, 2.6 + (k % 2) * 0.5, k); else arbusto(f, x, -Z - 1.1, 0.55 + (k % 2) * 0.12, k % 2 ? 0x5fb457 : 0x6cc152); }
	MANZANAS.forEach((m, k) => {
		const cx = (m.x0 + m.x1) / 2, cz = (m.z0 + m.z1) / 2; f.tela(T.adoquin, 32, () => f.caja(cx, 0.06, cz, AN, 0.12, FO, 0xf6e3cd, 0.04)); f.tela(T.grama, 16, () => losa(m.x0 + 0.62, m.z0 + 0.62, m.x1 - 0.62, m.z1 - 0.62, 0.125, 0x9adf74));
		if (k === PARQUE) {
			f.en(cx, 0.13, cz, 0, 0, 0, () => { f.torno([[1.25, 0], [1.25, 0.16], [1.1, 0.16], [1.1, 0.06]], CR, 28); f.luce(0.22, () => f.tela(T.agua, 24, () => f.torno([[1.12, 0.09], [0, 0.09]], 0x5fd0e6, 28, false))); f.torno([[0.24, 0], [0.16, 0.4], [0.5, 0.52], [0.46, 0.56], [0, 0.5]], CR, 18); f.luce(0.35, () => { for (let e = 0; e < 8; e++) { const g = (e / 8) * 6.283; f.palo([0, 0.86, 0], [Math.cos(g) * 0.4, 0.56, Math.sin(g) * 0.4], 0.028, 0xbfefff, 5, 0.014); } }); });
			for (const s of [-1, 1]) { f.en(0, 0.13, 0, 0, 0, 0, () => banca(f, cx + s * 2.1, cz, s > 0 ? -Math.PI / 2 : Math.PI / 2, [0xffb52e, 0x35c3b8][s > 0 ? 1 : 0])); palma(f, cx + s * 2.7, cz - 1.9, 2.4, s + 2); arbusto(f, cx + s * 2.6, cz + 1.9, 0.6, 0x5fb457); } return;
		}
		for (const s of [-1, 1]) { f.tela(T.espiga, 24, () => { for (const q of [0.27, 0.73]) { const x = m.x0 + AN * q, z = s > 0 ? m.z1 : m.z0; losa(x - 0.3, Math.min(z, z - s * 0.9), x + 0.3, Math.max(z, z - s * 0.9), 0.13, 0xe7a184); } }); arbusto(f, cx + s * 0.05, cz + s * (FO / 2 - 0.95), 0.36, k % 2 ? 0x6cc152 : 0x5fb457); }
		farol(f, m.x0 + 0.35, m.z1 - 0.3); if (k % 2) palma(f, cx, cz, 2.3, k); else arbusto(f, cx, cz, 0.6, 0x4fae5e);
	});
	return f;
}
/** Una casita con el frente a +Z. Tintas: 1 pared, 2 techo, 3 puerta. Hay dos modelos. */
export function casita(m: number): Forma {
	const f = new Forma(), W = 2.5, D = 2.0, A = 1.35;
	f.tela(T.tablon, 24, () => f.caja(0, A / 2, 0, W, A, D, P(1), 0.03)); f.tela(T.madera, 32, () => { f.caja(0, 0.05, 0, W + 0.1, 0.1, D + 0.1, CR, 0.015); });
	if (m) { // Techo a cuatro aguas.
		const h = 0.85, a = W / 2 + 0.2, b = D / 2 + 0.2, y = A, t = 0.45; f.caja(0, y + 0.02, 0, a * 2, 0.08, b * 2, CR, 0.02); f.tela(T.teja, 24, () => { const q = (p: number[][], n: number[]) => { const i = f.v.length / 16; for (const [x, yy, z] of p) f.vert(x, yy, z, n[0], n[1], n[2], P(2)); f.i.push(i, i + 1, i + 2); if (p.length > 3) f.i.push(i, i + 2, i + 3); }, Y = y + 0.06; q([[-a, Y, b], [a, Y, b], [t, Y + h, 0], [-t, Y + h, 0]], [0, b, h]); q([[a, Y, -b], [-a, Y, -b], [-t, Y + h, 0], [t, Y + h, 0]], [0, b, -h]); q([[a, Y, b], [a, Y, -b], [t, Y + h, 0]], [h, a - t, 0]); q([[-a, Y, -b], [-a, Y, b], [-t, Y + h, 0]], [-h, a - t, 0]); });
		f.caja(0.75, A + 0.62, -0.3, 0.26, 0.6, 0.26, 0xe7a184, 0.02);
	} else { f.tela(T.madera, 32, () => f.cojin(0, A + 0.08, 0, W + 0.24, 0.2, D + 0.24, P(2), 0.05, 2)); f.tela(T.rayas, 12, () => f.en(0, A - 0.2, D / 2 + 0.24, 0.45, 0, 0, () => f.tabla(0, 0, 0, W * 0.94, 0.04, 0.55, P(3)))); f.torno([[0, A + 0.18], [0.3, A + 0.18], [0.3, A + 0.62], [0, A + 0.74]], ME, 14); }
	const Z = D / 2 + 0.01; f.tela(T.madera, 32, () => { f.caja(0, 0.46, Z, 0.52, 0.84, 0.06, CR, 0.015); f.caja(0, 0.45, Z + 0.03, 0.42, 0.76, 0.04, P(3), 0.015); }); f.bola(0.13, 0.44, Z + 0.07, 0.025, DO, 1, 1, 7); f.caja(0, 0.06, Z + 0.16, 0.7, 0.08, 0.34, 0xe9e2f2, 0.015);
	for (const s of [-1, 1]) { f.tela(T.madera, 32, () => f.caja(s * 0.8, 0.74, Z, 0.52, 0.52, 0.06, CR, 0.015)); f.luce(0.2, () => f.cara(s * 0.8, 0.74, Z + 0.034, 0.42, 0.42, 0x8fd8f5)); f.caja(s * 0.8, 0.74, Z + 0.035, 0.03, 0.42, 0.02, CR, 0.004); f.tela(T.madera, 32, () => f.caja(s * 0.8, 0.42, Z + 0.06, 0.56, 0.12, 0.13, MA, 0.012)); for (let e = 0; e < 4; e++) f.bola(s * 0.8 - 0.19 + e * 0.127, 0.51, Z + 0.07, 0.05, [RO, DO, CR, 0xff7fa4][e], 0.9, 1, 7); f.tela(T.madera, 32, () => f.caja(s * (W / 2 + 0.01), 0.74, 0, 0.04, 0.5, 0.5, CR, 0.012)); f.luce(0.2, () => f.caja(s * (W / 2 + 0.02), 0.74, 0, 0.04, 0.4, 0.4, 0x8fd8f5, 0.004)); }
	return f;
}
/** Carrito de paseo: tinta 1. El frente a +Z. Mide 1.5 de largo. */
export function carrito(): Forma {
	const f = new Forma(); f.cojin(0, 0.32, 0, 0.78, 0.34, 1.5, P(1), 0.12, 4); f.cojin(0, 0.6, -0.12, 0.68, 0.36, 0.78, CR, 0.1, 3); f.luce(0.15, () => { f.en(0, 0.6, 0.28, -0.25, 0, 0, () => f.cojin(0, 0, 0, 0.56, 0.24, 0.04, 0x8fd8f5, 0.02, 2)); f.en(0, 0.6, -0.52, 0.25, 0, 0, () => f.cojin(0, 0, 0, 0.56, 0.22, 0.04, 0x8fd8f5, 0.02, 2)); for (const s of [-1, 1]) f.caja(s * 0.342, 0.61, -0.12, 0.02, 0.2, 0.52, 0x8fd8f5, 0.006); });
	for (const s of [-1, 1]) { for (const z of [-0.45, 0.47]) f.en(s * 0.37, 0.16, z, 0, 0, Math.PI / 2, () => { f.torno([[0, -0.07], [0.15, -0.07], [0.16, -0.04], [0.16, 0.04], [0.15, 0.07], [0, 0.07]], [CR, OS, OS, OS, CR], 14); }); f.luce(0.5, () => f.bola(s * 0.25, 0.36, 0.73, 0.075, 0xfff3b0, 1, 0.5, 10)); f.bola(s * 0.27, 0.36, -0.74, 0.05, RO, 1, 0.5, 8); } f.tela(T.metal, 32, () => { f.caja(0, 0.2, 0.77, 0.7, 0.09, 0.07, ME, 0.02); f.caja(0, 0.2, -0.77, 0.7, 0.09, 0.07, ME, 0.02); });
	return f;
}
/** La caja que va atrás en la moto. Tinta 1 la cinta. */
export function paquete(): Forma { const f = new Forma(); f.tela(T.corcho, 32, () => f.caja(0, 0.11, 0, 0.29, 0.22, 0.25, 0xe0a468, 0.012)); f.caja(0, 0.112, 0, 0.06, 0.225, 0.256, P(1), 0.004); f.caja(0, 0.112, 0, 0.296, 0.225, 0.06, P(1), 0.004); for (const s of [-1, 1]) f.en(s * 0.045, 0.245, 0, 0, 0, s * 0.5, () => f.bola(0, 0, 0, 0.05, P(1), 0.6, 0.6, 8)); return f; }
/** Un rombo que gira sobre la casa que espera. */
export function rombo(): Forma { const f = new Forma(); f.luce(0.3, () => { f.torno([[0, -0.42], [0.26, 0], [0, 0.34]], DO, 4, false); }); return f; }
/** La flecha que dice por dónde: acostada, apunta a +Z. */
export function flecha(): Forma {
	const f = new Forma(); const pinta = (k: number, y: number, c: Color) => { const q: [number, number][] = [[0, 0.34 * k + 0.06], [-0.24 * k, 0.02], [-0.09 * k, 0.02], [-0.09 * k, -0.22 * k], [0.09 * k, -0.22 * k], [0.09 * k, 0.02], [0.24 * k, 0.02]], i = f.v.length / 16; for (const [x, z] of q) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 6, i + 1, i + 2, i + 3, i + 4, i + 2, i + 4, i + 5); };
	f.luce(0.35, () => { pinta(1.28, 0, OS); pinta(1, 0.012, DO); }); return f;
}
