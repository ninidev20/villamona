// Más peinados. Llegan aparte, con la ropa nueva; las herramientas y las medidas están en `pelo.ts`.
import type { Forma } from './forma';
import { T } from './losas';
import { borde, flequillo, gajo, hoja, K, liga, manto, PELO, sobre, trenzado, type V3 } from './pelo';

const GR = Math.PI / 180, S = [-1, 1] as const, lado = (q: [number, number][]) => borde([0, 0.135], [44, 0.12], ...q);
/** Ancho de una cola: nace angosta, se llena y acaba en punta. */
const cola = (a: number, b: number, llena = 1.9, fin = 0.55) => (t: number) => Math.max(0.002, a + b * Math.sin(Math.min(1, t * llena) * Math.PI / 2) * (t > fin ? 1 - Math.pow((t - fin) / (1 - fin), 1.8) : 1) - (t > 0.85 ? (t - 0.85) * a * 6.5 : 0));
/** Un mechón que cuelga haciendo ondas pegado a la cabeza. */
function onda(f: Forma, a: number, h: number, l: number, w: number, g = 0.034, vueltas = 9.5) { const p: V3[] = []; for (let k = 0; k <= 9; k++) { const t = k / 9, d = 0.03 * Math.sin(t * vueltas + a * 0.07) * Math.min(1, t * 3), q = sobre(a, h - t * l, g + 0.02 * t), u = a * GR; p.push([q[0] + Math.cos(u) * d, q[1], q[2] - Math.sin(u) * d]); } gajo(f, p, (t) => w * (0.6 + 0.4 * Math.sin(Math.min(1, t * 2.2) * Math.PI / 2)) * (t > 0.72 ? 1 - Math.pow((t - 0.72) / 0.28, 1.7) : 1), 0.62, [0, K.y - 0.1, 0], 16, 9); }
/** Pelo recogido hacia atrás, que deja las orejas al aire. */
const recogido = (f: Forma, g = 0.024) => manto(f, { g, e: borde([0, 0.13], [44, 0.115], [62, 0.05], [80, -0.01], [104, -0.04], [140, -0.12], [180, -0.16]), hondo: 0.008, ondas: 16, pico: 0.004, cine: 1 });

export function peinar2(f: Forma, id: string, tapado: boolean, carga: boolean): boolean {
	const y = K.y, corto = carga ? 0.62 : 1;
	switch (id) {
		case 'galaxia':
			recogido(f, 0.026); flequillo(f, 0, [[-58, 0.02, 0.046], [58, 0.02, 0.046], [-40, 0.066, 0.052], [40, 0.066, 0.052], [-20, 0.1, 0.05], [20, 0.1, 0.05]]);
			for (const s of S) { liga(f, [s * 0.272, y + 0.0, -0.05], 0.075, 0xffcf5a); f.bola(s * 0.33, y + 0.0, -0.05, 0.115, PELO, 0.98, 0.62, 16); f.en(s * 0.37, y + 0.0, -0.05, 0, 0, 0, () => { for (const [r, w] of [[0.088, 0.027], [0.045, 0.026]]) { const p: V3[] = []; for (let k = 0; k <= 12; k++) { const a = (k / 12) * Math.PI * 2; p.push([s * (0.012 + (0.09 - r) * 0.42), Math.sin(a) * r, Math.cos(a) * r]); } gajo(f, p, () => w, 0.9, [0, 0, 0], 16, 7); } }); }
			return true;
		case 'mediascolas': {
			const n = carga ? -0.27 : -0.44;
			manto(f, { g: 0.03, e: lado([[58, 0.03], [68, -0.2], [88, -0.29], [112, -0.33], [150, n], [180, n]]), abre: 0.04, mete: 0.08, ondas: 13, hondo: 0.008, pico: 0.03 });
			flequillo(f, 0, [[-58, 0.01, 0.048], [58, 0.01, 0.048], [-41, 0.05, 0.055], [41, 0.05, 0.055], [-21, 0.068, 0.058], [21, 0.068, 0.058], [0, 0.076, 0.052]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 60, 0.1, 0.03), sobre(s * 66, -0.02, 0.04), sobre(s * 67, -0.15, 0.042), sobre(s * 62, -0.28, 0.028)], hoja(0.044), 0.5);
			if (!tapado) for (const s of S) { liga(f, [s * 0.185, y + 0.225, -0.02], 0.05, 0xff7fa4); gajo(f, [[s * 0.17, y + 0.215, -0.02], [s * 0.25, y + 0.3, -0.03], [s * 0.36, y + 0.235, -0.03], [s * 0.4, y + 0.09, -0.02], [s * 0.44, y + 0.02, 0.0]], cola(0.03, 0.05), 0.85, [0, y, -0.03], 12, 13, 0.07); }
			return true;
		}
		case 'trenzasL':
			recogido(f); flequillo(f, 0, [[-60, 0.0, 0.046], [60, 0.0, 0.046], [-43, 0.05, 0.056], [43, 0.05, 0.056], [-22, 0.068, 0.058], [22, 0.068, 0.058], [0, 0.076, 0.056]]);
			for (const s of S) { const a = tapado ? -0.04 : 0.14; liga(f, [s * 0.275, y + a, -0.08], 0.05); trenzado(f, (t) => [s * (0.3 + 0.075 * Math.sin(Math.min(1, t * 3) * Math.PI / 2) + 0.02 * Math.sin(t * 5)), y + a - 0.01 - t * (tapado ? 0.5 : 0.66), -0.08 + 0.02 * Math.sin(t * 4)], s, 0.044, 0.048, 7); }
			return true;
		case 'cascada':
			manto(f, { g: 0.03, e: borde([-180, -0.2], [-120, -0.24], [-92, -0.24], [-70, -0.18], [-58, 0.0], [-44, 0.12], [0, 0.135], [44, 0.115], [60, 0.03], [76, -0.05], [98, -0.06], [140, -0.13], [180, -0.2]), hondo: 0.008, ondas: 12, pico: 0.012, cine: 0.6 });
			flequillo(f, 30, [[-60, -0.01, 0.056], [-44, 0.036, 0.06], [-25, 0.062, 0.062], [-4, 0.082, 0.058], [14, 0.098, 0.048], [58, 0.03, 0.046]], 0.032);
			for (const [a, h, l, w] of [[-62, 0.08, 0.5, 0.052], [-74, 0.02, 0.62, 0.062], [-88, 0.0, 0.66, 0.066], [-104, -0.02, 0.62, 0.066], [-122, -0.03, 0.54, 0.064]]) onda(f, a, h, l * (carga && a < -95 ? 0.6 : 1), w, 0.036, 11);
			if (!tapado) f.tela(T.liso, 32, () => { const p = sobre(66, 0.075, 0.045); for (let k = 0; k < 5; k++) { const g = k * 1.257; f.bola(p[0] + 0.012, p[1] + Math.sin(g) * 0.03, p[2] + Math.cos(g) * 0.03, 0.02, 0xff7fa4, 1, 0.7, 8); } f.bola(p[0] + 0.02, p[1], p[2], 0.017, 0xffcf5a, 1, 0.9, 8); });
			return true;
		case 'volteado':
			manto(f, { g: 0.034, e: lado([[58, 0.02], [68, -0.15], [90, -0.17], [180, -0.18]]), hondo: 0.007, pico: 0.006, cine: 0.25 });
			flequillo(f, -22, [[-56, 0.02, 0.05], [-38, 0.06, 0.054], [58, 0.0, 0.054], [41, 0.042, 0.06], [20, 0.066, 0.062], [-3, 0.082, 0.058], [-20, 0.09, 0.046]], 0.032);
			for (let k = 0; k < 13; k++) { const a = 66 + k * 19, u = a * GR, q = sobre(a, -0.06, 0.02), r = sobre(a, -0.17, 0.03); gajo(f, [q, r, [r[0] + Math.sin(u) * 0.045, r[1] - 0.03, r[2] + Math.cos(u) * 0.045], [r[0] + Math.sin(u) * 0.105, r[1] + 0.022, r[2] + Math.cos(u) * 0.105]], (t) => 0.058 * (0.75 + 0.25 * Math.sin(t * 3)) * (t > 0.6 ? 1 - Math.pow((t - 0.6) / 0.4, 1.6) * 0.94 : 1), 0.5, [0, y - 0.1, 0], 9, 9); }
			return true;
		case 'capas':
			manto(f, { g: 0.032, e: lado([[60, 0.02], [70, -0.12], [82, -0.06], [98, -0.08], [116, -0.2], [180, -0.26]]), cine: 0.5, pico: 0.03, ondas: 13, hondo: 0.01 });
			flequillo(f, 10, [[-60, -0.01, 0.052], [60, -0.01, 0.052], [-45, 0.03, 0.05], [46, 0.03, 0.05], [-29, 0.066, 0.046], [31, 0.06, 0.046], [-13, 0.05, 0.044], [4, 0.072, 0.046], [18, 0.048, 0.042]], 0.034);
			for (const s of S) { gajo(f, [sobre(s * 62, 0.09, 0.03), sobre(s * 68, -0.03, 0.046), sobre(s * 66, -0.15, 0.036)], hoja(0.05), 0.55); for (const [a, h, l] of [[108, -0.04, 0.24], [128, 0.0, 0.3], [150, 0.02, 0.35], [172, 0.02, 0.36]]) gajo(f, [sobre(s * a, h, 0.03), sobre(s * a, h - l * 0.5, 0.05), sobre(s * (a - 4), h - l * 0.85, 0.05), sobre(s * (a - 10), h - l, 0.09)], hoja(0.064), 0.5); }
			if (!tapado) for (const [a, h] of [[30, 0.2], [-60, 0.19], [120, 0.2], [-140, 0.19], [180, 0.2]]) { const q = sobre(a, h, 0.01), u = a * GR; gajo(f, [q, [q[0] + Math.sin(u) * 0.05, q[1] + 0.035, q[2] + Math.cos(u) * 0.05], [q[0] + Math.sin(u) * 0.12, q[1] - 0.01, q[2] + Math.cos(u) * 0.12]], hoja(0.05), 0.55); }
			return true;
		case 'lazopelo': {
			const n = carga ? -0.27 : -0.5;
			manto(f, { g: 0.032, e: lado([[58, 0.02], [67, -0.22], [86, -0.3], [112, -0.35], [150, n], [180, n]]), abre: 0.03, mete: 0.06, ondas: 15, hondo: 0.006, pico: 0.014 });
			flequillo(f, 0, [[-54, 0.02, 0.05], [54, 0.02, 0.05], [-36, 0.045, 0.054], [36, 0.045, 0.054], [-18, 0.052, 0.054], [18, 0.052, 0.054], [0, 0.054, 0.054]], 0.03);
			for (const s of S) gajo(f, [sobre(s * 59, 0.1, 0.03), sobre(s * 66, -0.02, 0.042), sobre(s * 67, -0.16, 0.044), sobre(s * 62, -0.31, 0.028)], hoja(0.05), 0.5);
			if (tapado) return true;
			for (const s of S) { gajo(f, [[s * 0.015, y + 0.26, -0.02], [s * 0.1, y + 0.38, -0.02], [s * 0.22, y + 0.375, -0.02], [s * 0.225, y + 0.265, -0.02], [s * 0.1, y + 0.255, -0.02], [s * 0.01, y + 0.27, -0.02]], (t) => 0.036 + 0.02 * Math.sin(t * Math.PI), 1.5, [s * 0.12, y + 0.31, -0.02], 16, 10); gajo(f, [[s * 0.02, y + 0.26, -0.04], [s * 0.07, y + 0.25, -0.14], [s * 0.12, y + 0.17, -0.23]], hoja(0.046), 0.5); }
			f.bola(0, y + 0.275, -0.015, 0.052, PELO, 1.05, 1.05, 12); return true;
		}
		case 'pufo': f.tela(T.peluche, 64, () => {
			manto(f, { g: 0.018, e: borde([0, 0.138], [40, 0.126], [58, 0.07], [72, 0.0], [92, -0.05], [140, -0.13], [180, -0.16]), cine: 1, pico: 0.004, hondo: 0.004, ondas: 22 });
			const [c, h, z, r] = tapado ? [0, -0.02, -0.3, 0.13] : [0, 0.33, -0.04, 0.185]; liga(f, tapado ? [0, y - 0.02, -0.235] : [0, y + 0.225, -0.03], tapado ? 0.09 : 0.125, 0x35c3b8);
			f.bola(c, y + h, z, r, PELO, 0.88, 1, 16); for (let k = 0; k < 22; k++) { const g = k * 2.4, a = -0.7 + (k / 21) * 1.65, q = Math.sqrt(Math.max(0, 1 - a * a)); f.bola(c + Math.cos(g) * q * r * 0.76, y + h + a * r * 0.66, z + Math.sin(g) * q * r * 0.76, r * 0.36, PELO, 1, 1, 8); }
			for (const s of S) for (let k = 0; k < 3; k++) { const p = sobre(s * (62 + k * 5), 0.05 - k * 0.045, 0.012); f.bola(p[0], p[1], p[2], 0.026 - k * 0.004, PELO, 1, 1, 7); }
		}); return true;
		case 'trencitas': {
			manto(f, { g: 0.012, e: borde([0, 0.135], [40, 0.124], [58, 0.07], [72, 0.0], [92, -0.05], [140, -0.12], [180, -0.15]), cine: 1, pico: 0.002, hondo: 0.002 });
			// Los surcos pegados, de la frente a la nuca.
			for (let k = -4; k <= 4; k++) { const x = k * 0.056, a = Math.sqrt(Math.max(0.05, 1 - (x / 0.29) ** 2)), p: V3[] = []; for (let i = 0; i <= 8; i++) { const g = 0.68 + (i / 8) * 2.5; p.push([x * (1 + 0.1 * Math.sin(g)), y + Math.max(-0.08, Math.sin(g) * (K.h / 2 + 0.008) * (0.55 + 0.45 * a)), Math.cos(g) * (K.d / 2 + 0.002) * (0.45 + 0.55 * a)]); } gajo(f, p, (t) => 0.026 * (0.8 + 0.2 * Math.sin(t * 60)), 0.75, [x * 0.6, y - 0.05, 0], 34, 7); }
			const CUENTA = [0xffcf5a, 0xff7fa4, 0x35c3b8, 0xfff6e6], cae = (a: number, l: number, k: number) => { const p: V3[] = []; for (let i = 0; i <= 5; i++) { const t = i / 5; p.push(sobre(a + Math.sin(t * 3 + k) * 1.5, 0.02 - t * l, 0.012 + 0.03 * t)); } gajo(f, p, (t) => 0.021 * (0.82 + 0.18 * Math.sin(t * 62)), 0.95, [0, y - 0.1, 0], 26, 6); const q = p[5]; f.tela(T.liso, 32, () => { for (let i = 0; i < 2; i++) f.bola(q[0], q[1] - 0.004 - i * 0.03, q[2], 0.02, CUENTA[(k + i) % 4], 0.85, 1, 7); }); };
			let k = 0; for (const s of S) for (let i = 0; i < 9; i++) cae(s * (74 + i * 12.6), (0.33 + (i % 3) * 0.035) * (i > 2 ? corto : 1), k++);
			return true;
		}
		case 'princesa': {
			manto(f, { g: 0.036, e: lado([[56, 0.02], [66, -0.18], [90, -0.27], [180, -0.3]]), abre: 0.05, ondas: 9, hondo: 0.01, pico: 0.02 });
			for (const s of S) { flequillo(f, s * 2, [[s * 60, 0.0, 0.052], [s * 45, 0.05, 0.054], [s * 28, 0.092, 0.05], [s * 13, 0.12, 0.036]], 0.032); onda(f, s * 65, 0.08, 0.44, 0.048, 0.03); for (const [a, l, w] of [[80, 0.6, 0.06], [99, 0.62, 0.066], [120, 0.64, 0.07], [143, 0.66, 0.072], [166, 0.68, 0.074]]) onda(f, s * a, 0.02, l * (a > 90 ? corto : 1), w); }
			// Dos trencitas que se juntan atrás, con su broche.
			if (!tapado) for (const s of S) for (const fase of [0, 1]) { const p: V3[] = []; for (let k = 0; k <= 14; k++) { const t = k / 14, q = sobre(s * (52 + t * 128), 0.155 + 0.018 * Math.sin(t * 22 + fase * Math.PI), 0.044 + 0.012 * Math.cos(t * 22 + fase * Math.PI)); p.push(q); } gajo(f, p, () => 0.021, 0.9, [0, y, 0], 40, 7); }
			if (!tapado) f.tela(T.liso, 32, () => { const p = sobre(180, 0.15, 0.06); f.bola(p[0], p[1], p[2], 0.036, 0xffcf5a, 1, 0.6, 10); for (const [x, h] of [[-0.045, 0.012], [0.045, 0.012], [0, 0.048], [-0.028, -0.036], [0.028, -0.036]]) f.bola(x, p[1] + h, p[2] + 0.005, 0.024, 0xff9ec4, 1, 0.6, 8); });
			return true;
		}
		case 'rulos':
			manto(f, { g: 0.03, e: lado([[60, 0.04], [72, -0.06], [84, -0.02], [98, -0.03], [116, -0.11], [180, -0.17]]), cine: 0.9, pico: 0.004 });
			f.tela(T.pelo, 64, () => {
				const rulo = (a: number, h: number, r: number, g = 0.03) => { const c = sobre(a, h, g), u = a * GR, p: V3[] = []; for (let k = 0; k <= 9; k++) { const w = (k / 9) * Math.PI * 2.6 + a, q = r * (1 - (k / 9) * 0.55); p.push([c[0] + Math.cos(u) * Math.cos(w) * q + Math.sin(u) * 0.012 * (k / 9), c[1] + Math.sin(w) * q, c[2] - Math.sin(u) * Math.cos(w) * q + Math.cos(u) * 0.012 * (k / 9)]); } gajo(f, p, (t) => r * 0.52 * (1 - t * 0.35), 0.9, [0, y - 0.05, 0], 13, 7); };
				for (const [a, h, r] of [[-54, 0.105, 0.046], [-35, 0.13, 0.048], [-15, 0.142, 0.05], [6, 0.144, 0.05], [26, 0.138, 0.05], [45, 0.12, 0.048]]) rulo(a, h - (tapado ? 0.03 : 0), r * (tapado ? 0.8 : 1), tapado ? 0.012 : 0.03);
				for (const s of S) for (const [a, h] of [[68, 0.05], [70, -0.03], [90, 0.09], [104, 0.03], [122, 0.09], [118, -0.05], [140, 0.02], [158, 0.1], [164, -0.02], [146, -0.09], [172, -0.11]]) rulo(s * a, h, 0.048);
				if (!tapado) for (const [a, h, r] of [[0, 0.215, 0.06], [50, 0.21, 0.058], [-50, 0.21, 0.058], [100, 0.21, 0.058], [-100, 0.21, 0.058], [150, 0.21, 0.058], [-150, 0.21, 0.058]]) { const [x, h2, z] = sobre(a, h, 0.022); f.bola(x, h2, z, r, PELO, 0.85, 1, 10); }
				if (!tapado) f.bola(0, y + 0.25, -0.02, 0.09, PELO, 0.6, 1, 12);
			});
			return true;
		case 'hongo':
			manto(f, { g: 0.05, globo: 0.03, e: borde([0, 0.06], [50, 0.055], [64, 0.02], [76, -0.03], [96, -0.045], [180, -0.06]), mete: 0.16, hondo: 0.004, ondas: 24, pico: 0.002 });
			manto(f, { g: 0.012, e: borde([0, 0.14], [58, 0.08], [74, -0.03], [84, 0.0], [98, -0.01], [116, -0.1], [180, -0.17]), cine: 1, pico: 0, hondo: 0, cols: 40 });
			return true;
	}
	return false;
}
