// Los peinados. Todo el pelo nace de la forma de la cabeza y se abre en la cara: por debajo de la barbilla nunca hay nada.
import { P, type Forma } from './forma';
import { T } from './losas';

/** Medidas de la cabeza: una caja muy redonda. El frente es +Z. */
export const K = { w: 0.53, h: 0.45, d: 0.46, r: 0.2, y: 0.225 };
const PELO = P(2), GR = Math.PI / 180, LIGA = 0xef3f6b;
type V3 = [number, number, number];
const suave = (t: number) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const HC = K.h / 2 - K.r;

/** Un punto sobre la cabeza. `f` son grados desde el frente (90 es la oreja derecha), `h` la altura desde el centro y `g` cuánto se despega. */
function sobre(f: number, h: number, g: number): V3 {
	const R = K.r + g, dy = Math.max(0, h - HC), rr = Math.sqrt(Math.max(0, R * R - dy * dy)), a = f * GR, s = Math.sin(a), c = Math.cos(a), k = Math.min(1, (rr / R) * 1.6);
	return [(K.w / 2 - K.r) * Math.tanh(4 * s) * k + rr * s, K.y + h, (K.d / 2 - K.r) * Math.tanh(4 * c) * k + rr * c];
}
/** Une alturas dadas por ángulo. Es igual de los dos lados, salvo que se den ángulos negativos. */
const borde = (...p: [number, number][]) => { const dos = p[0][0] < 0; return (f: number) => { const a = dos ? f : Math.abs(f); for (let k = 1; k < p.length; k++) if (a <= p[k][0]) return p[k - 1][1] + (p[k][1] - p[k - 1][1]) * suave((a - p[k - 1][0]) / (p[k][0] - p[k - 1][0])); return p[p.length - 1][1]; }; };

interface Manto { g?: number; e: (f: number) => number; /** Cuánto se abre y cuánto se mete lo que cuelga. */ abre?: number; mete?: number; ondas?: number; hondo?: number; pico?: number; cols?: number; /** De 0 a 1: cuánto se pega a la nuca en vez de colgar. */ cine?: number; /** Cuánto se infla, sin despegarse del borde. */ globo?: number }
/** El manto: una cáscara de pelo con grosor que sigue la cabeza, cuelga derecho y termina donde diga `e`. */
function manto(f: Forma, { g = 0.03, e, abre = 0, mete = 0, ondas = 11, hondo = 0.006, pico = 0.012, cols = 66, cine = 0, globo = 0 }: Manto) {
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
/** Un gajo de pelo que sigue una curva. `an(t)` es su medio ancho y `gr` cuánto de eso es grosor. `centro` dice hacia dónde queda lo plano. */
function gajo(f: Forma, p: V3[], an: (t: number) => number, gr = 1, centro: V3 = [0, K.y - 0.05, 0], pasos = 8, lados = 10, surco = 0) {
	let ant = -1;
	for (let k = 0; k <= pasos; k++) {
		const t = k / pasos, q = cat(p, t), a = cat(p, Math.max(0, t - 0.03)), b = cat(p, Math.min(1, t + 0.03)), tan = uni([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), fu = uni([q[0] - centro[0], q[1] - centro[1], q[2] - centro[2]]), lado = uni(cruz(tan, fu)), sal = cruz(lado, tan), w = Math.max(0.0008, an(t)), e = f.v.length / 16, incl = (an(Math.max(0, t - 0.05)) - an(Math.min(1, t + 0.05))) * 4;
		for (let c = 0; c <= lados; c++) { const g = (c / lados) * Math.PI * 2, x = Math.cos(g), y = Math.sin(g), r = w * (1 + surco * Math.cos(g * 5)); f.vert(q[0] + lado[0] * x * r + sal[0] * y * r * gr, q[1] + lado[1] * x * r + sal[1] * y * r * gr, q[2] + lado[2] * x * r + sal[2] * y * r * gr, lado[0] * x * gr + sal[0] * y + tan[0] * incl, lado[1] * x * gr + sal[1] * y + tan[1] * incl, lado[2] * x * gr + sal[2] * y + tan[2] * incl, PELO); }
		if (ant >= 0) for (let c = 0; c < lados; c++) f.i.push(ant + c, e + c, e + c + 1, ant + c, e + c + 1, ant + c + 1);
		ant = e;
	}
}
/** Mechón: ancho en el medio y en punta al final. */
const hoja = (w: number) => (t: number) => w * (t < 0.55 ? 0.62 + 0.38 * Math.sin((t / 0.55) * Math.PI / 2) : Math.pow(Math.max(0, 1 - (t - 0.55) / 0.45), 0.62));
/** El flequillo: mechones que nacen en la raya y se acuestan sobre la frente. */
function flequillo(f: Forma, raya: number, puntas: [number, number, number][], g = 0.026, alto = 0.225) { for (const [a, h, w] of puntas) { const m = (k: number) => raya + (a - raya) * k; gajo(f, [sobre(m(0.12), alto, g - 0.012), sobre(m(0.5), 0.195, g + 0.006), sobre(m(0.85), (0.175 + h) / 2 + 0.012, g + 0.008), sobre(a, h, g - 0.006)], hoja(w), 0.36); } }
const liga = (f: Forma, p: V3, r: number, c = LIGA) => f.tela(T.liso, 32, () => f.bola(p[0], p[1], p[2], r, c, 0.75, 1, 10));
/** Moño enrollado. */
function mono(f: Forma, x: number, y: number, z: number, r: number) { f.bola(x, y, z, r, PELO, 0.95, 1, 18); f.en(x, y, z, 0.35, 0, -0.3, () => { for (const [d, l] of [[0, 1], [2.1, 0.85], [4.2, 0.92]]) { const p: V3[] = []; for (let k = 0; k <= 8; k++) { const t = k / 8, a = d + t * 2.5, h = -0.62 + t * 1.5 * l, q = Math.sqrt(Math.max(0, 1 - h * h)); p.push([Math.cos(a) * r * q * 0.92, h * r * 0.88, Math.sin(a) * r * q * 0.92]); } gajo(f, p, (t) => r * 0.27 * Math.sin(Math.min(1, t * 1.02 + 0.02) * Math.PI), 0.62, [0, 0, 0], 14, 8); } }); }

export function peinado(f: Forma, id: string, tapado: boolean, carga: boolean) {
	const y = K.y, S = [-1, 1];
	const lado = (q: [number, number][]) => borde([0, 0.135], [44, 0.12], ...q);
	switch (id) {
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
			for (const s of S) { const q = (t: number): V3 => [s * (0.272 + 0.03 * Math.sin(t * 2.6)), y - 0.03 - t * 0.33, 0.0 + 0.06 * t]; for (const fase of [0, 1, 2]) { const p: V3[] = []; for (let k = 0; k <= 15; k++) { const t = k / 15, w = t * Math.PI * 4 + (fase * Math.PI * 2) / 3, c = q(t), r = 0.04 * (1 - t * 0.3); p.push([c[0] + Math.sin(w) * r * 0.35, c[1], c[2] + Math.sin(w) * r]); p[k][0] += s * Math.sin(w * 2) * r * 0.5; } gajo(f, p, (t) => 0.043 * (1 - t * 0.28), 0.85, [0, y - 0.2, 0], 24, 7); } const b = q(1); liga(f, [b[0], b[1] - 0.005, b[2]], 0.042, 0xffb52e); gajo(f, [[b[0], b[1], b[2]], [b[0], b[1] - 0.045, b[2]], [b[0] + s * 0.012, b[1] - 0.1, b[2] + 0.01]], (t) => 0.02 + 0.03 * Math.sin(Math.min(1, t * 2) * Math.PI / 2) * (1 - t) - t * 0.018, 0.9, [0, y - 0.3, 0], 7, 8); }
			break;
		case 'puntas':
			manto(f, { e: lado([[62, 0.05], [74, -0.03], [84, 0.02], [98, 0.02], [116, -0.09], [180, -0.17]]), pico: 0.02, ondas: 9, cine: 1 });
			flequillo(f, 6, [[-60, 0.05, 0.046], [60, 0.045, 0.046], [-44, 0.065, 0.05], [44, 0.06, 0.05], [-24, 0.085, 0.05], [26, 0.08, 0.05], [2, 0.09, 0.046]]);
			if (!tapado) for (const [a, h, l, w] of [[-52, 0.205, 0.13, 0.068], [-24, 0.215, 0.15, 0.07], [5, 0.22, 0.165, 0.074], [33, 0.215, 0.15, 0.07], [58, 0.2, 0.13, 0.068], [-92, 0.2, 0.14, 0.074], [92, 0.2, 0.14, 0.074], [-70, 0.243, 0.17, 0.072], [70, 0.243, 0.17, 0.072], [180, 0.238, 0.17, 0.08], [-132, 0.19, 0.15, 0.078], [132, 0.19, 0.15, 0.078], [180, 0.13, 0.13, 0.08], [-112, 0.09, 0.1, 0.066], [112, 0.09, 0.1, 0.066], [-150, 0.05, 0.11, 0.072], [150, 0.05, 0.11, 0.072]]) { const p = sobre(a, h, -0.01), n = uni([p[0] * 0.95, Math.max(0, p[1] - y) * 1.35, p[2] * 0.75 - 0.03]); gajo(f, [p, [p[0] + n[0] * l * 0.55, p[1] + n[1] * l * 0.55, p[2] + n[2] * l * 0.55], [p[0] + n[0] * l, p[1] + n[1] * l + 0.03, p[2] + n[2] * l - 0.03]], (t) => w * Math.pow(Math.max(0, 1 - Math.pow(t, 1.35)), 0.9), 0.8, [0, y, 0], 7, 9); }
			break;
		case 'rapado': f.tela(T.peluche, 64, () => manto(f, { g: 0.009, e: borde([0, 0.125], [38, 0.115], [52, 0.1], [60, 0.03], [74, -0.03], [84, 0.02], [98, 0.02], [114, -0.09], [180, -0.16]), hondo: 0, pico: 0, cine: 1 })); break;
	}
}
