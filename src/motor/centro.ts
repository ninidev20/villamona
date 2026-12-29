// El centro: edificios de colores, el café con su terraza, el taller, un parque con laguna, el mercado y el vivero.
// Igual que la calle, es una sola malla quieta. El edificio donde se vive va aparte porque se pinta.
import { arbusto, arco, banca, farol, letrero, palma, puerta, ventana, type Traje } from './barrio';
import { Forma, P, type Color } from './forma';
import { T } from './losas';
import { entero } from './vehiculos';

const CR = 0xfff6e6, DO = 0xffcf5a, OS = 0x3a2c48, HO = 0x3f9d57, HO2 = 0x86cf5b, MA = 0xb97a45, ME = 0xc9d3dc;
export const CAFE = { x: -9.5, z: 0 };
/** Las mesas de la terraza: x, z. */
export const MESAS: [number, number][] = [[-11.9, 2.1], [-10.3, 2.65], [-8.7, 2.65], [-7.1, 2.1]];
export const LAGUNA = { x: 3.2, z: 12.4, r: 2.1 };
export const FAROLES2: [number, number][] = [[-4.6, 2.95], [4.6, 2.95], [-6.3, 11.4], [6.6, 12.2]];
export const CAJAS2: number[][] = [[-12.8, -5, -6.2, 0.62], [-3.4, -5, 3.4, 0.55], [6.4, -5, 12.6, 0.55], [-15.2, 9.2, -13.0, 10.9], [-12.4, 9.2, -10.2, 10.9], [-9.6, 9.2, -7.4, 10.9], [8.9, 8.9, 14.1, 11.75], [12.7, 0.55, 14.4, 1.7]];
export const REDONDOS2: number[][] = [...MESAS.map(([x, z]) => [x, z, 0.42]), [LAGUNA.x, LAGUNA.z, LAGUNA.r + 0.12], [-2.6, 12.6, 1.5], ...FAROLES2.map(([x, z]) => [x, z, 0.12]), [-5.4, 9.2, 0.3], [6.2, 9.4, 0.3], [-0.2, 15.6, 0.3], [-14.4, 14.6, 0.3], [14.2, 14.6, 0.3], [4.9, 1.7, 0.42], [-4.9, 1.7, 0.42], [14.9, 3.0, 0.12], [-3.75, 1.35, 0.14], [-14.9, 1.6, 0.6]];
export const LIMITE2 = { x0: -16.4, x1: 16, z0: 0.2, z1: 16.6 };
export const BANCAS2: [number, number, number][] = [[-5.1, 13.4, Math.PI / 2], [0.2, 10.0, 0], [3.2, 15.4, Math.PI], [7.2, 14.4, -Math.PI / 2]];
/** Lo alto que no deja pasar la cámara: x0, x1, z0, z1, alto. */
export const ALTOS2: number[][] = [[-12.9, -6.1, -5, 0.5, 5.4], [-3.5, 3.5, -5, 0.5, 9.6], [6.3, 12.7, -5, 0.5, 3.9], [8.8, 14.2, 8.8, 11.8, 2.6], [-15.3, -7.3, 9.0, 11.0, 2.3]];

/** Un edificio de techo plano. El frente da a +Z en z = 0. */
function edificio(f: Forma, cx: number, w: number, pisos: number, t: Traje, o: { D?: number; b?: number; toldos?: Color; desde?: number; balcon?: boolean; tejido?: number; /** De fondo: ventanas sencillas. */ lejos?: boolean } = {}) {
	const D = o.D ?? 4.4, b = o.b ?? 0.28, h = pisos * 2.15 + 0.3;
	f.en(cx, 0, 0, 0, 0, 0, () => {
		f.tela(T.adoquin, 32, () => f.caja(0, b / 2, -D / 2, w + 0.12, b, D + 0.12, 0xcfc4d6, 0.02));
		f.tela(o.tejido ?? T.ladrillo, 32, () => f.tabla(0, b + h / 2, -D / 2, w, h, D, t.pared));
		f.tela(T.madera, 32, () => {
			for (const s of [-1, 1]) f.caja(s * (w / 2 - 0.06), b + h / 2, 0.02, 0.2, h, 0.1, t.borde, 0.012);
			for (let k = 1; k < pisos; k++) f.caja(0, b + k * 2.15 + 0.08, 0.02, w, 0.11, 0.1, t.borde, 0.012);
			// Cornisa con dientes y el murito del techo.
			f.caja(0, b + h - 0.05, 0.08, w + 0.24, 0.17, 0.3, t.borde, 0.02); if (!o.lejos) for (let k = 0; k < Math.floor(w / 0.42); k++) f.tabla(-w / 2 + 0.24 + k * 0.42, b + h - 0.2, 0.1, 0.13, 0.13, 0.16, t.borde);
			for (const s of [-1, 1]) f.caja(s * w / 2, b + h + 0.12, -D / 2, 0.14, 0.34, D, t.techo, 0.02); f.caja(0, b + h + 0.12, -D, w, 0.34, 0.14, t.techo, 0.02); f.caja(0, b + h + 0.14, 0.02, w + 0.1, 0.36, 0.14, t.techo, 0.02);
		});
		f.tela(T.baldosa, 32, () => f.tabla(0, b + h + 0.01, -D / 2, w - 0.1, 0.03, D - 0.1, 0xe9d3c0));
		const n = Math.max(2, Math.round(w / 1.75)), paso = w / n;
		for (let p = o.desde ?? 1; p < pisos; p++) for (let k = 0; k < n; k++) {
			const x = -w / 2 + paso * (k + 0.5), y = b + p * 2.15 + 1.18; if (o.lejos) { f.luce(0.45, () => f.tabla(x, y, 0.03, 0.72, 0.95, 0.04, P(7))); f.tabla(x, y, 0.02, 0.88, 1.1, 0.04, t.borde); for (const s of [-1, 1]) f.tabla(x + s * 0.6, y, 0.03, 0.26, 1.04, 0.05, t.persiana); f.tabla(x, y, 0.055, 0.05, 0.95, 0.02, t.borde); continue; }
			ventana(f, x, y, t, 0.72, (p + k) % 3 === 0 && !o.balcon);
			if (o.toldos !== undefined && p === 1) f.tela(T.rayas, 12, () => f.en(x, y + 0.66, 0.26, 0.5, 0, 0, () => f.tabla(0, 0, 0, 1.06, 0.04, 0.56, o.toldos!)));
			if (o.balcon && k % 2 === (p % 2)) { f.tela(T.madera, 32, () => f.caja(x, y - 0.72, 0.4, 1.28, 0.08, 0.74, t.borde, 0.015)); for (let e = 0; e < 8; e++) f.palo([x - 0.6 + e * 0.171, y - 0.68, 0.74], [x - 0.6 + e * 0.171, y - 0.24, 0.74], 0.014, OS, 5); f.palo([x - 0.62, y - 0.24, 0.74], [x + 0.62, y - 0.24, 0.74], 0.022, OS, 6); for (const s of [-1, 1]) f.palo([x + s * 0.62, y - 0.24, 0.1], [x + s * 0.62, y - 0.24, 0.74], 0.022, OS, 6); f.tela(T.grama, 32, () => { for (let e = 0; e < 3; e++) f.bola(x - 0.4 + e * 0.4, y - 0.55, 0.6, 0.13, [HO, HO2, 0x5fb457][e], 0.8, 1, 8); }); for (let e = 0; e < 4; e++) f.bola(x - 0.45 + e * 0.3, y - 0.46, 0.68, 0.045, [0xff7fa4, 0xffd98a, CR][e % 3], 0.8, 1, 6); }
		}
	});
	return b + h;
}
/** Tanque de agua: siempre hay uno en el techo. */
const tanque = (f: Forma, x: number, y: number, z: number, c: Color) => f.en(x, y, z, 0, 0, 0, () => { for (const a of [-1, 1]) for (const b of [-1, 1]) f.palo([a * 0.3, 0, b * 0.3], [a * 0.26, 0.5, b * 0.26], 0.04, OS, 6); f.tela(T.listones, 32, () => f.torno([[0, 0.5], [0.46, 0.5], [0.46, 1.2], [0.3, 1.32], [0, 1.36]], c, 18)); f.tela(T.zinc, 24, () => f.torno([[0.52, 1.2], [0.1, 1.55], [0, 1.57]], 0xef7b45, 18)); });
function arbol(f: Forma, x: number, z: number, h: number, k: number, fl?: number) {
	const V = [[0x4f9e63, 0x6cbb58, 0x86cf5b], [0x5fb457, 0x86cf5b, 0xa6dd6c], [0xff9db8, 0xffc2cf, 0xffb0c8]][k];
	f.tela(T.madera, 24, () => { f.palo([x, 0, z], [x + 0.05, h * 0.55, z], 0.13, 0x8a5233, 9, 0.09); f.palo([x + 0.03, h * 0.4, z], [x + 0.42, h * 0.68, z + 0.1], 0.06, 0x8a5233, 7, 0.04); });
	f.tela(T.grama, 24, () => { for (const [a, b, c, r, q] of [[0, 0.78, 0, 0.36, 0], [0.24, 0.7, 0.1, 0.27, 1], [-0.25, 0.68, 0.06, 0.28, 2], [0.05, 0.98, 0.02, 0.25, 1], [0.0, 0.7, 0.24, 0.25, 2], [0.02, 0.72, -0.24, 0.26, 0]]) f.bola(x + a * h, b * h, z + c * h, r * h * 0.92, V[q], 0.88, 1, z > 17 || z < 0 || Math.abs(x) > 17 ? 8 : 11, -0.75); });
	if (fl) for (let e = 0; e < 14; e++) { const g = e * 2.4, r = 0.34 * h; f.bola(x + Math.cos(g) * r, h * (0.62 + (e % 5) * 0.1), z + Math.abs(Math.sin(g)) * r + 0.12, 0.055, fl, 1, 1, 7); }
}
/** Un puesto del mercado con cajones de fruta. */
function puestoFruta(f: Forma, x: number, z: number, c: Color, frutas: [Color, number][]) {
	f.en(x, 0, z, 0, 0, 0, () => {
		f.tela(T.madera, 32, () => { for (const a of [-1, 1]) for (const b of [-0.62, 0.62]) f.caja(a * 0.98, b < 0 ? 1.05 : 0.98, b, 0.08, b < 0 ? 2.1 : 1.96, 0.08, CR, 0.012); f.caja(0, 0.34, 0.05, 1.96, 0.62, 0.95, MA, 0.02); });
		f.tela(T.rayas, 12, () => f.en(0, 2.05, 0.05, 0.14, 0, 0, () => f.tabla(0, 0, 0, 2.24, 0.05, 1.75, c))); for (let k = 0; k < 8; k++) f.bola(-0.98 + k * 0.28, 1.86, 0.9, 0.14, k % 2 ? CR : c, 0.8, 0.16, 9);
		frutas.forEach(([q, r], k) => f.en(-0.65 + (k % 3) * 0.65, 0.68 + Math.floor(k / 3) * 0.16, 0.28 - Math.floor(k / 3) * 0.44, 0.28, 0, 0, () => {
			f.tela(T.madera, 32, () => { f.caja(0, 0, 0, 0.58, 0.04, 0.4, 0xdba869, 0.01); for (const s of [-1, 1]) { f.caja(s * 0.28, 0.06, 0, 0.03, 0.14, 0.4, 0xdba869, 0.008); f.caja(0, 0.06, s * 0.19, 0.58, 0.14, 0.03, 0xdba869, 0.008); } });
			const n = Math.floor(0.5 / (r * 2)), m = Math.floor(0.34 / (r * 2)); for (let a = 0; a < n; a++) for (let b = 0; b < m; b++) { const X = (a - (n - 1) / 2) * r * 2.08, Z = (b - (m - 1) / 2) * r * 2.08; f.bola(X, 0.08 + r * 0.4 + ((a + b) % 2) * 0.012, Z, r, q, 0.94, 1, 7, -0.3); }
		}));
		// Racimo de guineos colgado.
		for (let k = 0; k < 7; k++) f.en(0.62, 1.52 - (k % 3) * 0.09, 0.62, 0.5, k * 0.9, 0, () => f.palo([0, 0, 0.02], [0, -0.13, 0.1], 0.03, 0xffd03c, 7, 0.018)); f.palo([0.62, 1.85, 0.62], [0.62, 1.5, 0.62], 0.012, MA, 5);
	});
}
export function centro(): Forma {
	const f = new Forma();
	const losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	// ── Piso ──
	f.tela(T.grama, 16, () => { losa(-60, -46, 60, 0.2, -0.014, 0x8fd46a); losa(-60, 7.86, 60, 60, -0.014, 0x8fd46a); });
	f.tela(T.adoquin, 32, () => { losa(-60, 0.2, 60, 3.2, 0.006, 0xf6e3cd); losa(-60, 6.86, 60, 7.86, 0.006, 0xf6e3cd); });
	f.tela(T.arena, 32, () => losa(-60, 3.2, 60, 6.86, -0.004, 0x8a84a6));
	for (const z of [3.22, 6.84]) f.caja(0, 0.02, z, 120, 0.07, 0.12, CR, 0.015);
	for (let k = 0; k < 30; k++) { const x = -29 + k * 2; if (Math.abs(x) < 1.6 || Math.abs(x + 9.5) < 1) continue; losa(x - 0.42, 4.96, x + 0.42, 5.08, 0.002, 0xffe9b0); }
	for (let k = 0; k < 7; k++) losa(-1.35 + k * 0.42, 3.4, -1.12 + k * 0.42, 6.66, 0.003, CR);
	// Caminos del parque.
	f.tela(T.espiga, 24, () => { losa(-0.75, 7.86, 0.75, 16.8, 0.002, 0xe7a184); losa(-16.4, 11.5, 16, 12.7, 0.0, 0xe7a184); f.en(-2.6, 0, 12.6, 0, 0, 0, () => f.torno([[2.2, 0.005], [0, 0.006]], 0xe7a184, 36, false)); f.en(LAGUNA.x, 0, LAGUNA.z, 0, 0, 0, () => f.torno([[2.95, 0.004], [0, 0.005]], 0xe7a184, 40, false)); });
	f.tela(T.madera, 32, () => losa(-15.6, 8.3, -7.0, 13.4, 0.008, 0xe9c79a));
	// ── El café ──
	const cafe: Traje = { pared: 0xffd98a, techo: 0x148a94, puerta: 0x148a94, borde: CR, persiana: 0x35c3b8 };
	edificio(f, CAFE.x, 6.4, 2, cafe, { toldos: 0x35c3b8, tejido: T.tablon });
	f.en(CAFE.x, 0, 0, 0, 0, 0, () => {
		puerta(f, 2.35, 0.28, cafe);
		// La barra: una ventana grande con mostrador.
		f.luce(0.28, () => f.tabla(-0.75, 1.36, 0.02, 3.9, 1.2, 0.05, 0x8a4a34)); f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.caja(-0.75 + s * 1.98, 1.36, 0.06, 0.12, 1.36, 0.14, CR, 0.015); f.caja(-0.75, 2.02, 0.06, 4.1, 0.12, 0.14, CR, 0.015); f.caja(-0.75, 0.74, 0.28, 4.2, 0.09, 0.62, CR, 0.03); }); f.tela(T.listones, 32, () => f.caja(-0.75, 0.38, 0.26, 4.0, 0.72, 0.5, 0x35c3b8, 0.02));
		f.tela(T.madera, 32, () => { f.caja(-0.75, 1.5, 0.08, 3.7, 0.04, 0.12, MA, 0.008); }); for (let k = 0; k < 9; k++) f.en(-2.4 + k * 0.41, 1.52, 0.1, 0, 0, 0, () => f.torno([[0, 0], [0.05, 0], [0.062, 0.11], [0.05, 0.11]], [0xef3f6b, 0x57a8f0, CR, 0xffb52e][k % 4], 10));
		// Toldo, letrero y la taza gigante.
		f.tela(T.rayas, 12, () => f.en(-0.75, 2.28, 0.6, 0.42, 0, 0, () => f.tabla(0, 0, 0, 4.4, 0.05, 1.25, 0xef3f6b))); for (let k = 0; k < 12; k++) f.bola(-2.8 + k * 0.373, 2.0, 1.16, 0.186, k % 2 ? CR : 0xef3f6b, 0.75, 0.16, 9);
		f.tela(T.madera, 32, () => f.cojin(0, 5.36, 0.2, 2.6, 0.95, 0.14, CR, 0.06, 2)); letrero(f, 'CAFE', 0, 5.12, 0.29, 0.092, 0xef3f6b);
		f.en(0, 5.95, -0.3, 0, 0, 0, () => { f.torno([[0, 0], [0.46, 0], [0.72, 0.26], [0.78, 0.82], [0.7, 0.82], [0.66, 0.68], [0, 0.68]], [CR, 0xef3f6b, CR, CR, CR, 0x8a4a34], 26); f.torno([[0, 0.02], [0.95, 0.05], [1.0, 0.1], [0.4, 0.06]], CR, 26); for (let k = 0; k < 8; k++) { const q = (v: number) => { const g = -1.3 + (v / 8) * 2.6; return [0.72 + Math.cos(g) * 0.24, 0.45 + Math.sin(g) * 0.24, 0]; }; f.palo(q(k), q(k + 1), 0.065, CR, 8); } f.luce(0.3, () => { for (const s of [-1, 0, 1]) for (let k = 0; k < 6; k++) { const q = (v: number) => [s * 0.27 + Math.sin(v * 1.1 + s) * 0.08, 0.95 + v * 0.13, 0]; f.palo(q(k), q(k + 1), 0.045 - k * 0.005, 0xffffff, 6); } }); });
	});
	for (const [k, [x, z]] of MESAS.entries()) f.en(x, 0, z, 0, 0, 0, () => {
		const c = [0xef3f6b, 0xffb52e, 0x35c3b8, 0xa57be8][k]; f.torno([[0.22, 0], [0.22, 0.03], [0.04, 0.06], [0.035, 0.6]], OS, 14); f.tela(T.madera, 32, () => f.torno([[0.04, 0.58], [0.38, 0.58], [0.4, 0.61], [0.38, 0.64], [0, 0.64]], CR, 22)); f.torno([[0.385, 0.6], [0.41, 0.61], [0.385, 0.625]], c, 22);
		f.en(0, 0, -0.02, 0, 0, 0, () => { f.torno([[0, 0.645], [0.045, 0.645], [0.055, 0.72], [0.04, 0.72]], 0x57a8f0, 9); for (let e = 0; e < 4; e++) f.bola(Math.cos(e * 1.6) * 0.04, 0.77 + (e % 2) * 0.03, Math.sin(e * 1.6) * 0.04, 0.032, [0xff7fa4, 0xffd98a, CR][e % 3], 0.8, 1, 7); });
		// La silla queda atrás, mirando al frente, para que se vea quién vino.
		f.en(0, 0, -0.62, 0, 0, 0, () => { f.torno([[0, 0.34], [0.19, 0.34], [0.2, 0.37], [0.18, 0.4], [0, 0.4]], c, 16); for (const s of [-1, 1]) { f.palo([s * 0.13, 0.35, 0.1], [s * 0.16, 0, 0.13], 0.016, OS, 6); f.palo([s * 0.13, 0.35, -0.1], [s * 0.16, 0, -0.14], 0.016, OS, 6); f.palo([s * 0.15, 0.38, -0.13], [s * 0.14, 0.8, -0.19], 0.016, OS, 6); } for (let e = 0; e < 3; e++) f.palo([-0.145, 0.55 + e * 0.12, -0.16 - e * 0.012], [0.145, 0.55 + e * 0.12, -0.16 - e * 0.012], 0.014, OS, 6); });
	});
	// ── El taller ──
	const taller: Traje = { pared: 0x7fc0f5, techo: 0xef7b45, puerta: 0xffb52e, borde: CR, persiana: 0xef7b45 };
	const yt = edificio(f, 9.5, 6.2, 1, taller, { D: 4.4, tejido: T.tablon, desde: 1 }); void yt;
	f.en(9.5, 0, 0, 0, 0, 0, () => {
		f.tabla(-1.0, 1.24, 0.03, 3.0, 1.9, 0.06, 0x5c4a78); f.tela(T.zinc, 24, () => f.en(0, 0, 0, 0, 0, 0, () => f.caja(-1.0, 2.1, 0.1, 3.05, 0.36, 0.14, 0xffb52e, 0.04))); f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.caja(-1.0 + s * 1.56, 1.22, 0.08, 0.13, 1.94, 0.16, CR, 0.015); }); f.tela(T.damero, 24, () => f.caja(-1.0, 0.14, 0.62, 3.0, 0.27, 1.0, 0xe9e2f2, 0.02)); f.en(-1.0, 0.1, 1.3, 0.38, 0, 0, () => f.caja(0, 0, 0, 3.0, 0.05, 0.6, 0xcfc4d6, 0.01));
		f.tela(T.madera, 32, () => { for (const y of [1.5, 1.0]) f.caja(-1.0, y, 0.12, 2.6, 0.04, 0.16, MA, 0.008); }); for (let k = 0; k < 6; k++) f.en(-2.0 + k * 0.42, 1.68, 0.12, Math.PI / 2, 0, 0, () => f.torno([[0.075, -0.02], [0.13, -0.02], [0.13, 0.02], [0.075, 0.02]], [OS, 0xef3f6b, OS, 0x35c3b8][k % 4], 16)); for (let k = 0; k < 5; k++) f.caja(-1.9 + k * 0.45, 1.1, 0.13, 0.24, 0.16, 0.13, [0xef3f6b, 0xffd98a, 0x35c3b8, 0xa57be8, 0xff8a5c][k], 0.012);
		ventana(f, 1.95, 1.45, taller, 0.9, true);
		f.tela(T.madera, 32, () => f.cojin(0, 2.95, 0.22, 3.2, 0.72, 0.13, CR, 0.05, 2)); letrero(f, 'TALLER', 0, 2.77, 0.3, 0.07, 0x2c62c9);
		// Rueda gigante en el techo.
		f.en(0, 3.95, 0, 0, Math.PI / 2, 0, () => f.en(0, 0, 0, 0, 0, Math.PI / 2, () => { const p: [number, number][] = []; for (let k = 0; k <= 8; k++) { const q = (k / 8) * Math.PI * 2; p.push([0.74 + Math.cos(q) * 0.07, Math.sin(q) * 0.07]); } f.torno(p, OS, 30); f.torno([[0.64, -0.03], [0.67, 0], [0.64, 0.03]], 0xffb52e, 30); f.torno([[0, -0.08], [0.1, -0.08], [0.1, 0.08], [0, 0.08]], 0xffb52e, 12); for (let k = 0; k < 14; k++) { const q = (k / 14) * Math.PI * 2; f.palo([0, 0, 0], [Math.cos(q) * 0.66, 0, Math.sin(q) * 0.66], 0.012, ME, 5); } }));
	});
	// Los que están en venta, estacionados al frente.
	const pega = (o: Forma, x: number, z: number, g: number, a: number, b: number) => f.en(x, 0, z, 0, g, 0, () => { const i = f.v.length / 16; for (let k = 0; k < o.v.length; k += 16) { const q = o.v.slice(k, k + 16), t = q[9], c = t === 1 ? a : t === 2 ? b : (Math.round(q[6] * 255) << 16) | (Math.round(q[7] * 255) << 8) | Math.round(q[8] * 255); f.luce(q[11], () => f.tela(q[12], q[13], () => f.vert(q[0], q[1], q[2], q[3], q[4], q[5], c, q[14], q[15]))); } for (const e of o.i) f.i.push(e + i); });
	pega(entero('moto'), 13.05, 1.15, 0.5, 0xff7fa4, CR); pega(entero('bici'), 14.0, 1.1, 0.5, 0x35c3b8, 0xffb52e); 
	// ── Edificios de fondo ──
	const TR: [number, number, number, number, number, number][] = [[-17.6, -2, 5.2, 3, 0xffb0c0, 0xa57be8], [16.6, -2, 5.6, 3, 0xd8c0ff, 0x35c3b8], [-6.0, -9.5, 5.4, 4, 0xaee6dc, 0xef3f6b], [6.4, -9.5, 5.0, 5, 0xffc9a3, 0x2c62c9], [-13.6, -11, 5.4, 5, 0xc4d8ff, 0xffb52e], [14.4, -11, 5.6, 4, 0xffe3a6, 0xef7b45], [-24.6, -4, 5.4, 4, 0xbfe8b0, 0xef3f6b], [23.6, -4, 5.4, 5, 0xffb7c9, 0x148a94], [0, -14, 6, 6, 0xf6d5e8, 0x6a3fb0]];
	for (const [x, z, w, p, a, b] of TR) f.en(0, 0, z, 0, 0, 0, () => { const h = edificio(f, x, w, p, { pared: a, techo: b, puerta: CR, borde: CR, persiana: b }, { tejido: p % 2 ? T.tablon : T.ladrillo, desde: 0, lejos: true }); if (z > -10) tanque(f, x + w * 0.22, h + 0.02, -2.4, [0xdba869, 0xaddcff][p % 2]); });
	// Al otro lado del parque, para cuando la cámara da la vuelta.
	for (const [x, w, p, a, b] of [[-15, 5.6, 2, 0xffd98a, 0xef3f6b], [-7.6, 5.4, 3, 0xaddcff, 0xffb52e], [0, 5.6, 2, 0xffc2cf, 0x148a94], [7.6, 5.4, 3, 0xd8c0ff, 0xef7b45], [15, 5.6, 2, 0xaee6dc, 0x6a3fb0]] as const) f.en(x, 0, 24, 0, Math.PI, 0, () => { edificio(f, 0, w, p, { pared: a, techo: b, puerta: CR, borde: CR, persiana: b }, { desde: 0, tejido: T.tablon, lejos: true }); });
	f.tela(T.grama, 6, () => { for (const [x, z, r, c] of [[-34, -34, 15, 0x5fae5b], [-8, -40, 18, 0x4f9e63], [22, -38, 17, 0x67b75d], [44, -26, 14, 0x4f9e63], [-52, -14, 14, 0x67b75d], [-30, 48, 14, 0x5fae5b], [10, 54, 18, 0x4f9e63], [44, 40, 15, 0x67b75d]]) f.bola(x, -2, z, r, c, 0.55, 0.7, 22, 0); });
	// ── Mercado ──
	puestoFruta(f, -14.1, 9.95, 0xef3f6b, [[0xf0344f, 0.055], [0xffb52e, 0.062], [0x8fd62e, 0.05], [0xff8a5c, 0.06], [0xa57be8, 0.045], [0xffd03c, 0.055]]);
	puestoFruta(f, -11.3, 9.95, 0x3f9d57, [[0x3f9d57, 0.12], [0xffb91f, 0.075], [0xf0344f, 0.05], [0xc98a5a, 0.07], [0x86cf5b, 0.07], [0xff7fa4, 0.055]]);
	puestoFruta(f, -8.5, 9.95, 0xffb52e, [[0xffe08a, 0.06], [0xef3f6b, 0.06], [0x6a3fb0, 0.045], [0xffa03c, 0.062], [0xd9f0a0, 0.06], [0xe8543a, 0.05]]);
	for (const [x, z, r] of [[-12.72, 11.25, 0.2], [-12.4, 11.5, 0.17]]) f.tela(T.rayas, 40, () => f.bola(x, r * 0.82, z, r, HO, 0.88, 1, 14));
	for (const x of [-15.6, -7.0]) { f.tela(T.madera, 32, () => f.caja(x, 1.35, 13.2, 0.1, 2.7, 0.1, CR, 0.015)); }
	{ const n = 20, q = (k: number) => [-15.6 + (k / n) * 8.6, 2.6 - Math.sin((k / n) * Math.PI) * 0.45, 13.2]; for (let k = 0; k < n; k++) { const a = q(k), b = q(k + 1); f.palo(a, b, 0.01, CR, 4); f.luce(0.75, () => f.bola((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.06, 13.2, 0.055, [0xffe08a, 0xff9db8, 0x8fe0d8][k % 3], 1.1, 1, 8)); } }
	// ── Vivero ──
	f.en(11.5, 0, 10.4, 0, 0, 0, () => {
		f.tela(T.ladrillo, 32, () => { f.caja(0, 0.22, 0, 5.1, 0.44, 2.7, 0xf0a184, 0.02); });
		f.luce(0.18, () => f.tela(T.vidrio, 24, () => { for (const s of [-1, 1]) f.tabla(s * 1.52, 1.18, 1.32, 1.95, 1.5, 0.03, 0xc8f2ee); f.tabla(0, 1.18, -1.32, 5.0, 1.5, 0.03, 0xc8f2ee); for (const s of [-1, 1]) { f.tabla(s * 2.52, 1.18, 0, 0.03, 1.5, 2.64, 0xc8f2ee); f.en(0, 2.28, s * 0.68, s * 0.55, 0, 0, () => f.tabla(0, 0, 0, 5.1, 0.04, 1.62, 0xd9f8f4)); } }));
		f.tela(T.madera, 32, () => { for (let k = 0; k <= 6; k++) { const x = -2.52 + k * 0.84; for (const s of [-1, 1]) { f.caja(x, 1.2, s * 1.34, 0.07, 1.56, 0.07, CR, 0.012); f.en(x, 2.31, s * 0.68, s * 0.55, 0, 0, () => f.caja(0, 0, 0, 0.07, 0.07, 1.66, CR, 0.012)); } } f.caja(0, 1.95, 1.35, 5.15, 0.09, 0.1, CR, 0.015); f.caja(0, 2.72, 0, 5.2, 0.1, 0.12, CR, 0.02); f.caja(0, 0.98, 1.37, 1.0, 1.95, 0.05, 0x3f9d57, 0.015); f.cojin(0, 2.42, 1.42, 2.5, 0.62, 0.1, CR, 0.05, 2); }); letrero(f, 'VIVERO', 0, 2.27, 1.49, 0.058, HO); f.bola(0.34, 0.95, 1.42, 0.035, DO, 1, 1, 8);
		// Matas afuera, en gradas.
		for (const s of [-1, 1]) for (let k = 0; k < 4; k++) f.en(s * (1.0 + k * 0.46), 0, 1.7, 0, 0, 0, () => { const c = [0xe8543a, 0xffb52e, 0x57a8f0, 0xff7fa4][k]; f.torno([[0, 0], [0.11, 0], [0.15, 0.2], [0.16, 0.24], [0.12, 0.24]], c, 12); for (let e = 0; e < 7; e++) f.en(0, 0.22, 0, -0.75 + (e % 3) * 0.3, e * 2.4 + k, 0, () => f.hoja(0.3, 0.11, [HO, HO2, 0x5fb457][e % 3], 0.3)); f.bola(0, 0.46, 0.02, 0.06, [0xffd98a, 0xff7fa4, CR, 0xa57be8][k], 0.8, 1, 8); });
	});
	// ── Parque: laguna, glorieta, árboles ──
	f.en(LAGUNA.x, 0, LAGUNA.z, 0, 0, 0, () => {
		for (let k = 0; k < 26; k++) { const g = (k / 26) * Math.PI * 2, r = 0.17 + (k % 3) * 0.03; f.tela(T.corcho, 24, () => f.bola(Math.cos(g) * LAGUNA.r, 0.04, Math.sin(g) * LAGUNA.r, r, [0xcfc4d6, 0xe2d8e6, 0xb9aec4][k % 3], 0.75, 1, 6, -0.2)); }
		f.luce(0.22, () => f.tela(T.agua, 24, () => f.torno([[LAGUNA.r, 0.05], [0, 0.05]], 0x5fd0e6, 34, false)));
		for (const [x, z, r] of [[-0.9, 0.5, 0.26], [-0.45, 0.95, 0.19], [1.05, -0.6, 0.24], [0.9, 0.75, 0.2]]) { f.torno([[0, 0]], HO, 3); f.en(x, 0.06, z, 0, r * 9, 0, () => { f.torno([[r, 0], [r * 0.95, 0.018], [0, 0.02]], 0x5fb457, 16, false, 1, 1, 0, 0.92); }); f.bola(x, 0.12, z, 0.07, 0xff9db8, 0.7, 1, 8); f.bola(x, 0.16, z, 0.03, DO, 1, 1, 6); }
		// Dos patos.
		for (const [x, z, g] of [[0.2, -0.35, 0.6], [-0.35, 0.05, -0.8]]) f.en(x, 0.07, z, 0, g, 0, () => { f.bola(0, 0.07, 0, 0.13, CR, 0.75, 1.35, 12); f.bola(0, 0.24, 0.13, 0.075, CR, 1, 1, 11); f.en(0, 0.23, 0.2, 0, 0, 0, () => f.cojin(0, 0, 0, 0.06, 0.025, 0.07, 0xffa03c, 0.012, 2)); for (const s of [-1, 1]) f.bola(s * 0.045, 0.265, 0.185, 0.012, OS, 1, 1, 6); f.bola(0, 0.12, -0.17, 0.05, CR, 1, 1, 7); });
	});
	f.en(-2.6, 0, 12.6, 0, 0, 0, () => {
		f.tela(T.adoquin, 32, () => f.torno([[1.42, 0], [1.42, 0.2], [1.36, 0.24], [0, 0.24]], 0xf2e3f0, 8, false)); f.tela(T.tablas, 32, () => f.torno([[1.3, 0.245], [0, 0.25]], 0xdba869, 8, false));
		f.tela(T.madera, 32, () => { for (let k = 0; k < 8; k++) { const g = (k / 8) * Math.PI * 2, x = Math.cos(g) * 1.22, z = Math.sin(g) * 1.22; f.palo([x, 0.24, z], [x, 2.12, z], 0.05, CR, 9); f.bola(x, 2.13, z, 0.07, DO, 0.8, 1, 8); const h = ((k + 1) / 8) * Math.PI * 2; if (k !== 1 && k !== 2) for (const y of [0.5, 0.74]) f.palo([x, y, z], [Math.cos(h) * 1.22, y, Math.sin(h) * 1.22], 0.024, CR, 6); f.palo([x, 2.12, z], [Math.cos(h) * 1.22, 2.12, Math.sin(h) * 1.22], 0.05, CR, 7); } });
		f.tela(T.teja, 24, () => { f.torno([[1.6, 2.12], [1.0, 2.52], [0.42, 2.72], [0, 2.78]], 0xef3f6b, 8, false); }); f.torno([[0.12, 2.74], [0.1, 2.95], [0, 3.0]], CR, 10); f.bola(0, 3.08, 0, 0.1, DO, 1, 1, 12);
	});
	for (const [x, z, h, k, fl] of [[-5.4, 9.2, 2.5, 0, 0], [6.2, 9.4, 2.4, 2, 0], [-0.2, 15.6, 2.3, 1, 0xef3f6b], [-14.4, 14.6, 2.6, 0, 0], [14.2, 14.6, 2.5, 2, 0], [-9, 18.6, 3, 0, 0], [-4, 19, 2.8, 1, 0], [4.6, 18.8, 3, 2, 0], [9.4, 18.6, 2.8, 0, 0], [-18.4, 10, 3, 1, 0], [18.4, 9.4, 3, 0, 0], [18.6, 16, 2.8, 1, 0xffb52e], [-18.6, 16.6, 2.8, 2, 0], [-14.4, -1.2, 2.4, 1, 0], [4.9, -1.6, 2.3, 0, 0], [-4.8, -1.6, 2.4, 2, 0]] as const) arbol(f, x, z, h, k, fl || undefined);
	arco(f, 15.75, 5.0, 'CERRO', 0x3f9d57);
	palma(f, 17.6, 4.9 + 3.3, 3.5, 1.4); palma(f, -17.8, 8.4, 3.4, 2.6);
	for (const [x, z, r, c, fl] of [[-6.6, 8.5, 0.42, HO, 0xff7fa4], [6.9, 8.4, 0.42, HO2, 0xffd98a], [1.5, 8.5, 0.36, HO, 0xfff6e6], [-1.5, 8.5, 0.36, HO, 0xfff6e6], [15.2, 11.6, 0.5, 0x5fb457, 0xef3f6b], [7.4, 16.2, 0.45, HO, 0xa57be8], [-6.0, 16.2, 0.45, HO2, 0xffd98a]]) arbusto(f, x, z, r, c, fl);
	for (let k = 0; k < 90; k++) { const x = -15.5 + ((k * 5.37) % 31), z = 8.1 + ((k * 2.17) % 8.3); if (Math.hypot(x - LAGUNA.x, z - LAGUNA.z) < 3.1 || Math.hypot(x + 2.6, z - 12.6) < 2.4 || Math.abs(x) < 1 || (z > 11.3 && z < 12.9) || (x < -6.8 && z < 13.6) || (x > 8.6 && z < 12.4)) continue; if (k % 3) { for (const g of [0, 2, 4]) f.en(x, 0, z, -1.05, g + k, 0, () => f.hoja(0.17, 0.06, k % 2 ? 0x6cc152 : 0x5fb457, 0.1)); } else { f.palo([x, 0, z], [x, 0.13, z], 0.008, HO, 4); f.bola(x, 0.15, z, 0.04, [CR, 0xff7fa4, 0xffd98a, 0xa57be8][(k / 3) % 4 | 0], 0.7, 1, 6); } }
	f.tela(T.grama, 24, () => { for (let k = 0; k < 24; k++) f.bola(-16.6 + k * 1.44, 0.28, 17.3, 0.62, [HO, 0x5fb457, 0x4f9e63][k % 3], 0.7, 0.7, 8, -0.4); });
	for (const [x, z, g] of BANCAS2) banca(f, x, z, g, [0xffb52e, 0x35c3b8, 0xff7fa4, 0xa57be8][Math.abs(Math.round(x)) % 4]);
	for (const [x, z] of FAROLES2) farol(f, x, z);
	// Jardineras, semáforo, parada y letreros.
	for (const x of [-4.9, 4.9]) f.en(x, 0, 1.7, 0, 0, 0, () => { f.tela(T.adoquin, 32, () => f.torno([[0.36, 0], [0.42, 0.34], [0.36, 0.36], [0.33, 0.28], [0, 0.28]], 0xf2e3f0, 16)); f.tela(T.grama, 32, () => f.bola(0, 0.48, 0, 0.34, HO, 0.8, 1, 12)); for (let k = 0; k < 12; k++) { const g = k * 2.4, r = 0.12 + (k % 3) * 0.09; f.bola(Math.cos(g) * r, 0.72 - r * 0.35, Math.sin(g) * r, 0.055, [0xff7fa4, 0xffd98a, 0xef3f6b, CR][k % 4], 0.8, 1, 7); } });
	f.en(14.9, 0, 3.0, 0, 0, 0, () => { f.torno([[0.1, 0], [0.1, 0.08], [0.04, 0.12], [0.035, 1.9]], 0x283a86, 10); f.cojin(0, 2.12, 0, 0.24, 0.62, 0.2, 0x283a86, 0.05, 2); [0xef3f6b, 0xffb52e, 0x5fd06a].forEach((c, k) => f.luce(k === 2 ? 0.8 : 0.15, () => f.en(0, 2.32 - k * 0.19, 0.1, Math.PI / 2, 0, 0, () => f.torno([[0.07, 0], [0.05, 0.03], [0, 0.04]], c, 14)))); });
	f.en(-14.9, 0, 1.6, 0, 0, 0, () => { f.tela(T.madera, 32, () => { for (const s of [-1, 1]) f.caja(s * 0.62, 1.0, -0.3, 0.07, 2.0, 0.07, 0x2c62c9, 0.012); f.caja(0, 0.36, -0.12, 1.2, 0.06, 0.36, CR, 0.02); for (const s of [-1, 1]) f.caja(s * 0.5, 0.17, -0.12, 0.07, 0.34, 0.3, 0x2c62c9, 0.01); }); f.luce(0.15, () => f.tela(T.vidrio, 24, () => f.tabla(0, 1.1, -0.32, 1.18, 1.2, 0.02, 0xc8f2ee))); f.en(0, 2.02, 0.02, 0.08, 0, 0, () => f.cojin(0, 0, 0, 1.5, 0.08, 0.95, 0x57a8f0, 0.03, 2)); });
	// Letrero del edificio: se alquila.
	f.en(-3.75, 0, 1.35, 0, 0.25, 0, () => { f.tela(T.madera, 32, () => { f.palo([0, 0, 0], [0, 1.28, 0], 0.04, MA, 7); f.caja(0.02, 0.98, 0.05, 0.66, 0.52, 0.05, CR, 0.02); }); f.tabla(0.02, 0.98, 0.083, 0.26, 0.38, 0.02, 0x57a8f0); for (let k = 0; k < 6; k++) f.tabla(-0.045 + (k % 2) * 0.13, 0.87 + Math.floor(k / 2) * 0.11, 0.096, 0.07, 0.07, 0.01, 0xffe9b0); f.bola(0, 1.31, 0, 0.055, DO, 1, 1, 8); });
	// Arco de vuelta a la calle del mar.
	arco(f, -16.2, 5.0, 'EL MAR', 0x148a94);
	return f;
}
/** El edificio donde queda el apartamento: sus colores se cambian (tintas 1, 2 y 3). */
export function torre(): Forma {
	const f = new Forma(), t: Traje = { pared: P(1), techo: P(2), puerta: P(3), borde: CR, persiana: P(3) }, y = edificio(f, 0, 6.8, 4, t, { balcon: true, tejido: T.ladrillo });
	puerta(f, 0, 0.28, t); f.tela(T.adoquin, 32, () => { f.caja(0, 0.1, 0.34, 1.5, 0.2, 0.5, 0xe9e2f2, 0.015); });
	for (const x of [-2.3, 2.3]) ventana(f, x, 1.5, t, 1.0);
	f.tela(T.rayas, 12, () => f.en(0, 2.3, 0.5, 0.36, 0, 0, () => f.tabla(0, 0, 0, 1.9, 0.05, 0.95, P(3)))); for (const s of [-1, 1]) f.palo([s * 0.85, 2.08, 0.9], [s * 0.85, 0.2, 0.9], 0.03, DO, 7);
	tanque(f, 1.9, y + 0.02, -2.6, 0xaddcff);
	// El jardín de la azotea.
	f.tela(T.grama, 32, () => { for (let k = 0; k < 6; k++) f.bola(-2.7 + k * 0.55, y + 0.35, -0.4, 0.34, [HO, HO2, 0x5fb457][k % 3], 0.9, 1, 10); });
	return f;
}
