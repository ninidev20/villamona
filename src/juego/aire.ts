// La luz de cada hora: sol, cielo y noche.
import type { Aire } from '../motor/pintor';
const mez = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
interface Hora { h: number; sc: number[]; ar: number[]; ab: number[]; ci: number[]; ho: number[]; no: number }
const L: Hora[] = [
	{ h: 0, sc: [0.17, 0.23, 0.42], ar: [0.2, 0.25, 0.48], ab: [0.13, 0.13, 0.26], ci: [0.1, 0.12, 0.34], ho: [0.24, 0.26, 0.52], no: 1 },
	{ h: 5, sc: [0.17, 0.23, 0.42], ar: [0.2, 0.25, 0.48], ab: [0.13, 0.13, 0.26], ci: [0.12, 0.14, 0.38], ho: [0.32, 0.3, 0.55], no: 1 },
	{ h: 6.5, sc: [1, 0.62, 0.4], ar: [0.42, 0.42, 0.55], ab: [0.3, 0.26, 0.3], ci: [0.5, 0.66, 0.9], ho: [1, 0.78, 0.66], no: 0.15 },
	{ h: 8.5, sc: [1.12, 1.0, 0.8], ar: [0.46, 0.53, 0.62], ab: [0.33, 0.3, 0.29], ci: [0.36, 0.72, 0.95], ho: [0.86, 0.96, 0.97], no: 0 },
	{ h: 15.5, sc: [1.15, 1.02, 0.82], ar: [0.46, 0.53, 0.62], ab: [0.34, 0.31, 0.29], ci: [0.32, 0.7, 0.95], ho: [0.85, 0.95, 0.97], no: 0 },
	{ h: 17.8, sc: [1.15, 0.7, 0.4], ar: [0.46, 0.42, 0.54], ab: [0.34, 0.26, 0.28], ci: [0.52, 0.56, 0.85], ho: [1, 0.72, 0.52], no: 0.12 },
	{ h: 19.3, sc: [0.3, 0.28, 0.48], ar: [0.27, 0.28, 0.5], ab: [0.17, 0.15, 0.27], ci: [0.2, 0.18, 0.46], ho: [0.55, 0.36, 0.55], no: 0.85 },
	{ h: 24, sc: [0.17, 0.23, 0.42], ar: [0.2, 0.25, 0.48], ab: [0.13, 0.13, 0.26], ci: [0.1, 0.12, 0.34], ho: [0.24, 0.26, 0.52], no: 1 }
];
export function aireDe(hora: number, adentro: boolean): Aire {
	let i = 0; while (i < L.length - 2 && L[i + 1].h <= hora) i++;
	const a = L[i], b = L[i + 1], t = (hora - a.h) / (b.h - a.h), m = (k: 'sc' | 'ar' | 'ab' | 'ci' | 'ho') => mez(a[k], b[k], t), noche = a.no + (b.no - a.no) * t;
	const g = ((Math.min(18.6, Math.max(6.2, hora)) - 6.2) / 12.4) * Math.PI, q = noche > 0.7 ? [0.45, 0.75, 0.5] : [Math.cos(g) * 0.75, 0.38 + Math.sin(g) * 0.62, 0.52], l = Math.hypot(...q);
	const sol = q.map((v) => v / l);
	if (!adentro) return { sol, solColor: m('sc'), arriba: m('ar'), abajo: m('ab'), cielo: m('ci'), horizonte: m('ho'), niebla: 0.00016, noche };
	// Adentro siempre se ve bien; de noche mandan las lámparas.
	const k = 1 - noche;
	return { sol: [0.36, 0.8, 0.48], solColor: mez([0.26, 0.27, 0.44], [0.78, 0.72, 0.62], k), arriba: mez([0.3, 0.31, 0.5], [0.58, 0.57, 0.6], k), abajo: mez([0.22, 0.2, 0.32], [0.46, 0.42, 0.41], k), cielo: m('ci'), horizonte: m('ho'), niebla: 0, noche };
}
/** El cielo de lluvia: gris con un toque de lila, y el sol casi apagado. */
export function nublar(a: Aire, k: number) { const n = 1 - a.noche * 0.7, g = (v: number[], c: number[], q: number) => mez(v, c.map((e) => e * n), q * k); a.solColor = a.solColor.map((v) => v * (1 - 0.62 * k)); a.arriba = g(a.arriba, [0.5, 0.54, 0.66], 0.7); a.abajo = g(a.abajo, [0.33, 0.34, 0.4], 0.6); a.cielo = g(a.cielo, [0.5, 0.57, 0.7], 0.85); a.horizonte = g(a.horizonte, [0.72, 0.77, 0.84], 0.85); a.niebla += 0.00035 * k; }
export const horaEscrita = (h: number) => { const q = Math.floor(h), m = Math.floor((h % 1) * 6) * 10; return `${q % 12 || 12}:${String(m).padStart(2, '0')} ${q < 12 ? 'a. m.' : 'p. m.'}`; };
