// El pueblito de los amigos: una plaza con su árbol grande y ocho lotes alrededor. Las casas van aparte, cada una con
// los colores de quien vive ahí; los lotes sin nadie llevan su cerquita y un letrero.
import { arbusto, arco, banca, casita, farol, palma, type Traje } from './barrio';
import { guayacan } from './cerro';
import { Forma, type Color } from './forma';
import { T } from './losas';
import { ARBOL4, BANCAS4, FAROLES4, LOTES4, MESA4 } from './plano4';

const CR = 0xfff6e6, MA = 0xb97a45, HO = 0x3f9d57, HO2 = 0x86cf5b;
const COL = [0xef3f6b, 0xffb52e, 0x35c3b8, 0x8a5fd0, 0xff8a5c, 0x57a8f0];
export function pueblito(): Forma {
	const f = new Forma();
	const losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	const disco = (x: number, z: number, r: number, y: number, c: Color, n = 44) => f.en(x, 0, z, 0, 0, 0, () => f.torno([[r, y], [0, y + 0.002]], c, n, false));
	f.tela(T.grama, 16, () => losa(-60, -46, 60, 60, -0.014, 0x8fd46a));
	// ── Caminos: una vuelta que pasa por todas las puertas y cuatro que llegan al árbol ──
	f.tela(T.espiga, 24, () => { losa(-18.4, 1.7, 18.4, 4.3, 0, 0xe7a184); losa(-18.4, 4.3, -15.8, 20.6, 0, 0xe7a184); losa(15.8, 4.3, 18.4, 20.6, 0, 0xe7a184); });
	f.tela(T.adoquin, 32, () => { losa(-0.95, 4.3, 0.95, 24, 0.004, 0xf3dcc0); losa(-15.8, 10.5, 15.8, 12.3, 0.003, 0xf3dcc0); disco(ARBOL4.x, ARBOL4.z, 4.2, 0.008, 0xf3dcc0); });
	f.en(ARBOL4.x, 0, ARBOL4.z, 0, 0, 0, () => f.torno([[4.36, 0], [4.32, 0.04], [4.2, 0.04]], CR, 44, false));
	for (const [x, z, w, d] of [[0, 1.66, 36.8, 0.09], [-18.44, 12.45, 0.09, 16.3], [18.44, 12.45, 0.09, 16.3]]) f.caja(x, 0.02, z, w, 0.07, d, CR, 0.012);
	// Un caminito hasta cada puerta.
	f.tela(T.adoquin, 32, () => { for (const [x, z, g] of LOTES4) f.en(x, 0, z, 0, g, 0, () => f.tabla(0, 0.006, 1.35, 1.35, 0.012, 1.3, 0xf3dcc0)); });
	// ── El árbol grande, con farolitos ──
	f.suelto([[ARBOL4.x, 0, ARBOL4.z, ARBOL4.x, 2.4, ARBOL4.z, 0.5], [ARBOL4.x, 3.4, ARBOL4.z, ARBOL4.x, 4.6, ARBOL4.z, 2.2]], () => f.en(ARBOL4.x, 0, ARBOL4.z, 0, 0, 0, () => {
		f.tela(T.adoquin, 32, () => { f.torno([[1.0, 0], [1.0, 0.34], [0.95, 0.38], [0.84, 0.38], [0.82, 0.24]], 0xf2e3f0, 26, false); }); f.tela(T.grama, 24, () => f.torno([[0.84, 0.3], [0, 0.36]], HO2, 20, false));
		f.tela(T.madera, 24, () => { f.palo([0, 0.2, 0], [0.08, 2.5, 0], 0.42, 0x8a5233, 14, 0.26); for (const [g, l, h] of [[0.4, 1.5, 3.7], [2.3, 1.6, 3.5], [4.2, 1.45, 3.8], [5.5, 1.3, 3.4]]) f.palo([0.05, 2.1, 0], [Math.sin(g) * l, h, Math.cos(g) * l], 0.19, 0x8a5233, 9, 0.1); });
		f.tela(T.grama, 20, () => { for (const [a, b, c, r, q] of [[0, 4.6, 0, 1.55, 0], [1.35, 4.0, 0.5, 1.2, 1], [-1.35, 4.1, 0.4, 1.25, 2], [0.2, 4.0, 1.4, 1.15, 1], [0.1, 4.1, -1.35, 1.2, 2], [0.7, 5.3, -0.2, 1.0, 2], [-0.8, 5.2, 0.2, 1.0, 1]]) f.bola(a, b, c, r, [0x4f9e63, 0x6cbb58, 0x86cf5b][q], 0.86, 1, 14, -0.7); });
		for (let k = 0; k < 14; k++) { const g = k * 2.4, r = 1.1 + (k % 4) * 0.33, y = 2.75 + (k % 3) * 0.22; f.palo([Math.cos(g) * r, y + 0.5, Math.sin(g) * r], [Math.cos(g) * r, y, Math.sin(g) * r], 0.01, MA, 4); f.luce(0.85, () => f.bola(Math.cos(g) * r, y - 0.07, Math.sin(g) * r, 0.085, [0xfff2b0, 0xffd98a, 0xffc2cf][k % 3], 1, 1, 9)); }
	}));
	// Banderines del árbol a los faroles.
	for (const [n, [x, z]] of FAROLES4.entries()) { const a = [Math.sign(x) * 1.6, 3.9, ARBOL4.z + Math.sign(z - ARBOL4.z) * 1.2], b = [x, 2.75, z], N = 15, q = (k: number): [number, number, number] => { const v = k / N; return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v - Math.sin(v * Math.PI) * 0.7, a[2] + (b[2] - a[2]) * v]; }, g = -Math.atan2(b[2] - a[2], b[0] - a[0]);
		for (let k = 0; k < N; k++) { f.palo(q(k), q(k + 1), 0.012, CR, 4); if (k) { const p = q(k); f.en(p[0], p[1], p[2], 0, g, 0, () => { const c = COL[(k + n) % COL.length]; for (const s of [1, -1]) { const j = f.v.length / 16; f.vert(-0.16, 0, 0, 0, 0, s, c); f.vert(0.16, 0, 0, 0, 0, s, c); f.vert(0, -0.34, 0, 0, 0, s, c); if (s > 0) f.i.push(j, j + 2, j + 1); else f.i.push(j, j + 1, j + 2); } }); } } }
	// ── La mesa larga para comer juntos, y un arenero ──
	f.en(MESA4.x, 0, MESA4.z, 0, 0, 0, () => { f.tela(T.madera, 32, () => { f.cojin(0, 0.62, 0, 2.1, 0.09, 0.86, 0xdba869, 0.03, 2); for (const s of [-1, 1]) { f.palo([s * 0.8, 0, -0.3], [s * 0.8, 0.6, 0.3], 0.05, MA, 7); f.palo([s * 0.8, 0, 0.3], [s * 0.8, 0.6, -0.3], 0.05, MA, 7); f.cojin(0, 0.34, s * 0.72, 2.1, 0.07, 0.26, [0xff7fa4, 0x35c3b8][(s + 1) / 2], 0.03, 2); for (const e of [-0.8, 0.8]) f.palo([e, 0, s * 0.72], [e, 0.32, s * 0.72], 0.04, MA, 6); } });
		f.torno([[0.24, 0.67], [0.3, 0.72], [0.27, 0.73], [0, 0.69]], 0x57a8f0, 16); for (const [x, z, c] of [[-0.1, 0.02, 0xef3f6b], [0.09, 0.07, 0xffb52e], [0.02, -0.1, HO2]] as const) f.bola(x, 0.78, z, 0.09, c, 0.95, 1, 9); for (const x of [-0.72, 0.72]) f.torno([[0.15, 0.665], [0.16, 0.68], [0, 0.68]], CR, 14, true, 1); });
	f.en(8.2, 0, 13.6, 0, 0, 0, () => { f.tela(T.madera, 32, () => f.torno([[1.05, 0], [1.05, 0.2], [0.9, 0.2], [0.9, 0.1]], 0xffcf5a, 8, false)); f.tela(T.arena, 24, () => f.torno([[0.92, 0.12], [0, 0.17]], 0xffe0a6, 16, false)); f.en(0.3, 0.14, 0.1, 0, 0.3, 0, () => { f.torno([[0.2, 0], [0.15, 0.24], [0, 0.25]], 0xf2cf8f, 10); f.torno([[0.05, 0.25], [0, 0.4]], 0xef3f6b, 8); }); f.en(-0.35, 0.14, 0.15, 0, 0, 0, () => { f.torno([[0.1, 0], [0.14, 0.2], [0.12, 0.2], [0, 0.05]], 0xef3f6b, 12); }); });
	for (const [k, [x, z, g]] of BANCAS4.entries()) banca(f, x, z, g, COL[k % COL.length]); for (const [x, z] of FAROLES4) farol(f, x, z);
	// ── Matas ──
	for (const [x, z, r, c, fl] of [[-8.65, -0.1, 0.5, HO, 0xff7fa4], [8.65, -0.1, 0.5, HO, 0xffd98a], [-8.7, -2.2, 0.75, 0x5fb457, 0], [8.7, -2.2, 0.75, 0x5fb457, 0], [-17.6, -0.6, 0.7, HO, 0xa57be8], [17.6, -0.6, 0.7, HO, 0xef3f6b], [-21.4, 14, 0.6, HO2, 0xffd98a], [21.4, 14, 0.6, HO2, 0xff7fa4], [-21.4, 5, 0.6, 0x5fb457, 0xef3f6b], [21.4, 5, 0.6, 0x5fb457, 0xffd98a]] as const) arbusto(f, x, z, r, c, fl);
	guayacan(f, -13.2, 21.8, 2.6, 0xffcf3c); guayacan(f, 13.2, 21.8, 2.6, 0xff9dc4); palma(f, -22.6, 23, 3.5, 0.8); palma(f, 22.6, 23, 3.4, 3.6); palma(f, -18.5, -3.4, 3.8, 1.8); palma(f, 18.5, -3.4, 3.7, 4.4); palma(f, 0, -4.6, 3.6, 0.4);
	for (let k = 0; k < 150; k++) { const x = -15.2 + ((k * 5.37) % 30.4), z = 4.9 + ((k * 2.11) % 17); if (Math.hypot(x, z - ARBOL4.z) < 4.8 || Math.abs(x) < 1.3 || Math.abs(z - 11.4) < 1.3 || Math.hypot(x - 8.2, z - 13.6) < 1.4 || (Math.abs(x - MESA4.x) < 1.4 && Math.abs(z - MESA4.z) < 1.2)) continue; if (k % 3) { for (const g of [0, 2, 4]) f.en(x, 0, z, -1.05, g + k, 0, () => f.hoja(0.17, 0.06, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); } else { f.palo([x, 0, z], [x, 0.16, z], 0.012, 0x5fb457, 5); f.bola(x, 0.19, z, 0.055, [0xff7fa4, 0xffd98a, 0xfff6e6, 0xa57be8][k % 4], 0.7, 1, 7); } }
	// ── De fondo ──
	for (const [x, z, w, h, a, b] of [[-9, -11, 4.6, 2.6, 0xffd98a, 0x148a94], [0, -12.5, 4.6, 2.9, 0xaddcff, 0xef3f6b], [9.5, -11, 4.6, 2.6, 0xffc2cf, 0x2c62c9], [21, -9.5, 4.6, 2.9, 0xd8c0ff, 0xffb52e], [-21, -9.5, 4.6, 2.9, 0xa8e6cf, 0xef7b45]] as const) f.en(0, 0, z, 0, 0, 0, () => { const t: Traje = { pared: a, techo: b, puerta: CR, borde: CR, persiana: b }; casita(f, x, w, h, t, false); });
	f.tela(T.grama, 6, () => { for (const [x, z, r, c] of [[-28, -32, 14, 0x5fae5b], [-6, -38, 17, 0x4f9e63], [18, -36, 16, 0x67b75d], [40, -26, 13, 0x4f9e63], [-48, -18, 13, 0x67b75d], [-46, 30, 13, 0x5fae5b], [46, 32, 14, 0x67b75d]]) f.bola(x, -2, z, r, c, 0.5, 0.7, 20, 0); });
	for (let k = 0; k < 34; k++) { const lado = k % 3, x = lado === 0 ? -34 + ((k * 13.7) % 68) : (lado === 1 ? -1 : 1) * (27.5 + ((k * 3.3) % 9)), z = lado === 0 ? -15 - ((k * 7.3) % 10) : -6 + ((k * 9.1) % 34), r = 1.1 + (k % 4) * 0.28; f.palo([x, 0, z], [x, r * 1.3, z], 0.16, 0x7d4c33, 7); f.tela(T.grama, 12, () => { f.bola(x, r * 1.7, z, r, [0x4f9e63, 0x6cbb58, 0x3f9d57][k % 3], 0.95, 1, 10); f.bola(x + r * 0.6, r * 1.35, z + 0.4, r * 0.62, [0x5fae5b, 0x86cf5b, 0x4f9e63][k % 3], 0.9, 1, 9); }); }
	arco(f, 0, 22.6, 'PUEBLITO', 0xef3f6b, true);
	return f;
}
/** Un lote sin nadie: cerquita, letrero y grama sin cortar. De frente a +Z, como las casas. */
export function loteLibre(): Forma {
	const f = new Forma(), n = 7, w = 2.8, d = 4.2;
	f.tela(T.madera, 32, () => { const est = (x: number, z: number) => { f.caja(x, 0.24, z, 0.1, 0.48, 0.05, CR, 0.012); f.caja(x, 0.5, z, 0.07, 0.07, 0.045, CR, 0.012); }; for (let k = 0; k <= n; k++) { const x = -w + (2 * w * k) / n; est(x, -d); if (Math.abs(x) > 1) est(x, -0.1); } for (let k = 1; k < 6; k++) for (const s of [-1, 1]) est(s * w, -0.1 - ((d - 0.1) * k) / 6); for (const y of [0.16, 0.36]) { f.caja(0, y, -d, 2 * w, 0.05, 0.03, CR, 0.008); for (const s of [-1, 1]) { f.caja(s * w, y, -d / 2 - 0.05, 0.03, 0.05, d - 0.1, CR, 0.008); f.caja(s * 2.0, y, -0.1, 1.6, 0.05, 0.03, CR, 0.008); } }
		f.palo([0, 0, -1.5], [0, 0.95, -1.5], 0.05, MA, 7); f.caja(0, 0.95, -1.44, 1.1, 0.62, 0.06, CR, 0.02); });
	// Una casita punteada en el letrero.
	f.tabla(0, 0.86, -1.4, 0.34, 0.24, 0.02, 0xaddcff); f.tabla(0, 1.03, -1.4, 0.46, 0.08, 0.02, 0xef3f6b); f.tabla(0, 1.1, -1.4, 0.28, 0.07, 0.02, 0xef3f6b); f.tabla(0, 0.82, -1.385, 0.09, 0.15, 0.02, 0xffb52e);
	for (let k = 0; k < 16; k++) { const x = -2.5 + ((k * 1.37) % 5), z = -0.6 - ((k * 0.83) % 3.3); for (const g of [0, 2, 4]) f.en(x, 0, z, -1.05, g + k, 0, () => f.hoja(0.24, 0.07, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); if (k % 3 === 0) f.bola(x, 0.2, z, 0.06, [0xff7fa4, 0xffd98a, 0xa57be8][k % 3], 0.7, 1, 7); }
	return f;
}
/** El letrero con flecha que lleva al pueblito desde la calle. Solo está cuando hay amigos conectados. */
export function letreroPueblito(): Forma {
	const f = new Forma(); f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 1.5, 0], 0.06, MA, 8); f.caja(0, 1.25, 0.06, 1.0, 0.55, 0.06, CR, 0.02); f.caja(-0.62, 1.25, 0.06, 0.3, 0.3, 0.06, CR, 0.02); });
	for (const [x, c] of [[-0.24, 0xef3f6b], [0.08, 0xffb52e], [0.36, 0x35c3b8]] as const) { f.tabla(x, 1.18, 0.1, 0.2, 0.17, 0.02, 0xaddcff); f.tabla(x, 1.3, 0.1, 0.27, 0.07, 0.02, c); f.tabla(x, 1.36, 0.1, 0.15, 0.06, 0.02, c); } f.bola(0, 1.56, 0, 0.09, 0xffcf5a, 1, 1, 10);
	return f;
}
