// La calle: tres casas de madera pintada, la plaza, la playa y el muelle. Una sola malla quieta y pocas sueltas.
import { Forma, P, type Color, type Capsula } from './forma';
import { T } from './losas';
import { MATAS } from '../nucleo/vecinos';
import type { Vivienda } from '../nucleo/casa';

const CR = 0xfff6e6, DO = 0xffcf5a, OS = 0x3a2c48, HO = 0x3f9d57, HO2 = 0x86cf5b, MA = 0xb97a45;
/** Letras de cinco puntos para los letreros. */
export const ABC: Record<string, string> = { A: '01110100011111110001', L: '10000100001000011111', P: '11110100011111010000', E: '11111111101000011111', R: '11110100011111010001', C: '01111100001000001111', H: '10001111111000110001', M: '11011101011000110001', U: '10001100011000101110', B: '11110111101000111110', S: '01111011100000111110', F: '11111100001111010000', V: '10001100011000101110', I: '11111001000010011111', O: '01110100011000101110', T: '11111001000010000100', D: '11110100011000111110', G: '01111100001001101111', N: '11001101011001110001', Y: '10001010100010000100', J: '00111000101001001100', '¡': '00100000000010000100', ' ': '' };
export function letrero(f: Forma, t: string, x: number, y: number, z: number, p: number, c: Color) {
	const an = t.length * 6 * p - p;
	[...t].forEach((l, k) => [...(ABC[l] ?? '')].forEach((b, i) => { if (b === '1') f.tabla(x - an / 2 + (k * 6 + (i % 5) + 0.5) * p, y + (3 - Math.floor(i / 5)) * p * 1.25, z, p, p * 1.25, 0.05, c); }));
}
export interface Traje { pared: Color; techo: Color; puerta: Color; borde: Color; persiana: Color }
/** Una casa de tablas con techo de zinc a dos aguas. El frente da a +Z en z = 0. */
export function casita(f: Forma, cx: number, w: number, h: number, t: Traje, portal: boolean) {
	const D = 4.4, b = 0.28;
	f.en(cx, 0, 0, 0, 0, 0, () => {
		f.tela(T.adoquin, 32, () => f.caja(0, b / 2, -D / 2, w + 0.1, b, D + 0.1, 0xcfc4d6, 0.02));
		f.tela(T.tablon, 32, () => f.tabla(0, b + h / 2, -D / 2, w, h, D, t.pared));
		// Esquineros y zócalo.
		f.tela(T.madera, 32, () => { for (const s of [-1, 1]) for (const z of [0.015, -D - 0.015]) f.caja(s * (w / 2 - 0.05), b + h / 2, z, 0.17, h, 0.08, t.borde, 0.01); f.caja(0, b + 0.07, 0.02, w, 0.14, 0.06, t.borde, 0.01); f.caja(0, b + h - 0.06, 0.02, w, 0.14, 0.06, t.borde, 0.01); });
		// Techo a dos aguas, con la cumbre a lo largo de Z.
		const al = w * 0.3, ov = 0.42, L = Math.hypot(w / 2 + ov, al * (1 + ov / (w / 2))), g = Math.atan2(al, w / 2), z0 = 0.55, z1 = -D - 0.35;
		f.tela(T.tablon, 32, () => { for (const [z, n] of [[0, 1], [-D, -1]]) { const i = f.v.length / 16; f.vert(-w / 2, b + h, z, 0, 0, n, t.pared); f.vert(w / 2, b + h, z, 0, 0, n, t.pared); f.vert(0, b + h + al, z, 0, 0, n, t.pared); f.i.push(i, i + 1, i + 2); } });
		for (const s of [-1, 1]) f.en((s * (w / 2 + ov)) / 2, b + h + al / 2 - (al * ov) / (w / 2) / 2 + 0.05, (z0 + z1) / 2, 0, 0, -s * g, () => { f.tela(T.zinc, 24, () => f.en(0, 0, 0, 0, Math.PI / 2, 0, () => f.tabla(0, 0, 0, z0 - z1, 0.07, L, t.techo))); f.tela(T.madera, 32, () => { for (const z of [z0, z1]) f.tabla(0, -0.06, z - (z0 + z1) / 2 , L, 0.13, 0.05, t.borde); }); });
		f.tela(T.madera, 32, () => f.palo([0, b + h + al + 0.09, z0], [0, b + h + al + 0.09, z1], 0.07, t.techo, 8));
		// Ventanita redonda del altillo.
		f.en(0, b + h + al * 0.42, 0.01, Math.PI / 2, 0, 0, () => { f.torno([[0.22, 0], [0.27, 0.03], [0.22, 0.05]], t.borde, 18); }); f.luce(0.5, () => f.en(0, b + h + al * 0.42, 0.02, Math.PI / 2, 0, 0, () => f.torno([[0.22, 0], [0, 0.002]], P(7), 18, false)));
		puerta(f, 0, b, t); escalones(f);
		if (portal) {
			f.tela(T.zinc, 24, () => f.en(0, b + 2.12, 0.72, 0.2, 0, 0, () => f.tabla(0, 0, 0, w * 0.96, 0.06, 1.35, t.techo)));
			f.tela(T.tablas, 32, () => f.caja(0, b - 0.05, 0.62, w * 0.94, 0.12, 1.25, MA, 0.01));
			f.tela(T.madera, 32, () => { for (const x of [-0.46, -0.16, 0.16, 0.46]) f.caja(x * w, b + 0.98, 1.17, 0.1, 1.98, 0.1, t.borde, 0.015); for (const s of [-1, 1]) { f.caja(s * 0.31 * w, b + 0.62, 1.17, 0.3 * w, 0.06, 0.07, t.borde, 0.01); for (let k = 0; k < 7; k++) f.caja(s * (0.19 + k * 0.04) * w, b + 0.32, 1.17, 0.04, 0.58, 0.04, t.borde, 0.006); } });
		}
	});
}
export function escalones(f: Forma) { f.tela(T.adoquin, 32, () => { f.caja(0, 0.045, 1.48, 1.25, 0.09, 0.34, 0xe9e2f2, 0.015); f.caja(0, 0.1, 1.25, 1.15, 0.2, 0.2, 0xe9e2f2, 0.015); }); }
export function puerta(f: Forma, x: number, b: number, t: Traje) {
	f.tela(T.madera, 32, () => { f.caja(x, b + 0.93, 0.02, 1.08, 1.86, 0.1, t.borde, 0.015); f.caja(x, b + 0.9, 0.06, 0.86, 1.72, 0.06, t.puerta, 0.015); });
	f.tela(T.madera, 32, () => { for (const y of [0.4, 0.86]) f.caja(x, b + y, 0.095, 0.6, 0.34, 0.02, t.puerta, 0.012); });
	f.luce(0.4, () => f.tela(T.vidrio, 32, () => f.caja(x, b + 1.4, 0.09, 0.56, 0.42, 0.02, P(7), 0.02))); f.bola(x + 0.32, b + 0.82, 0.13, 0.04, DO, 1, 1, 10);
}
export function ventana(f: Forma, x: number, y: number, t: Traje, w = 0.86, flores = true) {
	f.luce(0.45, () => f.tela(T.vidrio, 32, () => f.tabla(x, y, 0.03, w, 0.95, 0.03, P(7))));
	f.tela(T.madera, 32, () => { for (const s of [-1, 1]) { f.caja(x + s * (w / 2 + 0.03), y, 0.05, 0.08, 1.06, 0.07, t.borde, 0.01); f.caja(x, y + s * 0.5, 0.05, w + 0.14, 0.08, 0.07, t.borde, 0.01); f.tela(T.zinc, 32, () => f.en(x + s * (w / 2 + 0.27), y, 0.05, 0, 0, 0, () => f.en(0, 0, 0, 0, 0, Math.PI / 2, () => f.caja(0, 0, 0, 1.02, 0.36, 0.05, t.persiana, 0.01)))); } f.caja(x, y, 0.05, 0.05, 0.96, 0.05, t.borde, 0.006); f.caja(x, y, 0.05, w, 0.05, 0.05, t.borde, 0.006); });
	if (flores) { f.tela(T.madera, 32, () => f.caja(x, y - 0.66, 0.16, w + 0.2, 0.2, 0.24, MA, 0.015)); const C = [0xff7fa4, 0xffd98a, 0xef3f6b, 0xfff6e6, 0xa57be8]; for (let k = 0; k < 9; k++) { const q = x - w / 2 + (k / 8) * w; f.bola(q, y - 0.53, 0.16 + (k % 2) * 0.05, 0.08, k % 2 ? HO : HO2, 0.8, 1, 7); if (k % 2 === 0) f.bola(q, y - 0.44, 0.2, 0.055, C[(k / 2) % 5], 0.9, 1, 7); } }
}
export function palma(f: Forma, x: number, z: number, h: number, g: number, y = 0) { f.suelto([[x, y, z, x + Math.sin(g) * 0.16 * h, y + h, z + Math.cos(g) * 0.16 * h, 0.14], [x + Math.sin(g) * 0.16 * h, y + h - 0.3, z + Math.cos(g) * 0.16 * h, x + Math.sin(g) * 0.16 * h, y + h, z + Math.cos(g) * 0.16 * h, 0.9]], () => {
	const inc = 0.16, p = (t: number) => [x + Math.sin(g) * inc * h * t * t, y + h * t, z + Math.cos(g) * inc * h * t * t];
	f.tela(T.mimbre, 24, () => { for (let k = 0; k < 6; k++) f.palo(p(k / 6), p((k + 1) / 6), 0.13 - k * 0.012, 0xb8794a, 9, 0.115 - k * 0.012); });
	const [a, b, c] = p(1);
	for (let k = 0; k < 3; k++) f.bola(a + Math.cos(k * 2.1) * 0.13, b - 0.1, c + Math.sin(k * 2.1) * 0.13, 0.1, 0x7d4c33, 1, 1, 8);
	for (let k = 0; k < 11; k++) f.en(a, b, c, -0.5 + (k % 3) * 0.32, k * 2.4 + g, 0, () => { const C = [0x3f9d57, 0x5fb457, 0x86cf5b][k % 3]; f.hoja(0.85, 0.34, C, 0.32); f.en(0, -0.1, 0.78, 0.7, 0, 0, () => f.hoja(0.62, 0.28, C, 0.32)); });
}); }
export function arbusto(f: Forma, x: number, z: number, r: number, c: number, fl?: number) { f.tela(T.grama, 32, () => { f.bola(x, r * 0.55, z, r, c, 0.85, 1, 11); f.bola(x + r * 0.7, r * 0.4, z + r * 0.2, r * 0.66, c, 0.9, 1, 9); f.bola(x - r * 0.65, r * 0.42, z + r * 0.25, r * 0.7, c, 0.9, 1, 9); }); if (fl) for (let k = 0; k < 9; k++) { const g = k * 2.4, q = 0.25 + (k % 3) * 0.25; f.bola(x + Math.cos(g) * r * (0.5 + q * 0.6), r * (1.18 - q * 0.62), z + Math.abs(Math.sin(g)) * r * 0.9 * (q + 0.35), 0.055, fl, 0.9, 1, 6); } }
export function farol(f: Forma, x: number, z: number) { f.suelto([[x, 0, z, x, 2.7, z, 0.1]], () => { f.en(x, 0, z, 0, 0, 0, () => { f.torno([[0.14, 0], [0.14, 0.08], [0.06, 0.16], [0.045, 0.3], [0.04, 2.2]], 0x283a86, 12); f.torno([[0.05, 2.2], [0.17, 2.26], [0.2, 2.3], [0.17, 2.32]], 0x283a86, 12); f.luce(0.55, () => f.torno([[0.13, 2.3], [0.17, 2.56], [0.12, 2.58]], 0xffe9b0, 12)); f.torno([[0.21, 2.56], [0.2, 2.6], [0.05, 2.74], [0, 2.8]], 0x283a86, 12); }); }); }
export function banca(f: Forma, x: number, z: number, g: number, c: number) { f.en(x, 0, z, 0, g, 0, () => f.tela(T.madera, 32, () => { for (let k = 0; k < 3; k++) f.cojin(0, 0.34, -0.14 + k * 0.14, 1.4, 0.05, 0.12, c, 0.02, 2); for (let k = 0; k < 2; k++) f.en(0, 0.52 + k * 0.15, -0.24 - k * 0.02, -0.12, 0, 0, () => f.cojin(0, 0, 0, 1.4, 0.12, 0.05, c, 0.02, 2)); for (const s of [-1, 1]) { f.palo([s * 0.56, 0, 0.14], [s * 0.56, 0.34, 0.12], 0.03, OS, 7); f.palo([s * 0.56, 0, -0.24], [s * 0.56, 0.75, -0.27], 0.03, OS, 7); } })); }

/** Lo que estorba al caminar: cajas x0 z0 x1 z1, y redondos x z radio. */
export const CAJAS: number[][] = [[-11.4, -5, -5.6, 0.55], [-3, -5, 3, 0.35], [5.6, -5, 11.4, 0.55], [-3, 0.2, -0.75, 1.35], [0.75, 0.2, 3, 1.35], [10.7, 2.3, 12.5, 4.0], [-3.0, 6.6, -1.4, 7.2], [-15, 13.7, -9.9, 20], [-8.3, 13.7, 15, 20], [-14.1, 0.1, -11.75, 1.55]];
// Los mismos anclajes definen los faroles, las colisiones y ambos extremos de cada cuerda.
type Punto = [number, number];
const TENDIDOS: [Punto, Punto][] = [
	[[-4.35, 1.9], [-1.25, 4.6]],
	[[4.35, 1.9], [1.25, 4.6]]
];
export const FAROLES: Punto[] = [...TENDIDOS.flat(), [-6.4, 8.6]];
export const REDONDOS: number[][] = [[3.4, 6.2, 1.05], [-4.6, 5.3, 0.2], [9.4, 7.6, 0.2], [-14.2, 6.2, 0.25], [6.6, 8.7, 0.25], [-2.6, 10.1, 0.25], [12.9, 9.4, 0.25], ...FAROLES.map(([x, z]) => [x, z, 0.12]), [8.35, 5.15, 0.3], [-3.45, 1.5, 0.14],
	// Arbustos, macetas y los postes del muelle.
	[-12.6, 8.0, 0.6], [-6.3, 5.4, 0.42], [1.4, 9.5, 0.42], [11.8, 6.6, 0.55], [12.3, 0.4, 0.45], [-11.6, 1.8, 0.12], [3.4, 1.5, 0.15], [-9.8, 12.6, 0.1], [-8.4, 12.6, 0.1],
	...MATAS.map(([x, z]) => [x, z, 0.34])];
export const LIMITE = { x0: -14, x1: 14, z0: 0.2, z1: 19.2 };
export const MUELLE = { x0: -9.8, x1: -8.4, z0: 12.2, z1: 19.2 };
/** Altura del piso en la calle: la playa baja hacia el mar y el muelle va derecho. */
export const suelo = (x: number, z: number) => (x > MUELLE.x0 - 0.05 && x < MUELLE.x1 + 0.05 && z > 10.2 ? (z > MUELLE.z0 - 0.05 ? 0.12 : 0) : z > 10.2 ? -Math.min(0.62, (z - 10.2) * 0.13) : 0);

const ARCO = (x: number, z: number): Capsula[] => [[x, 0, z - 1.9, x, 2.8, z - 1.9, 0.16], [x, 0, z + 1.9, x, 2.8, z + 1.9, 0.16], [x, 2.5, z - 1.9, x, 2.5, z + 1.9, 0.3]];
/** Un arco con letrero para pasar de un barrio a otro. Cruza la vía a lo largo de Z. */
export function arco(f: Forma, x: number, z: number, t: string, c: Color, atravesado = false) { f.suelto(atravesado ? [[x - 1.9, 0, z, x - 1.9, 2.8, z, 0.16], [x + 1.9, 0, z, x + 1.9, 2.8, z, 0.16], [x - 1.9, 2.5, z, x + 1.9, 2.5, z, 0.3]] : ARCO(x, z), () => {
	f.en(x, 0, z, 0, atravesado ? Math.PI / 2 : 0, 0, () => { for (const s of [-1, 1]) { f.tela(T.adoquin, 32, () => f.caja(0, 0.2, s * 1.9, 0.5, 0.4, 0.5, 0xe9e2f2, 0.03)); f.tela(T.madera, 32, () => f.caja(0, 1.5, s * 1.9, 0.24, 2.3, 0.24, CR, 0.03)); f.bola(0, 2.78, s * 1.9, 0.17, DO, 1, 1, 12); for (let k = 0; k < 6; k++) f.bola(0.12 * (k % 2 ? 1 : -1), 0.5 + k * 0.1, s * 1.9 + 0.14 * ((k % 3) - 1), 0.12, [HO, HO2, 0xff7fa4][k % 3], 0.8, 1, 8); } f.tela(T.madera, 32, () => f.cojin(0, 2.5, 0, 0.16, 0.62, 4.3, CR, 0.05, 2)); for (const s of [1, -1]) f.en(s * 0.1, 0, 0, 0, (s * Math.PI) / 2, 0, () => letrero(f, t, 0, 2.34, 0, 0.066, c)); });
}); }
export function barrio(): Forma {
	const f = new Forma(), borde = (x: number) => 10.3 + Math.sin(x * 0.9) * 0.16;
	// ── Piso ──
	const losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	f.tela(T.grama, 16, () => { losa(-46, -40, 46, 0.2, -0.012, 0x8fd46a); losa(-46, 4.38, 46, 10, -0.012, 0x8fd46a); losa(-46, 0.2, -14.6, 4.7, -0.012, 0x8fd46a); losa(14.6, 0.2, 46, 4.7, -0.012, 0x8fd46a); });
	f.tela(T.adoquin, 32, () => { losa(-14.6, 0.2, 14.6, 1.72, 0.01, 0xf3dcc0); });
	f.tela(T.espiga, 24, () => { losa(-14.6, 1.8, 14.6, 4.4, 0, 0xe7a184); });
	f.caja(0, 0.02, 1.76, 29.2, 0.07, 0.1, CR, 0.015); f.caja(0, 0.02, 4.45, 29.2, 0.07, 0.1, CR, 0.015);
	f.tela(T.adoquin, 32, () => { losa(-0.8, 4.5, 0.8, 10.4, 0.004, 0xf3dcc0); f.en(3.4, 0, 6.2, 0, 0, 0, () => f.torno([[2.5, 0.006], [0, 0.008]], 0xf3dcc0, 40, false)); f.en(3.4, 0, 6.2, 0, 0, 0, () => f.torno([[2.62, 0], [2.6, 0.03], [2.5, 0.03]], CR, 40, false)); losa(-9.9, 4.5, -8.3, 12.4, 0.004, 0xf3dcc0); });
	// Playa: baja en franjas hasta el mar, con la orilla ondulada.
	// El pasto llega justo hasta donde empieza la arena: si pasa por encima, salen rayas verdes.
	f.tela(T.grama, 16, () => { for (let a = 0; a < 60; a++) { const X = (k: number) => -46 + (k / 60) * 92, i = f.v.length / 16; for (const [x, z] of [[X(a), 10], [X(a), borde(X(a)) + 0.02], [X(a + 1), borde(X(a + 1)) + 0.02], [X(a + 1), 10]]) f.vert(x, -0.012, z, 0, 1, 0, 0x8fd46a); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } });
	f.tela(T.arena, 24, () => { const N = 60, zs = [10.3, 11.5, 12.8, 14, 15.1]; for (let a = 0; a < N; a++) for (let b = 0; b < zs.length - 1; b++) { const X = (k: number) => -46 + (k / N) * 92, Z = (k: number, x: number) => (k === 0 ? borde(x) : zs[k]) + (k === 0 ? 0 : k === zs.length - 1 ? Math.sin(x * 0.55) * 0.35 + Math.sin(x * 1.3) * 0.12 : 0), Y = (z: number) => (z > 10.2 ? -(z - 10.2) * 0.13 : -0.004), i = f.v.length / 16; for (const [k, q] of [[a, b], [a, b + 1], [a + 1, b + 1], [a + 1, b]]) { const x = X(k), z = Z(q, x); f.vert(x, Y(z), z, 0, 1, 0.1, q >= 3 ? 0xe2c08a : 0xffe6ad); } f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } });
	// ── Tiendas ──
	const ropa: Traje = { pared: 0xffa7bd, techo: 0x8a5fd0, puerta: 0xfff6e6, borde: CR, persiana: 0x8a5fd0 }, muebles: Traje = { pared: 0x8fdcd0, techo: 0xef7b45, puerta: 0xfff6e6, borde: CR, persiana: 0xef7b45 };
	casita(f, -8.5, 5.8, 2.5, ropa, false); casita(f, 8.5, 5.8, 2.5, muebles, false);
	for (const [cx, t, n, c] of [[-8.5, ropa, 'LA PERCHA', 0xef3f6b], [8.5, muebles, 'MUEBLES', 0x148a94]] as const) f.en(cx, 0, 0, 0, 0, 0, () => {
		for (const s of [-1, 1]) { f.luce(0.4, () => f.tela(T.vidrio, 24, () => f.tabla(s * 1.75, 1.3, 0.03, 1.5, 1.25, 0.04, P(7)))); f.tela(T.madera, 32, () => { for (const k of [-1, 1]) { f.caja(s * 1.75 + k * 0.78, 1.3, 0.05, 0.09, 1.42, 0.09, CR, 0.012); f.caja(s * 1.75, 1.3 + k * 0.68, 0.05, 1.65, 0.09, 0.09, CR, 0.012); } f.caja(s * 1.75, 0.53, 0.14, 1.7, 0.14, 0.22, MA, 0.015); }); }
		// Toldo a rayas.
		f.tela(T.rayas, 12, () => f.en(0, 2.32, 0.42, 0.42, 0, 0, () => f.tabla(0, 0, 0, 5.3, 0.04, 0.98, c))); for (let k = 0; k < 14; k++) f.bola(-2.47 + k * 0.38, 2.1, 0.86, 0.19, k % 2 ? CR : c, 0.75, 0.16, 9);
		f.tela(T.madera, 32, () => f.cojin(0, 3.13, 0.12, n.length * 0.36 + 0.45, 0.62, 0.12, CR, 0.05, 2)); letrero(f, n, 0, 2.98, 0.2, 0.058, c); void t;
	});
	// Percha y silla gigantes encima de los letreros.
	f.en(-8.5, 3.62, 0.35, 0, 0, 0, () => { const c = 0xffb52e; f.palo([-0.5, 0, 0], [0, 0.3, 0], 0.045, c, 8); f.palo([0.5, 0, 0], [0, 0.3, 0], 0.045, c, 8); f.palo([-0.5, 0, 0], [0.5, 0, 0], 0.045, c, 8); f.palo([0, 0.3, 0], [0, 0.42, 0], 0.035, c, 8); for (let k = 0; k < 7; k++) { const q = (v: number) => { const g = -Math.PI / 2 + (v / 7) * Math.PI * 1.35; return [Math.cos(g) * 0.1, 0.52 + Math.sin(g) * 0.1, 0]; }; f.palo(q(k), q(k + 1), 0.032, c, 7); } });
	f.en(8.5, 3.45, 0.35, 0, 0.5, 0, () => { const c = 0xffb52e; f.cojin(0, 0.32, 0, 0.5, 0.08, 0.46, c, 0.03, 2); for (const a of [-1, 1]) for (const b of [-1, 1]) f.palo([a * 0.19, 0.3, b * 0.17], [a * 0.22, 0, b * 0.2], 0.035, c, 7); f.en(0, 0.62, -0.21, -0.12, 0, 0, () => f.cojin(0, 0, 0, 0.5, 0.5, 0.07, 0xef3f6b, 0.03, 2)); });
	// ── Casas de fondo ──
	for (const [x, z, w, h, a, b] of [[-15.5, -7.5, 4.6, 2.6, 0xffd98a, 0x148a94], [-3.8, -10.5, 4.4, 2.9, 0xaddcff, 0xef3f6b], [4.6, -11, 4.4, 2.6, 0xffc2cf, 0x2c62c9], [15.8, -7.5, 4.6, 2.9, 0xd8c0ff, 0xffb52e]] as const) f.en(0, 0, z, 0, 0, 0, () => { const t: Traje = { pared: a, techo: b, puerta: CR, borde: CR, persiana: b }; casita(f, x, w, h, t, false); f.en(x, 0, 0, 0, 0, 0, () => { ventana(f, -1.4, 1.75, t, 0.6, false); ventana(f, 1.4, 1.75, t, 0.6, false); }); });
	// ── Monte de atrás ──
	f.tela(T.grama, 6, () => { for (const [x, z, r, c] of [[-26, -30, 14, 0x5fae5b], [-6, -36, 17, 0x4f9e63], [16, -34, 16, 0x67b75d], [34, -28, 13, 0x4f9e63], [-44, -20, 12, 0x67b75d]]) f.bola(x, -2, z, r, c, 0.55, 0.7, 22, 0); for (const [x, z, r] of [[-30, 74, 9], [-22, 78, 6], [34, 82, 11]]) f.bola(x, -1.2, z, r, 0x57a86a, 0.42, 0.6, 16, 0); });
	for (let k = 0; k < 26; k++) { const x = -34 + ((k * 13.7) % 68), z = -14 - ((k * 7.3) % 12), r = 1 + (k % 4) * 0.28; f.palo([x, 0, z], [x, r * 1.3, z], 0.16, 0x7d4c33, 7); f.tela(T.grama, 12, () => { f.bola(x, r * 1.7, z, r, [0x4f9e63, 0x6cbb58, 0x3f9d57][k % 3], 0.95, 1, 11); f.bola(x + r * 0.6, r * 1.35, z + 0.4, r * 0.62, [0x5fae5b, 0x86cf5b, 0x4f9e63][k % 3], 0.95, 1, 9); }); }
	// ── Matas, palmas y flores ──
	for (const [x, z, h, g] of [[-4.6, 5.3, 3.3, 0.6], [9.4, 7.6, 3.5, 2.6], [-14.2, 6.2, 3.6, 2], [6.6, 8.7, 2.9, 4], [-2.6, 10.1, 3.4, 1], [12.9, 9.4, 3.2, 5.2], [-14.6, 11, 3.6, 1.6], [16.5, 4, 3.8, 3.4], [-17, 3, 3.6, 0.4]]) palma(f, x, z, h, g);
	for (const [x, z, r, c, fl] of [[-4.4, -0.4, 0.5, HO, 0xff7fa4], [4.4, -0.4, 0.5, HO, 0xffd98a], [-4.3, -2, 0.7, 0x5fb457, 0], [4.3, -2, 0.7, 0x5fb457, 0], [-12.3, -1.0, 0.7, HO, 0xa57be8], [12.4, -0.1, 0.65, HO, 0xef3f6b], [-6.3, 5.4, 0.42, HO2, 0xef3f6b], [11.8, 6.6, 0.5, HO, 0xffd98a], [-12.6, 7.9, 0.5, 0x5fb457, 0xff7fa4], [1.4, 9.5, 0.42, HO, 0xfff6e6]]) arbusto(f, x, z, r, c, fl || undefined);
	for (let k = 0; k < 90; k++) { const x = -14 + ((k * 5.37) % 28), z = 4.85 + ((k * 2.11) % 5.2); if (Math.hypot(x - 3.4, z - 6.2) < 2.8 || Math.abs(x) < 1 || (x > -10.1 && x < -8.1)) continue; if (k % 3) { for (const g of [0, 2, 4]) f.en(x, 0, z, -1.05, g + k, 0, () => f.hoja(0.17, 0.06, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); } else { f.palo([x, 0, z], [x, 0.13, z], 0.008, HO, 4); f.bola(x, 0.15, z, 0.04, [0xfff6e6, 0xff7fa4, 0xffd98a, 0xa57be8][(k / 3) % 4 | 0], 0.7, 1, 6); } }
	for (const [x, z] of MATAS) f.en(x, 0, z, 0, 0, 0, () => { f.torno([[0, 0], [0.2, 0], [0.27, 0.3]], 0xe8543a, 14); f.torno([[0.27, 0.29], [0.32, 0.3], [0.32, 0.38], [0.27, 0.38]], 0xff8a5c, 14, false); f.torno([[0.28, 0.35], [0, 0.36]], 0x54302a, 12, false); });
	// ── Plaza: la fuente ──
	f.en(3.4, 0, 6.2, 0, 0, 0, () => { f.tela(T.adoquin, 32, () => { f.torno([[1.0, 0], [1.0, 0.36], [0.96, 0.4], [0.86, 0.4], [0.84, 0.2]], 0xf2e3f0, 26, false); f.torno([[0.14, 0.1], [0.12, 0.8], [0.44, 0.92], [0.46, 0.98], [0.4, 0.98], [0.1, 0.9]], 0xf2e3f0, 20); f.torno([[0.07, 0.9], [0.06, 1.2], [0.18, 1.27], [0.16, 1.31], [0, 1.27]], 0xf2e3f0, 14); }); f.luce(0.25, () => f.tela(T.agua, 24, () => { f.torno([[0.85, 0.32], [0, 0.32]], 0x5fd6e2, 24, false); f.torno([[0.4, 0.96], [0, 0.96]], 0x5fd6e2, 18, false); })); });
	banca(f, 3.4, 8.3, Math.PI, 0xffb52e); banca(f, 1.3, 7.15 - 0.9, Math.PI / 2, 0x35c3b8); banca(f, -2.2, 6.9, 0.0, 0xff7fa4);
	for (const [x, z] of FAROLES) farol(f, x, z);
	// Atril de Abril.
	f.en(8.35, 0, 5.15, 0, 2.6, 0, () => { f.tela(T.madera, 32, () => { f.palo([-0.24, 0, 0.1], [-0.05, 1.3, 0], 0.022, MA, 6); f.palo([0.24, 0, 0.1], [0.05, 1.3, 0], 0.022, MA, 6); f.palo([0, 0, -0.3], [0, 1.3, 0], 0.022, MA, 6); f.caja(0, 0.52, 0.09, 0.6, 0.04, 0.09, MA, 0.01); }); f.caja(0, 0.82, 0.08, 0.6, 0.52, 0.03, CR, 0.008); f.tela(T.cuadroA, 0, () => f.cara(0, 0.82, 0.1, 0.52, 0.44, 0x57c8f0)); });
	// Puesto de raspados de Nube.
	f.en(11.6, 0, 3.15, 0, -0.25, 0, () => { f.tela(T.listones, 32, () => f.caja(0, 0.42, 0, 1.4, 0.66, 0.7, 0xff7fa4, 0.03)); f.cojin(0, 0.78, 0, 1.55, 0.08, 0.82, CR, 0.03, 2); for (const s of [-1, 1]) f.en(s * 0.5, 0.2, 0.38, Math.PI / 2, 0, 0, () => f.torno([[0.2, -0.03], [0.2, 0.03], [0.05, 0.04], [0, 0.04]], 0x283a86, 14, false)); f.palo([0, 0.8, -0.1], [0, 2.1, -0.1], 0.03, CR, 8); for (let k = 0; k < 8; k++) f.en(0, 1.88, -0.1, 0, 0, 0, () => f.torno([[1.05, 0], [0.6, 0.24], [0, 0.4]], k % 2 ? CR : 0xef3f6b, 3, true, 1, 1, k / 8, 1 / 8)); for (const [x, c] of [[-0.5, 0xef3f6b], [-0.32, 0xffb52e], [-0.14, 0x86cf5b], [0.04, 0x57a8f0]] as const) f.en(x, 0.82, 0.1, 0, 0, 0, () => { f.torno([[0, 0], [0.06, 0], [0.06, 0.2], [0.025, 0.26], [0.025, 0.31]], c, 10); f.torno([[0.03, 0.31], [0.03, 0.34], [0, 0.34]], CR, 8); }); f.en(0.46, 0.82, 0.05, 0, 0, 0, () => { f.torno([[0.05, 0], [0.1, 0.17], [0, 0.17]], CR, 12); f.tela(T.corcho, 64, () => f.bola(0, 0.2, 0, 0.11, 0xff8aa8, 0.9, 1, 12)); }); });
	// Buzón de la casa.
	f.en(3.35, 0, 1.45, 0, 0, 0, () => { f.tela(T.madera, 32, () => f.palo([0, 0, 0], [0, 0.72, 0], 0.035, MA, 7)); f.cojin(0, 0.84, 0, 0.24, 0.24, 0.36, 0xef3f6b, 0.09, 3); f.caja(0.135, 0.92, 0.05, 0.02, 0.14, 0.04, DO, 0.005); });
	// La peluquería: un puesto con espejo, silla y su poste de rayas.
	f.en(-12.95, 0, 0.75, 0, 0, 0, () => {
		f.tela(T.damero, 24, () => f.tabla(0, 0.03, 0.05, 2.3, 0.06, 1.5, 0xfff6e6));
		f.tela(T.tablon, 32, () => f.caja(0, 1.05, -0.68, 2.3, 2.1, 0.08, 0xa6ece0, 0.015)); f.tela(T.madera, 32, () => { for (const x of [-1.1, 1.1]) for (const z of [-0.66, 0.74]) f.caja(x, 1.12, z, 0.09, 2.24, 0.09, CR, 0.015); });
		f.tela(T.rayas, 12, () => f.en(0, 2.28, 0.1, 0.16, 0, 0, () => f.tabla(0, 0, 0, 2.5, 0.05, 1.85, 0x8a5fd0))); for (let k = 0; k < 8; k++) f.bola(-1.1 + k * 0.314, 2.1, 1.0, 0.16, k % 2 ? CR : 0x8a5fd0, 0.75, 0.16, 9);
		// Espejo redondo con focos y su repisa.
		f.en(0, 1.36, -0.62, Math.PI / 2, 0, 0, () => f.torno([[0.42, 0], [0.48, 0.02], [0.47, 0.06], [0.42, 0.05]], 0xffb52e, 24)); f.luce(0.35, () => f.tela(T.vidrio, 32, () => f.en(0, 1.36, -0.6, Math.PI / 2, 0, 0, () => f.torno([[0.43, 0], [0, 0.002]], P(7), 24, false)))); f.luce(0.7, () => { for (let k = 0; k < 9; k++) { const g = (k / 8) * Math.PI; f.bola(Math.cos(g) * 0.56, 1.36 + Math.sin(g) * 0.56, -0.6, 0.045, 0xffe9b0, 1, 1, 8); } });
		f.tela(T.madera, 32, () => f.caja(0, 0.8, -0.5, 1.7, 0.06, 0.32, CR, 0.012)); for (const [x, h, c] of [[-0.68, 0.2, 0xff7fa4], [-0.52, 0.14, 0x35c3b8], [-0.38, 0.17, 0xffd98a], [0.5, 0.15, 0xa57be8], [0.66, 0.21, 0x57a8f0]] as const) { f.en(x, 0.83, -0.48, 0, 0, 0, () => f.torno([[0, 0], [0.052, 0], [0.052, h * 0.7], [0.022, h * 0.82], [0.022, h], [0, h]], c, 10)); }
		// La silla.
		f.torno([[0.26, 0.06], [0.24, 0.1], [0.06, 0.13], [0.05, 0.34]], 0xc9d3dc, 16); f.cojin(0, 0.42, 0.06, 0.56, 0.16, 0.52, 0xef3f6b, 0.06, 3); f.en(0, 0.72, -0.2, -0.1, 0, 0, () => f.cojin(0, 0, 0, 0.54, 0.52, 0.13, 0xef3f6b, 0.06, 3)); f.bola(0, 1.05, -0.24, 0.1, 0xef3f6b, 0.7, 0.6, 10); for (const s of [-1, 1]) { f.cojin(s * 0.31, 0.58, 0.05, 0.09, 0.06, 0.42, 0xc9d3dc, 0.025, 2); f.palo([s * 0.31, 0.42, 0.05], [s * 0.31, 0.56, 0.05], 0.022, 0xc9d3dc, 7); } f.cojin(0, 0.2, 0.42, 0.34, 0.04, 0.16, 0xc9d3dc, 0.015, 2);
		// El poste.
		f.en(1.32, 0, 0.95, 0, 0, 0, () => { f.torno([[0.13, 0], [0.13, 0.1], [0.05, 0.14], [0.05, 0.85]], 0x283a86, 12); f.luce(0.3, () => { for (let k = 0; k < 14; k++) f.torno([[0.1, 0.86 + k * 0.05], [0.1, 0.91 + k * 0.05]], [0xef3f6b, CR, 0x57a8f0, CR][k % 4], 14, false); }); f.torno([[0.1, 0.84], [0.13, 0.85], [0.13, 0.88], [0.1, 0.89]], 0x283a86, 14); f.torno([[0.1, 1.55], [0.13, 1.56], [0.12, 1.62], [0, 1.68]], 0x283a86, 14); f.bola(0, 1.74, 0, 0.08, DO, 1, 1, 10); });
	});
	// Letrero de las casas.
	f.en(-3.45, 0, 1.5, 0, 0.25, 0, () => { f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 1.28, 0], 0.04, MA, 7); f.caja(0.02, 0.98, 0.05, 0.66, 0.52, 0.05, CR, 0.02); }); f.tabla(0.02, 0.9, 0.083, 0.26, 0.2, 0.02, 0xffb52e); f.tabla(0.02, 0.87, 0.096, 0.08, 0.13, 0.01, 0x148a94); for (let k = 0; k < 4; k++) f.tabla(0.02, 1.02 + k * 0.035, 0.083, 0.36 - k * 0.1, 0.035, 0.025, 0xe8543a); f.bola(0, 1.31, 0, 0.055, DO, 1, 1, 8); });
	// ── Muelle y cayuco ──
	f.tela(T.tablas, 24, () => { f.en(-9.1, 0.06, 15.7, 0, Math.PI / 2, 0, () => f.tabla(0, 0, 0, 7.1, 0.12, 1.5, 0xdba869)); });
	f.tela(T.madera, 24, () => { for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const z = 12.6 + k * 1.6; f.palo([-9.1 + s * 0.75, -1.3, z], [-9.1 + s * 0.75, 0.62, z], 0.08, 0x8a5233, 8); f.bola(-9.1 + s * 0.75, 0.64, z, 0.09, CR, 0.5, 1, 8); } for (const s of [-1, 1]) for (let k = 0; k < 4; k++) for (let e = 0; e < 5; e++) { const q = (v: number) => [-9.1 + s * 0.75, 0.52 - Math.sin((v / 5) * Math.PI) * 0.16, 12.6 + (k + v / 5) * 1.6]; if (!(s === -1 && k === 3)) f.palo(q(e), q(e + 1), 0.022, 0xf2e3c4, 6); } });
	f.en(-12.2, -0.62, 16.4, 0, 0.5, 0.05, () => { f.tela(T.tablon, 24, () => { f.torno([[0, -0.02], [0.3, 0], [0.42, 0.2], [0.46, 0.4], [0.4, 0.4], [0.35, 0.2], [0, 0.12]], 0xef3f6b, 18, true, 1, 3.1); }); f.torno([[0.46, 0.38], [0.48, 0.42], [0.42, 0.43]], CR, 18, true, 1, 3.05); f.tela(T.madera, 32, () => { f.caja(0, 0.3, -0.35, 0.78, 0.04, 0.2, MA, 0.01); f.caja(0, 0.3, 0.45, 0.74, 0.04, 0.2, MA, 0.01); }); });
	// Conchas, sombrilla y toalla.
	f.en(7.4, -0.12, 11.4, 0, 0, 0.14, () => { f.palo([0, 0, 0], [0, 1.9, 0], 0.03, CR, 8); for (let k = 0; k < 8; k++) f.torno([[1.15, 1.6], [0.7, 1.86], [0, 2]], k % 2 ? 0xffd98a : 0x35c3b8, 3, true, 1, 1, k / 8, 1 / 8); });
	f.tela(T.rayas, 24, () => f.en(8.4, -0.2, 11.8, 0.13, 0.2, 0, () => f.caja(0, 0, 0, 0.75, 0.03, 1.5, 0xff7fa4, 0.008)));
	for (let k = 0; k < 16; k++) { const x = -13 + ((k * 3.9) % 26), z = 11.6 + ((k * 1.37) % 2); f.bola(x, suelo(x, z) + 0.02, z, 0.05, [0xffc2cf, 0xfff6e6, 0xffd98a][k % 3], 0.6, 1, 6); }
	// Cerquita de la plaza.
	f.tela(T.madera, 32, () => { for (let k = 0; k < 34; k++) { const x = -14 + k * 0.42; if ((x > -10.3 && x < -8) || x > -1) continue; f.caja(x, 0.24, 9.95, 0.11, 0.48, 0.05, CR, 0.03); } f.caja(-12.15, 0.3, 9.97, 3.7, 0.06, 0.04, CR, 0.008); f.caja(-4.6, 0.3, 9.97, 6.8, 0.06, 0.04, CR, 0.008); });
	arco(f, 14.35, 3.1, 'CENTRO', 0xef3f6b);
	// Banderines de lado a lado de la calle.
	for (const [[x, z], [finX, finZ]] of TENDIDOS) {
		const n = 14, q = (k: number) => [x + (finX - x) * k / n, 2.62 - Math.sin((k / n) * Math.PI) * 0.4, z + (finZ - z) * k / n];
		for (let k = 0; k < n; k++) { const a = q(k), b = q(k + 1), c = [0xef3f6b, 0xffd98a, 0x35c3b8, 0xa57be8][k % 4]; f.palo(a, b, 0.008, CR, 4); const i = f.v.length / 16; for (const s of [1, -1]) for (const p of [a, b, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.24, (a[2] + b[2]) / 2]]) f.vert(p[0] + s * 0.003, p[1], p[2], s, 0, s * 0.6, c); const v = x > 0 ? 0 : 3; f.i.push(i + v, i + v + 1, i + v + 2, i + 3 - v, i + 5 - v, i + 4 - v); } }
	return f;
}
/** La casa de quien juega: sus colores se cambian (tintas 1, 2 y 3). */
export function miCasa(tipo: Vivienda = 'mar', crecio = false): Forma {
	const f = new Forma(), t: Traje = { pared: P(1), techo: P(2), puerta: P(3), borde: CR, persiana: P(3) }, alta = crecio || tipo === 'altos';
	casita(f, 0, 5.4, alta ? 4.5 : 2.5, t, true);
	for (const x of [-1.65, 1.65]) ventana(f, x, 1.62, t);
	if (alta) { for (const x of [-1.65, 0, 1.65]) ventana(f, x, 3.85, t); f.tela(T.madera, 32, () => f.caja(0, 2.78, 0.02, 5.4, 0.12, 0.08, CR, 0.012)); }
	// El patio se asoma por los lados.
	if (tipo !== 'mar') for (const s of [-1, 1]) {
		f.tela(T.madera, 32, () => { for (let k = 0; k < 9; k++) f.caja(s * (2.95 + k * 0.27), 0.42, -0.32, 0.17, 0.84, 0.05, CR, 0.03); for (const y of [0.26, 0.62]) f.caja(s * 4.05, y, -0.35, 2.4, 0.08, 0.04, CR, 0.008); });
		for (let k = 0; k < 3; k++) f.tela(T.grama, 32, () => f.bola(s * (3.2 + k * 0.75), 0.7, -0.95, 0.42, [HO, HO2, 0x5fb457][k], 1.1, 1, 11));
		for (let k = 0; k < 7; k++) f.bola(s * (3.0 + k * 0.3), 0.85 + (k % 3) * 0.13, -0.6, 0.07, [0xff7fa4, 0xffd98a, 0xfff6e6][k % 3], 0.9, 1, 7);
	}
	return f;
}
/** Las matas de la calle: tristes o recién regadas. */
export function mata(viva: boolean): Forma {
	const f = new Forma(), C = [0xff7fa4, 0xffd98a, 0xef3f6b, 0xfff6e6];
	for (let k = 0; k < 11; k++) f.en(0, 0.36, 0, viva ? -0.75 + (k % 3) * 0.28 : 0.35 + (k % 3) * 0.12, k * 2.4, 0, () => f.hoja(viva ? 0.42 : 0.3, 0.14, viva ? [HO, HO2, 0x5fb457][k % 3] : [0xb8a04a, 0xc9b35c, 0xa38b43][k % 3], 0.3));
	if (viva) for (let k = 0; k < 7; k++) { const g = k * 2.4, r = 0.08 + (k % 3) * 0.08; f.bola(Math.sin(g) * r, 0.68 + ((k * 3) % 4) * 0.05, Math.cos(g) * r, 0.065, C[k % 4], 0.8, 1, 7); f.bola(Math.sin(g) * r, 0.72 + ((k * 3) % 4) * 0.05, Math.cos(g) * r, 0.028, DO, 0.8, 1, 5); }
	return f;
}
/** Espuma de la orilla. */
export function espuma(): Forma {
	const f = new Forma(), N = 80;
	f.luce(0.3, () => { for (let a = 0; a < N; a++) { const X = (k: number) => -46 + (k / N) * 92, Z = (x: number) => 15.05 + Math.sin(x * 0.55) * 0.35 + Math.sin(x * 1.3) * 0.12, i = f.v.length / 16; for (const [k, d] of [[a, -0.12], [a, 0.13], [a + 1, 0.13], [a + 1, -0.12]]) { const x = X(k); f.vert(x, -0.62 - d * 0.1, Z(x) + d + Math.sin(k * 2.3) * 0.05, 0, 1, 0, 0xffffff); } f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } });
	return f;
}
