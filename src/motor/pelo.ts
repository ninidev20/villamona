// Los peinados. Todo el pelo nace de la forma de la cabeza y se abre en la cara: por debajo de la barbilla nunca hay nada.
import { P, PASO, type Forma } from './forma';
import { T } from './losas';
import type { Modo } from '../nucleo/ropa';

/** Medidas de la cabeza: una caja muy redonda. El frente es +Z. */
export const K = { w: 0.53, h: 0.45, d: 0.46, r: 0.2, y: 0.225 };
export const PELO = P(2), GR = Math.PI / 180, LIGA = 0xef3f6b;
export type V3 = [number, number, number];
export const suave = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const HC = K.h / 2 - K.r;

/** Un punto sobre la cabeza. `f` son grados desde el frente (90 es la oreja derecha), `h` la altura desde el centro y `g` cuánto se despega. */
export function sobre(f: number, h: number, g: number): V3 {
	const R = K.r + g, dy = Math.max(0, h - HC), rr = Math.sqrt(Math.max(0, R * R - dy * dy)), a = f * GR, s = Math.sin(a), c = Math.cos(a), k = Math.min(1, (rr / R) * 1.6);
	return [(K.w / 2 - K.r) * Math.tanh(4 * s) * k + rr * s, K.y + h, (K.d / 2 - K.r) * Math.tanh(4 * c) * k + rr * c];
}
/** Une alturas dadas por ángulo. Es igual de los dos lados, salvo que se den ángulos negativos. */
export const borde = (...p: [number, number][]) => { const dos = p[0][0] < 0; return (f: number) => { const a = dos ? f : Math.abs(f); for (let k = 1; k < p.length; k++) if (a <= p[k][0]) return p[k - 1][1] + (p[k][1] - p[k - 1][1]) * suave((a - p[k - 1][0]) / (p[k][0] - p[k - 1][0])); return p[p.length - 1][1]; }; };

interface Manto { g?: number; e: (f: number) => number; /** Cuánto se abre y cuánto se mete lo que cuelga. */ abre?: number; mete?: number; ondas?: number; hondo?: number; pico?: number; cols?: number; /** De 0 a 1: cuánto se pega a la nuca en vez de colgar. */ cine?: number; /** Cuánto se infla, sin despegarse del borde. */ globo?: number }
/** El manto: una cáscara de pelo con grosor que sigue la cabeza, cuelga derecho y termina donde diga `e`. */
export function manto(f: Forma, { g = 0.03, e, abre = 0, mete = 0, ondas = 11, hondo = 0.006, pico = 0.012, cols = 66, cine = 0, globo = 0 }: Manto) {
	const N = 13, D = 5, R = K.r + g;
	const punto = (a: number, s: number, dentro: number): V3 => {
		const fin = e(a) + (dentro ? g * 0.6 : -pico * (0.5 + 0.5 * Math.cos(a * GR * ondas))), arco = fin >= HC ? R * Math.acos(Math.min(1, (fin - HC) / R)) : (R * Math.PI) / 2, L = arco + Math.max(0, HC - fin), l = s * L, q = Math.min(l, (R * Math.PI) / 2) / R, h = l > arco ? HC - (l - arco) : HC + R * Math.cos(q);
		const t = fin < HC ? Math.max(0, (HC - h) / Math.max(0.12, HC - fin)) : 0, o = hondo * Math.cos(a * GR * ondas) * suave(s * 1.6) - dentro, p = sobre(a, Math.min(h, HC + R), g), m = Math.hypot(p[0], p[2]) || 1, baja = Math.max(0, -HC - h), k = (1 - cine * (1 - Math.sqrt(Math.max(0.05, 1 - (baja / R) ** 2)))) * (1 + abre * Math.sin(t * 2) - mete * t * t * t) * (1 + (o / m) * Math.min(1, m / 0.1));
		const q3: V3 = [p[0] * k, K.y + h, p[2] * k]; if (globo && !dentro) { const d = uni([q3[0], h * 1.1 + 0.03, q3[2] + 0.02]), i = globo * Math.pow(Math.max(0, 1 - Math.pow(s, 5)), 0.55); return [q3[0] + d[0] * i, q3[1] + d[1] * i * 1.12, q3[2] + d[2] * i]; }
		return q3;
	};
	const fila = (s: number, dentro: number, voltea: number, canto = false) => {
		const b = f.v.length / 16;
		for (let c = 0; c <= cols; c++) {
			const a = -180 + (c / cols) * 360, p = punto(a, s, dentro), u = punto(a + 1.5, s, dentro), v = punto(a - 1.5, s, dentro), w = punto(a, Math.min(1, s + 0.02), dentro), x = punto(a, Math.max(0, s - 0.02), dentro);
			const A = [u[0] - v[0], u[1] - v[1], u[2] - v[2]], B = [w[0] - x[0], w[1] - x[1], w[2] - x[2]]; let n = [B[1] * A[2] - B[2] * A[1], B[2] * A[0] - B[0] * A[2], B[0] * A[1] - B[1] * A[0]]; if (s < 0.02) n = [0, 1, 0]; if (canto) { const l = Math.hypot(...n) || 1; n = [(-0.7 * n[0]) / l, -1, (-0.7 * n[2]) / l]; }
			f.vert(p[0], p[1], p[2], n[0] * voltea, n[1] * voltea, n[2] * voltea, PELO);
		}
		return b;
	};
	const une = (a: number, b: number) => { for (let c = 0; c < cols; c++) f.i.push(a + c, b + c, b + c + 1, a + c, b + c + 1, a + c + 1); };
	let ant = fila(0.001, 0, 1); for (let k = 1; k <= N; k++) { const q = fila(k / N, 0, 1); une(ant, q); ant = q; }
	const gr = g + 0.006; une(fila(1, 0, 1, true), fila(1, gr, 1, true)); let den = fila(1, gr, -1); for (let k = 1; k <= D; k++) { const q = fila(1 - (k / D) * 0.6, gr, -1); une(den, q); den = q; }
}

const cat = (p: V3[], t: number): V3 => { const n = p.length - 1, x = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(x), u = x - i, a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)]; return [0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)) as V3; };
const uni = (a: number[]) => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, cruz = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** Dónde empieza cada mechón: sirve para teñir unos sí y otros no. */
let tramos: number[] = [];
/** Un gajo de pelo que sigue una curva. `an(t)` es su medio ancho y `gr` cuánto de eso es grosor. `centro` dice hacia dónde queda lo plano. */
export function gajo(f: Forma, p: V3[], an: (t: number) => number, gr = 1, centro: V3 = [0, K.y - 0.05, 0], pasos = 8, lados = 10, surco = 0) {
	let ant = -1; tramos.push(f.v.length / PASO);
	for (let k = 0; k <= pasos; k++) {
		const t = k / pasos, q = cat(p, t), a = cat(p, Math.max(0, t - 0.03)), b = cat(p, Math.min(1, t + 0.03)), tan = uni([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), fu = uni([q[0] - centro[0], q[1] - centro[1], q[2] - centro[2]]), lado = uni(cruz(tan, fu)), sal = cruz(lado, tan), w = Math.max(0.0008, an(t)), e = f.v.length / 16, incl = (an(Math.max(0, t - 0.05)) - an(Math.min(1, t + 0.05))) * 4;
		for (let c = 0; c <= lados; c++) { const g = (c / lados) * Math.PI * 2, x = Math.cos(g), y = Math.sin(g), r = w * (1 + surco * Math.cos(g * 5)); f.vert(q[0] + lado[0] * x * r + sal[0] * y * r * gr, q[1] + lado[1] * x * r + sal[1] * y * r * gr, q[2] + lado[2] * x * r + sal[2] * y * r * gr, lado[0] * x * gr + sal[0] * y + tan[0] * incl, lado[1] * x * gr + sal[1] * y + tan[1] * incl, lado[2] * x * gr + sal[2] * y + tan[2] * incl, PELO); }
		if (ant >= 0) for (let c = 0; c < lados; c++) f.i.push(ant + c, e + c, e + c + 1, ant + c, e + c + 1, ant + c + 1);
		ant = e;
	}
}
/** Mechón: ancho en el medio y en punta al final. */
export const hoja = (w: number) => (t: number) => w * (t < 0.55 ? 0.62 + 0.38 * Math.sin((t / 0.55) * Math.PI / 2) : Math.pow(Math.max(0, 1 - (t - 0.55) / 0.45), 0.62));
/** El flequillo: mechones que nacen en la raya y se acuestan sobre la frente. */
export function flequillo(f: Forma, raya: number, puntas: [number, number, number][], g = 0.026, alto = 0.225) { for (const [a, h, w] of puntas) { const m = (k: number) => raya + (a - raya) * k; gajo(f, [sobre(m(0.12), alto, g - 0.012), sobre(m(0.5), 0.195, g + 0.006), sobre(m(0.85), (0.175 + h) / 2 + 0.012, g + 0.008), sobre(a, h, g - 0.006)], hoja(w), 0.36); } }
export const liga = (f: Forma, p: V3, r: number, c = LIGA) => f.tela(T.liso, 32, () => f.bola(p[0], p[1], p[2], r, c, 0.75, 1, 10));
/** Moño enrollado. */
export function mono(f: Forma, x: number, y: number, z: number, r: number) { f.bola(x, y, z, r, PELO, 0.95, 1, 18); f.en(x, y, z, 0.35, 0, -0.3, () => { for (const [d, l] of [[0, 1], [2.1, 0.85], [4.2, 0.92]]) { const p: V3[] = []; for (let k = 0; k <= 8; k++) { const t = k / 8, a = d + t * 2.5, h = -0.62 + t * 1.5 * l, q = Math.sqrt(Math.max(0, 1 - h * h)); p.push([Math.cos(a) * r * q * 0.92, h * r * 0.88, Math.sin(a) * r * q * 0.92]); } gajo(f, p, (t) => r * 0.27 * Math.sin(Math.min(1, t * 1.02 + 0.02) * Math.PI), 0.62, [0, 0, 0], 14, 8); } }); }

/** Una trenza de tres cabos a lo largo de `q`, con su liga y su puntita. */
export function trenzado(f: Forma, q: (t: number) => V3, s: number, r0: number, w0: number, vueltas: number) {
	const y = K.y, pasos = Math.round(vueltas * 3.75);
	for (const fase of [0, 1, 2]) { const p: V3[] = []; for (let k = 0; k <= pasos; k++) { const t = k / pasos, w = t * Math.PI * vueltas + (fase * Math.PI * 2) / 3, c = q(t), r = r0 * (1 - t * 0.3); p.push([c[0] + Math.sin(w) * r * 0.35 + s * Math.sin(w * 2) * r * 0.5, c[1], c[2] + Math.sin(w) * r]); } gajo(f, p, (t) => w0 * (1 - t * 0.28), 0.85, [0, y - 0.2, 0], Math.round(vueltas * 6), 7); }
	const b = q(1); liga(f, [b[0], b[1] - 0.005, b[2]], 0.042, 0xffb52e); gajo(f, [[b[0], b[1], b[2]], [b[0], b[1] - 0.045, b[2]], [b[0] + s * 0.012, b[1] - 0.1, b[2] + 0.01]], (t) => 0.02 + 0.03 * Math.sin(Math.min(1, t * 2) * Math.PI / 2) * (1 - t) - t * 0.018, 0.9, [0, y - 0.3, 0], 7, 8);
}
/** Reparte el segundo tinte sobre un peinado ya hecho. El color pasa de uno a otro solo, entre vértice y vértice. */
function tenir(f: Forma, desde: number, modo: Modo) {
	const v = f.v, fin = v.length / PASO, es: number[] = [], lejos: number[] = [];
	for (let i = desde; i < fin; i++) if (v[i * PASO + 9] === 2) es.push(i);
	const punta = (i: number) => { const x = v[i * PASO], y = v[i * PASO + 1] - K.y, z = v[i * PASO + 2], fuera = Math.hypot(Math.max(0, Math.abs(x) - K.w / 2), Math.max(0, Math.abs(y) - K.h / 2), Math.max(0, Math.abs(z) - K.d / 2)); return fuera * 1.6 + Math.max(0, 0.02 - y) * 0.7; };
	let corte = 0; if (modo === 'puntas') { for (const i of es) lejos.push(punta(i)); const m = Math.max(...lejos); corte = m * 0.44; }
	let t = -1;
	for (const i of es) {
		while (t + 1 < tramos.length && tramos[t + 1] <= i) t++;
		const x = v[i * PASO], z = v[i * PASO + 2], a = Math.atan2(x, z);
		const si = modo === 'puntas' ? punta(i) > corte : modo === 'mitades' ? x > 0.001 : t < 0 ? Math.abs(((a / 0.52) % 1 + 1) % 1 - 0.5) < 0.17 : t % 3 === 1;
		if (si) v[i * PASO + 9] = 15;
	}
}
/** Los peinados que llegan aparte, con la ropa nueva. Mientras tanto se ve una melena. */
export const PELO_MAS: { q: ((f: Forma, id: string, tapado: boolean, carga: boolean) => boolean) | null } = { q: null };
export function peinado(f: Forma, id: string, tapado: boolean, carga: boolean, modo: Modo = 'uno') {
	tramos = []; const desde = f.v.length / PASO;
	peinar(f, id, tapado, carga);
	if (modo !== 'uno') tenir(f, desde, modo);
}
/** Los que no están en este archivo. */
export const LEJOS = new Set(['galaxia', 'mediascolas', 'trenzasL', 'cascada', 'volteado', 'capas', 'lazopelo', 'pufo', 'trencitas', 'princesa', 'rulos', 'hongo']);
function peinar(f: Forma, id: string, tapado: boolean, carga: boolean) {
	const y = K.y, S = [-1, 1];
	const lado = (q: [number, number][]) => borde([0, 0.135], [44, 0.12], ...q);
	if (PELO_MAS.q?.(f, id, tapado, carga)) return;
	switch (LEJOS.has(id) ? 'bob' : id) {
		case 'corto':
			manto(f, { e: lado([[62, 0.03], [74, -0.055], [84, 0.0], [98, 0.0], [116, -0.1], [180, -0.175]]), cine: 1 });
			flequillo(f, -34, [[-58, 0.04, 0.052], [-44, 0.075, 0.05], [60, 0.035, 0.056], [44, 0.06, 0.06], [22, 0.078, 0.064], [-2, 0.085, 0.062], [-22, 0.09, 0.054]]);
			if (!tapado) for (const [x, z, a, b] of [[-0.03, -0.05, 0.11, 0.1], [0.04, -0.1, -0.08, 0.08]]) gajo(f, [[x, y + 0.235, z], [x + a * 0.25, y + 0.29, z - 0.02], [x + a, y + 0.27 + b * 0.4, z - 0.035]], (t) => 0.052 * Math.pow(1 - t, 0.7), 0.7);
			break;
		case 'bob':
			manto(f, { g: 0.036, e: lado([[58, 0.02], [68, -0.19], [90, -0.215], [180, -0.225]]), abre: 0.05, mete: 0.12, hondo: 0.007, pico: 0.008 });
			flequillo(f, 0, [[-56, 0.03, 0.05], [56, 0.03, 0.05], [-38, 0.062, 0.056], [38, 0.062, 0.056], [-19, 0.07, 0.056], [19, 0.07, 0.056], [0, 0.073, 0.056]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 58, 0.11, 0.032), sobre(s * 66, 0.0, 0.046), sobre(s * 69, -0.12, 0.05), sobre(s * 60, -0.215, 0.034)], hoja(0.05), 0.5);
			break;
		case 'largo': {
			const n = carga ? -0.27 : -0.47;
			manto(f, { g: 0.034, e: lado([[58, 0.02], [68, -0.27], [88, -0.33], [112, -0.36], [150, n], [180, n]]), abre: 0.04, mete: 0.1, ondas: 13, hondo: 0.008, pico: 0.03 });
			flequillo(f, 14, [[60, 0.02, 0.054], [46, 0.055, 0.052], [32, 0.085, 0.046], [-60, 0.02, 0.056], [-44, 0.05, 0.06], [-25, 0.07, 0.062], [-6, 0.085, 0.056]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 60, 0.1, 0.03), sobre(s * 66, -0.02, 0.044), sobre(s * 67, -0.17, 0.046), sobre(s * 62, -0.33, 0.03)], hoja(0.052), 0.5);
			break;
		}
		case 'coletas':
			manto(f, { g: 0.026, e: lado([[62, 0.05], [80, -0.02], [100, -0.05], [130, -0.13], [180, -0.17]]), pico: 0.006, cine: 1 });
			flequillo(f, 0, [[-60, 0.0, 0.044], [60, 0.0, 0.044], [-43, 0.05, 0.054], [43, 0.05, 0.054], [-22, 0.068, 0.058], [22, 0.068, 0.058], [0, 0.075, 0.056]]);
			for (const s of S) { liga(f, [s * 0.305, y + 0.075, -0.09], 0.05); gajo(f, [[s * 0.29, y + 0.075, -0.09], [s * 0.375, y + 0.075, -0.1], [s * 0.42, y - 0.03, -0.09], [s * 0.4, y - 0.15, -0.07], [s * 0.45, y - 0.225, -0.05]], (t) => 0.034 + 0.062 * Math.sin(Math.min(1, t * 1.9) * Math.PI / 2) * (t > 0.5 ? 1 - Math.pow((t - 0.5) * 2, 2) : 1) - (t > 0.85 ? (t - 0.85) * 0.22 : 0), 0.85, [0, y, -0.09], 12, 15, 0.07); }
			break;
		case 'cola': {
			manto(f, { g: 0.022, e: borde([0, 0.13], [44, 0.115], [62, 0.06], [82, 0.0], [104, -0.03], [140, -0.12], [180, -0.16]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, -24, [[-56, 0.02, 0.046], [-40, 0.07, 0.046], [58, 0.015, 0.05], [42, 0.055, 0.056], [20, 0.076, 0.058], [-3, 0.088, 0.054]]);
			const a = tapado ? -0.02 : 0.215, z = tapado ? -0.27 : -0.17; liga(f, [0, y + a, z], 0.062);
			gajo(f, [[0, y + a, z + 0.02], [0, y + a + (tapado ? 0.03 : 0.1), z - 0.09], [0, y + a - 0.06, z - 0.2], [0.01, y + a - 0.24, z - 0.13], [0.03, y + a - 0.4, z - 0.17]], (t) => 0.04 + 0.07 * Math.sin(Math.min(1, t * 1.8) * Math.PI / 2) * (t > 0.55 ? 1 - Math.pow((t - 0.55) / 0.45, 1.8) : 1) - (t > 0.8 ? (t - 0.8) * 0.19 : 0), 0.85, [0, y, 0], 14, 15, 0.07);
			break;
		}
		case 'mono':
			manto(f, { g: 0.022, e: borde([0, 0.13], [44, 0.115], [62, 0.06], [82, 0.0], [104, -0.03], [140, -0.12], [180, -0.16]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, 22, [[56, 0.03, 0.046], [40, 0.075, 0.046], [-58, 0.015, 0.05], [-42, 0.055, 0.056], [-20, 0.076, 0.058], [3, 0.09, 0.054]]);
			for (const s of S) gajo(f, [sobre(s * 64, 0.08, 0.014), sobre(s * 69, 0.0, 0.022), sobre(s * 68, -0.08, 0.022), sobre(s * 62, -0.15, 0.014)], hoja(0.03), 0.5);
			if (tapado) mono(f, 0, y - 0.03, -0.3, 0.095); else { liga(f, [0, y + 0.255, -0.07], 0.08); mono(f, 0, y + 0.335, -0.08, 0.118); }
			break;
		case 'dosmonos':
			manto(f, { g: 0.026, e: lado([[62, 0.04], [80, -0.02], [100, -0.05], [130, -0.13], [180, -0.17]]), pico: 0.006, cine: 1 });
			flequillo(f, 0, [[-60, -0.01, 0.044], [60, -0.01, 0.044], [-44, 0.045, 0.056], [44, 0.045, 0.056], [-22, 0.07, 0.06], [22, 0.07, 0.06], [-3, 0.105, 0.04]]);
			for (const s of S) { const p: V3 = tapado ? [s * 0.33, y - 0.02, -0.08] : [s * 0.205, y + 0.255, -0.05]; liga(f, tapado ? [s * 0.285, y - 0.02, -0.08] : [s * 0.17, y + 0.2, -0.05], 0.068); mono(f, p[0], p[1], p[2], 0.092); }
			break;
		case 'recto': {
			const n = carga ? -0.27 : -0.54;
			manto(f, { g: 0.034, e: lado([[58, 0.02], [67, -0.2], [84, -0.23], [92, n + 0.04], [120, n], [180, n]]), abre: 0.02, mete: 0.04, ondas: 18, hondo: 0.005, pico: 0.006 });
			flequillo(f, 0, [[-54, 0.02, 0.05], [54, 0.02, 0.05], [-36, 0.045, 0.054], [36, 0.045, 0.054], [-18, 0.05, 0.054], [18, 0.05, 0.054], [0, 0.052, 0.054]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 58, 0.11, 0.032), sobre(s * 65, 0.0, 0.044), sobre(s * 67, -0.12, 0.046), sobre(s * 64, -0.2, 0.036)], (t) => 0.05 * (0.7 + 0.3 * Math.sin(t * 3)) * (t > 0.93 ? (1 - t) * 14 : 1), 0.5);
			break;
		}
		case 'colasL':
			manto(f, { g: 0.026, e: lado([[62, 0.05], [80, -0.02], [100, -0.05], [130, -0.13], [180, -0.17]]), pico: 0.006, cine: 1 });
			flequillo(f, 0, [[-60, 0.0, 0.044], [60, 0.0, 0.044], [-43, 0.05, 0.054], [43, 0.05, 0.054], [-22, 0.068, 0.058], [22, 0.068, 0.058], [0, 0.09, 0.05]]);
			for (const s of S) { const a = tapado ? 0.0 : 0.17; liga(f, [s * 0.285, y + a, -0.09], 0.054); gajo(f, [[s * 0.27, y + a, -0.09], [s * 0.37, y + a + 0.035, -0.11], [s * 0.45, y + a - 0.13, -0.11], [s * 0.42, y + a - 0.34, -0.1], [s * 0.45, y + a - 0.55, -0.12], [s * 0.42, y + a - 0.7, -0.09]], (t) => 0.034 + 0.056 * Math.sin(Math.min(1, t * 2.4) * Math.PI / 2) * (t > 0.6 ? 1 - Math.pow((t - 0.6) / 0.4, 1.7) : 1) - (t > 0.85 ? (t - 0.85) * 0.22 : 0), 0.85, [0, y, -0.09], 16, 13, 0.07); }
			break;
		case 'conlazo': {
			manto(f, { g: 0.026, e: lado([[60, 0.03], [76, -0.08], [100, -0.13], [140, -0.19], [180, -0.21]]), hondo: 0.006, ondas: 14, pico: 0.004 });
			flequillo(f, -26, [[-58, 0.02, 0.05], [-42, 0.065, 0.048], [58, 0.015, 0.054], [42, 0.05, 0.06], [20, 0.072, 0.062], [-4, 0.086, 0.056]], 0.028);
			for (const s of S) gajo(f, [sobre(s * 60, 0.1, 0.024), sobre(s * 67, -0.02, 0.034), sobre(s * 67, -0.14, 0.034), sobre(s * 63, -0.25, 0.024)], hoja(0.036), 0.5);
			gajo(f, [[0, y - 0.18, -0.22], [0, y - 0.24, -0.3], [0.01, y - 0.38, -0.27], [0.02, y - 0.52, -0.25]], (t) => 0.045 + 0.045 * Math.sin(Math.min(1, t * 2) * Math.PI / 2) * (t > 0.5 ? 1 - Math.pow((t - 0.5) * 2, 1.8) : 1) - (t > 0.8 ? (t - 0.8) * 0.2 : 0), 0.85, [0, y, 0], 12, 13, 0.07);
			f.tela(T.liso, 32, () => { for (const s of S) f.en(s * 0.07, y - 0.2, -0.3, 0, 0, s * 0.3, () => f.cojin(0, 0, 0, 0.12, 0.095, 0.045, 0xef3f6b, 0.02, 2)); f.bola(0, y - 0.2, -0.31, 0.032, 0xef3f6b, 1, 0.8, 9); });
			break;
		}
		case 'nubecita':
			manto(f, { g: 0.044, globo: 0.03, e: lado([[60, 0.03], [72, -0.1], [92, -0.14], [130, -0.17], [180, -0.19]]), ondas: 9, hondo: 0.014, pico: 0.02, cine: 0.6 });
			flequillo(f, 18, [[58, 0.02, 0.058], [42, 0.055, 0.056], [27, 0.08, 0.05], [-60, 0.02, 0.058], [-42, 0.05, 0.064], [-21, 0.068, 0.066], [-2, 0.084, 0.058]], 0.036);
			for (const s of S) for (const [a, h, r] of [[72, 0.02, 0.06], [80, -0.08, 0.062], [104, -0.13, 0.066], [134, -0.15, 0.066]]) { const p = sobre(s * a, h, 0.034); f.bola(p[0], p[1], p[2], r, PELO, 0.95, 1, 11); }
			break;
		case 'afro': f.tela(T.peluche, 64, () => {
			if (tapado) { manto(f, { g: 0.05, e: lado([[60, 0.04], [74, -0.12], [100, -0.16], [180, -0.18]]), ondas: 9, hondo: 0.012, pico: 0.02 }); for (const s of S) { f.bola(s * 0.28, y + 0.0, -0.03, 0.11, PELO, 1.1, 1.15, 12); f.bola(s * 0.27, y - 0.1, -0.08, 0.1, PELO, 1, 1.1, 10); } return; }
			manto(f, { g: 0.035, globo: 0.135, e: borde([0, 0.14], [40, 0.125], [58, 0.06], [70, -0.05], [92, -0.13], [180, -0.19]), cine: 0.7, ondas: 10, hondo: 0.007, pico: 0.014, cols: 72 }); manto(f, { g: 0.05, e: borde([0, 0.15], [40, 0.135], [58, 0.07], [70, -0.05], [92, -0.12], [180, -0.17]), cine: 0.7, cols: 40, pico: 0 });
			for (let k = -4; k <= 4; k++) { const a = k * 15, [x, yy, z] = sobre(a, 0.165 - Math.abs(k) * 0.011, 0.03); f.bola(x, yy, z, 0.058, PELO, 0.85, 0.85, 9); }
		}); break;
		case 'rizos':
			manto(f, { g: 0.03, e: lado([[60, 0.03], [72, -0.12], [100, -0.17], [180, -0.2]]) });
			f.tela(T.pelo, 64, () => {
				const rizo = (a: number, h: number, l: number, r: number, g = 0.04) => { const p: V3[] = []; for (let k = 0; k <= 12; k++) { const t = k / 12, w = t * Math.PI * 2 * (l / 0.085), q = sobre(a, h - t * l, g); const c = Math.cos(a * GR), s = Math.sin(a * GR); p.push([q[0] + c * Math.sin(w) * r * 0.55 + s * Math.cos(w) * r * 0.35, q[1], q[2] - s * Math.sin(w) * r * 0.55 + c * Math.cos(w) * r * 0.35]); } gajo(f, p, (t) => r * Math.min(1, t * 7) * (0.75 + 0.25 * Math.sin(t * Math.PI)) * (t > 0.86 ? 1 - (t - 0.86) * 4.6 : 1), 0.85, [0, y, 0], 20, 7); };
				for (const s of S) { rizo(s * 66, 0.12, 0.33, 0.044); rizo(s * 82, 0.14, 0.4, 0.05); rizo(s * 101, 0.14, 0.4, 0.052); rizo(s * 121, 0.14, 0.42, 0.054); rizo(s * 142, 0.14, 0.42, 0.056); rizo(s * 164, 0.14, 0.44, 0.056); }
				for (const [a, h, r] of [[-54, 0.115, 0.05], [-36, 0.13, 0.054], [-17, 0.14, 0.054], [2, 0.142, 0.054], [21, 0.137, 0.054], [39, 0.128, 0.054], [56, 0.112, 0.05]]) { const [x, yy, z] = sobre(a, h - (tapado ? 0.035 : 0), tapado ? 0.008 : 0.022); f.bola(x, yy, z, r * (tapado ? 0.8 : 1), PELO, 0.95, 0.9, 10); }
				if (!tapado) for (const [a, h, r] of [[0, 0.235, 0.075], [55, 0.225, 0.075], [-55, 0.225, 0.075], [110, 0.225, 0.075], [-110, 0.225, 0.075], [180, 0.225, 0.075]]) { const [x, yy, z] = sobre(a, h, 0.02); f.bola(x, yy, z, r, PELO, 0.8, 1, 12); }
			});
			break;
		case 'trenzas':
			manto(f, { g: 0.024, e: borde([0, 0.135], [40, 0.12], [58, 0.05], [72, -0.05], [92, -0.09], [140, -0.16], [180, -0.17]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, 0, [[-62, -0.02, 0.048], [62, -0.02, 0.048], [-46, 0.05, 0.058], [46, 0.05, 0.058], [-25, 0.09, 0.058], [25, 0.09, 0.058], [-8, 0.125, 0.034], [8, 0.125, 0.034]]);
			for (const s of S) trenzado(f, (t) => [s * (0.272 + 0.03 * Math.sin(t * 2.6)), y - 0.03 - t * 0.33, 0.0 + 0.06 * t], s, 0.04, 0.043, 4);
			break;
		case 'puntas':
			manto(f, { e: lado([[62, 0.05], [74, -0.03], [84, 0.02], [98, 0.02], [116, -0.09], [180, -0.17]]), pico: 0.02, ondas: 9, cine: 1 });
			flequillo(f, 6, [[-60, 0.05, 0.046], [60, 0.045, 0.046], [-44, 0.065, 0.05], [44, 0.06, 0.05], [-24, 0.085, 0.05], [26, 0.08, 0.05], [2, 0.09, 0.046]]);
			if (!tapado) for (const [a, h, l, w] of [[-52, 0.205, 0.13, 0.068], [-24, 0.215, 0.15, 0.07], [5, 0.22, 0.165, 0.074], [33, 0.215, 0.15, 0.07], [58, 0.2, 0.13, 0.068], [-92, 0.2, 0.14, 0.074], [92, 0.2, 0.14, 0.074], [-70, 0.243, 0.17, 0.072], [70, 0.243, 0.17, 0.072], [180, 0.238, 0.17, 0.08], [-132, 0.19, 0.15, 0.078], [132, 0.19, 0.15, 0.078], [180, 0.13, 0.13, 0.08], [-112, 0.09, 0.1, 0.066], [112, 0.09, 0.1, 0.066], [-150, 0.05, 0.11, 0.072], [150, 0.05, 0.11, 0.072]]) { const p = sobre(a, h, -0.01), n = uni([p[0] * 0.95, Math.max(0, p[1] - y) * 1.35, p[2] * 0.75 - 0.03]); gajo(f, [p, [p[0] + n[0] * l * 0.55, p[1] + n[1] * l * 0.55, p[2] + n[2] * l * 0.55], [p[0] + n[0] * l, p[1] + n[1] * l + 0.03, p[2] + n[2] * l - 0.03]], (t) => w * Math.pow(Math.max(0, 1 - Math.pow(t, 1.35)), 0.9), 0.8, [0, y, 0], 7, 9); }
			break;
		case 'rapado': f.tela(T.peluche, 64, () => manto(f, { g: 0.009, e: borde([0, 0.125], [38, 0.115], [52, 0.1], [60, 0.03], [74, -0.03], [84, 0.02], [98, 0.02], [114, -0.09], [180, -0.16]), hondo: 0, pico: 0, cine: 1 })); break;
		case 'paje':
			manto(f, { g: 0.042, e: borde([0, 0.045], [46, 0.045], [60, 0.0], [72, -0.13], [90, -0.15], [180, -0.17]), mete: 0.09, abre: 0.02, hondo: 0.005, ondas: 20, pico: 0.004 });
			for (const s of S) gajo(f, [sobre(s * 58, 0.12, 0.03), sobre(s * 66, 0.02, 0.044), sobre(s * 69, -0.07, 0.046), sobre(s * 63, -0.15, 0.032)], hoja(0.046), 0.5);
			break;
		case 'pixie':
			manto(f, { g: 0.03, e: lado([[60, 0.02], [72, -0.09], [84, -0.03], [100, -0.05], [120, -0.12], [180, -0.19]]), cine: 1, pico: 0.02 });
			flequillo(f, 38, [[-60, -0.015, 0.05], [-48, 0.03, 0.058], [-30, 0.052, 0.062], [-11, 0.066, 0.062], [9, 0.08, 0.056], [25, 0.095, 0.046], [60, 0.05, 0.046]], 0.034);
			for (const a of [150, 180, -150]) gajo(f, [sobre(a, -0.06, 0.02), sobre(a, -0.14, 0.03), sobre(a, -0.2, 0.06)], hoja(0.05), 0.5);
			if (!tapado) for (const [x, z, a] of [[0.05, -0.08, -0.1], [-0.04, -0.12, 0.08]]) gajo(f, [[x, y + 0.24, z], [x + a * 0.4, y + 0.285, z - 0.03], [x + a, y + 0.27, z - 0.08]], (t) => 0.05 * Math.pow(1 - t, 0.7), 0.7);
			break;
		case 'lado':
			manto(f, { g: 0.024, e: borde([0, 0.13], [44, 0.115], [62, 0.04], [80, -0.03], [104, -0.07], [140, -0.14], [180, -0.17]), hondo: 0.007, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, 30, [[-60, 0.0, 0.05], [-44, 0.045, 0.056], [-25, 0.068, 0.06], [-5, 0.083, 0.056], [12, 0.096, 0.048], [58, 0.03, 0.044]]);
			liga(f, [0.268, y - 0.1, -0.1], 0.054, 0xffb52e);
			gajo(f, [[0.25, y - 0.09, -0.1], [0.32, y - 0.12, -0.08], [0.375, y - 0.24, -0.02], [0.345, y - 0.37, 0.03], [0.4, y - 0.47, 0.03]], (t) => 0.036 + 0.056 * Math.sin(Math.min(1, t * 1.8) * Math.PI / 2) * (t > 0.55 ? 1 - Math.pow((t - 0.55) / 0.45, 1.8) : 1) - (t > 0.8 ? (t - 0.8) * 0.17 : 0), 0.85, [0, y - 0.2, 0], 14, 15, 0.07);
			break;
		case 'copete':
			manto(f, { g: 0.02, e: borde([0, 0.14], [40, 0.13], [54, 0.1], [62, 0.03], [74, -0.05], [84, 0.01], [98, 0.01], [116, -0.09], [180, -0.17]), cine: 1, pico: 0.006, hondo: 0.005 });
			if (tapado) flequillo(f, -30, [[-52, 0.07, 0.044], [48, 0.06, 0.05], [28, 0.08, 0.056], [6, 0.09, 0.056], [-14, 0.1, 0.05]]);
			else for (const [x, al, w] of [[-0.15, 0.27, 0.066], [0.15, 0.27, 0.066], [-0.08, 0.33, 0.078], [0.085, 0.335, 0.078], [0.0, 0.36, 0.085]]) gajo(f, [[x * 1.1, y + 0.125, 0.205], [x * 1.05, y + 0.2, 0.275], [x, y + al, 0.215], [x * 0.95, y + al + 0.005, 0.06], [x * 0.9, y + 0.245, -0.11], [x * 0.8, y + 0.18, -0.2]], (t) => w * (t < 0.12 ? 0.55 + t * 3.7 : t > 0.6 ? Math.max(0.05, 1 - Math.pow((t - 0.6) / 0.4, 1.6)) : 1), 0.78, [0, y, 0], 12, 11);
			break;
		case 'trenza':
			manto(f, { g: 0.026, e: lado([[60, 0.03], [76, -0.05], [96, -0.09], [140, -0.15], [180, -0.17]]), hondo: 0.007, ondas: 16, pico: 0.005, cine: 1 });
			flequillo(f, 20, [[56, 0.02, 0.05], [40, 0.07, 0.05], [-60, 0.0, 0.05], [-42, 0.05, 0.058], [-22, 0.07, 0.06], [2, 0.085, 0.056]]);
			gajo(f, [sobre(-150, -0.05, 0.0), sobre(-125, -0.12, 0.02), sobre(-104, -0.15, 0.03)], (t) => 0.05 + 0.012 * Math.sin(t * Math.PI), 0.8);
			trenzado(f, (t) => [-0.278 - 0.045 * Math.sin(t * 2.4), y - 0.13 - t * 0.36, -0.06 + 0.13 * Math.sin(t * 1.5)], -1, 0.043, 0.047, 4.6);
			break;
		case 'semi': {
			const n = carga ? -0.27 : -0.42;
			manto(f, { g: 0.03, e: lado([[58, 0.03], [68, -0.22], [88, -0.3], [112, -0.33], [150, n], [180, n]]), abre: 0.03, mete: 0.1, ondas: 13, hondo: 0.008, pico: 0.026 });
			flequillo(f, 0, [[-58, 0.02, 0.05], [58, 0.02, 0.05], [-40, 0.06, 0.054], [40, 0.06, 0.054], [-20, 0.09, 0.05], [20, 0.09, 0.05]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 60, 0.1, 0.03), sobre(s * 66, -0.02, 0.04), sobre(s * 67, -0.15, 0.042), sobre(s * 62, -0.29, 0.028)], hoja(0.046), 0.5);
			if (!tapado) { liga(f, [0, y + 0.25, -0.09], 0.07, 0x35c3b8); mono(f, 0, y + 0.31, -0.1, 0.09); }
			break;
		}
		case 'pompones': f.tela(T.peluche, 64, () => {
			manto(f, { g: 0.016, e: borde([0, 0.135], [40, 0.122], [58, 0.07], [72, 0.0], [92, -0.05], [140, -0.13], [180, -0.16]), cine: 1, pico: 0.004, hondo: 0.003 });
			for (const s of S) { const [x, h, z, r] = tapado ? [0.345, -0.03, -0.09, 0.115] : [0.255, 0.225, -0.06, 0.15]; liga(f, [s * (x - 0.05), y + h - (tapado ? 0 : 0.055), z], 0.075, 0xffb52e); f.bola(s * x, y + h, z, r, PELO, 0.96, 1, 14); for (let k = 0; k < 12; k++) { const g = k * 2.4, a = -0.75 + (k / 11) * 1.6, c = Math.sqrt(Math.max(0, 1 - a * a)); f.bola(s * x + Math.cos(g) * c * r * 0.68, y + h + a * r * 0.68, z + Math.sin(g) * c * r * 0.68, r * 0.5, PELO, 1, 1, 8); } }
		}); break;
		case 'cresta':
			f.tela(T.peluche, 64, () => manto(f, { g: 0.009, e: borde([0, 0.125], [38, 0.115], [52, 0.1], [60, 0.03], [74, -0.03], [84, 0.02], [98, 0.02], [114, -0.09], [180, -0.16]), hondo: 0, pico: 0, cine: 1 }));
			if (tapado) for (let k = 0; k < 3; k++) gajo(f, [sobre(-14 + k * 14, 0.17, 0.005), sobre(-14 + k * 15, 0.13, 0.03), sobre(-12 + k * 14, 0.085, 0.024)], hoja(0.05), 0.5);
			else for (let k = 0; k < 9; k++) { const g = 0.62 + (k / 8) * 2.55, c = Math.cos(g), s = Math.sin(g), l = 0.15 + 0.075 * Math.sin((k / 8) * Math.PI), R = [K.d / 2 - 0.035, K.h / 2 - 0.02]; gajo(f, [[0, y + s * R[1], c * R[0]], [0, y + s * (R[1] + l * 0.55), c * (R[0] + l * 0.55) - 0.01], [0, y + s * (R[1] + l), c * (R[0] + l) - 0.05]], (t) => 0.072 * Math.pow(Math.max(0, 1 - Math.pow(t, 1.5)), 0.85), 0.75, [1, y, 0], 7, 9); }
			break;
		case 'ondas': {
			const n = carga ? 0.68 : 1;
			manto(f, { g: 0.036, e: lado([[56, 0.03], [66, -0.16], [90, -0.24], [180, -0.28]]), abre: 0.05, ondas: 9, hondo: 0.01, pico: 0.02 });
			flequillo(f, 26, [[-60, 0.0, 0.056], [-44, 0.04, 0.06], [-24, 0.064, 0.062], [-3, 0.082, 0.058], [14, 0.098, 0.048], [60, 0.02, 0.05]], 0.034);
			const onda = (a: number, h: number, l: number, w: number, g = 0.034) => { const p: V3[] = []; for (let k = 0; k <= 9; k++) { const t = k / 9, d = 0.03 * Math.sin(t * 9.5 + a * 0.07) * Math.min(1, t * 3), q = sobre(a, h - t * l, g + 0.02 * t), u = a * GR; p.push([q[0] + Math.cos(u) * d, q[1], q[2] - Math.sin(u) * d]); } gajo(f, p, (t) => w * (0.6 + 0.4 * Math.sin(Math.min(1, t * 2.2) * Math.PI / 2)) * (t > 0.72 ? 1 - Math.pow((t - 0.72) / 0.28, 1.7) : 1), 0.62, [0, y - 0.1, 0], 18, 9); };
			for (const s of S) { onda(s * 64, 0.09, 0.42, 0.05, 0.03); onda(s * 80, 0.02, 0.44 * n, 0.062); onda(s * 100, 0.0, 0.46 * n, 0.066); onda(s * 121, 0.0, 0.47 * n, 0.07); onda(s * 143, 0.0, 0.48 * n, 0.072); onda(s * 166, 0.0, 0.5 * n, 0.074); }
			break;
		}
		case 'colitas':
			manto(f, { g: 0.026, e: borde([0, 0.13], [44, 0.115], [60, 0.04], [76, -0.06], [100, -0.1], [140, -0.15], [180, -0.17]), hondo: 0.007, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, 0, [[-60, 0.0, 0.046], [60, 0.0, 0.046], [-43, 0.05, 0.056], [43, 0.05, 0.056], [-22, 0.068, 0.058], [22, 0.068, 0.058], [0, 0.076, 0.056]]);
			for (const s of S) { liga(f, [s * 0.262, y - 0.135, -0.02], 0.046, 0x35c3b8); gajo(f, [[s * 0.25, y - 0.13, -0.03], [s * 0.3, y - 0.17, 0.0], [s * 0.315, y - 0.27, 0.04], [s * 0.285, y - 0.38, 0.06], [s * 0.31, y - 0.46, 0.075]], (t) => 0.03 + 0.042 * Math.sin(Math.min(1, t * 1.8) * Math.PI / 2) * (t > 0.55 ? 1 - Math.pow((t - 0.55) / 0.45, 1.7) : 1) - t * 0.026, 0.85, [0, y - 0.2, 0], 12, 12, 0.05); }
			break;
		case 'cortina': {
			const n = carga ? -0.27 : -0.42;
			manto(f, { g: 0.034, e: lado([[58, 0.0], [68, -0.24], [88, -0.31], [112, -0.35], [150, n], [180, n]]), abre: 0.05, mete: 0.08, ondas: 11, hondo: 0.009, pico: 0.03 });
			for (const s of S) for (const [a, h, w] of [[64, -0.13, 0.05], [54, -0.055, 0.056], [41, 0.02, 0.056], [26, 0.078, 0.05]]) gajo(f, [sobre(s * 2, tapado ? 0.15 : 0.222, tapado ? 0 : 0.016), sobre(s * a * 0.45, tapado ? 0.135 : 0.19, tapado ? 0.012 : 0.04), sobre(s * a * 0.85, tapado ? Math.min(0.1, (h + 0.16) / 2 + 0.02) : (h + 0.16) / 2 + 0.02, tapado ? 0.03 : 0.046), sobre(s * (a + 6), h, 0.036)], hoja(w), 0.5);
			break;
		}
		case 'delado':
			manto(f, { g: 0.03, e: borde([-180, -0.16], [-118, -0.09], [-98, 0.01], [-84, 0.01], [-74, -0.04], [-60, 0.05], [-44, 0.12], [0, 0.135], [44, 0.115], [58, 0.0], [68, -0.2], [92, -0.27], [140, -0.24], [180, -0.16]), mete: 0.1, hondo: 0.007, pico: 0.014, cine: 0.35 });
			for (const [a, h, w] of [[-34, 0.095, 0.044], [-14, 0.085, 0.056], [8, 0.07, 0.06], [30, 0.04, 0.062], [50, -0.02, 0.06], [64, -0.12, 0.054]]) gajo(f, [sobre(-52, 0.17, 0.012), sobre(-52 + (a + 52) * 0.4, 0.2, 0.04), sobre(-52 + (a + 52) * 0.8, (h + 0.18) / 2 + 0.015, 0.044), sobre(a, h, 0.034)], hoja(w), 0.55);
			for (const k of [0, 1]) f.tela(T.liso, 32, () => f.palo(sobre(-88, 0.07 - k * 0.04, 0.036), sobre(-112, 0.075 - k * 0.04, 0.036), 0.009, 0xffcf5a, 5));
			break;
		case 'burbujas': {
			manto(f, { g: 0.022, e: borde([0, 0.13], [44, 0.115], [62, 0.06], [82, 0.0], [104, -0.03], [140, -0.12], [180, -0.16]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, -20, [[-56, 0.02, 0.046], [-38, 0.07, 0.046], [58, 0.015, 0.05], [42, 0.055, 0.056], [20, 0.076, 0.058], [-2, 0.088, 0.054]]);
			const a = tapado ? -0.02 : 0.215, z = tapado ? -0.27 : -0.17, p: V3[] = [[0, y + a + 0.03, z - 0.07], [0.0, y + a - 0.045, z - 0.16], [0.01, y + a - 0.17, z - 0.17], [0.02, y + a - 0.285, z - 0.14], [0.03, y + a - 0.38, z - 0.12]], r = [0.078, 0.086, 0.08, 0.066, 0.045];
			liga(f, [0, y + a, z], 0.06); p.forEach((q, k) => { f.bola(q[0], q[1], q[2], r[k], PELO, k === 4 ? 1.5 : 0.92, 1, 14); if (k) liga(f, [(p[k - 1][0] + q[0]) / 2, (p[k - 1][1] + q[1]) / 2, (p[k - 1][2] + q[2]) / 2], 0.047, [LIGA, 0xffb52e, 0x35c3b8, 0xa57be8][k - 1]); });
			break;
		}
		case 'corona': {
			manto(f, { g: 0.024, e: borde([0, 0.13], [44, 0.115], [60, 0.05], [80, -0.02], [104, -0.05], [140, -0.13], [180, -0.16]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });
			flequillo(f, 12, [[58, 0.0, 0.034], [-58, 0.0, 0.034], [44, 0.07, 0.044], [-44, 0.06, 0.05], [-24, 0.082, 0.052], [-4, 0.096, 0.05], [22, 0.092, 0.046]]);
			// La trenza da la vuelta: gajos cruzados, uno sobre otro.
			const n = 26; for (let k = 0; k < n; k++) { const a = -180 + (k / n) * 360, d = k % 2 ? 1 : -1; if (tapado && Math.abs(a) < 100) continue; const h = tapado ? -0.02 : 0.168; gajo(f, [sobre(a - 9, h - d * 0.03, 0.02), sobre(a, h, 0.052), sobre(a + 10, h + d * 0.032, 0.022)], (t) => 0.012 + 0.03 * Math.sin(t * Math.PI), 0.85, [0, K.y, 0], 6, 8); }
			if (!tapado) for (const [a, c] of [[-70, 0xff7fa4], [-52, 0xffd98a], [62, 0xff7fa4]]) { const q = sobre(a, 0.17, 0.075); f.tela(T.liso, 32, () => f.bola(q[0], q[1], q[2], 0.024, c, 0.9, 0.9, 8)); }
			break;
		}
		case 'colarizos': {
			manto(f, { g: 0.024, e: borde([0, 0.13], [44, 0.115], [62, 0.06], [82, 0.0], [104, -0.03], [140, -0.12], [180, -0.16]), hondo: 0.009, ondas: 14, pico: 0.004, cine: 1 });
			flequillo(f, 26, [[56, 0.02, 0.046], [40, 0.07, 0.046], [-58, 0.015, 0.05], [-42, 0.055, 0.056], [-20, 0.076, 0.058], [4, 0.09, 0.054]]);
			const a = tapado ? -0.04 : 0.22, z = tapado ? -0.26 : -0.15; liga(f, [0, y + a, z], 0.066, 0xa57be8);
			for (let k = 0; k < 9; k++) { const g = (k / 9) * Math.PI * 2 + 0.3, r = k % 3 === 0 ? 0.05 : 0.11, x0 = Math.sin(g) * r, z0 = Math.cos(g) * r * 0.7, l = (0.34 + (k % 3) * 0.05) * (carga ? 0.7 : 1), p: V3[] = []; for (let i = 0; i <= 12; i++) { const t = i / 12, w = t * 15 + k, e = Math.min(1, t * 4); p.push([x0 * (0.3 + e * 0.9) + Math.cos(w) * 0.022 * e, y + a + 0.075 * Math.sin(Math.min(1, t * 3) * Math.PI) - t * l, z - 0.03 - 0.09 * e + z0 * e + Math.sin(w) * 0.022 * e]); } gajo(f, p, (t) => 0.024 + 0.018 * Math.sin(Math.min(1, t * 1.4) * Math.PI) - t * 0.008, 1, [0, y, 0], 24, 7); }
			break;
		}
		case 'rastas': {
			const n = carga ? 0.7 : 1;
			manto(f, { g: 0.03, e: lado([[60, 0.04], [72, -0.06], [100, -0.1], [180, -0.13]]), ondas: 18, hondo: 0.01, pico: 0.004 });
			const rasta = (a: number, h: number, l: number, g: number, cuenta: boolean) => { const p: V3[] = []; for (let k = 0; k <= 5; k++) { const t = k / 5, q = sobre(a + Math.sin(t * 3 + a) * 2.5, h - t * l, g + 0.012 * Math.sin(t * 5 + a)); p.push(q); } gajo(f, p, (t) => 0.029 + 0.004 * Math.cos(t * 26) - (t > 0.93 ? (t - 0.93) * 0.3 : 0), 1, [0, y - 0.1, 0], 14, 7); if (cuenta) { const q = p[4]; f.tela(T.liso, 32, () => f.bola(q[0], q[1], q[2], 0.037, a > 0 ? 0xffb52e : 0x35c3b8, 0.8, 1, 9)); } };
			for (const s of S) for (let k = 0; k < 9; k++) rasta(s * (64 + k * 13.6), 0.1 - k * 0.004, (0.34 + (k % 3) * 0.045 + k * 0.012) * (k < 2 ? 1 : n), 0.032 + (k % 2) * 0.018, k % 4 === 1);
			for (const [a, h] of [[-50, 0.05], [-33, 0.066], [-15, 0.078], [4, 0.082], [22, 0.076], [40, 0.062]]) gajo(f, [sobre(a * 0.3 + 10, 0.215, 0.016), sobre(a * 0.75, 0.185, 0.036), sobre(a, h, 0.026)], (t) => 0.031 * (t > 0.9 ? 0.75 : 1), 0.9, [0, y - 0.05, 0], 9, 7);
			if (!tapado) for (const [a, h] of [[0, 0.23], [70, 0.225], [-70, 0.225], [130, 0.225], [-130, 0.225], [180, 0.225]]) { const q = sobre(a, h, 0.0); gajo(f, [[q[0] * 0.2, y + 0.25, q[2] * 0.2], [q[0], q[1] + 0.03, q[2]], sobre(a, 0.15, 0.034)], () => 0.03, 0.9, [0, y - 0.05, 0], 8, 7); }
			break;
		}
	}
}
