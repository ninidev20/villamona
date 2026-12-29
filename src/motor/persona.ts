// Las personas, moldeadas con código. El frente es +Z y la cabeza es grande a propósito.
import { Forma, P } from './forma';
import { LADO, T } from './losas';
import { rgb, tintas, type Tinta } from './pintor';
import { K, peinado } from './pelo';
import { ANCHOS, cadera, CANA, CORTE, CUERPO, espalda, FALDAS, frente, gafas, M, manga, mano, PIEL, pierna, sombrero, TAPAN, torso, zapato, type Pierna } from './prendas';
import type { Aspecto, Parte } from '../nucleo/ropa';
export { M } from './prendas';

export const H = { cadera: 0, torso: 1, cabeza: 2, brazoI: 3, manoI: 4, brazoD: 5, manoD: 6, musloI: 7, pieI: 8, musloD: 9, pieD: 10, cosa: 11 } as const;

export function tintasDe(a: Aspecto): Float32Array {
	const l: (Tinta | undefined)[] = [], u = (c: number, b = c, losa = -1, den = 64): Tinta => ({ a: c, b, losa, den });
	l[1] = u(a.piel); l[2] = u(a.tinte); l[15] = u(a.tinte2);
	const pon = (k: Parte, i: number, den: number) => { const q = a.puesto[k]; if (q) { l[i] = u(q.a, q.b, q.d === 'liso' ? -1 : T[q.d], den); l[i + 1] = u(q.b, q.a); } };
	pon('arriba', 3, 76); pon('abajo', 5, 76); pon('zapatos', 7, 64); pon('cabeza', 9, 64); pon('lentes', 11, 64); pon('espalda', 13, 64); pon('mano', 16, 64);
	return tintas(l);
}

export function persona(a: Aspecto): Forma {
	const f = new Forma(), q = a.puesto, arriba = q.arriba?.id ?? '', c = CORTE[arriba], una = !!(c?.falda || c?.pierna), abajo = una ? '' : (q.abajo?.id ?? 'corto'), carga = !!q.espalda;
	const TELA = (g: () => void) => f.tela(T.tejido, 64, g), falda = !!c?.falda || FALDAS.has(abajo), pan: Pierna = c?.pierna ?? (falda ? 'nada' : (abajo as Pierna)), tela = c?.pierna ? P(3) : P(5), detalle = c?.pierna ? P(4) : P(6), pies = q.zapatos?.id ?? '';
	/** Hasta dónde llega la falda: la capa cae por fuera. */
	const vuelo = c?.falda && c.falda[0] > 0.2 ? c.falda[1] + 0.02 : abajo === 'faldaL' ? 0.21 : 0;

	// ── Cadera y piernas ──
	TELA(() => {
		f.con(H.cadera, () => { f.torno([[0, -0.075], [0.075, -0.07], [0.122, -0.03], [0.128, 0.02], [0.115, 0.07]], pan === 'nada' && !c?.pierna ? (c?.falda ? P(4) : P(6)) : tela, 16, true, 1, 0.82); cadera(f, arriba, abajo, carga); });
		for (const [m, p, s] of [[H.musloI, H.pieI, -1], [H.musloD, H.pieD, 1]] as const) {
			f.con(m, () => { f.tela(T.piel, 32, () => f.torno([[0, 0.02], [0.052, 0.01], [0.056, -0.06], [0.05, -M.muslo], [0, -M.muslo - 0.03]].map(([r, y]) => [pan === 'mallas' ? r * 0.9 : r, y]), PIEL, 12)); pierna(f, pan, 'muslo', s, tela, detalle); });
			f.con(p, () => { f.tela(T.piel, 32, () => f.torno([[0, 0.02], [0.05, 0], [0.05, -0.08], [0.042, -M.pierna]].map(([r, y]) => [pan === 'mallas' ? r * 0.9 : r, y]), PIEL, 12)); pierna(f, pan, 'canilla', s, tela, detalle, CANA[pies]); zapato(f, pies, s, ANCHOS.has(pan)); });
		}
	});

	// ── Torso y brazos ──
	f.con(H.torso, () => {
		f.tela(T.piel, 32, () => f.torno([[0.05, 0.22], [0.052, 0.25], [0.048, 0.32]], PIEL, 10));
		TELA(() => { if (arriba) torso(f, arriba, carga); else f.torno(CUERPO.map(([r, y]) => [r, y]), PIEL, 18, true, 1, 0.82); espalda(f, q.espalda?.id ?? '', vuelo); });
	});
	for (const [b, m, s] of [[H.brazoI, H.manoI, -1], [H.brazoD, H.manoD, 1]] as const) {
		f.con(b, () => { f.tela(T.piel, 32, () => f.torno([[0, 0.025], [0.036, 0.015], [0.038, -0.05], [0.034, -M.brazo], [0, -M.brazo - 0.03]], PIEL, 10)); if (arriba) TELA(() => manga(f, arriba, 'brazo')); });
		f.con(m, () => {
			f.tela(T.piel, 32, () => { f.torno([[0, 0.02], [0.034, 0], [0.033, -0.06], [0.03, -M.antebrazo + 0.01]], PIEL, 10); f.bola(0, -M.antebrazo - 0.012, 0, 0.042, PIEL, 1.08, 0.86, 10); f.bola(-s * 0.03, -M.antebrazo + 0.004, 0.018, 0.017, PIEL, 1.3, 1, 7); });
			if (arriba) TELA(() => manga(f, arriba, 'antebrazo'));
		});
	}
	if (q.mano) f.con(H.cosa, () => TELA(() => mano(f, q.mano!.id)));

	// ── Cabeza ──
	f.con(H.cabeza, () => {
		f.tela(T.piel, 32, () => {
			f.cojin(0, K.y, 0, K.w, K.h, K.d, PIEL, K.r, 4);
			for (const s of [-1, 1]) f.bola(s * (K.w / 2 + 0.004), K.y - 0.035, -0.005, 0.045, P(1, 0.96), 1.15, 0.8, 9, -1, 1, 0.6);
		});
		rostro(f);
		f.tela(T.pelo, 64, () => peinado(f, a.pelo, TAPAN.has(q.cabeza?.id ?? ''), carga, a.modo));
		TELA(() => { sombrero(f, q.cabeza?.id ?? '', a.pelo); gafas(f, q.lentes?.id ?? ''); });
	});
	return f;
}

/** El parche donde va pintada la cara. */
function rostro(f: Forma) {
	const N = 10, w = 0.4, h = 0.4, y0 = K.y - 0.225, b: number[][] = [];
	f.tela(255, 0, () => {
		for (let j = 0; j <= N; j++) { b.push([]); for (let i = 0; i <= N; i++) { const x = (i / N - 0.5) * w, y = y0 + (j / N) * h, z = frente(x, y, 0.004), e = 0.004; b[j].push(f.vert(x, y, z, (frente(x - e, y) - frente(x + e, y)) / (2 * e), (frente(x, y - e) - frente(x, y + e)) / (2 * e), 1, 0xffffff, i / N, j / N)); } }
		for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) f.i.push(b[j][i], b[j][i + 1], b[j + 1][i + 1], b[j][i], b[j + 1][i + 1], b[j + 1][i]);
	});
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
	const mezcla = (c: number) => rgb(c).map((v, k) => v * 255 * 0.6 + osc[k] * 0.4);
	const NEGRO = 0x2a1c2e, tono = (k: number, r = 0) => [Math.min(255, osc[0] * k + r), osc[1] * k, osc[2] * k], o = OJO[a.mirada] ?? OJO[0], h = o.length, y0 = 18 - Math.floor(h / 2);
	for (let g = 0; g < 4; g++) {
		const p = (x: number, y: number, c: number[] | number) => pinta(g, x, y, c);
		if (a.rubor) for (const s of [0, 1]) for (let x = 0; x < 5; x++) for (let y = 0; y < 3; y++) if (!((x === 0 || x === 4) && y !== 1) && (a.rubor > 1 || (x + y) % 2 === 0)) p(s ? 25 + x : 2 + x, 23 + y, [osc[0] * 0.55 + 255 * 0.45, osc[1] * 0.62 + 90 * 0.38, osc[2] * 0.62 + 110 * 0.38]);
		if (a.pecas) for (const [x, y] of [[8, 23], [10, 24], [12, 23], [19, 23], [21, 24], [23, 23]]) p(x, y, tono(0.72));
		for (const s of [0, 1]) {
			const x0 = s ? 21 : 6, e = (x: number) => (s ? x0 + 4 - x : x0 + x);
			// Sombra: una franja encima del ojo; al cerrarlo se ve entera.
			if (a.sombra) { const t = g === 1 ? 19 : g === 2 ? 16 : y0 - 1; for (let x = 0; x < 5; x++) p(e(x), t + (x === 0 ? 1 : 0), a.sombra); for (let x = g === 1 ? 0 : 1; x < 5; x++) if (g === 1 || x < 4) p(e(x), t - 1 + (x === 0 ? 1 : 0), mezcla(a.sombra)); }
			if (g === 1) { for (let x = 0; x < 5; x++) p(e(x), 20 + (x === 0 || x === 4 ? 0 : 1), NEGRO); }
			else if (g === 2) { for (const [x, y] of [[0, 20], [0, 19], [1, 18], [1, 17], [2, 17], [3, 17], [3, 18], [4, 19], [4, 20]]) p(e(x), y, NEGRO); }
			else for (const luz of [false, true]) o.forEach((f, y) => [...f].forEach((c, x) => { if (luz) { if (c === 'w') p(x0 + x, y0 + y, 0xffffff); } else if (c !== '.') p(e(x), y0 + y, c === 'i' ? a.ojos : NEGRO); }));
			// Cejas del color del pelo.
			const alza = g === 3 ? -1 : 0; for (let x = 0; x < 4; x++) p(e(x + 1), 12 + alza - (g === 2 ? 1 : 0) + (x === 3 ? 0 : 0) + (x === 0 ? 1 : 0), rgb(a.tinte).map((v) => v * 255 * 0.72));
		}
		p(15, 23, tono(0.82)); p(16, 23, tono(0.82));
		carita(a.carita, p);
		const B = a.labios || 0x8a2f3c;
		if (g === 3) { for (let y = 26; y < 29; y++) for (let x = 14; x < 18; x++) p(x, y, y === 28 ? 0xff8a90 : B); }
		else if (g === 2) { for (let x = 12; x < 20; x++) p(x, 26, B); for (let x = 13; x < 19; x++) p(x, 27, x > 14 && x < 17 ? 0xff8a90 : B); for (let x = 14; x < 18; x++) p(x, 28, 0xff8a90); }
		else { p(13, 26, B); for (let x = 14; x < 18; x++) p(x, 27, B); p(18, 26, B); if (a.labios) { p(15, 26, B); p(16, 26, B); p(15, 28, mezcla(a.labios)); p(16, 28, mezcla(a.labios)); } }
	}
	return d;
}

/** Los dibujitos de la cara. */
function carita(c: Aspecto['carita'], p: (x: number, y: number, c: number[] | number) => void) {
	const sello = (f: string[], x: number, y: number, k: Record<string, number>) => f.forEach((l, j) => [...l].forEach((q, i) => { if (k[q] !== undefined) p(x + i, y + j, k[q]); }));
	if (c === 'lunar') p(20, 25, 0x3a2024);
	else if (c === 'estrellitas') for (const x of [4, 24]) sello(['.a.', 'aba', '.a.'], x, 22, { a: 0xffcf5a, b: 0xfff6e6 });
	else if (c === 'corazones') for (const x of [3, 24]) sello(['a.a.a', 'aaaaa', '.aaa.', '..a..'].map((l, k) => (k ? l : 'aa.aa')), x, 22, { a: 0xef3f6b });
	else if (c === 'curita') sello(['..aa..', '.abba.', 'aabbaa', '.abba.', '..aa..'].slice(1, 4), 3, 22, { a: 0xf2c79a, b: 0xfff0dc });
	else if (c === 'bigotes') { for (const s of [0, 1]) for (const [x, y] of [[2, 23], [3, 23], [4, 23], [5, 24], [2, 26], [3, 26], [4, 25], [5, 25]]) p(s ? 31 - x : x, y, 0x2a1c2e); sello(['aaaa', '.aa.'], 14, 22, { a: 0x2a1c2e }); }
	else if (c === 'flor') sello(['.a.a.', 'aabaa', '.bbb.', 'aabaa', '.a.a.'], 23, 21, { a: 0xff7fa4, b: 0xffcf5a });
}
