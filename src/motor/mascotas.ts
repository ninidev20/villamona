// Las mascotas, moldeadas con código, y cómo se mueven. El frente es +Z. Doce huesos, como las personas.
import { EN_CABEZA, EN_CUELLO, EN_LOMO, type Percha } from './adornos2';
import { Forma, P, type Color } from './forma';
import { T } from './losas';
import { giroXYZ, por } from './mates';
import { tintas } from './pintor';
import type { Especie, Mascota } from '../nucleo/mascotas';
const B = { cuerpo: 0, cabeza: 1, pata: 2, cola: 6, orejaI: 7, orejaD: 8, ojos: 9 } as const, NEGRO = 0x2a1f30, RUBOR = 0xff9db8;
interface Molde {
	/** Altura del centro del cuerpo, y dónde se engancha cada cosa medida desde ahí. */
	alto: number; cab: [number, number]; patas: [number, number, number][]; largo: number; cola: [number, number]; oreja: [number, number, number];
	/** Medidos desde la cabeza: los ojos y la coronilla. */
	ojo: [number, number, number, number]; corona: [number, number, number];
	/** El cuello y el lomo, medidos desde el cuerpo: y, z, grosor. */
	cuello: [number, number, number]; lomo: [number, number, number];
}
export const MOLDES: Record<Especie, Molde> = {
	perro: { alto: 0.185, cab: [0.085, 0.125], patas: [[0.07, -0.05, 0.085], [0.07, -0.05, -0.095]], largo: 0.105, cola: [0.05, -0.145], oreja: [0.115, 0.15, 0], ojo: [0.054, 0.096, 0.096, 0.021], corona: [0.2, -0.005, 0.105], cuello: [0.072, 0.095, 0.082], lomo: [0.1, -0.03, 0.112] },
	gato: { alto: 0.178, cab: [0.085, 0.118], patas: [[0.058, -0.045, 0.082], [0.058, -0.045, -0.09]], largo: 0.105, cola: [0.05, -0.135], oreja: [0.075, 0.175, 0], ojo: [0.054, 0.091, 0.09, 0.025], corona: [0.188, 0, 0.1], cuello: [0.07, 0.09, 0.07], lomo: [0.09, -0.03, 0.1] },
	conejo: { alto: 0.135, cab: [0.092, 0.075], patas: [[0.055, -0.05, 0.075], [0.072, -0.045, -0.07]], largo: 0.085, cola: [0.02, -0.16], oreja: [0.05, 0.175, -0.02], ojo: [0.056, 0.097, 0.081, 0.022], corona: [0.185, 0.015, 0.092], cuello: [0.07, 0.06, 0.07], lomo: [0.1, -0.05, 0.115] },
	pato: { alto: 0.17, cab: [0.12, 0.08], patas: [[0.05, -0.08, 0.0], [0.05, -0.08, 0.0]], largo: 0.09, cola: [0.04, -0.15], oreja: [0.115, 0.02, 0.01], ojo: [0.066, 0.1, 0.055, 0.02], corona: [0.172, 0, 0.085], cuello: [0.09, 0.07, 0.076], lomo: [0.095, -0.06, 0.115] },
	tortuga: { alto: 0.125, cab: [0.015, 0.2], patas: [[0.12, -0.035, 0.11], [0.12, -0.035, -0.12]], largo: 0.085, cola: [-0.03, -0.2], oreja: [0, 0, 0], ojo: [0.055, 0.075, 0.068, 0.021], corona: [0.14, 0.01, 0.075], cuello: [0.0, 0.175, 0.058], lomo: [0.12, -0.02, 0.15] },
	capibara: { alto: 0.21, cab: [0.09, 0.155], patas: [[0.085, -0.075, 0.105], [0.085, -0.075, -0.12]], largo: 0.115, cola: [0.03, -0.2], oreja: [0.072, 0.158, -0.055], ojo: [0.088, 0.115, 0.02, 0.02], corona: [0.158, 0.0, 0.092], cuello: [0.075, 0.125, 0.092], lomo: [0.125, -0.03, 0.145] }
};
export const PATAS2 = (e: Especie) => e === 'pato';
/** Una cinta alrededor del cuello, un poco echada hacia adelante. */
function aro(f: Forma, r: number, h: number, c: Color, g = 0.012, lados = 20) { f.torno([[r, -h], [r + g, -h * 0.5], [r + g, h * 0.5], [r, h]], c, lados, true, 1, 0.95); }
function flor(f: Forma, x: number, y: number, z: number, r: number, c: Color, d: Color) { for (let k = 0; k < 5; k++) { const g = (k / 5) * 6.283; f.bola(x + Math.cos(g) * r, y + Math.sin(g) * r * 0.4, z + Math.sin(g) * r * 0.9, r * 0.72, c, 0.6, 1, 7); } f.bola(x, y + r * 0.35, z, r * 0.52, d, 0.8, 1, 7); }
/** `t` es el primer color de la prenda y `u` el segundo. */
function adorno(f: Forma, id: string, m: Molde, t: Color, u: Color) {
	const k = m.corona[2] / 0.1, enCabeza = (g: () => void) => f.con(B.cabeza, () => f.en(0, m.corona[0], m.corona[1], -0.06, 0, 0, g)), enCuello = (g: () => void) => f.con(B.cuerpo, () => f.en(0, m.cuello[0], m.cuello[1], 0.75, 0, 0, g)), R = m.cuello[2], [ly, lz, lr] = m.lomo;
	const mas: Percha = { k, R, lr, largo: m.largo, tortuga: m === MOLDES.tortuga, aro, flor };
	if (EN_CABEZA[id]) return enCabeza(() => EN_CABEZA[id](f, mas, t, u)); if (EN_CUELLO[id]) return enCuello(() => EN_CUELLO[id](f, mas, t, u)); if (EN_LOMO[id]) return f.con(B.cuerpo, () => f.en(0, ly, lz, 0, 0, 0, () => EN_LOMO[id](f, mas, t, u)));
	switch (id) {
		case 'lacito': enCabeza(() => { f.en(0.045 * k, -0.005, 0.03, 0, 0, -0.35, () => { for (const s of [-1, 1]) f.en(s * 0.038, 0.018, 0, 0, 0, s * 0.35, () => f.cojin(0, 0, 0, 0.06, 0.05, 0.028, t, 0.014, 2)); f.bola(0, 0.016, 0.004, 0.017, u, 1, 1, 8); }); }); break;
		case 'pajita': enCabeza(() => f.tela(T.mimbre, 90, () => { f.torno([[0.05, 0], [0.155 * k, -0.012], [0.16 * k, -0.005], [0.085 * k, 0.008]], t, 22); f.torno([[0.086 * k, 0], [0.08 * k, 0.055], [0.06 * k, 0.075], [0, 0.08]], t, 18); f.torno([[0.088 * k, 0.004], [0.09 * k, 0.012], [0.088 * k, 0.026], [0.08 * k, 0.03]], u, 18); })); break;
		case 'gorrito': enCabeza(() => { f.tela(T.listones, 90, () => { f.torno([[0.106 * k, -0.035], [0.1 * k, 0.02], [0.06 * k, 0.065], [0, 0.08]], t, 18); f.torno([[0.108 * k, -0.04], [0.116 * k, -0.03], [0.116 * k, -0.006], [0.104 * k, 0.0]], u, 18); }); f.bola(0, 0.092, 0, 0.03, u, 1, 1, 9); }); break;
		case 'florones': enCabeza(() => f.en(0, m.corona[2] * -0.36, 0, 0, 0, 0, () => { f.torno([[0.098 * k, -0.02], [0.106 * k, -0.012], [0.098 * k, -0.004]], 0x3f9d57, 18); for (let e = 0; e < 7; e++) { const g = (e / 7) * 6.283 + 0.22; flor(f, Math.cos(g) * 0.1 * k, -0.006, Math.sin(g) * 0.1 * k, 0.02, e % 2 ? t : u, e % 2 ? u : 0xfff6e6); } })); break;
		case 'mandarina': enCabeza(() => { f.tela(T.corcho, 60, () => f.bola(0, 0.038, 0, 0.05, t, 0.86, 1, 14)); f.palo([0, 0.075, 0], [0.004, 0.094, 0], 0.005, 0x7d4c33, 5); f.en(0.002, 0.088, 0, -0.2, 0.9, 0, () => f.hoja(0.05, 0.03, u, 0.2)); }); break;
		case 'fiestero': enCabeza(() => { f.tela(T.rayasH, 90, () => f.torno([[0.066, -0.004], [0.034, 0.075], [0, 0.145]], t, 14)); f.bola(0, 0.15, 0, 0.02, u, 1, 1, 8); f.torno([[0.066, -0.008], [0.074, 0], [0.064, 0.01]], u, 14); }); break;
		case 'panuelo': enCuello(() => { f.tela(T.puntos, 110, () => { aro(f, R, 0.022, t, 0.016); f.en(0, 0.0, R * 1.04, -0.75, 0, 0, () => { for (const s of [1, -1]) { const i = f.v.length / 16; for (const [x, y] of [[-R * 0.78, 0.014], [R * 0.78, 0.014], [0, -R * 1.15]]) f.vert(x, y, (x ? -0.02 : 0.012) + s * 0.003, 0, 0.3, 1, t); f.i.push(i, i + 1, i + 2, i, i + 2, i + 1); } }); }); f.bola(0, 0.004, -R * 0.98, 0.018, u, 0.9, 1, 8); }); break;
		case 'cascabel': enCuello(() => { aro(f, R, 0.01, t, 0.01); f.bola(0, -0.026, R + 0.012, 0.024, u, 1, 1, 12); f.torno([[0.0245, -0.03], [0.026, -0.027], [0.0245, -0.024]], 0x8a5a1e, 12); }); break;
		case 'corbatin': enCuello(() => { aro(f, R, 0.01, u, 0.008); f.en(0, -0.004, R + 0.016, 0, 0, 0, () => { for (const s of [-1, 1]) f.en(s * 0.034, 0, 0, 0, 0, 0, () => f.caja(0, 0, 0, 0.05, 0.046, 0.022, t, 0.01, [1, 1])); f.bola(0, 0, 0.006, 0.016, t, 1, 1, 8); }); }); break;
		case 'bufanda': enCuello(() => { f.tela(T.rayasH, 90, () => { f.torno([[R - 0.004, -0.024], [R + 0.022, -0.014], [R + 0.022, 0.014], [R - 0.004, 0.024]], t, 20, true, 1, 0.95); f.en(R * 0.62, -0.05, R * 0.78, 0.15, 0.4, 0.1, () => f.cojin(0, 0, 0, 0.05, 0.1, 0.02, t, 0.009, 2)); }); f.en(R * 0.62, -0.104, R * 0.8, 0.15, 0.4, 0.1, () => { for (let e = -1; e < 2; e++) f.palo([e * 0.015, 0, 0], [e * 0.017, -0.02, 0], 0.005, u, 5); }); }); break;
		case 'capita': f.con(B.cuerpo, () => { const n = 8, L = lr * 2.3, y0 = m.cuello[0] + R * 0.72, z0 = m.cuello[1] - R * 0.35; for (const s of [1, -1]) { const i = f.v.length / 16; for (let a = 0; a <= 4; a++) for (let b = 0; b <= n; b++) { const q = a / 4, g = (b / n - 0.5) * (1.7 + q * 0.7), r = lr * (1.04 + q * 0.22) + s * 0.003 + Math.sin(b * 2.2) * 0.006 * q; f.vert(Math.sin(g) * r, y0 * (1 - q) + (ly - lr + 0.02) * q + Math.cos(g) * r * (0.25 + 0.75 * q) - R * 0.25 * (1 - q), z0 - q * L, Math.sin(g) * s, Math.cos(g) * s, 0, s > 0 ? t : u); } for (let a = 0; a < 4; a++) for (let b = 0; b < n; b++) { const k0 = i + a * (n + 1) + b, q = [k0, k0 + 1, k0 + n + 2, k0, k0 + n + 2, k0 + n + 1]; f.i.push(...q, ...q.slice().reverse()); } } f.en(0, m.cuello[0], m.cuello[1], 0.75, 0, 0, () => { aro(f, R, 0.012, t, 0.01); f.bola(0, 0, R + 0.012, 0.016, u, 1, 1, 8); }); }); break;
		case 'alitas': f.con(B.cuerpo, () => { for (const s of [-1, 1]) f.en(s * lr * 0.5, ly + 0.0, lz, 0.1, 0, s * -0.55, () => { for (let e = 0; e < 4; e++) f.en(s * 0.01, 0.02, -0.02 - e * 0.02, -0.35 - e * 0.28, 0, 0, () => f.bola(0, 0.062 - e * 0.008, 0, 0.058 - e * 0.007, e % 2 ? u : t, 1.15, 0.4, 9, -1, 1, 0.75)); }); }); break;
		case 'mochilita': f.con(B.cuerpo, () => { f.tela(T.tejido, 90, () => { f.cojin(0, ly + 0.05, lz, 0.13, 0.1, 0.13, t, 0.03, 2); f.cojin(0, ly + 0.095, lz, 0.136, 0.03, 0.136, u, 0.013, 2); f.cojin(0, ly + 0.055, lz - 0.068, 0.08, 0.06, 0.03, u, 0.012, 2); }); f.bola(0, ly + 0.092, lz - 0.066, 0.01, 0xffcf5a, 1, 1, 7); f.en(0, 0, lz + 0.045, Math.PI / 2, 0, 0, () => aro(f, lr * 0.98, 0.008, u, 0.008)); }); break;
		case 'chaleco': f.con(B.cuerpo, () => f.tela(T.rayas, 90, () => m === MOLDES.tortuga ? f.bola(0, -0.004, -0.01, 0.193, t, 0.8, 1.12, 22, 0.08) : f.en(0, ly - lr * 0.93, lz + 0.01, Math.PI / 2, 0, 0, () => { f.torno([[lr * 0.9, -m.largo * 0.72], [lr * 1.07, -m.largo * 0.55], [lr * 1.09, 0], [lr * 1.05, m.largo * 0.55], [lr * 0.9, m.largo * 0.75]], t, 20, true, 1, 0.94); for (const z of [-0.66, 0.68]) f.torno([[lr * 0.92, m.largo * z - 0.012], [lr * 1.08, m.largo * z - 0.008], [lr * 1.08, m.largo * z + 0.008], [lr * 0.92, m.largo * z + 0.012]], u, 20, true, 1, 0.94); }))); break;
	}
}
/** El hocico, la naricita y la boca. */
function boca(f: Forma, y: number, z: number, k: number, nariz: Color) { f.bola(0, y + 0.014 * k, z, 0.014 * k, nariz, 0.72, 0.7, 9); const u = 0.0032 * k; f.palo([0, y + 0.004 * k, z + 0.002], [0, y - 0.006 * k, z + 0.002], u, NEGRO, 5); for (const s of [-1, 1]) { f.palo([0, y - 0.006 * k, z + 0.002], [s * 0.011 * k, y - 0.013 * k, z - 0.001], u, NEGRO, 5); f.palo([s * 0.011 * k, y - 0.013 * k, z - 0.001], [s * 0.022 * k, y - 0.006 * k, z - 0.006], u, NEGRO, 5); } }
export function mascota(m: Pick<Mascota, 'especie' | 'lleva'>): Forma {
	const f = new Forma(), e = m.especie, q = MOLDES[e], PE = P(1), DO = P(2), piel = (g: () => void) => f.tela(T.peluche, 60, g), liso = (g: () => void) => f.tela(T.peluche, 60, g);
	// ── Cuerpo ──
	f.con(B.cuerpo, () => {
		if (e === 'tortuga') {
			liso(() => { f.bola(0, -0.02, 0, 0.17, P(3), 0.45, 1.15, 18); });
			f.bola(0, -0.01, -0.01, 0.185, P(4), 0.78, 1.12, 20, 0); f.torno([[0.17, -0.02], [0.205, -0.012], [0.2, 0.012], [0.17, 0.016]], P(2, 0.82), 22, true, 1, 1.12);
			for (const [x, z] of [[0, 0], [0.085, 0.07], [-0.085, 0.07], [0.085, -0.09], [-0.085, -0.09], [0, 0.13], [0, -0.145]]) { const h = Math.sqrt(Math.max(0, 1 - (x / 0.185) ** 2 - (z / 0.207) ** 2)) * 0.144; f.en(x, h - 0.012, z - 0.01, z * 3.4, 0, -x * 3.8, () => f.torno([[0.044, -0.004], [0.034, 0.011], [0, 0.014]], P(2, 1.14), 6, false)); }
		} else if (e === 'pato') { piel(() => { f.bola(0, 0, -0.02, 0.118, PE, 0.88, 1.28, 18); f.en(0, 0.035, 0.06, -0.3, 0, 0, () => f.torno([[0.08, 0], [0.062, 0.05], [0.055, 0.1]], PE, 14)); }); }
		else if (e === 'conejo') { piel(() => { f.bola(0, 0.0, -0.05, 0.112, PE, 0.98, 1.08, 18); f.bola(0, 0.01, 0.045, 0.085, PE, 1.0, 1, 14); f.palo([0, 0.02, 0.04], [0, 0.12, 0.075], 0.075, PE, 14, 0.06); }); for (const s of [-1, 1]) piel(() => f.bola(s * 0.07, -0.05, -0.06, 0.062, PE, 0.95, 1.2, 12, -1, 1, 0.7)); }
		else { const c = e === 'capibara', g = c ? 0.128 : e === 'gato' ? 0.088 : 0.1; piel(() => f.en(0, 0, 0, Math.PI / 2, 0, 0, () => f.torno([[0, -q.largo - g * 0.72], [g * 0.62, -q.largo - g * 0.56], [g * 0.96, -q.largo], [g, -0.02], [g * (c ? 1.02 : 0.96), q.largo * 0.7], [g * 0.66, q.largo + g * 0.45], [0, q.largo + g * 0.6]], P(4), 18))); piel(() => f.palo([0, 0.0, q.cab[1] - 0.05], [0, q.cab[0] + 0.05, q.cab[1] - 0.005], q.cuello[2] * 0.98, PE, 14, q.cuello[2] * 0.8)); if (!c) liso(() => f.bola(0, -0.012, 0.046, g * 0.95, DO, 0.94, 1.32, 16, -1, 1, 0.78)); }
	});
	// ── Patas ──
	q.patas.forEach(([x, , z], k) => [-1, 1].forEach((s, i) => {
		if (e === 'pato' && k) return;
		f.con(B.pata + k * 2 + i, () => {
			const l = q.alto + q.patas[k][1];
			if (e === 'pato') { f.palo([0, 0.02, 0], [0, -l + 0.012, 0], 0.011, DO, 7); for (const g of [-0.4, 0, 0.4]) f.en(0, -l + 0.01, 0, 0, g, 0, () => f.bola(0, 0, 0.032, 0.02, DO, 0.42, 1.7, 8)); return; }
			const r = e === 'capibara' ? 0.036 : e === 'tortuga' ? 0.042 : e === 'perro' ? 0.034 : 0.028, c: Color = e === 'gato' || e === 'perro' ? DO : e === 'capibara' ? DO : PE;
			liso(() => { if (e === 'conejo') { f.bola(0, -l + 0.022, k ? 0.03 : 0.014, k ? 0.034 : 0.026, PE, 0.68, k ? 2 : 1.5, 10); f.palo([0, 0, 0], [0, -l + 0.03, 0.006], r * 0.8, PE, 8); return; } f.torno([[r * 0.9, 0.03], [r, -0.01], [r * 0.94, -l + 0.04]], e === 'tortuga' ? P(3) : PE, 12); f.bola(0, -l + 0.026, 0.01, r * 1.16, c, 0.8, 1.2, 11); });
			void x; void z; void s;
		});
	}));
	// ── Cola ──
	f.con(B.cola, () => liso(() => {
		if (e === 'perro') { f.palo([0, 0, 0.02], [0, 0.06, -0.05], 0.022, PE, 9, 0.02); f.palo([0, 0.055, -0.045], [0, 0.125, -0.035], 0.022, PE, 9, 0.012); f.bola(0, 0.125, -0.035, 0.016, DO, 1.2, 1, 8); }
		else if (e === 'gato') { const p = (t: number) => [0, Math.sin(t * 2.2) * 0.15 + t * 0.05, -0.02 - Math.sin(t * 3) * 0.055 - t * 0.02]; for (let k = 0; k < 8; k++) f.palo(p(k / 8), p((k + 1) / 8), 0.017, k > 5 ? DO : PE, 9, 0.016); f.bola(0, p(1)[1], p(1)[2], 0.018, DO, 1, 1, 9); }
		else if (e === 'conejo') f.bola(0, 0.02, 0, 0.042, 0xffffff, 1, 1, 11); else if (e === 'pato') { for (const s of [-0.5, 0, 0.5]) f.en(0, 0, 0.02, 0.5, s, 0, () => f.bola(0, 0.02, -0.04, 0.028, PE, 0.5, 1.6, 8)); }
		else if (e === 'tortuga') f.palo([0, 0, 0.02], [0, 0.004, -0.05], 0.018, P(3), 8, 0.004); else f.bola(0, 0, 0, 0.02, PE, 1, 1, 7);
	}));
	// ── Cabeza ──
	f.con(B.cabeza, () => {
		const ojos = (g: () => void) => f.con(B.ojos, g), [ox, oy, oz, or] = q.ojo, cachete = (x: number, y: number, z: number, r = 0.017) => { for (const s of [-1, 1]) f.bola(s * x, y, z, r, RUBOR, 0.62, 0.5, 9); };
		if (e === 'perro') { piel(() => f.cojin(0, 0.1, 0, 0.235, 0.205, 0.205, P(4), 0.092, 3)); liso(() => { f.bola(0, 0.055, 0.098, 0.056, DO, 0.8, 1.0, 13, -1, 1, 1.15); }); boca(f, 0.058, 0.15, 1.2, NEGRO); cachete(0.086, 0.055, 0.086); f.en(0, 0.036, 0.146, 0.3, 0, 0, () => f.cojin(0, 0, 0, 0.022, 0.026, 0.01, 0xff7f8f, 0.005, 2)); }
		else if (e === 'gato') { piel(() => f.cojin(0, 0.095, 0, 0.232, 0.19, 0.19, P(4), 0.09, 3)); liso(() => { for (const s of [-1, 1]) f.bola(s * 0.022, 0.055, 0.088, 0.03, DO, 0.82, 0.8, 11); }); boca(f, 0.054, 0.112, 0.85, 0xff7f9c); cachete(0.088, 0.054, 0.085); for (const s of [-1, 1]) for (const a of [-0.012, 0.01]) f.palo([s * 0.06, 0.055 + a * 0.4, 0.095], [s * 0.15, 0.058 + a * 2.2, 0.085], 0.0022, 0xfff6e6, 4); }
		else if (e === 'conejo') { piel(() => f.bola(0, 0.092, 0, 0.102, PE, 0.94, 0.95, 18)); liso(() => { for (const s of [-1, 1]) f.bola(s * 0.02, 0.055, 0.08, 0.026, 0xffffff, 0.85, 0.8, 10); }); boca(f, 0.056, 0.1, 0.75, 0xff7f9c); cachete(0.07, 0.056, 0.074); for (const s of [-0.5, 0.5]) f.tabla(s * 0.013, 0.036, 0.09, 0.011, 0.014, 0.008, 0xffffff); }
		else if (e === 'pato') { piel(() => f.bola(0, 0.088, 0, 0.09, PE, 0.98, 1, 18)); f.en(0, 0.07, 0.075, 0, 0, 0, () => { f.bola(0, 0.004, 0.018, 0.04, DO, 0.36, 1.25, 12); f.bola(0, -0.012, 0.01, 0.032, P(2, 0.86), 0.32, 1.2, 10); }); cachete(0.066, 0.066, 0.05, 0.015); f.en(0, 0.17, -0.01, -0.5, 0, 0, () => { for (const s of [-0.5, 0.2]) f.en(0, 0, 0, 0, 0, s, () => f.palo([0, -0.01, 0], [0, 0.035, 0], 0.008, PE, 6, 0.002)); }); }
		else if (e === 'tortuga') { liso(() => { f.bola(0, 0.07, 0.01, 0.078, P(3), 0.95, 1.05, 16); f.palo([0, -0.01, -0.06], [0, 0.03, 0], 0.045, P(3), 11); }); for (const s of [-1, 1]) f.palo([s * 0.004, 0.044, 0.088], [s * 0.03, 0.052, 0.08], 0.0035, NEGRO, 5); cachete(0.056, 0.05, 0.062, 0.014); }
		else { piel(() => { f.cojin(0, 0.09, -0.01, 0.17, 0.15, 0.17, PE, 0.07, 3); f.cojin(0, 0.066, 0.09, 0.142, 0.115, 0.14, PE, 0.05, 3); }); liso(() => f.cojin(0, 0.07, 0.142, 0.118, 0.094, 0.05, DO, 0.024, 3)); for (const s of [-1, 1]) f.bola(s * 0.026, 0.088, 0.165, 0.008, NEGRO, 1.2, 0.6, 7); for (const s of [-1, 1]) f.palo([0, 0.042, 0.167], [s * 0.026, 0.036, 0.163], 0.0035, NEGRO, 5); cachete(0.07, 0.052, 0.112, 0.014); }
		// Ojos grandes y brillantes, a los lados en la capibara. Van en su hueso para que parpadeen.
		ojos(() => { for (const s of [-1, 1]) { f.en(s * ox, 0, oz, 0, s * (e === 'capibara' ? 1.25 : e === 'pato' ? 0.8 : 0.42), 0, () => { f.bola(0, 0, 0, or, NEGRO, 1.22, 0.42, 12, -1, 1, 0.94); f.luce(0.5, () => { f.bola(-or * 0.28, or * 0.45, or * 0.3, or * 0.36, 0xffffff, 1, 0.45, 7); f.bola(or * 0.3, -or * 0.5, or * 0.3, or * 0.17, 0xffffff, 1, 0.5, 6); }); }); } }); void oy;
	});
	// ── Orejas, o alas ──
	for (const [h, s] of [[B.orejaI, -1], [B.orejaD, 1]] as const) f.con(h, () => liso(() => {
		if (e === 'perro') { f.en(0, 0, 0, 0, 0, s * 0.28, () => { f.bola(s * 0.008, -0.055, 0, 0.052, P(1, 0.8), 1.45, 0.95, 12, -1, 1, 0.42); }); }
		else if (e === 'gato') { f.en(0, -0.01, 0, 0, 0, s * -0.22, () => { f.torno([[0.048, 0], [0.03, 0.045], [0.006, 0.085], [0, 0.088]], PE, 12, true, 1, 0.55); f.en(0, 0, 0.012, 0, 0, 0, () => f.torno([[0.031, 0.008], [0.016, 0.042], [0, 0.066]], RUBOR, 10, true, 1, 0.55)); }); }
		else if (e === 'conejo') { f.en(0, 0, 0, -0.12, 0, s * -0.14, () => { f.bola(0, 0.09, 0, 0.034, PE, 3.0, 0.62, 13); f.bola(0, 0.09, 0.011, 0.022, DO, 3.2, 0.62, 11); }); }
		else if (e === 'pato') f.bola(0, -0.01, -0.03, 0.07, P(1, 0.93), 0.78, 1.35, 12, -1, 1, 0.34);
		else if (e === 'capibara') f.bola(0, 0.008, 0, 0.024, DO, 1.1, 0.7, 10);
	}));
	for (const v of ['cabeza', 'cuello', 'espalda'] as const) { const p = m.lleva[v]; if (p) { const k = v === 'cabeza' ? 5 : v === 'cuello' ? 7 : 9; adorno(f, p.id, q, P(k), P(k + 1)); } }
	return f;
}
export function tintasDeMascota(m: Pick<Mascota, 'a' | 'b' | 'd' | 'lleva' | 'especie'>): Float32Array {
	const u = (c: number, b = c, losa = -1, den = 60) => ({ a: c, b, losa, den }), t = m.especie === 'tortuga', d = m.d === 'liso' ? -1 : T[m.d], L = m.lleva, claro = (c: number) => { const k = (v: number) => Math.min(255, Math.round(v * 1.12 + 26)); return (k(c >> 16) << 16) | (k((c >> 8) & 255) << 8) | k(c & 255); };
	const oscuro = (c: number) => { const k = (v: number) => Math.round(v * 0.72); return (k(c >> 16) << 16) | (k((c >> 8) & 255) << 8) | k(c & 255); };
	const w = (p?: { a: number; b: number }) => [p ? u(p.a, p.b) : undefined, p ? u(p.b, p.a) : undefined];
	// La tinta 4 es el pelaje con su dibujo; en la tortuga, el caparazón.
	return tintas([undefined, u(m.a), u(m.b), u(m.a), t ? u(m.b, claro(m.b), d, 60) : u(m.a, m.d === 'atigrado' ? oscuro(m.a) : m.especie === 'capibara' ? claro(m.a) : m.b, d, m.d === 'manchas' ? 70 : 90), ...w(L.cabeza), ...w(L.cuello), ...w(L.espalda)]);
}
export type GestoMascota = '' | 'sentada' | 'dormida' | 'feliz' | 'huele';
export interface PoseMascota { x: number; y: number; z: number; giro: number; marcha: number; fase: number; gesto: GestoMascota; tg: number; t: number }
const s = Math.sin, c = Math.cos, raiz = new Float32Array(16), cuerpo = new Float32Array(16), cabeza = new Float32Array(16), q4 = new Float32Array(16);
export function posarMascota(e: Especie, p: PoseMascota, r: Float32Array) {
	const m = MOLDES[e], k = p.marcha, f = p.fase, g = p.gesto, dos = e === 'pato', brinca = e === 'conejo', res = s(p.t * 2.6);
	let y = m.alto, rx = 0, rz = 0, cx = 0, cy = s(p.t * 0.7) * 0.22 * (1 - k), cz = s(p.t * 0.43) * 0.08 * (1 - k), colaY = s(p.t * (e === 'perro' ? 9 : 2)) * (e === 'perro' ? 0.5 : 0.18), colaX = 0, ore = 0, ojo = (p.t * 0.31 + m.alto * 7) % 1 < 0.035 ? 0.1 : 1, atras = 0, baja = 0;
	const paso = (i: number) => s(f + (i === 0 || i === 3 ? 0 : Math.PI)) * 0.62 * k;
	let pt = [paso(0), paso(1), paso(2), paso(3)];
	if (brinca && k > 0.02) { const h = s(f * 0.75), a = Math.abs(h); y += a * 0.075 * k; rx = -c(f * 0.75) * Math.sign(h) * 0.3 * k; pt = [-0.7 * a * k, -0.7 * a * k, 0.8 * a * k, 0.8 * a * k]; ore = -a * 0.5 * k; }
	else if (dos) { rz = s(f) * 0.13 * k; y += Math.abs(s(f)) * 0.012 * k; pt = [s(f) * 0.6 * k, -s(f) * 0.6 * k, 0, 0]; cz -= rz * 0.8; ore = Math.max(0, s(p.t * 1.1) - 0.93) * 5; }
	else if (e === 'tortuga') { rz = s(f) * 0.05 * k; y += Math.abs(s(f)) * 0.006 * k; } else { y += Math.abs(s(f)) * 0.018 * k; rx = s(f * 2) * 0.03 * k; ore = Math.abs(s(f)) * 0.22 * k; }
	y += res * 0.0025 * (1 - k);
	if (g === 'sentada') { if (dos || e === 'tortuga') { y -= dos ? 0.06 : 0.035; baja = 1; } else if (brinca) { rx = -0.28; y += 0.02; cx = 0.24; } else { rx = -0.62; y += m.largo * 0.42 - 0.045; atras = 1; cx = 0.55; pt = [0.62, 0.62, -0.95, -0.95]; } }
	if (g === 'dormida') { y = m.alto * (e === 'tortuga' ? 0.72 : 0.56); baja = 1; cx = e === 'tortuga' ? 0.1 : 0.42; cy = e === 'tortuga' ? 0 : 0.5; cz = 0.2; ojo = 0.12; ore = 0.12; colaY = e === 'gato' ? 1.2 : 0.3; y += res * 0.004; }
	if (g === 'feliz') { const q = p.tg % 0.6; if (p.tg < 1.8) { y += s((q / 0.6) * Math.PI) * 0.11; cx = -0.25; ore = -s((q / 0.6) * Math.PI) * 0.8; colaY = s(p.t * 22) * 0.6; ojo = 0.3; } }
	if (g === 'huele') { cx = 0.55 + s(p.t * 7) * 0.05; }
	giroXYZ(p.x, p.y, p.z, 0, p.giro, 0, raiz); por(raiz, giroXYZ(0, y, 0, rx, 0, rz, q4), cuerpo); r.set(cuerpo, 0);
	por(cuerpo, giroXYZ(0, m.cab[0], m.cab[1], cx - rx * 0.15, cy, cz, q4), cabeza); r.set(cabeza, 16);
	for (let i = 0; i < 4; i++) { const [px, py, pz] = m.patas[i >> 1], lado = i % 2 ? 1 : -1, d = atras && i > 1; por(cuerpo, giroXYZ(lado * px * (d ? 1.25 : baja ? 1.12 : 1), py + (baja ? m.alto - y : 0) * 0.95, pz + (d ? 0.03 : 0), pt[i], d ? lado * 0.35 : 0, 0, q4), q4); if (baja && !dos) for (const u of [4, 5, 6]) q4[u] *= 0.62; r.set(q4, 32 + i * 16); }
	por(cuerpo, giroXYZ(0, m.cola[0], m.cola[1], colaX + (g === 'dormida' ? -0.9 : 0), colaY, 0, q4), q4); r.set(q4, B.cola * 16);
	for (const [h, l] of [[B.orejaI, -1], [B.orejaD, 1]]) { por(dos ? cuerpo : cabeza, giroXYZ(l * m.oreja[0], m.oreja[1], m.oreja[2], brinca ? ore + (g === 'dormida' ? -1.2 : s(p.t * 1.3 + l) * 0.06) : 0, 0, l * ore * (dos ? 1.2 : 1) * (e === 'perro' ? 1 : dos ? 1 : -0.4), q4), q4); r.set(q4, h * 16); }
	por(cabeza, giroXYZ(0, m.ojo[1], 0, 0, 0, 0, q4), q4); for (const u of [4, 5, 6]) q4[u] *= ojo; r.set(q4, B.ojos * 16);
	r.set(cuerpo, 160); r.set(cuerpo, 176);
}
