// Las personas, moldeadas con código. El frente es +Z y la cabeza es grande a propósito.
import { Forma, P } from './forma';
import { LADO, T } from './losas';
import { rgb, tintas, type Tinta } from './pintor';
import { K, peinado } from './pelo';
import type { Aspecto, Parte } from '../nucleo/ropa';

export const H = { cadera: 0, torso: 1, cabeza: 2, brazoI: 3, manoI: 4, brazoD: 5, manoD: 6, musloI: 7, pieI: 8, musloD: 9, pieD: 10 } as const;
export const M = { brazo: 0.125, antebrazo: 0.12, muslo: 0.15, pierna: 0.145, pie: 0.055, cadera: 0.345, cuello: 0.285, hombro: 0.225, hx: 0.135 };
const PIEL = P(1), TA = P(3), TB = P(4), BA = P(5), BB = P(6), ZA = P(7), ZB = P(8), CA = P(9), CB = P(10), LA = P(11), LB = P(12), EA = P(13), EB = P(14);

export function tintasDe(a: Aspecto): Float32Array {
	const l: (Tinta | undefined)[] = [], u = (c: number, b = c, losa = -1, den = 64): Tinta => ({ a: c, b, losa, den });
	l[1] = u(a.piel); l[2] = u(a.tinte);
	const pon = (k: Parte, i: number, den: number) => { const q = a.puesto[k]; if (q) { l[i] = u(q.a, q.b, q.d === 'liso' ? -1 : T[q.d], den); l[i + 1] = u(q.b, q.a); } };
	pon('arriba', 3, 76); pon('abajo', 5, 76); pon('zapatos', 7, 64); pon('cabeza', 9, 64); pon('lentes', 11, 64); pon('espalda', 13, 64);
	return tintas(l);
}

export function persona(a: Aspecto): Forma {
	const f = new Forma(), q = a.puesto, arriba = q.arriba?.id ?? '', entero = ['overol', 'vestido', 'vestidoL', 'bata'].includes(arriba), abajo = entero ? '' : (q.abajo?.id ?? 'corto');
	const vestido = arriba === 'vestido' || arriba === 'vestidoL' || arriba === 'bata', larga = ['sueter', 'capucha', 'chaqueta'].includes(arriba);
	const TELA = (g: () => void) => f.tela(T.tejido, 64, g);
	const pant = arriba === 'overol' ? TA : BA, PIERNA = vestido || abajo === 'falda' || abajo === 'faldaL' ? 'nada' : arriba === 'overol' ? 'largo' : abajo;

	// ── Cadera y piernas ──
	TELA(() => {
		f.con(H.cadera, () => {
			f.torno([[0, -0.075], [0.075, -0.07], [0.122, -0.03], [0.128, 0.02], [0.115, 0.07]], PIERNA === 'nada' ? (vestido ? TB : BB) : pant, 16, true, 1, 0.82);
			if (abajo === 'falda') { f.torno([[0.118, 0.065], [0.126, 0.03], [0.2, -0.1], [0.192, -0.106], [0.11, 0.0]], BA, 20, false, 1, 0.92); f.torno([[0.122, 0.07], [0.127, 0.05], [0.124, 0.035]], BB, 18, true, 1, 0.86); }
			if (abajo === 'faldaL') { f.torno([[0.118, 0.065], [0.13, 0.02], [0.175, -0.1], [0.205, -0.215], [0.196, -0.22], [0.11, 0]], BA, 20, true, 1, 0.92); f.torno([[0.196, -0.18], [0.21, -0.2], [0.208, -0.222], [0.196, -0.222]], BB, 20, false, 1, 0.92); }
			if (vestido) {
				const l = arriba === 'vestidoL' ? 0.225 : arriba === 'bata' ? 0.12 : 0.125, an = arriba === 'bata' ? 0.185 : 0.225;
				f.torno([[0.112, 0.085], [0.13, 0.04], [an * 0.86, -l * 0.55], [an, -l], [an - 0.012, -l - 0.004], [0.1, 0]], TA, 22, true, 1, 0.93);
				f.torno([[an - 0.012, -l + 0.016], [an + 0.005, -l + 0.004], [an + 0.006, -l - 0.016], [an - 0.014, -l - 0.014]], TB, 22, false, 1, 0.93);
				if (arriba !== 'bata') f.torno([[0.112, 0.098], [0.12, 0.085], [0.121, 0.06], [0.115, 0.05]], TB, 18, true, 1, 0.86);
			}
		});
		for (const [m, p, s] of [[H.musloI, H.pieI, -1], [H.musloD, H.pieD, 1]] as const) {
			const an = PIERNA === 'ancho' ? 1.32 : 1, tapa = PIERNA !== 'nada';
			f.con(m, () => {
				f.tela(T.piel, 32, () => f.torno([[0, 0.02], [0.052, 0.01], [0.056, -0.06], [0.05, -M.muslo], [0, -M.muslo - 0.03]], PIEL, 12));
				if (tapa) f.torno([[0, 0.03], [0.064, 0.02], [0.074 * an, -0.05], [(PIERNA === 'corto' ? 0.084 : 0.068) * an, -0.13], [0.05, -M.muslo - 0.03]], pant, 12);
				if (PIERNA === 'corto') f.torno([[0.078, -0.105], [0.087, -0.112], [0.087, -0.13], [0.07, -0.134]], BB, 14, false);
			});
			f.con(p, () => {
				f.tela(T.piel, 32, () => f.torno([[0, 0.02], [0.05, 0], [0.05, -0.08], [0.042, -M.pierna]], PIEL, 12));
				if (tapa && PIERNA !== 'corto') {
					const b = PIERNA === 'doblado' ? -0.085 : -M.pierna + 0.005;
					f.torno([[0, 0.03], [0.064 * an, 0.012], [0.066 * an, -0.05], [(PIERNA === 'ancho' ? 0.1 : 0.066), b], [0.04, b]], pant, 12);
					if (PIERNA === 'doblado') f.torno([[0.062, b + 0.018], [0.076, b + 0.014], [0.077, b - 0.014], [0.058, b - 0.014]], BB, 14, false);
				}
				zapato(f, q.zapatos?.id ?? '', s);
			});
		}
	});

	// ── Torso ──
	const cuerpo: [number, number][] = [[0.1, -0.03], [0.118, 0.01], [0.124, 0.07], [0.128, 0.13], [0.124, 0.19], [0.098, 0.238], [0.055, 0.262], [0.04, 0.275]];
	f.con(H.torso, () => {
		f.tela(T.piel, 32, () => f.torno([[0.05, 0.22], [0.052, 0.25], [0.048, 0.32]], PIEL, 10));
		TELA(() => {
			if (arriba === 'bata') { f.tela(T.piel, 32, () => f.torno(cuerpo.map(([r, y]) => [r * 0.97, y]), PIEL, 16, true, 1, 0.8)); f.torno([[0.1, -0.03], [0.122, 0.01], [0.13, 0.08], [0.133, 0.15], [0.122, 0.165]], TA, 18, true, 1, 0.84); for (const s of [-1, 1]) f.palo([s * 0.07, 0.155, 0.1], [s * 0.075, 0.25, 0.01], 0.012, TB, 6); }
			else if (arriba === 'overol') {
				f.torno(cuerpo.map(([r, y]) => [r * 0.985, y]), TB, 16, true, 1, 0.8);
				f.torno([[0.1, -0.03], [0.126, 0.0], [0.131, 0.05], [0.13, 0.075]], TA, 18, true, 1, 0.85);
				f.caja(0, 0.12, 0.1, 0.15, 0.13, 0.03, TA, 0.012); f.caja(0, 0.115, 0.12, 0.075, 0.055, 0.012, P(3, 0.85), 0.005);
				for (const s of [-1, 1]) { f.palo([s * 0.066, 0.18, 0.105], [s * 0.078, 0.255, 0.0], 0.016, TA, 6); f.palo([s * 0.078, 0.255, 0], [s * 0.05, 0.06, -0.105], 0.016, TA, 6); f.bola(s * 0.062, 0.172, 0.122, 0.012, 0xffd98a, 1, 0.6, 8); }
			} else f.torno(cuerpo.map(([r, y], i) => [r * (larga ? 1.07 : 1.01) + (i < 2 && !vestido ? 0.008 : 0), y - (i === 0 && !vestido ? 0.03 : 0)]), TA, 18, true, 1, 0.82);
			if (arriba === 'camiseta' || arriba === 'marinera') f.torno([[0.05, 0.262], [0.066, 0.262], [0.062, 0.276], [0.048, 0.28]], TB, 14, true, 1, 0.9);
			if (arriba === 'camiseta') f.tela(T.pEstrella, 0, () => 0);
			if (arriba === 'blusa' || vestido && arriba !== 'bata') { f.torno([[0.075, 0.245], [0.135, 0.208], [0.15, 0.185], [0.14, 0.183], [0.07, 0.235]], TB, 20, true, 1, 0.86); }
			if (arriba === 'sueter') { f.torno([[0.05, 0.245], [0.074, 0.25], [0.076, 0.285], [0.056, 0.295]], P(3, 0.92), 14, true, 1, 0.92); f.torno([[0.12, -0.05], [0.137, -0.045], [0.138, -0.015], [0.128, -0.005]], P(3, 0.9), 18, true, 1, 0.84); }
			if (arriba === 'capucha') {
				f.torno([[0.12, -0.055], [0.142, -0.045], [0.142, -0.01], [0.128, 0]], P(3, 0.88), 18, true, 1, 0.84); f.caja(0, 0.045, 0.106, 0.15, 0.075, 0.03, P(3, 0.93), 0.012, [0.75, 1]);
				f.en(0, 0.235, -0.075, -0.5, 0, 0, () => f.torno([[0.0, -0.05], [0.09, -0.035], [0.125, 0.02], [0.1, 0.05], [0.05, 0.03]], TA, 16, true, 1, 0.75)); f.torno([[0.07, 0.235], [0.094, 0.24], [0.082, 0.275], [0.058, 0.275]], TB, 16, true, 1, 0.95);
				for (const s of [-1, 1]) f.palo([s * 0.032, 0.235, 0.09], [s * 0.036, 0.15, 0.118], 0.007, TB, 5);
			}
			if (arriba === 'camisa' || arriba === 'chaqueta') {
				for (const s of [-1, 1]) f.en(s * 0.04, 0.25, 0.062, 0.5, s * 0.5, s * 0.5, () => f.caja(0, 0, 0, 0.065, 0.05, 0.018, arriba === 'camisa' ? TB : P(3, 0.85), 0.006));
				if (arriba === 'camisa') { f.caja(0, 0.1, 0.105, 0.03, 0.26, 0.012, TB, 0.004); for (const y of [0.02, 0.08, 0.14, 0.2]) f.bola(0, y, 0.113, 0.008, 0x8f86a0, 1, 0.5, 6); }
				else { f.caja(0, 0.105, 0.1, 0.062, 0.29, 0.018, 0xfff6e6, 0.005); for (const s of [-1, 1]) { f.palo([s * 0.034, -0.02, 0.112], [s * 0.034, 0.23, 0.094], 0.009, TB, 6); f.caja(s * 0.078, 0.045, 0.1, 0.045, 0.018, 0.02, P(3, 0.8), 0.004); } f.torno([[0.12, -0.05], [0.14, -0.042], [0.14, -0.018], [0.125, -0.01]], TB, 18, true, 1, 0.84); }
			}
		});
		espalda(f, q.espalda?.id ?? '');
	});

	// ── Brazos ──
	for (const [b, m, s] of [[H.brazoI, H.manoI, -1], [H.brazoD, H.manoD, 1]] as const) {
		const MANGA = arriba === 'overol' ? TB : TA;
		f.con(b, () => {
			f.tela(T.piel, 32, () => f.torno([[0, 0.025], [0.036, 0.015], [0.038, -0.05], [0.034, -M.brazo], [0, -M.brazo - 0.03]], PIEL, 10));
			TELA(() => {
				if (arriba === 'bata') return;
				if (larga) f.torno([[0, 0.04], [0.05, 0.026], [0.054, -0.05], [0.049, -M.brazo], [0, -M.brazo - 0.045]], MANGA, 12);
				else if (arriba === 'blusa' || vestido) f.bola(0, -0.018, 0, 0.062, MANGA, 0.95, 1, 12);
				else { f.torno([[0, 0.04], [0.048, 0.028], [0.056, -0.03], [0.06, -0.078], [0.04, -0.08]], MANGA, 12); if (arriba !== 'overol') f.torno([[0.056, -0.062], [0.062, -0.066], [0.062, -0.082], [0.045, -0.083]], TB, 12, false); }
			});
		});
		f.con(m, () => {
			f.tela(T.piel, 32, () => { f.torno([[0, 0.02], [0.034, 0], [0.033, -0.06], [0.03, -M.antebrazo + 0.01]], PIEL, 10); f.bola(0, -M.antebrazo - 0.012, 0, 0.042, PIEL, 1.08, 0.86, 10); f.bola(-s * 0.03, -M.antebrazo + 0.004, 0.018, 0.017, PIEL, 1.3, 1, 7); });
			if (larga) TELA(() => { f.torno([[0, 0.03], [0.05, 0.005], [0.05, -0.05], [0.052, -M.antebrazo + 0.018], [0.036, -M.antebrazo + 0.016]], MANGA, 12); f.torno([[0.05, -0.085], [0.057, -0.09], [0.055, -0.112], [0.038, -0.112]], arriba === 'sueter' ? P(3, 0.9) : TB, 12); });
		});
	}

	// ── Cabeza ──
	f.con(H.cabeza, () => {
		f.tela(T.piel, 32, () => {
			f.cojin(0, K.y, 0, K.w, K.h, K.d, PIEL, K.r, 4);
			for (const s of [-1, 1]) f.bola(s * (K.w / 2 + 0.004), K.y - 0.035, -0.005, 0.045, P(1, 0.96), 1.15, 0.8, 9, -1, 1, 0.6);
		});
		rostro(f);
		f.tela(T.pelo, 64, () => peinado(f, a.pelo, !!q.cabeza && ['gorra', 'paja', 'boina'].includes(q.cabeza.id), !!q.espalda));
		sombrero(f, q.cabeza?.id ?? '', a.pelo);
		gafas(f, q.lentes?.id ?? '');
	});
	return f;
}

/** Hasta dónde sale la cabeza hacia adelante en (x, y). */
const frente = (x: number, y: number, mas = 0) => { const R = K.r + mas, dx = Math.max(0, Math.abs(x) - (K.w / 2 - K.r)), dy = Math.max(0, Math.abs(y - K.y) - (K.h / 2 - K.r)); return K.d / 2 - K.r + Math.sqrt(Math.max(0.0004, R * R - dx * dx - dy * dy)); };
/** El parche donde va pintada la cara. */
function rostro(f: Forma) {
	const N = 10, w = 0.4, h = 0.4, y0 = K.y - 0.225, b: number[][] = [];
	f.tela(255, 0, () => {
		for (let j = 0; j <= N; j++) { b.push([]); for (let i = 0; i <= N; i++) { const x = (i / N - 0.5) * w, y = y0 + (j / N) * h, z = frente(x, y, 0.004), e = 0.004; b[j].push(f.vert(x, y, z, (frente(x - e, y) - frente(x + e, y)) / (2 * e), (frente(x, y - e) - frente(x, y + e)) / (2 * e), 1, 0xffffff, i / N, j / N)); } }
		for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) f.i.push(b[j][i], b[j][i + 1], b[j + 1][i + 1], b[j][i], b[j + 1][i + 1], b[j + 1][i]);
	});
}

function zapato(f: Forma, id: string, s: number) {
	const y = -M.pierna - M.pie;
	const suela = (c: ReturnType<typeof P> | number, al = 0.022, w = 0.108, d = 0.168) => f.cojin(0, y + al / 2, 0.026, w, al, d, c, 0.011, 2);
	if (id === 'chancletas') { suela(ZA, 0.02); f.tela(T.piel, 32, () => f.cojin(0, y + 0.04, 0.026, 0.084, 0.05, 0.14, PIEL, 0.024, 2)); f.palo([-0.042, y + 0.035, 0.03], [0, y + 0.07, 0.056], 0.01, ZB, 6); f.palo([0.042, y + 0.035, 0.03], [0, y + 0.07, 0.056], 0.01, ZB, 6); }
	else if (id === 'zapatillas') { suela(ZB, 0.014); f.tela(T.piel, 32, () => f.torno([[0.044, y + 0.09], [0.046, y + 0.04]], PIEL, 10)); f.cojin(0, y + 0.034, 0.028, 0.1, 0.055, 0.155, ZA, 0.027, 3); for (const k of [-1, 1]) f.bola(k * 0.018, y + 0.066, 0.075, 0.016, ZB, 0.8, 0.7, 7); }
	else if (id === 'botas' || id === 'lluvia') {
		suela(id === 'lluvia' ? ZB : 0x2a2440, 0.024, 0.118, 0.178); f.cojin(0, y + 0.05, 0.03, 0.112, 0.075, 0.168, ZA, 0.035, 3);
		const t = id === 'lluvia' ? 0.165 : 0.135; f.torno([[0.056, y + 0.04], [0.062, y + 0.09], [0.07, y + t], [0.055, y + t]], ZA, 12); f.torno([[0.068, y + t - 0.02], [0.077, y + t - 0.016], [0.077, y + t + 0.008], [0.055, y + t + 0.008]], ZB, 12);
	} else if (id === 'tenis') { suela(0xfff6e6, 0.026, 0.116, 0.176); f.cojin(0, y + 0.048, 0.024, 0.106, 0.066, 0.16, ZA, 0.03, 3); f.cojin(0, y + 0.036, 0.094, 0.1, 0.036, 0.04, ZB, 0.016, 2); f.torno([[0.05, y + 0.07], [0.056, y + 0.085], [0.05, y + 0.095]], ZB, 12); for (const k of [0, 1]) f.caja(0, y + 0.078 - k * 0.004, 0.05 + k * 0.022, 0.05, 0.007, 0.009, 0xfff6e6, 0.002); void s; }
	else f.tela(T.piel, 32, () => f.cojin(0, y + 0.03, 0.026, 0.084, 0.06, 0.14, PIEL, 0.028, 2));
}

function sombrero(f: Forma, id: string, pelo: string) {
	const y = K.y;
	switch (id) {
		case 'gorra': f.torno([[0.315, y + 0.095], [0.318, y + 0.13], [0.29, y + 0.22], [0.2, y + 0.29], [0, y + 0.31]], CA, 22, true, 1, 0.94); f.en(0, y + 0.115, 0.2, 0.18, 0, 0, () => f.cojin(0, 0, 0.09, 0.42, 0.03, 0.28, CB, 0.014, 2)); f.bola(0, y + 0.31, 0, 0.03, CB, 0.6, 1, 8); break;
		case 'paja': f.tela(T.mimbre, 64, () => { f.torno([[0.26, y + 0.16], [0.36, y + 0.13], [0.5, y + 0.1], [0.5, y + 0.085], [0.3, y + 0.11]], CA, 26, true, 1, 0.98); f.torno([[0.305, y + 0.13], [0.295, y + 0.24], [0.24, y + 0.32], [0, y + 0.34]], CA, 24, true, 1, 0.95); }); f.torno([[0.303, y + 0.135], [0.314, y + 0.14], [0.31, y + 0.195], [0.296, y + 0.2]], CB, 24, true, 1, 0.95); break;
		case 'boina': f.en(0.03, y + 0.18, -0.02, 0, 0, -0.16, () => { f.torno([[0.27, -0.02], [0.35, 0.05], [0.31, 0.12], [0.16, 0.155], [0, 0.16]], CA, 22, true, 1, 0.96); f.palo([0, 0.15, 0], [0.01, 0.2, 0], 0.014, CB, 6); }); break;
		case 'lazo': f.en(0.12, y + 0.255 + (pelo === 'afro' ? 0.13 : 0), 0.06, 0, 0.1, -0.3, () => { for (const s of [-1, 1]) f.en(0, 0, 0, 0, 0, s * 0.18, () => f.cojin(s * 0.09, 0.015, 0, 0.15, 0.13, 0.06, CA, 0.03, 3)); f.cojin(0, 0.01, 0.012, 0.058, 0.07, 0.075, CB, 0.025, 2); }); break;
		case 'flores': f.en(0, pelo === 'afro' ? y * -0.28 + 0.06 : 0, pelo === 'afro' ? 0.01 : 0, 0, 0, 0, () => { const n = 11, k0 = pelo === 'afro' ? 1.36 : 1; f.torno([[0.302 * k0, y + 0.12], [0.312 * k0, y + 0.13], [0.3 * k0, y + 0.14]], 0x3f9d57, 22, true, 1, 0.92); for (let k = 0; k < n; k++) { const g = (k / n) * Math.PI * 2 + 0.28, x = Math.cos(g) * 0.312 * k0, z = Math.sin(g) * 0.288 * k0; f.en(x, y + 0.135, z, 0, Math.PI / 2 - g, 0, () => { const c = k % 3 === 0 ? CB : k % 3 === 1 ? CA : 0xfff6e6; for (let e = 0; e < 5; e++) { const q = (e / 5) * Math.PI * 2; f.bola(Math.cos(q) * 0.03, Math.sin(q) * 0.03, 0.008, 0.024, c, 1, 0.6, 7); } f.bola(0, 0, 0.018, 0.016, 0xffb52e, 1, 0.8, 7); }); } }); break;
		case 'orejas': { const a = pelo === 'afro' ? 0.15 : 0; for (const s of [-1, 1]) f.en(s * 0.18, y + 0.24 + a, 0.0, 0, 0, -s * 0.28, () => { f.torno([[0.1, -0.03], [0.075, 0.05], [0, 0.14]], CA, 4, false, 1, 0.42, 0.125); f.en(0, 0, 0.022, 0, 0, 0, () => f.torno([[0.062, -0.01], [0.045, 0.045], [0, 0.1]], CB, 4, false, 1, 0.42, 0.125)); }); break; }
		case 'audifonos': f.en(0, 0, -0.01, 0, 0, 0, () => { const p = (k: number) => { const g = (k / 10) * Math.PI; return [Math.cos(g) * 0.325, y - 0.02 + Math.sin(g) * 0.33, 0]; }; for (let k = 0; k < 10; k++) f.palo(p(k), p(k + 1), 0.022, CA, 7); for (const s of [-1, 1]) { f.bola(s * 0.31, y - 0.03, 0, 0.09, CB, 1.1, 1, 12, -1, 1, 0.55); f.bola(s * 0.345, y - 0.03, 0, 0.055, CA, 1, 1, 10, -1, 1, 0.5); } }); break;
	}
}
function gafas(f: Forma, id: string) {
	if (!id) return;
	const y = K.y - 0.042;
	for (const s of [-1, 1]) f.en(s * 0.1, y, frente(0.1, y) + 0.012, 0, s * 0.16, 0, () => {
		if (id === 'redondos') { f.en(0, 0, 0, Math.PI / 2, 0, 0, () => f.torno([[0.058, 0], [0.074, 0.004], [0.074, 0.016], [0.058, 0.018]], LA, 16)); }
		else if (id === 'corazon') { for (const k of [-1, 1]) f.bola(k * 0.034, 0.018, 0, 0.046, LA, 1, 0.28, 10); f.en(0, -0.02, 0, 0, 0, Math.PI / 4, () => f.cojin(0, 0, 0, 0.082, 0.082, 0.026, LA, 0.012, 2)); f.bola(-0.03, 0.034, 0.012, 0.014, LB, 1, 0.4, 6); }
		else { f.cojin(0, 0, 0, 0.158, 0.1, 0.03, LA, 0.014, 2); f.caja(-0.03, 0.022, 0.016, 0.05, 0.016, 0.004, LB, 0.001); }
	});
	f.palo([-0.03, y + 0.015, frente(0, y) + 0.014], [0.03, y + 0.015, frente(0, y) + 0.014], 0.009, LA, 6);
	for (const s of [-1, 1]) f.palo([s * 0.17, y + 0.01, frente(0.17, y) + 0.008], [s * 0.272, y + 0.01, 0.0], 0.009, LA, 6);
}
function espalda(f: Forma, id: string) {
	if (id === 'mochila') { f.cojin(0, 0.12, -0.16, 0.24, 0.27, 0.13, EA, 0.055, 3); f.cojin(0, 0.075, -0.235, 0.17, 0.12, 0.05, P(13, 0.9), 0.024, 3); f.caja(0, 0.11, -0.262, 0.05, 0.022, 0.014, EB, 0.004); for (const s of [-1, 1]) { f.palo([s * 0.085, 0.235, -0.1], [s * 0.088, 0.255, 0.02], 0.016, EB, 6); f.palo([s * 0.088, 0.255, 0.02], [s * 0.098, 0.08, 0.1], 0.016, EB, 6); } f.palo([-0.03, 0.27, -0.15], [0.03, 0.27, -0.15], 0.012, EB, 6); }
	if (id === 'alas') for (const s of [-1, 1]) f.en(s * 0.03, 0.17, -0.12, 0, s * 0.45, 0, () => { f.luce(0.25, () => { f.en(s * 0.14, 0.09, 0, 0, 0, s * -0.7, () => f.bola(0, 0, 0, 0.1, EA, 1.75, 0.12, 14)); f.en(s * 0.11, -0.08, 0, 0, 0, s * -2.2, () => f.bola(0, 0, 0, 0.07, EB, 1.7, 0.14, 12)); f.en(s * 0.15, 0.1, -0.012, 0, 0, s * -0.7, () => f.bola(0, 0.02, 0, 0.055, EB, 1.7, 0.18, 10)); }); });
	if (id === 'capa') { f.en(0, 0, 0, 0, 0, 0, () => { f.torno([[0.07, 0.262], [0.15, 0.2], [0.2, 0.05], [0.24, -0.16], [0.23, -0.17], [0.13, 0.1]], EA, 18, true, 1, 0.95, 0.47, 0.56); f.torno([[0.226, -0.13], [0.243, -0.15], [0.245, -0.175], [0.228, -0.172]], EB, 18, false, 1, 0.95, 0.47, 0.56); f.torno([[0.05, 0.255], [0.09, 0.25], [0.085, 0.28], [0.055, 0.285]], EB, 14); f.bola(0, 0.248, 0.085, 0.022, 0xffd98a, 1, 0.7, 8); }); }
}

// ── La cara en pixel art: cuatro gestos de 32 × 32 ──
const OJO = [
	['.###.', '#####', '#ww##', '#w###', '#####', '#ii##', '.iii.'],
	['#####', '#ww##', '#w###', '#ii#.', '.ii..'],
	['.....', '#####', '#w###', '##ii#', '.###.'],
	['..##.', '.####', '#ww##', '#w###', '#ii##', '.iii.']
];
export function caras(a: Aspecto): Uint8Array {
	const d = new Uint8Array(4 * LADO * LADO * 4), osc = rgb(a.piel).map((v) => Math.round(v * 255)), pinta = (capa: number, x: number, y: number, c: number[] | number) => { if (x < 0 || y < 0 || x >= LADO || y >= LADO) return; const q = typeof c === 'number' ? rgb(c).map((v) => v * 255) : c, i = (capa * LADO * LADO + (LADO - 1 - y) * LADO + x) * 4; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; };
	// Todo lo transparente toma el color de la piel, para que la orilla no se oscurezca.
	for (let i = 0; i < d.length; i += 4) { d[i] = osc[0]; d[i + 1] = osc[1]; d[i + 2] = osc[2]; }
	const NEGRO = 0x2a1c2e, tono = (k: number, r = 0) => [Math.min(255, osc[0] * k + r), osc[1] * k, osc[2] * k], o = OJO[a.mirada] ?? OJO[0], h = o.length, y0 = 18 - Math.floor(h / 2);
	for (let g = 0; g < 4; g++) {
		const p = (x: number, y: number, c: number[] | number) => pinta(g, x, y, c);
		if (a.rubor) for (const s of [0, 1]) for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) if (!((x === 0 || x === 4) && y !== 1) && (a.rubor > 1 || (x + y) % 2 === 0)) p(s ? 25 + x : 2 + x, 23 + y, [osc[0] * 0.55 + 255 * 0.45, osc[1] * 0.62 + 90 * 0.38, osc[2] * 0.62 + 110 * 0.38]);
		if (a.pecas) for (const [x, y] of [[8, 23], [10, 24], [12, 23], [19, 23], [21, 24], [23, 23]]) p(x, y, tono(0.72));
		for (const s of [0, 1]) {
			const x0 = s ? 21 : 6, e = (x: number) => (s ? x0 + 4 - x : x0 + x);
			if (g === 1) { for (let x = 0; x < 5; x++) p(e(x), 20 + (x === 0 || x === 4 ? 0 : 1), NEGRO); }
			else if (g === 2) { for (const [x, y] of [[0, 20], [0, 19], [1, 18], [1, 17], [2, 17], [3, 17], [3, 18], [4, 19], [4, 20]]) p(e(x), y, NEGRO); }
			else for (const luz of [false, true]) o.forEach((f, y) => [...f].forEach((c, x) => { if (luz) { if (c === 'w') p(x0 + x, y0 + y, 0xffffff); } else if (c !== '.') p(e(x), y0 + y, c === 'i' ? a.ojos : NEGRO); }));
			// Cejas del color del pelo.
			const alza = g === 3 ? -1 : 0; for (let x = 0; x < 4; x++) p(e(x + 1), 12 + alza - (g === 2 ? 1 : 0) + (x === 3 ? 0 : 0) + (x === 0 ? 1 : 0), rgb(a.tinte).map((v) => v * 255 * 0.72));
		}
		p(15, 23, tono(0.82)); p(16, 23, tono(0.82));
		const B = 0x8a2f3c;
		if (g === 3) { for (let y = 26; y < 29; y++) for (let x = 14; x < 18; x++) p(x, y, y === 28 ? 0xff8a90 : B); }
		else if (g === 2) { for (let x = 12; x < 20; x++) p(x, 26, B); for (let x = 13; x < 19; x++) p(x, 27, x > 14 && x < 17 ? 0xff8a90 : B); for (let x = 14; x < 18; x++) p(x, 28, 0xff8a90); }
		else { p(13, 26, B); for (let x = 14; x < 18; x++) p(x, 27, B); p(18, 26, B); }
	}
	return d;
}
