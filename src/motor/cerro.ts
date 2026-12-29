// El cerro: el refugio de mascotas, la cabaña, un segundo nivel con mirador y campamento, la cascada y el
// muelle de lanchas. Una sola malla quieta; la cabaña y el bote de vivir van aparte porque se pintan.
import { arbusto, arco, banca, farol, letrero, palma, puerta, ventana, type Traje } from './barrio';
import { Forma, P, type Color } from './forma';
import { T } from './losas';

const CR = 0xfff6e6, DO = 0xffcf5a, OS = 0x3a2c48, HO = 0x3f9d57, HO2 = 0x86cf5b, MA = 0xb97a45, PI = 0xc3b2a2;
/** El segundo nivel: de dónde a dónde va y qué tan alto queda. */
export const ALTO3 = { x0: 3.6, x1: 15.6, z0: -9.6, z1: -1.6, y: 2.1 };
export const ESCALERA = { x0: 8.2, x1: 10, z0: -1.6, z1: 2.5 };
export const MUELLE3 = { x0: -6.8, x1: -5.3, z0: 12.2, z1: 20 };
/** El brazo del muelle que pasa por delante del bote de vivir. */
export const BRAZO3 = { x0: -5.4, x1: 0.6, z0: 18.5, z1: 20 };
export const BOTE3 = { x: -1.9, y: -0.36, z: 18.2 };
export const TELESCOPIO = { x: 6.0, z: -2.5 };
export const FOGATA = { x: 6.4, z: -5.9 };
export const FAROLES3: [number, number][] = [[-3.4, 3.1], [6.9, 4.0], [-7.6, 11.4], [3.6, 11.2]];
export const CAJAS3: number[][] = [
	[-14.0, -9.6, -7.4, 0.55], [-7.4, -3, -2.8, 1.75], [-2.8, -9.6, 3.6, 1.35], [-16.6, -9.6, -14, 0.8],
	// El borde del segundo nivel, y los lados de la escalera.
	[3.4, -9.6, 3.8, -1.4], [3.6, -1.95, 8.2, -1.3], [10, -1.95, 15.6, -1.3], [7.95, -1.7, 8.2, 2.5], [10, -1.7, 10.25, 2.5],
	// La quebrada, la orilla de piedra y el agua.
	[12.0, -9.6, 14.2, 13.2], [14.2, -1.6, 16.6, 13.4], [-16.6, 13, -6.75, 21], [-5.35, 13, 16.6, 18.55], [0.55, 18, 16.6, 21],
	// El campamento, la mesa de la radio.
	[4.2, -9.4, 7.0, -7.0], [-12.2, 9.4, -9.4, 10.5]
];
export const REDONDOS3: number[][] = [[FOGATA.x, FOGATA.z, 0.5], [TELESCOPIO.x, TELESCOPIO.z, 0.32], ...FAROLES3.map(([x, z]) => [x, z, 0.12]), [-14.6, 3.0, 0.3], [5.4, 9.4, 0.35], [-1.6, 9.6, 0.35], [-13.6, 11.9, 0.35], [10.9, 8.6, 0.35], [10.6, -8.2, 0.35], [3.35, 1.6, 0.14], [-7.0, 2.5, 0.2]];
export const LIMITE3 = { x0: -16.4, x1: 15.6, z0: -9.5, z1: 20 };
export const BANCAS3: [number, number, number][] = [[4.7, -2.75, 0], [0.2, 11.6, 0], [-13.0, 4.0, Math.PI], [9.4, 5.9, Math.PI]];
/** Troncos alrededor de la fogata: también son para sentarse. */
export const TRONCOS: [number, number, number][] = [[7.7, -5.4, -Math.PI / 2 - 0.4], [5.0, -5.3, Math.PI / 2 + 0.4]];
export const ALTOS3: number[][] = [[-14, -7.4, -5, 0.4, 4.2], [-2.8, 2.8, -5, 0.4, 4.6], [3.4, 15.8, -9.8, -1.5, 2.0], [-4.1, 0.4, 14.2, 18.3, 2.7]];
/** Altura del piso: la escalera sube de a poquito y el muelle va derecho. */
export function suelo3(x: number, z: number): number {
	const a = ALTO3, e = ESCALERA; if (x > a.x0 && z < a.z1 && z > a.z0 - 1) return a.y; if (x > e.x0 - 0.1 && x < e.x1 + 0.1 && z >= e.z0 && z < e.z1) return (a.y * (e.z1 - z)) / (e.z1 - e.z0);
	return z > MUELLE3.z0 && x > MUELLE3.x0 - 0.1 && x < BRAZO3.x1 + 0.1 ? 0.12 : 0;
}
const V = [0x4f9e63, 0x6cbb58, 0x86cf5b, 0x5fb457];
function roca(f: Forma, x: number, y: number, z: number, r: number, k = 0) { f.tela(T.corcho, 20, () => f.en(x, y, z, k * 0.7, k * 1.9, k * 0.4, () => f.bola(0, 0, 0, r, [PI, 0xd4c5b4, 0xb09e90][k % 3], 0.8, 1, 7, -1, 1, 1.12))); }
function pino(f: Forma, x: number, z: number, h: number, y = 0, k = 0) { f.tela(T.madera, 24, () => f.palo([x, y, z], [x, y + h * 0.35, z], 0.1, 0x7d4c33, 8)); f.tela(T.grama, 24, () => { for (let e = 0; e < 4; e++) { const r = h * (0.3 - e * 0.062), b = y + h * (0.22 + e * 0.19); f.en(x, b, z, 0, e + k, 0, () => f.torno([[r * 0.3, 0.02], [r, -0.03 * h], [r * 0.52, h * 0.12], [0, h * 0.29]], V[(e + k) % 4], 11, true)); } }); }
/** Un árbol de monte, ancho y con flores. */
function guayacan(f: Forma, x: number, z: number, h: number, c: number, y = 0) { f.tela(T.madera, 24, () => { f.palo([x, y, z], [x + 0.06, y + h * 0.6, z], 0.13, 0x8a5233, 9, 0.09); f.palo([x + 0.03, y + h * 0.42, z], [x - 0.4, y + h * 0.7, z + 0.1], 0.06, 0x8a5233, 7, 0.04); }); f.tela(T.grama, 24, () => { for (const [a, b, d, r, q] of [[0, 0.8, 0, 0.36, 0], [0.26, 0.72, 0.1, 0.27, 1], [-0.27, 0.72, 0.06, 0.28, 1], [0.05, 1.0, 0.02, 0.24, 0], [0, 0.7, 0.24, 0.24, 1]]) f.bola(x + a * h, y + b * h, z + d * h, r * h * 0.9, q ? c : [c === 0xffcf3c ? 0xffdf7a : 0xffc2dd][0], 0.86, 1, 11, -0.75); }); }
function tronco(f: Forma, x: number, z: number, g: number, y: number) { f.en(x, y + 0.17, z, 0, g, 0, () => f.en(0, 0, 0, 0, 0, Math.PI / 2, () => { f.tela(T.madera, 32, () => f.torno([[0.17, -0.62], [0.17, 0.62]], 0x8a5233, 12)); for (const s of [-1, 1]) f.torno([[0.17, s * 0.62], [0.12, s * 0.625], [0.115, s * 0.626], [0, s * 0.63]], [0x8a5233, 0xe8c79a, 0xf0d3a4], 12, false); })); }
export function cerro(): Forma {
	const f = new Forma(), a = ALTO3, e = ESCALERA;
	const losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	// ── Piso ──
	f.tela(T.grama, 16, () => { losa(-46, -46, 46, 13.05, -0.014, 0x86cf5b); losa(a.x0, a.z0 - 8, a.x1 + 8, a.z1, a.y, 0x93d873); });
	const sendero = (l: [number, number, number][], y0 = 0) => f.tela(T.arena, 24, () => l.forEach(([x, z, r], k) => f.en(x, y0, z, 0, 0, 0, () => f.torno([[r, 0.002 + (k % 5) * 0.0011], [0, 0.003 + (k % 5) * 0.0011]], 0xe9cf9f, 18, false))));
	const linea = (x0: number, z0: number, x1: number, z1: number, r: number): [number, number, number][] => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / (r * 0.8)); return Array.from({ length: n + 1 }, (_, k) => [x0 + ((x1 - x0) * k) / n, z0 + ((z1 - z0) * k) / n + Math.sin(k * 0.9) * 0.12, r]); };
	sendero([...linea(-16.4, 5.4, 9.1, 4.6, 0.95), ...linea(9.1, 4.6, 9.1, 2.6, 0.8), ...linea(-6.1, 5, -6.1, 12.6, 0.75), ...linea(0, 1.4, 0, 5, 0.65), ...linea(-10.7, 1.2, -10.7, 5, 0.7), ...linea(-10.6, 11.5, -6.4, 11, 0.65)]);
	sendero([...linea(9.1, -2, 8.6, -5, 0.7), ...linea(8.6, -4.4, 5.2, -3.3, 0.6), [6.4, -5.9, 1.5]], a.y);
	// Piedras planas en el sendero.
	for (let k = 0; k < 30; k++) { const x = -15.5 + k * 0.84, z = 5.3 - k * 0.022 + Math.sin(k * 2.3) * 0.5; f.tela(T.corcho, 24, () => f.en(x, 0.006, z, 0, k, 0, () => f.torno([[0.17 + (k % 3) * 0.04, 0], [0.14 + (k % 3) * 0.04, 0.022], [0, 0.026]], k % 2 ? 0xd4c5b4 : 0xc3b2a2, 7, false, 1, 0.75))); }
	// ── La orilla de piedra ──
	f.tela(T.corcho, 16, () => f.caja(0, -0.75, 13.4, 92, 1.5, 0.8, PI, 0.05)); f.tela(T.grama, 16, () => losa(-46, 13, 46, 13.5, 0.005, 0x7cc65a));
	for (let k = 0; k < 78; k++) { const x = -24 + k * 0.63; if ((x > -7 && x < -5.1) || (x > 11.9 && x < 14.3)) continue; roca(f, x, -0.42 - (k % 3) * 0.12, 13.75 + (k % 4) * 0.13, 0.34 + (k % 5) * 0.05, k % 9); }
	// ── El segundo nivel: pared de roca con enredaderas ──
	f.tela(T.corcho, 16, () => { f.tabla((a.x0 + a.x1 + 8) / 2, a.y / 2 - 0.02, a.z1 - 4, a.x1 + 8 - a.x0, a.y, 8, 0xc7a98c); });
	for (let k = 0; k < 46; k++) { const x = a.x0 + 0.1 + ((k * 2.71) % 12.4), y = 0.12 + ((k * 1.13) % 1.75); if ((x > e.x0 - 0.35 && x < e.x1 + 0.35) || (x > 12 && x < 14.2)) continue; roca(f, x, y, a.z1 + 0.02, 0.24 + (k % 4) * 0.07, k % 9); }
	for (let k = 0; k < 16; k++) roca(f, a.x0 + 0.02, 0.2 + ((k * 0.77) % 1.7), a.z1 - 0.3 - k * 0.5, 0.3 + (k % 3) * 0.08, k % 9);
	f.tela(T.grama, 24, () => { for (let k = 0; k < 40; k++) { const x = a.x0 + (k / 39) * 12.6; if ((x > e.x0 - 0.2 && x < e.x1 + 0.2) || (x > 12.1 && x < 14.1)) continue; f.bola(x, a.y - 0.03, a.z1 + 0.05, 0.2 + (k % 3) * 0.04, V[k % 4], 0.45, 0.9, 8); if (k % 3 === 0) for (let m = 0; m < 4; m++) f.bola(x + Math.sin(m * 2) * 0.05, a.y - 0.24 - m * 0.2, a.z1 + 0.2, 0.09 - m * 0.012, V[(k + m) % 4], 1.1, 0.7, 7); } for (let k = 0; k < 16; k++) f.bola(a.x0 + 0.02, a.y - 0.03, a.z1 - k * 0.52, 0.22, V[k % 4], 0.45, 1, 8); });
	for (let k = 0; k < 14; k++) { const x = a.x0 + 0.4 + ((k * 3.37) % 11.6); if ((x > e.x0 - 0.3 && x < e.x1 + 0.3) || (x > 12 && x < 14.2)) continue; f.bola(x, a.y - 0.1 - (k % 3) * 0.28, a.z1 + 0.3, 0.055, [0xff7fa4, 0xffd98a, 0xfff6e6, 0xa57be8][k % 4], 0.8, 1, 7); }
	// Escalera de piedra con barandas de palo.
	{ const n = 12, p = (e.z1 - e.z0) / n, m = (e.x0 + e.x1) / 2, w = e.x1 - e.x0; f.tela(T.corcho, 24, () => { for (let k = 0; k < n; k++) { const h = (a.y * (n - k)) / n; f.caja(m, h / 2, e.z0 + p * (k + 0.5), w, h, p + 0.01, k % 2 ? 0xd4c5b4 : 0xe0d3c2, 0.018); } }); f.tela(T.madera, 32, () => { for (const x of [e.x0 - 0.05, e.x1 + 0.05]) { for (let k = 0; k <= 4; k++) { const z = e.z1 - (k / 4) * (e.z1 - e.z0), y = (a.y * k) / 4; f.caja(x, y + 0.32, z, 0.12, 0.78, 0.12, 0x9a6238, 0.02); f.bola(x, y + 0.76, z, 0.08, DO, 0.8, 1, 9); } f.palo([x, 0.6, e.z1], [x, a.y + 0.6, e.z0], 0.045, MA, 8); } }); }
	// Cerca del borde de arriba.
	f.tela(T.madera, 32, () => { for (const [x0, x1] of [[a.x0 + 0.1, e.x0 - 0.1], [e.x1 + 0.1, 12]]) { const n = Math.round((x1 - x0) / 0.9); for (let k = 0; k <= n; k++) { const x = x0 + ((x1 - x0) * k) / n; f.palo([x, a.y, a.z1 - 0.18], [x, a.y + 0.55, a.z1 - 0.18], 0.045, 0x9a6238, 7); } for (const y of [0.25, 0.48]) f.palo([x0, a.y + y, a.z1 - 0.18], [x1, a.y + y, a.z1 - 0.18], 0.03, MA, 7); } });
	// ── La cascada y la quebrada ──
	f.luce(0.22, () => f.tela(T.agua, 24, () => { losa(12.45, a.z0 - 8, 13.75, a.z1 + 0.02, a.y + 0.006, 0x7fdcf0); f.en(13.1, 0.03, 0.4, 0, 0, 0, () => f.torno([[1.05, 0], [0, 0.002]], 0x5fd0e6, 24, false, 0.98, 1.35)); losa(12.5, 1.2, 13.7, 13.6, 0.024, 0x5fd0e6); }));
	f.luce(0.35, () => { f.tela(T.rayas, 20, () => f.en(13.1, a.y / 2, a.z1 + 0.16, -0.06, 0, 0, () => { f.tabla(0, 0, 0, 1.3, a.y + 0.05, 0.06, 0xa8ecf8); })); f.tela(T.rayas, 40, () => f.en(13.1, a.y / 2, a.z1 + 0.2, -0.06, 0, 0, () => { for (const x of [-0.42, 0.05, 0.44]) f.tabla(x, 0.02, 0.02, 0.14, a.y, 0.04, 0xffffff); })); for (let k = 0; k < 12; k++) f.bola(12.5 + (k % 6) * 0.24, 0.07, a.z1 + 0.4 + Math.floor(k / 6) * 0.22, 0.15 + (k % 3) * 0.04, 0xffffff, 0.7, 1, 8); });
	for (let k = 0; k < 40; k++) { const s = k % 2 ? 1 : -1, z = 1 + (k >> 1) * 0.62; roca(f, 13.1 + s * (0.78 + (k % 3) * 0.07), 0.03, z, 0.17 + (k % 4) * 0.035, k % 9); } for (let k = 0; k < 14; k++) { const g = (k / 14) * 6.283; roca(f, 13.1 + Math.cos(g) * 1.12, 0.04, 0.4 + Math.sin(g) * 1.5, 0.2 + (k % 3) * 0.05, k % 9); }
	for (let k = 0; k < 16; k++) { const s = k % 2 ? 1 : -1; roca(f, 13.1 + s * 0.8, a.y + 0.02, a.z1 - 0.2 - (k >> 1) * 0.95, 0.2 + (k % 3) * 0.04, k % 9); }
	// ── El refugio ──
	const ref: Traje = { pared: 0xffe3a6, techo: 0x35b3a8, puerta: 0xff7fa4, borde: CR, persiana: 0xff7fa4 };
	f.en(-10.7, 0, 0, 0, 0, 0, () => {
		f.tela(T.adoquin, 32, () => f.caja(0, 0.12, -2.2, 6.3, 0.24, 4.6, 0xcfc4d6, 0.02)); f.tela(T.tablon, 32, () => f.tabla(0, 1.49, -2.2, 6.1, 2.5, 4.4, ref.pared));
		f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.caja(s * 3.0, 1.49, 0.02, 0.18, 2.5, 0.1, CR, 0.012); f.caja(0, 2.68, 0.03, 6.1, 0.15, 0.1, CR, 0.012); f.caja(0, 0.3, 0.02, 6.1, 0.14, 0.08, CR, 0.01); });
		// Techo redondo, como lomo de animal, con dos orejas.
		f.tela(T.teja, 20, () => f.en(0, 2.62, -2.1, 0, 0, 0, () => f.en(0, 0, 0, Math.PI / 2, 0, 0, () => { const p: [number, number][] = [[3.5, -2.75], [3.5, 2.75]]; f.torno(p, ref.techo, 26, true, 1, 0.42, 0.5, 0.5); })));
		f.tela(T.tablon, 32, () => { for (const [z, n] of [[0.0, 1], [-4.4, -1]]) { const i = f.v.length / 16, N = 20; f.vert(0, 2.62, z, 0, 0, n, ref.pared); for (let k = 0; k <= N; k++) { const g = (k / N) * Math.PI; f.vert(Math.cos(g) * 3.32, 2.62 + Math.sin(g) * 1.38, z, 0, 0, n, ref.pared); } for (let k = 0; k < N; k++) f.i.push(...(n > 0 ? [i, i + k + 1, i + k + 2] : [i, i + k + 2, i + k + 1])); } });
		f.tela(T.madera, 32, () => { const N = 18, q = (k: number) => { const g = (k / N) * Math.PI; return [Math.cos(g) * 3.5, 2.62 + Math.sin(g) * 1.48, 0.62]; }; for (let k = 0; k < N; k++) f.palo(q(k), q(k + 1), 0.07, CR, 7); });
		for (const s of [-1, 1]) f.en(s * 1.75, 3.86, -0.5, 0, 0, -s * 0.42, () => { f.tela(T.teja, 20, () => f.torno([[0.62, 0], [0.4, 0.55], [0.06, 1.02], [0, 1.05]], ref.techo, 16, true, 1, 0.42)); f.en(0, 0.06, 0.13, 0, 0, 0, () => f.torno([[0.4, 0], [0.24, 0.42], [0, 0.74]], 0xffb9cb, 14, true, 1, 0.42)); });
		puerta(f, 0, 0.24, ref); for (const x of [-1.95, 1.95]) ventana(f, x, 1.55, ref, 0.95);
		// La huella del letrero.
		f.tela(T.madera, 32, () => f.cojin(0, 3.12, 0.2, 2.9, 0.62, 0.12, CR, 0.05, 2)); letrero(f, 'REFUGIO', 0.0, 2.97, 0.28, 0.058, 0xef3f6b);
		f.en(0, 3.72, 0.16, 0, 0, 0, () => { f.bola(0, -0.04, 0, 0.13, 0xef3f6b, 0.85, 0.4, 12); for (const [x, y] of [[-0.16, 0.08], [-0.06, 0.17], [0.06, 0.17], [0.16, 0.08]]) f.bola(x, y, 0, 0.055, 0xef3f6b, 1.2, 0.5, 9); });
		f.tela(T.adoquin, 32, () => f.caja(0, 0.07, 0.42, 1.5, 0.14, 0.6, 0xe9e2f2, 0.015));
		// Platitos al lado de la puerta.
		for (const [x, c] of [[0.85, 0x57a8f0], [1.12, 0xffb52e]] as const) f.en(x, 0, 0.75, 0, 0, 0, () => { f.torno([[0.12, 0], [0.09, 0.07], [0.075, 0.07], [0.06, 0.03], [0, 0.03]], c, 14); f.torno([[0.07, 0.05], [0, 0.052]], c === 0x57a8f0 ? 0x9fe4f5 : 0x9a5a34, 12, false); });
	});
	// El corral, con sus juguetes. Los animales van aparte, porque se mueven.
	f.tela(T.madera, 32, () => { const x0 = -7.2, x1 = -2.95, z0 = -2.4, z1 = 1.6, palos = (ax: number, az: number, bx: number, bz: number) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 0.24), g = -Math.atan2(bz - az, bx - ax); f.en(ax, 0, az, 0, g, 0, () => { for (const y of [0.18, 0.4]) f.caja(l / 2, y, 0, l, 0.06, 0.035, CR, 0.008); for (let k = 0; k <= n; k++) f.caja((k / n) * l, 0.29, 0.02, 0.1, k % 5 ? 0.54 : 0.66, 0.045, k % 5 ? CR : 0xffb9cb, 0.02); }); }; palos(x0, z1, x1, z1); palos(x0, z0, x0, z1); palos(x1, z0, x1, z1); });
	f.en(-3.7, 0, -1.7, 0, -0.35, 0, () => { f.tela(T.tablon, 32, () => { f.tabla(0, 0.35, 0, 0.9, 0.7, 0.8, 0xff9f86); }); f.luce(0, () => f.en(0, 0.3, 0.405, 0, 0, 0, () => { f.tabla(0, 0, 0, 0.42, 0.36, 0.01, OS); f.en(0, 0.18, 0, Math.PI / 2, 0, 0, () => f.torno([[0.21, -0.005], [0, 0.006]], OS, 16, false)); })); f.tela(T.zinc, 24, () => { for (const s of [-1, 1]) f.en(s * 0.3, 0.86, 0, 0, 0, -s * 0.62, () => f.tabla(0, 0, 0, 0.78, 0.05, 1.05, 0x57a8f0)); }); });
	f.bola(-5.7, 0.13, 0.9, 0.13, 0xef3f6b, 1, 1, 14); f.torno([[0, 0]], CR, 3); f.en(-6.5, 0, -1.6, 0, 0, 0, () => f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 0.6, 0], 0.07, 0xe8c79a, 10); f.cojin(0, 0.62, 0, 0.5, 0.07, 0.44, 0xa57be8, 0.03, 2); f.cojin(0, 0.03, 0, 0.55, 0.06, 0.5, 0xa57be8, 0.025, 2); }));
	// Buzón de ayuda del refugio.
	f.en(-7.0, 0, 2.5, 0, 0.2, 0, () => { f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 0.95, 0], 0.045, MA, 8); f.caja(0, 1.0, 0.04, 0.72, 0.5, 0.05, CR, 0.02); }); f.bola(0, 0.97, 0.08, 0.075, 0xef3f6b, 0.85, 0.35, 10); for (const [x, y] of [[-0.1, 1.05], [-0.035, 1.1], [0.035, 1.1], [0.1, 1.05]]) f.bola(x, y, 0.08, 0.032, 0xef3f6b, 1.2, 0.5, 7); });
	// ── Mirador ──
	f.en(5.6, a.y, -2.75, 0, 0, 0, () => { f.tela(T.tablas, 32, () => f.caja(0, 0.03, 0.05, 3.5, 0.06, 1.9, 0xdba869, 0.015)); });
	f.en(TELESCOPIO.x, a.y + 0.06, TELESCOPIO.z, 0, 0, 0, () => { f.tela(T.metal, 32, () => { f.torno([[0.2, 0], [0.18, 0.05], [0.05, 0.1], [0.045, 0.72]], 0x283a86, 14); f.en(0, 0.86, 0, 0.12, 0, 0, () => f.en(0, 0, 0, Math.PI / 2, 0, 0, () => { f.torno([[0, -0.42], [0.06, -0.42], [0.07, -0.2], [0.1, -0.18], [0.1, 0.24], [0.135, 0.26], [0.135, 0.44], [0.11, 0.44], [0.1, 0.4], [0, 0.4]], [OS, 0x57a8f0, DO, 0x57a8f0, DO, 0x57a8f0, OS, OS, OS], 18); })); f.bola(0, 0.76, 0, 0.07, DO, 1, 1, 10); }); });
	// ── Campamento de Simón ──
	f.en(5.6, a.y, -8.1, 0, 0, 0, () => {
		for (const s of [-1, 1]) f.tela(T.rayas, 14, () => f.en(s * 0.62, 0.68, 0, 0, 0, s * 0.84, () => f.tabla(0, 0, 0, 0.05, 1.9, 2.0, 0xffb52e)));
		f.tela(T.tejido, 32, () => { const i = f.v.length / 16; for (const [x, y] of [[-1.2, 0], [1.2, 0], [0, 1.32]]) f.vert(x, y, 0.94, 0, 0, 1, 0xef7b45); f.i.push(i, i + 1, i + 2); const j = f.v.length / 16; for (const [x, y] of [[-0.42, 0], [0.42, 0], [0, 1.05]]) f.vert(x, y, 0.955, 0, 0, 1, 0x5c2f4a); f.i.push(j, j + 1, j + 2); });
		for (const s of [-1, 1]) f.palo([s * 1.25, 0, 1.0], [0, 1.4, 1.0], 0.03, CR, 7); f.palo([0, 1.36, 1.05], [0, 1.36, -1.0], 0.03, CR, 7); f.bola(0, 1.44, 1.02, 0.06, DO, 1, 1, 8); f.cojin(0.95, 0.12, 1.45, 0.45, 0.24, 0.3, 0x3f9d57, 0.1, 3); f.cojin(0.95, 0.28, 1.45, 0.42, 0.12, 0.13, 0x57a8f0, 0.055, 2);
	});
	f.en(FOGATA.x, a.y, FOGATA.z, 0, 0, 0, () => { for (let k = 0; k < 9; k++) { const g = (k / 9) * 6.283; roca(f, Math.cos(g) * 0.36, 0.05, Math.sin(g) * 0.36, 0.11, k); } f.tela(T.madera, 32, () => { for (let k = 0; k < 5; k++) { const g = (k / 5) * 6.283; f.palo([Math.cos(g) * 0.26, 0.04, Math.sin(g) * 0.26], [Math.cos(g + 2.6) * 0.05, 0.3, Math.sin(g + 2.6) * 0.05], 0.04, 0x7d4c33, 7); } }); f.luce(0.95, () => { for (const [r, h, c] of [[0.17, 0.52, 0xff8a3c], [0.11, 0.38, 0xffc23c], [0.055, 0.24, 0xfff2b0]] as const) f.torno([[0.02, 0.06], [r, 0.16], [r * 0.6, h * 0.6], [0, h]], c, 10); }); });
	for (const [x, z, g] of TRONCOS) tronco(f, x, z, g, a.y);
	{ const n = 16, q = (k: number) => [4.4 + (k / n) * 4.4, a.y + 1.95 - Math.sin((k / n) * Math.PI) * 0.4, -6.75]; f.tela(T.madera, 32, () => { for (const x of [4.4, 8.8]) f.palo([x, a.y, -6.75], [x, a.y + 2, -6.75], 0.05, MA, 8); }); for (let k = 0; k < n; k++) { const u = q(k), v = q(k + 1); f.palo(u, v, 0.01, OS, 4); f.luce(0.8, () => f.bola((u[0] + v[0]) / 2, (u[1] + v[1]) / 2 - 0.06, -6.75, 0.05, [0xffe08a, 0xffb87a, 0xfff2c4][k % 3], 1.1, 1, 7)); } }
	// ── Radio Marea: una mesa con antena al lado del muelle ──
	f.en(-10.8, 0, 9.9, 0, 0, 0, () => {
		f.tela(T.listones, 32, () => f.caja(0, 0.36, 0, 2.4, 0.72, 0.75, 0x57a8f0, 0.03)); f.tela(T.madera, 32, () => { f.cojin(0, 0.75, 0, 2.6, 0.08, 0.9, CR, 0.03, 2); for (const s of [-1, 1]) f.palo([s * 1.2, 0, -0.42], [s * 1.2, 2.15, -0.42], 0.05, CR, 8); });
		f.tela(T.rayas, 12, () => f.en(0, 2.1, 0.12, 0.2, 0, 0, () => f.tabla(0, 0, 0, 2.7, 0.05, 1.35, 0xef3f6b))); f.tela(T.madera, 32, () => f.cojin(0, 2.52, 0.1, 2.3, 0.55, 0.11, CR, 0.05, 2)); letrero(f, 'RADIO', 0, 2.36, 0.17, 0.066, 0x2c62c9);
		f.cojin(-0.55, 0.94, 0, 0.62, 0.32, 0.3, 0xffb52e, 0.05, 2); for (const s of [-1, 1]) f.en(-0.55 + s * 0.17, 0.94, 0.155, Math.PI / 2, 0, 0, () => f.torno([[0.1, 0], [0.075, 0.012], [0, -0.004]], OS, 14)); f.luce(0.5, () => f.tabla(-0.55, 1.04, 0.155, 0.16, 0.06, 0.01, 0x9ff0d8)); f.palo([-0.32, 1.08, 0], [-0.1, 1.55, 0], 0.01, ME, 5); f.palo([0.35, 0.78, 0.1], [0.45, 1.05, 0.2], 0.014, OS, 6); f.bola(0.46, 1.09, 0.22, 0.055, 0xef3f6b, 1.1, 1, 10); for (let k = 0; k < 4; k++) f.en(0.9, 0.8 + k * 0.022, -0.05, 0, k * 0.4, 0, () => f.cojin(0, 0, 0, 0.3, 0.018, 0.3, [0xef3f6b, 0x35c3b8, 0xffd98a, 0xa57be8][k], 0.006, 1));
		// La antena.
		f.en(1.75, 0, -0.35, 0, 0, 0, () => { for (const [x, z] of [[-0.3, -0.2], [0.3, -0.2], [0, 0.3]]) f.palo([x, 0, z], [0, 3.6, 0], 0.03, 0xef3f6b, 6); for (let k = 1; k < 5; k++) { const y = k * 0.7, w = 0.3 * (1 - y / 3.6); f.palo([-w, y, -w * 0.66], [w, y, -w * 0.66], 0.016, CR, 5); f.palo([w, y, -w * 0.66], [0, y, w], 0.016, CR, 5); f.palo([0, y, w], [-w, y, -w * 0.66], 0.016, CR, 5); } f.luce(0.9, () => f.bola(0, 3.66, 0, 0.08, 0xff5a5a, 1, 1, 10)); });
	});
	// ── Muelle ──
	f.tela(T.tablas, 24, () => { f.en((MUELLE3.x0 + MUELLE3.x1) / 2, 0.06, 16.3, 0, Math.PI / 2, 0, () => f.tabla(0, 0, 0, 7.6, 0.12, 1.5, 0xdba869)); f.tabla(-2.35, 0.061, 19.25, 5.9, 0.12, 1.5, 0xe0b377); });
	f.tela(T.madera, 24, () => { for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const z = 13 + k * 1.72, x = -6.05 + s * 0.75; if (s > 0 && k === 4) continue; f.palo([x, -1.3, z], [x, 0.6, z], 0.08, 0x8a5233, 8); f.bola(x, 0.62, z, 0.09, CR, 0.5, 1, 8); } for (let k = 0; k < 4; k++) f.palo([-4.4 + k * 1.63, -1.3, 20], [-4.4 + k * 1.63, 0.6, 20], 0.08, 0x8a5233, 8); });
	for (const [x, z, c] of [[-6.95, 14.4, 0xef3f6b], [-6.95, 17.4, 0xffb52e]] as const) f.en(x, 0.2, z, 0, 0, Math.PI / 2, () => { const p: [number, number][] = []; for (let k = 0; k <= 8; k++) { const q = (k / 8) * 6.283; p.push([0.17 + Math.cos(q) * 0.055, Math.sin(q) * 0.055]); } f.torno(p, c, 16); });
	// Boyas de colores, allá afuera.
	for (const [x, z, c] of [[-13, 21, 0xef3f6b], [8, 22.5, 0xffb52e], [14, 19, 0x35c3b8]] as const) f.en(x, -0.62, z, 0.1, 0, 0.08, () => { f.torno([[0, -0.1], [0.3, -0.05], [0.34, 0.12], [0.2, 0.2], [0.08, 0.6], [0, 0.62]], c, 14); f.luce(0.8, () => f.bola(0, 0.68, 0, 0.07, 0xfff2b0, 1, 1, 8)); });
	// La islita, con su única palma.
	f.en(12, -0.62, 31, 0, 0, 0, () => { f.tela(T.arena, 24, () => f.bola(0, -0.35, 0, 2.6, 0xffe0a6, 0.32, 1, 24, -0.2)); f.tela(T.grama, 24, () => f.bola(0.2, -0.1, -0.2, 1.4, 0x86cf5b, 0.45, 1, 18, 0)); for (let k = 0; k < 7; k++) roca(f, Math.cos(k * 0.9) * 2.4, 0.0, Math.sin(k * 0.9) * 2.4, 0.24 + (k % 3) * 0.08, k); }); palma(f, 12.3, 30.8, 3.2, 1.1, -0.2);
	// ── Monte ──
	for (const [x, z, h, y] of [[-14.6, 3.0, 2.7, 0], [10.6, -8.2, 2.9, a.y], [4.4, -11, 3.2, a.y], [8.4, -11.4, 3.6, a.y], [12, -12, 3.2, a.y], [15.2, -8.4, 3.0, a.y], [15.3, -4.4, 2.6, a.y], [-15.4, -2, 3.2, 0], [-6.6, -5, 3.3, 0], [-4.2, -6.4, 3.8, 0], [2.9, -6.8, 3.4, 0], [-13, -7.6, 3.8, 0], [-9.6, -8, 3.5, 0], [-1, -9.4, 4, 0], [15.6, 4.4, 2.8, 0], [15.4, 9.2, 3.0, 0], [18, 1, 3.4, 0], [18.6, 7, 3.6, 0], [-18, 2, 3.4, 0], [-18.4, 9.4, 3.4, 0]] as const) pino(f, x, z, h, y, Math.round(x * 3 + z) & 3);
	guayacan(f, 5.4, 9.4, 2.6, 0xffcf3c); guayacan(f, -1.6, 9.6, 2.4, 0xff9dc4); guayacan(f, -13.6, 11.9, 2.6, 0xffcf3c); guayacan(f, 10.9, 8.6, 2.5, 0xff9dc4); palma(f, -16.6, 11.6, 3.2, 1.2); palma(f, 16.6, 12, 3.4, 3.2);
	f.tela(T.grama, 6, () => { for (const [x, z, r, c] of [[-26, -30, 15, 0x5fae5b], [-4, -34, 18, 0x4f9e63], [20, -30, 17, 0x67b75d], [40, -22, 14, 0x4f9e63], [-46, -18, 13, 0x67b75d]]) f.bola(x, -2, z, r, c, 0.75, 0.7, 22, 0); for (const [x, z, r] of [[-34, 76, 10], [18, 84, 12], [38, 70, 7]]) f.bola(x, -1.2, z, r, 0x57a86a, 0.42, 0.6, 18, 0); });
	for (let k = 0; k < 30; k++) { const x = -36 + ((k * 13.7) % 72), z = -14 - ((k * 7.3) % 13); pino(f, x, z, 3 + (k % 4) * 0.7, x > 3 && x < 24 && z > -18 ? a.y : 0, k & 3); }
	for (const [x, z, r, c, fl] of [[-3.2, 3.6, 0.4, HO, 0xff7fa4], [3.2, 0.2, 0.45, HO2, 0xffd98a], [6.2, 0.0, 0.5, HO, 0xa57be8], [11.3, 0.4, 0.42, 0x5fb457, 0xff7fa4], [11.2, 5.2, 0.4, HO2, 0xffd98a], [-14.9, 8.4, 0.5, HO, 0xef3f6b], [2.6, 12.1, 0.42, HO, 0xfff6e6], [8.6, 11.6, 0.5, 0x5fb457, 0xef3f6b], [-3.2, 12.1, 0.42, HO2, 0xa57be8]]) arbusto(f, x, z, r, c, fl);
	for (let k = 0; k < 120; k++) { const x = -15.8 + ((k * 5.37) % 27.4), z = 2.4 + ((k * 2.11) % 10.4); if (Math.abs(z - 5) < 1.3 || Math.abs(x + 6.1) < 1 || (Math.abs(x) < 0.9 && z < 5) || (x < -9 && z > 8.8 && z < 11.6)) continue; if (k % 3) { for (const g of [0, 2, 4]) f.en(x, 0, z, -1.05, g + k, 0, () => f.hoja(0.18, 0.06, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); } else { f.palo([x, 0, z], [x, 0.17, z], 0.009, HO, 4); f.bola(x, 0.19, z, 0.045, [0xfff6e6, 0xffd98a, 0xff9db8, 0xc9a8ff][k % 4], 0.7, 1, 7); f.bola(x, 0.21, z, 0.02, DO, 1, 1, 5); } }
	for (let k = 0; k < 34; k++) { const x = 4 + ((k * 3.19) % 8), z = -9.2 + ((k * 1.71) % 7); if (Math.hypot(x - 6.4, z + 5.9) < 1.7 || z > -3.9) continue; for (const g of [0, 2, 4]) f.en(x, a.y, z, -1.05, g + k, 0, () => f.hoja(0.18, 0.06, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); if (k % 4 === 0) f.bola(x + 0.12, a.y + 0.14, z, 0.045, 0xfff6e6, 0.7, 1, 7); }
	banca(f, 0.2, 11.6, 0, 0x35c3b8); banca(f, -13.0, 4.0, Math.PI, 0xff7fa4); banca(f, 9.4, 5.9, Math.PI, 0xffb52e); f.en(0, a.y + 0.06, 0, 0, 0, 0, () => banca(f, 4.7, -2.75, 0, 0xef7b45));
	for (const [x, z] of FAROLES3) farol(f, x, z);
	// Letrero de las casas.
	f.en(3.35, 0, 1.6, 0, -0.25, 0, () => { f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 1.28, 0], 0.04, MA, 7); f.caja(0.02, 0.98, 0.05, 0.66, 0.52, 0.05, CR, 0.02); }); f.tabla(0.02, 0.9, 0.083, 0.26, 0.2, 0.02, 0xffb52e); f.tabla(0.02, 0.87, 0.096, 0.08, 0.13, 0.01, 0x148a94); for (let k = 0; k < 4; k++) f.tabla(0.02, 1.02 + k * 0.035, 0.083, 0.34 - k * 0.09, 0.036, 0.02, 0xef3f6b); });
	arco(f, -15.6, 5.4, 'CENTRO', 0xef3f6b);
	return f;
}
const ME = 0xc9d3dc;
/** La cabaña: troncos, techo hasta el piso y chimenea. Tintas 1, 2 y 3, como todas las casas. */
export function cabana(): Forma {
	const f = new Forma(), t: Traje = { pared: P(1), techo: P(2), puerta: P(3), borde: CR, persiana: P(3) }, b = 0.28, W = 5.2, H = 4.3, D = 4.4;
	f.tela(T.adoquin, 32, () => f.caja(0, b / 2, -D / 2, W + 0.1, b, D + 0.1, 0xcfc4d6, 0.02));
	// Frente en triángulo, de tablas.
	f.tela(T.tablon, 32, () => { for (const [z, n] of [[0, 1], [-D, -1]]) { const i = f.v.length / 16; for (const [x, y] of [[-W / 2, b], [W / 2, b], [W / 2 - 0.35, b + 1.1], [0, b + H - 0.1], [-W / 2 + 0.35, b + 1.1]]) f.vert(x, y, z, 0, 0, n, t.pared); for (let k = 1; k < 4; k++) f.i.push(...(n > 0 ? [i, i + k, i + k + 1] : [i, i + k + 1, i + k])); } for (const s of [-1, 1]) f.tabla(s * (W / 2 - 0.12), b + 0.5, -D / 2, 0.2, 1.0, D, t.pared); });
	// Los dos lados del techo.
	const L = Math.hypot(W / 2 + 0.35, H - 0.45), g = Math.atan2(H - 0.45, W / 2 + 0.35); for (const s of [-1, 1]) f.en(s * (W / 4 + 0.16), b + 0.5 + (H - 0.45) / 2 + 0.06, -D / 2 + 0.2, 0, 0, -s * g, () => { f.tela(T.teja, 24, () => f.tabla(0, 0, 0, L, 0.12, D + 1.5, t.techo)); f.tela(T.madera, 32, () => f.tabla(0, -0.02, (D + 1.5) / 2 + 0.02, L + 0.06, 0.2, 0.08, CR)); });
	f.tela(T.madera, 32, () => f.palo([0, b + H + 0.1, 0.98], [0, b + H + 0.1, -D - 0.6], 0.09, t.techo, 9));
	// Ventanal del altillo, balcón y corazón.
	f.luce(0.5, () => { const i = f.v.length / 16; for (const [x, y] of [[-0.95, b + 2.35], [0.95, b + 2.35], [0, b + 3.65]]) f.vert(x, y, 0.03, 0, 0, 1, P(7)); f.i.push(i, i + 1, i + 2); }); f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.palo([s * 1.05, b + 2.3, 0.05], [0, b + 3.75, 0.05], 0.05, CR, 7); f.palo([0, b + 2.3, 0.05], [0, b + 3.7, 0.05], 0.03, CR, 6); f.caja(0, b + 2.2, 0.3, 2.9, 0.1, 0.75, MA, 0.015); for (let k = 0; k <= 10; k++) f.caja(-1.38 + k * 0.276, b + 2.46, 0.64, 0.07, 0.46, 0.05, CR, 0.015); f.caja(0, b + 2.72, 0.64, 2.9, 0.07, 0.08, CR, 0.012); });
	for (let k = 0; k < 12; k++) { f.bola(-1.3 + k * 0.236, b + 2.32, 0.76, 0.1, k % 2 ? HO : HO2, 0.8, 1, 8); if (k % 2) f.bola(-1.3 + k * 0.236, b + 2.38, 0.83, 0.05, [0xff7fa4, 0xffd98a, 0xef3f6b][k % 3], 0.8, 1, 7); }
	puerta(f, 0, b, t); for (const x of [-1.4, 1.4]) ventana(f, x, b + 1.15, t, 0.66);
	// Entrada de tablas con leña.
	f.tela(T.tablas, 32, () => f.caja(0, b - 0.06, 0.66, W * 0.86, 0.12, 1.3, MA, 0.012)); f.tela(T.adoquin, 32, () => f.caja(0, 0.09, 1.48, 1.3, 0.18, 0.34, 0xe9e2f2, 0.015));
	for (let r = 0; r < 3; r++) for (let k = 0; k < 4 - r; k++) f.en(1.55 + k * 0.2 + r * 0.1, b + 0.1 + r * 0.17, 0.75, Math.PI / 2, 0, 0, () => { f.tela(T.madera, 32, () => f.torno([[0.095, -0.24], [0.095, 0.24]], 0x8a5233, 9)); f.torno([[0.095, 0.24], [0, 0.245]], 0xf0d3a4, 9, false); });
	f.luce(0.8, () => f.bola(-0.8, b + 1.75, 0.16, 0.08, 0xffe08a, 1.2, 1, 9)); f.palo([-0.8, b + 1.95, 0.02], [-0.8, b + 1.86, 0.16], 0.014, OS, 5);
	f.tela(T.ladrillo, 32, () => f.caja(1.5, b + 3.1, -2.6, 0.62, 2.6, 0.62, 0xc98a78, 0.02)); f.tela(T.adoquin, 32, () => f.caja(1.5, b + 4.45, -2.6, 0.76, 0.16, 0.76, 0xe9e2f2, 0.02));
	return f;
}
/** El bote de vivir: su frente mira al brazo del muelle. */
export function boteCasa(): Forma {
	const f = new Forma(), t: Traje = { pared: P(1), techo: P(2), puerta: P(3), borde: CR, persiana: P(3) };
	// Casco.
	f.tela(T.tablon, 32, () => { f.cojin(0, 0.1, -1.95, 5.1, 0.9, 3.7, t.techo, 0.35, 4); }); f.tela(T.madera, 32, () => { f.cojin(0, 0.56, -1.95, 5.3, 0.12, 3.9, CR, 0.055, 2); }); f.tela(T.tablas, 32, () => f.tabla(0, 0.63, -1.95, 5.1, 0.02, 3.7, 0xdba869));
	// Cabina.
	f.tela(T.tablon, 32, () => f.tabla(-0.45, 1.6, -2.1, 3.7, 1.95, 2.7, t.pared)); f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.caja(-0.45 + s * 1.82, 1.6, -0.74, 0.14, 1.95, 0.08, CR, 0.012); f.cojin(-0.45, 2.62, -2.0, 4.2, 0.14, 3.4, t.techo, 0.06, 2); f.cojin(-0.45, 2.7, -2.0, 3.9, 0.08, 3.1, CR, 0.03, 2); });
	f.en(-0.45, 0.35, -0.76, 0, 0, 0, () => { puerta(f, 0, 0.28, t); }); for (const x of [-1.25, 1.25]) f.en(-0.45 + x, 1.72, -0.73, Math.PI / 2, 0, 0, () => { f.torno([[0.26, 0], [0.34, 0.03], [0.26, 0.06]], CR, 20); f.luce(0.5, () => f.torno([[0.27, 0.012], [0, 0.014]], P(7), 20, false)); });
	// Barandas, salvavidas, matas en el techo, banderines y una sombrilla.
	f.tela(T.madera, 32, () => { for (const [x0, x1] of [[-2.45, -1.05], [0.2, 2.45]]) { for (let k = 0; k <= 3; k++) f.palo([x0 + ((x1 - x0) * k) / 3, 0.6, -0.18], [x0 + ((x1 - x0) * k) / 3, 1.08, -0.18], 0.03, CR, 7); f.palo([x0, 1.08, -0.18], [x1, 1.08, -0.18], 0.035, CR, 7); } f.palo([2.45, 1.08, -0.18], [2.45, 1.08, -3.6], 0.035, CR, 7); for (let k = 1; k < 4; k++) f.palo([2.45, 0.6, -0.18 - k * 1.1], [2.45, 1.08, -0.18 - k * 1.1], 0.03, CR, 7); });
	f.en(1.2, 0.86, -0.12, Math.PI / 2, 0, 0, () => { const p: [number, number][] = []; for (let k = 0; k <= 8; k++) { const q = (k / 8) * 6.283; p.push([0.2 + Math.cos(q) * 0.06, Math.sin(q) * 0.06]); } f.torno(p, 0xef3f6b, 18); });
	f.tela(T.grama, 32, () => { for (let k = 0; k < 6; k++) f.bola(-2.0 + k * 0.42, 2.92, -0.75, 0.24, [HO, HO2, 0x5fb457][k % 3], 0.9, 1, 9); }); f.tela(T.madera, 32, () => f.caja(-0.95, 2.8, -0.75, 2.6, 0.18, 0.4, MA, 0.02)); for (let k = 0; k < 8; k++) f.bola(-2.0 + k * 0.3, 3.08 + (k % 2) * 0.05, -0.58, 0.055, [0xff7fa4, 0xffd98a, 0xfff6e6][k % 3], 0.9, 1, 7);
	f.en(1.95, 0.62, -1.6, 0, 0, 0.06, () => { f.palo([0, 0, 0], [0, 1.95, 0], 0.03, CR, 8); for (let k = 0; k < 8; k++) f.torno([[0.85, 1.72], [0.5, 1.93], [0, 2.04]], k % 2 ? 0xffd98a : 0xff7fa4, 3, true, 1, 1, k / 8, 1 / 8); });
	f.palo([-2.2, 2.7, -3.2], [-2.2, 4.1, -3.2], 0.035, CR, 8); { const i = f.v.length / 16; for (const s of [1, -1]) { const j = f.v.length / 16; for (const [x, y] of [[-2.17, 4.05], [-2.17, 3.65], [-1.55, 3.85]]) f.vert(x, y, -3.2 + s * 0.004, 0, 0, s, 0xef3f6b); f.i.push(...(s > 0 ? [j, j + 1, j + 2] : [j, j + 2, j + 1])); } void i; }
	return f;
}
/** Una boya de la vuelta. */
export function boya(): Forma { const f = new Forma(); f.torno([[0, -0.14], [0.34, -0.08], [0.4, 0.1], [0.26, 0.2], [0.1, 0.62], [0, 0.64]], 0xef3f6b, 16); f.torno([[0.32, 0.165], [0.27, 0.22], [0.225, 0.3]], CR, 16); f.luce(0.9, () => f.bola(0, 0.72, 0, 0.09, DO, 1, 1, 10)); f.en(0, 1.25, 0, 0, 0, 0, () => { f.luce(0.6, () => { for (const s of [0, Math.PI / 2]) f.en(0, 0, 0, 0, s, 0, () => f.cojin(0, 0, 0, 0.34, 0.34, 0.06, DO, 0.028, 2)); }); }); return f; }
/** La boya grande que lleva al otro muelle: un arco con flechas. */
export function boyaGrande(): Forma { const f = new Forma(); f.torno([[0, -0.3], [0.8, -0.2], [0.9, 0.12], [0.6, 0.3], [0.2, 0.36]], 0x35c3b8, 20); f.torno([[0.72, 0.22], [0.62, 0.3], [0.5, 0.33]], CR, 20); f.palo([0, 0.3, 0], [0, 2.3, 0], 0.07, CR, 9); f.tela(T.madera, 32, () => { for (const s of [0, 1]) f.en(0, 1.85 - s * 0.5, 0, 0, s * Math.PI + 0.2, 0, () => { f.caja(0.2, 0, 0, 1.1, 0.34, 0.07, s ? 0xffb52e : 0xef3f6b, 0.03); f.en(0.76, 0, 0, 0, 0, Math.PI / 4, () => f.caja(0, 0, 0, 0.24, 0.24, 0.068, s ? 0xffb52e : 0xef3f6b, 0.02)); }); }); f.luce(0.9, () => f.bola(0, 2.42, 0, 0.13, 0xfff2b0, 1, 1, 12)); return f; }
