// La ropa, moldeada con código. Cada prenda se arma sobre las medidas del cuerpo, así ninguna atraviesa a otra:
// las que dependen de lo demás que se lleva (una falda debajo de un abrigo largo, por ejemplo) lo preguntan.
import { P, type Color, type Forma } from './forma';
import { T } from './losas';
import { K, LEJOS } from './pelo';

export const M = { brazo: 0.125, antebrazo: 0.12, muslo: 0.15, pierna: 0.145, pie: 0.055, cadera: 0.345, cuello: 0.285, hombro: 0.225, hx: 0.135 };
export const PIEL = P(1);
const TA = P(3), TB = P(4), BA = P(5), BB = P(6), ZA = P(7), ZB = P(8), CA = P(9), CB = P(10), LA = P(11), LB = P(12), EA = P(13), EB = P(14), MA = P(16), MB = P(17);
const CR = 0xfff6e6, ORO = 0xffcf5a, S = [-1, 1];
type Perfil = [number, number][];
/** El perfil del torso: radio y altura, medidos desde el pecho. */
export const CUERPO: Perfil = [[0.1, -0.03], [0.118, 0.01], [0.124, 0.07], [0.128, 0.13], [0.124, 0.19], [0.098, 0.238], [0.055, 0.262], [0.04, 0.275]];
const ancho = (y: number) => { for (let k = 1; k < CUERPO.length; k++) if (y <= CUERPO[k][1]) { const [a, b] = [CUERPO[k - 1], CUERPO[k]]; return a[0] + ((b[0] - a[0]) * Math.max(0, y - a[1])) / (b[1] - a[1]); } return 0.04; };
/** Dónde queda el frente de la tela en (x, y), con `k` de holgura. */
export const pecho = (x: number, y: number, k = 1.02) => 0.82 * Math.sqrt(Math.max(0.0004, (ancho(y) * k) ** 2 - x * x));
/** Una franja que abraza el torso. */
export const banda = (f: Forma, y0: number, y1: number, k: number, c: Color) => f.torno([[ancho(y0) * k - 0.012, y0], [ancho(y0) * k + 0.004, y0 + 0.004], [ancho(y1) * k + 0.004, y1 - 0.004], [ancho(y1) * k - 0.012, y1]], c, 18, true, 1, 0.835);
export const boton = (f: Forma, x: number, y: number, c: Color, k = 1.02, r = 0.009) => f.bola(x, y, pecho(x, y, k) + 0.004, r, c, 1, 0.5, 7);
export const bolsillo = (f: Forma, x: number, y: number, w: number, h: number, c: Color, k: number, tapa?: Color) => f.en(x, y, pecho(x, y, k), 0, x * 5.5, 0, () => { f.caja(0, 0, 0, w, h, 0.02, c, 0.005); if (tapa !== undefined) f.caja(0, h / 2 - 0.004, 0.006, w + 0.006, h * 0.36, 0.02, tapa, 0.005); });
export const cuelloVuelto = (f: Forma, c: Color) => { for (const s of S) f.en(s * 0.04, 0.25, 0.062, 0.5, s * 0.5, s * 0.5, () => f.caja(0, 0, 0, 0.065, 0.05, 0.018, c, 0.006)); };

type Pinta = (c: Color, q?: number) => void;
/** Lo que saben hacer las prendas que llegan aparte (`prendasMas.ts`). */
export interface Mas {
	cadera(f: Forma, arriba: string, abajo: string, carga: boolean): boolean;
	torsoSuelto(f: Forma, id: string, lleno: Pinta, piel: () => void, tirantes: Pinta, carga: boolean): boolean;
	torsoPuesto(f: Forma, id: string, carga: boolean, k: number): void;
	zapato(f: Forma, id: string, s: number, tapa: boolean, y: number, pie: () => void, tobillo: (r?: number) => void, suela: (c: Color, al?: number, w?: number, d?: number) => void): boolean;
	sombrero(f: Forma, id: string, pelo: string, y: number, alto: number): void;
	gafas(f: Forma, id: string): boolean;
	espalda(f: Forma, id: string, correas: (c: Color) => void): void;
	mano(f: Forma, id: string): void;
}
export const MAS: { q: Mas | null } = { q: null };
const LEJANAS = new Set('pareo|globoF|petalos|medico|delantal|dino|banador|baloncesto|montuna|chalecoS|astronauta|mezclilla|aletas|romanas|botines|espaciales|chef|marinero|pirata|rana|conchas|unicornio|parche|pixel|tabla|cohete|chacara|pipaM|microfono|corazonC|lenador|gatoS|poncho|lluviaC|petoC|marinero2|muneca|abeja|vuelos|peto|ballet|charol|patas|fresaG|hongo|osoG|tiara|girasolC|ganchitos|cuadrados|zumba|mochiG|lazoE|canasta|gatoP|libroM|algodonM|girasolM|granjera|vaquitaO|conejoP|nubeS|encaje|nocheE|mameluco|tirantesC|tutuF|faldaV|vaquitaB|florS|nubesZ|vacaG|pollitoG|lunaD|pamela|zanahoriaH|antifaz|florL|cosecha|dragonA|almohadaE|regaderaM|pollitoM|zanahoriaM|farolM|molinilloM'.split('|'));
/** Si alguna de estas prendas todavía viene en camino. */
export const faltaRopa = (ids: (string | undefined)[]) => !MAS.q && ids.some((id) => !!id && (LEJANAS.has(id) || (id.startsWith('pelo:') && LEJOS.has(id.slice(5)))));

export type Manga = 'nada' | 'bomba' | 'corta' | 'larga' | 'campana';
export type Pierna = 'nada' | 'corto' | 'largo' | 'bermuda' | 'doblado' | 'ancho' | 'deportivo' | 'cargo' | 'campana' | 'bombacho' | 'mallas' | 'capri' | 'montuno';
export interface Corte {
	manga: Manga;
	/** Las mangas (y la camisa de abajo) van del segundo color. */
	doble?: boolean;
	/** Falda de una pieza: largo y vuelo. */
	falda?: [number, number];
	/** Pantalón de una pieza. */
	pierna?: Pierna;
	/** Cuelga por debajo de la cintura: lo de abajo se angosta para caber. */
	cola?: boolean;
	/** Cuánto se separa del cuerpo. */
	k?: number;
}
export const CORTE: Record<string, Corte> = {
	camiseta: { manga: 'corta' }, marinera: { manga: 'corta' }, playera: { manga: 'nada' }, beisbol: { manga: 'larga', doble: true, k: 1.03 }, polo: { manga: 'corta' }, blusa: { manga: 'bomba' }, sueter: { manga: 'larga', k: 1.07 }, chaleco: { manga: 'larga', doble: true }, capucha: { manga: 'larga', k: 1.07 }, rompeviento: { manga: 'larga', k: 1.08 },
	abrigoL: { manga: 'larga', k: 1.08, cola: true }, camisa: { manga: 'corta' }, guayabera: { manga: 'corta' }, chaqueta: { manga: 'larga', k: 1.07 }, pescadora: { manga: 'corta', doble: true }, saco: { manga: 'larga', k: 1.05 }, kimono: { manga: 'campana', k: 1.04, cola: true },
	overol: { manga: 'corta', doble: true, pierna: 'largo' }, vestido: { manga: 'bomba', falda: [0.125, 0.225] }, vestidoL: { manga: 'bomba', falda: [0.225, 0.225] }, bata: { manga: 'nada', falda: [0.12, 0.185] }, jardinera: { manga: 'corta', doble: true, falda: [0.13, 0.205] }, princesa: { manga: 'bomba', falda: [0.27, 0.285] }, pollera: { manga: 'nada', falda: [0.28, 0.315] },
	pijama: { manga: 'larga', k: 1.05, pierna: 'largo' }, osito: { manga: 'larga', k: 1.12, pierna: 'ancho' },
	banador: { manga: 'nada', pierna: 'nada' }, baloncesto: { manga: 'nada', cola: true }, chalecoS: { manga: 'corta', doble: true }, montuna: { manga: 'nada', falda: [0.225, 0.25] }, medico: { manga: 'larga', k: 1.06, cola: true }, astronauta: { manga: 'larga', k: 1.1, pierna: 'ancho' }, petalos: { manga: 'nada', falda: [0.13, 0.2] }, delantal: { manga: 'corta', doble: true, cola: true }, mezclilla: { manga: 'larga', k: 1.06 }, 
	lenador: { manga: 'larga', k: 1.05 }, corazonC: { manga: 'corta' }, gatoS: { manga: 'larga', k: 1.08 }, petoC: { manga: 'corta', doble: true, pierna: 'corto' }, poncho: { manga: 'larga', doble: true }, marinero2: { manga: 'corta', falda: [0.13, 0.21] }, muneca: { manga: 'bomba', falda: [0.16, 0.23] }, abeja: { manga: 'corta', k: 1.14, pierna: 'nada' }, lluviaC: { manga: 'larga', k: 1.1, cola: true },
	granjera: { manga: 'bomba', falda: [0.17, 0.215] }, vaquitaO: { manga: 'larga', k: 1.08, pierna: 'ancho' }, conejoP: { manga: 'larga', k: 1.12, pierna: 'ancho' }, nubeS: { manga: 'larga', k: 1.08 }, encaje: { manga: 'larga', k: 1.03 }, nocheE: { manga: 'bomba', falda: [0.235, 0.24] }, mameluco: { manga: 'larga', k: 1.05, pierna: 'largo' }, tirantesC: { manga: 'corta' },
	dino: { manga: 'larga', k: 1.12, pierna: 'ancho' }
};
export const FALDAS = new Set(['falda', 'faldaL', 'tul', 'recta', 'pareo', 'globoF', 'vuelos', 'peto', 'tutuF', 'faldaV']);
/** Lo que se pone en la cabeza y aplasta el peinado. */
export const TAPAN = new Set(['gorra', 'panuelo', 'pescador', 'paja', 'pintao', 'boina', 'lana', 'dormir', 'reina', 'chef', 'marinero', 'pirata', 'rana', 'fresaG', 'hongo', 'osoG', 'vacaG', 'pollitoG', 'pamela']);

// ── De la cintura para abajo ──
export function cadera(f: Forma, arriba: string, abajo: string, carga: boolean) {
	const c = CORTE[arriba] ?? CORTE.camiseta;
	// Debajo de un abrigo, la falda se recoge.
	const ap = (l: Perfil): Perfil => (c.cola ? l.map(([r, y]) => [Math.min(r, (y > 0.02 ? 0.111 + (0.08 - y) * 0.267 : 0.126 + (0.02 - y) * 0.19)), y]) : l), suelta = !c.cola, hecha = !!MAS.q?.cadera(f, arriba, abajo, carga);
	if (abajo === 'falda') { f.torno(ap([[0.118, 0.065], [0.126, 0.03], [0.2, -0.1], [0.192, -0.106], [0.11, 0.0]]), BA, 20, false, 1, 0.92); if (suelta) f.torno([[0.122, 0.07], [0.127, 0.05], [0.124, 0.035]], BB, 18, true, 1, 0.86); }
	if (abajo === 'faldaL') { f.torno(ap([[0.118, 0.065], [0.13, 0.02], [0.175, -0.1], [0.205, -0.215], [0.196, -0.22], [0.11, 0]]), BA, 20, true, 1, 0.92); f.torno(ap([[0.196, -0.18], [0.21, -0.2], [0.208, -0.222], [0.196, -0.222]]), BB, 20, false, 1, 0.92); }
	if (abajo === 'tul') { for (const [r, y, m, h, q] of (suelta ? [0, 1, 2] : [0]).map((k) => [[0.262, -0.125, 0.138, 0.0, 0.86], [0.243, -0.078, 0.148, 0.012, 0.95], [0.222, -0.032, 0.16, 0.024, 1.04]][k])) f.torno(ap([[0.116, 0.064], [m, h], [r, y], [r - 0.012, y - 0.008], [0.11, 0.0]]), P(5, q), 22, true, 1, 0.93); if (suelta) { f.torno([[0.12, 0.072], [0.13, 0.055], [0.126, 0.03]], BB, 18, true, 1, 0.86); f.bola(0, 0.05, 0.112, 0.02, BB, 0.8, 0.7, 8); for (const s of S) f.en(s * 0.034, 0.05, 0.11, 0, 0, s * 0.3, () => f.cojin(0, 0, 0, 0.05, 0.036, 0.02, BB, 0.009, 2)); } }
	if (abajo === 'recta') { f.torno(ap([[0.118, 0.065], [0.133, 0.02], [0.145, -0.08], [0.146, -0.165], [0.138, -0.168], [0.11, 0]]), BA, 20, true, 1, 0.92); if (suelta) f.torno([[0.122, 0.07], [0.127, 0.05], [0.124, 0.035]], BB, 18, true, 1, 0.86); if (suelta) for (const y of [-0.02, -0.07]) f.bola(0.05, y, 0.118, 0.01, BB, 1, 0.5, 7); }
	if (c.falda && !(hecha && (arriba === 'petalos' || arriba === 'muneca'))) {
		const [l, an] = c.falda;
		if (arriba === 'princesa') {
			for (const [y, r, q] of [[-0.27, 0.285, 0.92], [-0.19, 0.25, 0.97], [-0.1, 0.208, 1]]) { f.torno([[0.112, 0.085], [0.13, 0.04], [r * 0.8, y * 0.5], [r, y], [r - 0.014, y - 0.006], [0.1, 0]], P(3, q), 24, true, 1, 0.94); for (let k = 0; k < 14; k++) { const g = (k / 14) * Math.PI * 2; f.bola(Math.cos(g) * r, y + 0.002, Math.sin(g) * r * 0.94, 0.02, TB, 0.6, 1, 7); } }
			f.torno([[0.112, 0.1], [0.126, 0.085], [0.127, 0.055], [0.115, 0.045]], TB, 18, true, 1, 0.88);
			if (!carga) for (const s of S) { f.en(s * 0.055, 0.075, -0.125, 0, 0, s * 0.25, () => f.cojin(0, 0, 0, 0.095, 0.075, 0.035, TB, 0.016, 2)); f.en(s * 0.03, -0.02, -0.16, 0.35, 0, s * 0.2, () => f.caja(0, 0, 0, 0.034, 0.13, 0.012, TB, 0.004)); }
		} else if (arriba === 'pollera') {
			// Dos tramos con sus vuelos y encaje en la orilla.
			f.torno([[0.112, 0.085], [0.13, 0.04], [0.2, -0.05], [0.24, -0.13], [0.23, -0.135], [0.1, 0]], TA, 26, true, 1, 0.94);
			f.torno([[0.215, -0.1], [0.262, -0.17], [0.3, -0.255], [0.29, -0.262], [0.2, -0.13]], TA, 26, true, 1, 0.94);
			for (const [r, y] of [[0.242, -0.13], [0.303, -0.257]]) { f.torno([[r - 0.02, y + 0.018], [r + 0.004, y + 0.012], [r + 0.022, y - 0.022], [r - 0.004, y - 0.026]], TB, 26, true, 1, 0.94); for (let k = 0; k < 20; k++) { const g = (k / 20) * Math.PI * 2; f.bola(Math.cos(g) * (r + 0.02), y - 0.022, Math.sin(g) * (r + 0.02) * 0.94, 0.017, CR, 0.6, 1, 6); } }
			f.torno([[0.112, 0.1], [0.124, 0.085], [0.125, 0.06], [0.115, 0.05]], TB, 18, true, 1, 0.86);
		} else {
			const j = arriba === 'jardinera';
			f.torno([[0.112, 0.085], [0.13, 0.04], [an * 0.86, -l * 0.55], [an, -l], [an - 0.012, -l - 0.004], [0.1, 0]], TA, 22, true, 1, 0.93);
			f.torno([[an - 0.012, -l + 0.016], [an + 0.005, -l + 0.004], [an + 0.006, -l - 0.016], [an - 0.014, -l - 0.014]], j ? P(3, 0.85) : TB, 22, false, 1, 0.93);
			if (arriba !== 'bata') f.torno([[0.112, 0.098], [0.12, 0.085], [0.121, 0.06], [0.115, 0.05]], j ? P(3, 0.85) : TB, 18, true, 1, 0.86);
		}
	}
	if (arriba === 'abrigoL') { f.torno([[0.122, 0.085], [0.142, 0.03], [0.165, -0.08], [0.18, -0.185], [0.17, -0.19], [0.112, 0.0]], TA, 22, true, 1, 0.9); f.en(0, -0.06, 0.142, -0.13, 0, 0, () => f.caja(0, 0, 0, 0.01, 0.23, 0.012, P(3, 0.72), 0.003)); f.torno([[0.12, 0.1], [0.14, 0.088], [0.143, 0.05], [0.125, 0.04]], P(3, 0.8), 20, true, 1, 0.88); f.cojin(0, 0.068, 0.126, 0.05, 0.044, 0.016, TB, 0.007, 2); for (const s of S) f.en(s * 0.1, -0.04, 0.115, -0.1, s * 0.75, 0, () => f.caja(0, 0, 0, 0.06, 0.02, 0.016, P(3, 0.82), 0.005)); }
	if (arriba === 'kimono') { f.torno([[0.118, 0.08], [0.134, 0.02], [0.156, -0.085], [0.147, -0.09], [0.11, 0.0]], TA, 20, true, 1, 0.9); f.torno([[0.146, -0.07], [0.16, -0.08], [0.159, -0.095], [0.145, -0.095]], TB, 20, false, 1, 0.9); }
	if (arriba === 'osito' && !carga) f.bola(0, 0.0, -0.125, 0.045, TA, 1, 1, 10);
}
/** Hasta qué altura sube cada zapato. Un pantalón angosto se mete en la caña; uno ancho la tapa. */
export const CANA: Record<string, number> = { botas: 0.135, lluvia: 0.165, vaqueras: 0.17, altos: 0.134, medias: 0.17, botines: 0.12, espaciales: 0.16 };
export const ANCHOS = new Set<Pierna>(['ancho', 'campana', 'cargo', 'bombacho']);
/** Una pierna: muslo o canilla. `c` es la tela, `d` el detalle y `cana` lo que sube el zapato. */
export function pierna(f: Forma, cual: Pierna, parte: 'muslo' | 'canilla', s: number, c: Color, d: Color, cana = 0) {
	if (cual === 'nada') return;
	const g = cual === 'ancho' ? 1.32 : cual === 'cargo' ? 1.14 : cual === 'mallas' ? 0.9 : 1;
	if (parte === 'muslo') {
		if (cual === 'bombacho') { f.torno([[0, 0.03], [0.064, 0.02], [0.088, -0.05], [0.098, -0.12], [0.085, -M.muslo - 0.03]], c, 14); return; }
		f.torno([[0, 0.03], [0.064 * Math.max(1, g * 0.94), 0.02], [0.074 * g, -0.05], [(cual === 'corto' ? 0.084 : 0.068) * g, -0.13], [0.05, -M.muslo - 0.03]], c, 12);
		if (cual === 'corto') f.torno([[0.078, -0.105], [0.087, -0.112], [0.087, -0.13], [0.07, -0.134]], d, 14, false);
		if (cual === 'deportivo') f.en(s * 0.069, -0.07, 0, 0, 0, s * -0.03, () => f.caja(0, 0, 0, 0.014, 0.16, 0.03, d, 0.004));
		if (cual === 'cargo') f.en(s * 0.08, -0.105, 0, 0, 0, s * -0.05, () => { f.caja(0, 0, 0, 0.026, 0.07, 0.066, P(5, 0.88), 0.007); f.caja(s * 0.004, 0.026, 0, 0.026, 0.022, 0.07, d, 0.005); });
		return;
	}
	if (cual === 'corto') return;
	if (cual === 'bermuda') { f.torno([[0, 0.03], [0.066, 0.012], [0.072, -0.03], [0.045, -0.03]], c, 12); f.torno([[0.064, -0.012], [0.077, -0.016], [0.077, -0.038], [0.06, -0.04]], d, 14, false); return; }
	if (cual === 'bombacho') { f.torno([[0, 0.05], [0.084, 0.03], [0.1, -0.03], [0.09, -0.085], [0.05, -0.105]], c, 14); f.torno([[0.05, -0.085], [0.06, -0.092], [0.06, -0.118], [0.045, -0.122]], d, 12, false); return; }
	if (cana && !ANCHOS.has(cual)) { const g2 = cual === 'mallas' ? 0.9 : 1, t = cana - M.pierna - M.pie - 0.012; f.torno([[0, 0.03], [0.064 * g2, 0.012], [0.062 * g2, Math.max(t + 0.02, -0.03)], [0.053, t], [0.03, t]], c, 12); return; }
	const b = cual === 'doblado' || cual === 'capri' || cual === 'montuno' ? -0.085 : cual === 'mallas' ? -M.pierna + 0.012 : -M.pierna + 0.005, w = cual === 'ancho' ? 0.1 : cual === 'capri' ? 0.074 : cual === 'montuno' ? 0.08 : cual === 'campana' ? 0.108 : cual === 'mallas' ? 0.05 : 0.066 * g;
	f.torno([[0, 0.03], [0.064 * g, 0.012], [(cual === 'campana' ? 0.061 : 0.066) * g, -0.05], [w, b], [0.04, b]], c, 12);
	// La basta del pantalón va en el segundo color.
	if ((cual === 'largo' || cual === 'ancho') && typeof d !== 'number' && d.p === 6) f.torno([[w * 0.8, b + 0.02], [w + 0.004, b + 0.017], [w + 0.005, b + 0.001], [w * 0.8, b - 0.001]], d, 14, false);
	if (cual === 'doblado') f.torno([[0.062, b + 0.018], [0.076, b + 0.014], [0.077, b - 0.014], [0.058, b - 0.014]], d, 14, false);
	if (cual === 'capri') { f.torno([[0.062, b + 0.012], [0.077, b + 0.008], [0.077, b - 0.004], [0.06, b - 0.005]], d, 14, false); f.bola(s * 0.076, b + 0.024, 0, 0.009, d, 1, 1, 7); }
	if (cual === 'montuno') { f.torno([[0.066, b + 0.022], [0.083, b + 0.018], [0.083, b + 0.006], [0.064, b + 0.004]], d, 14, false); for (let k = 0; k < 14; k++) { const g = (k / 14) * Math.PI * 2; f.palo([Math.cos(g) * 0.075, b + 0.006, Math.sin(g) * 0.075], [Math.cos(g) * 0.079, b - 0.026, Math.sin(g) * 0.079], 0.0055, k % 2 ? c : d, 4); } }
	if (cual === 'campana') f.torno([[0.09, b + 0.026], [0.107, b + 0.018], [0.111, b], [0.09, b - 0.002]], d, 14, false);
	if (cual === 'deportivo') { f.en(s * 0.067, -0.05, 0, 0, 0, 0, () => f.caja(0, 0, 0, 0.013, 0.13, 0.03, d, 0.004)); f.torno([[0.055, b + 0.03], [0.07, b + 0.024], [0.068, b + 0.002], [0.045, b]], d, 12, false); }
	if (cual === 'mallas') f.torno([[0.046, b + 0.02], [0.054, b + 0.016], [0.053, b + 0.002], [0.04, b]], d, 12, false);
	if (cual === 'cargo') f.torno([[0.062, b + 0.022], [0.077, b + 0.016], [0.076, b + 0.002], [0.05, b]], P(5, 0.82), 12, false);
}

// ── Torso ──
export function torso(f: Forma, id: string, carga: boolean) {
	const c = CORTE[id] ?? CORTE.camiseta, k = c.k ?? 1.01, falda = !!c.falda, lleno = (color: Color, q = k) => f.torno(CUERPO.map(([r, y], i) => [r * q + (i < 2 && !falda ? 0.008 : 0), y - (i === 0 && !falda ? 0.03 : 0)]), color, 18, true, 1, 0.82);
	const pielTorso = () => f.tela(T.piel, 32, () => f.torno(CUERPO.map(([r, y]) => [r * 0.97, y]), PIEL, 16, true, 1, 0.8));
	const tirantes = (color: Color, r = 0.012) => { for (const s of S) f.palo([s * 0.07, 0.155, 0.1], [s * 0.075, 0.25, 0.01], r, color, 6); };
	switch (id) {
		case 'bata': pielTorso(); f.torno([[0.1, -0.03], [0.122, 0.01], [0.13, 0.08], [0.133, 0.15], [0.122, 0.165]], TA, 18, true, 1, 0.84); tirantes(TB); return;
		case 'playera': pielTorso(); f.torno([[0.108, -0.06], [0.126, -0.03], [0.127, 0.04], [0.132, 0.12], [0.131, 0.17], [0.118, 0.186]], TA, 18, true, 1, 0.84); for (const s of S) { f.palo([s * 0.066, 0.17, 0.096], [s * 0.072, 0.25, 0.012], 0.021, TA, 7); f.palo([s * 0.072, 0.25, 0.012], [s * 0.066, 0.17, -0.09], 0.021, TA, 7); } f.torno([[0.108, -0.066], [0.13, -0.06], [0.132, -0.036], [0.12, -0.03]], TB, 18, false, 1, 0.85); f.torno([[0.118, 0.172], [0.135, 0.176], [0.131, 0.19], [0.115, 0.192]], TB, 18, false, 1, 0.84); return;
		case 'pollera':
			pielTorso(); f.torno([[0.1, -0.03], [0.121, 0.01], [0.129, 0.08], [0.133, 0.15], [0.128, 0.18]], TA, 18, true, 1, 0.84);
			// Los dos vuelos de los hombros, con su mota.
			f.torno([[0.1, 0.225], [0.15, 0.2], [0.192, 0.135], [0.183, 0.13], [0.11, 0.18]], TA, 24, true, 1, 0.86); f.torno([[0.182, 0.147], [0.197, 0.136], [0.202, 0.116], [0.182, 0.12]], TB, 24, true, 1, 0.86);
			f.torno([[0.088, 0.238], [0.132, 0.222], [0.162, 0.182], [0.154, 0.177], [0.09, 0.215]], TA, 24, true, 1, 0.86); f.torno([[0.152, 0.192], [0.165, 0.184], [0.169, 0.168], [0.152, 0.17]], TB, 24, true, 1, 0.86);
			for (let q = 0; q < 14; q++) { const g = (q / 14) * Math.PI * 2; f.bola(Math.cos(g) * 0.1, 0.237, Math.sin(g) * 0.084, 0.013, TB, 1, 1, 7); } f.bola(0, 0.2, 0.128, 0.026, TB, 1, 0.6, 9); f.bola(0, 0.2, 0.142, 0.012, ORO, 1, 0.6, 7); return;
		case 'overol':
			lleno(TB, 0.985); f.torno([[0.1, -0.03], [0.126, 0.0], [0.131, 0.05], [0.13, 0.075]], TA, 18, true, 1, 0.85); f.caja(0, 0.12, 0.1, 0.15, 0.13, 0.03, TA, 0.012); f.caja(0, 0.115, 0.12, 0.075, 0.055, 0.012, P(3, 0.85), 0.005);
			for (const s of S) { f.palo([s * 0.066, 0.18, 0.105], [s * 0.078, 0.255, 0.0], 0.016, TA, 6); f.palo([s * 0.078, 0.255, 0], [s * 0.05, 0.06, -0.105], 0.016, TA, 6); f.bola(s * 0.062, 0.172, 0.122, 0.012, 0xffd98a, 1, 0.6, 8); } return;
		case 'jardinera':
			lleno(TB, 0.985); cuelloVuelto(f, TB); f.torno([[0.1, -0.03], [0.124, 0.01], [0.129, 0.06], [0.128, 0.085]], TA, 18, true, 1, 0.85); f.caja(0, 0.125, 0.1, 0.13, 0.11, 0.028, TA, 0.03); f.bola(0, 0.13, 0.117, 0.026, P(3, 0.85), 0.9, 0.3, 10); f.bola(0, 0.13, 0.124, 0.012, TB, 1, 0.4, 7);
			for (const s of S) { f.palo([s * 0.055, 0.17, 0.106], [s * 0.075, 0.255, 0.0], 0.015, TA, 6); f.palo([s * 0.075, 0.255, 0], [s * 0.045, 0.07, -0.106], 0.015, TA, 6); f.bola(s * 0.054, 0.165, 0.12, 0.011, 0xffd98a, 1, 0.6, 8); } return;
		case 'chaleco': lleno(TB, 1); cuelloVuelto(f, TB); f.torno([[0.106, -0.058], [0.134, -0.04], [0.134, 0.0], [0.136, 0.08], [0.139, 0.15], [0.132, 0.2], [0.11, 0.205]], TA, 18, true, 1, 0.85); f.torno([[0.12, -0.052], [0.14, -0.046], [0.14, -0.018], [0.125, -0.01]], P(3, 0.82), 18, true, 1, 0.85); f.torno([[0.112, 0.196], [0.137, 0.19], [0.13, 0.208], [0.105, 0.214]], P(3, 0.82), 18, true, 1, 0.85); return;
		case 'pescadora':
			lleno(TB, 1); f.torno([[0.106, -0.055], [0.134, -0.035], [0.134, 0.0], [0.136, 0.08], [0.138, 0.15], [0.128, 0.212], [0.105, 0.225]], TA, 18, true, 1, 0.85); f.caja(0, 0.085, 0.104, 0.05, 0.27, 0.026, TB, 0.006); for (const s of S) { f.palo([s * 0.027, -0.045, 0.119], [s * 0.03, 0.21, 0.105], 0.007, P(3, 0.75), 5); bolsillo(f, s * 0.072, 0.02, 0.062, 0.062, P(3, 0.9), 1.12, P(3, 0.8)); bolsillo(f, s * 0.07, 0.125, 0.054, 0.05, P(3, 0.9), 1.1, P(3, 0.8)); } return;
	}
	if (MAS.q?.torsoSuelto(f, id, lleno, pielTorso, tirantes, carga)) return;
	lleno(TA); MAS.q?.torsoPuesto(f, id, carga, k);
	switch (id) {
		case 'camiseta': case 'marinera': f.torno([[0.05, 0.262], [0.066, 0.262], [0.062, 0.276], [0.048, 0.28]], TB, 14, true, 1, 0.9); break;
		case 'beisbol': f.torno([[0.05, 0.258], [0.069, 0.256], [0.064, 0.274], [0.048, 0.28]], TB, 14, true, 1, 0.9); for (const [x, y, g] of [[-0.021, 0.12, 0.42], [0.021, 0.12, -0.42]]) f.en(x, y, pecho(x, y, k) + 0.002, 0, 0, g, () => f.caja(0, 0, 0, 0.02, 0.09, 0.012, TB, 0.004)); f.torno([[0.104, -0.064], [0.126, -0.058], [0.13, -0.036], [0.115, -0.03]], TB, 18, false, 1, 0.85); break;
		case 'polo': cuelloVuelto(f, TB); f.caja(0, 0.205, 0.092, 0.034, 0.085, 0.014, TB, 0.004); for (const y of [0.185, 0.215]) f.bola(0, y, 0.101, 0.007, P(3, 0.8), 1, 0.5, 6); f.bola(0.055, 0.17, pecho(0.055, 0.17), 0.012, TB, 1, 0.4, 7); break;
		case 'blusa': case 'vestido': case 'vestidoL': f.torno([[0.075, 0.245], [0.135, 0.208], [0.15, 0.185], [0.14, 0.183], [0.07, 0.235]], TB, 20, true, 1, 0.86); break;
		case 'princesa': f.torno([[0.075, 0.245], [0.13, 0.21], [0.146, 0.186], [0.136, 0.184], [0.07, 0.235]], TB, 20, true, 1, 0.86); f.bola(0, 0.17, 0.112, 0.02, ORO, 1.1, 0.6, 9); for (const s of S) for (let q = 1; q < 4; q++) f.bola(s * q * 0.026, 0.17 + q * 0.009, pecho(q * 0.026, 0.17, 1.06), 0.008, ORO, 1, 0.6, 6); break;
		case 'sueter': f.torno([[0.05, 0.245], [0.074, 0.25], [0.076, 0.285], [0.056, 0.295]], TB, 14, true, 1, 0.92); f.torno([[0.12, -0.05], [0.137, -0.045], [0.138, -0.015], [0.128, -0.005]], P(3, 0.9), 18, true, 1, 0.84); break;
		case 'capucha': case 'rompeviento': {
			const r = id === 'rompeviento', h = r ? TB : TA;
			f.torno([[0.12, -0.055], [0.142, -0.045], [0.142, -0.01], [0.128, 0]], r ? TB : P(3, 0.88), 18, true, 1, 0.84);
			if (r) { f.torno([[0.126, 0.118], [0.143, 0.124], [0.139, 0.186], [0.112, 0.238], [0.064, 0.264], [0.05, 0.266]], TB, 18, true, 1, 0.83); f.caja(0, 0.1, 0.113, 0.014, 0.29, 0.02, 0xfff6e6, 0.004); for (const s of S) f.en(s * 0.07, 0.04, pecho(0.07, 0.04, 1.08), 0, s * 0.4, s * 0.35, () => f.caja(0, 0, 0, 0.012, 0.06, 0.014, TB, 0.004)); }
			else f.caja(0, 0.045, 0.106, 0.15, 0.075, 0.03, P(3, 0.93), 0.012, [0.75, 1]);
			f.en(0, 0.235, -0.075, -0.5, 0, 0, () => f.torno([[0.0, -0.05], [0.09, -0.035], [0.125, 0.02], [0.1, 0.05], [0.05, 0.03]], h, 16, true, 1, 0.75)); f.torno([[0.07, 0.235], [0.094, 0.24], [0.082, 0.275], [0.058, 0.275]], TB, 16, true, 1, 0.95);
			for (const s of S) f.palo([s * 0.032, 0.235, 0.09], [s * 0.036, 0.15, 0.118], 0.007, r ? TA : TB, 5); break;
		}
		case 'abrigoL': f.caja(0, 0.1, 0.112, 0.012, 0.28, 0.012, P(3, 0.72), 0.003); for (const s of S) { for (const y of [0.05, 0.11, 0.165]) boton(f, s * 0.042, y, TB, 1.09, 0.012); f.en(s * 0.058, 0.215, 0.075, 0.55, s * 0.55, s * 0.65, () => f.caja(0, 0, 0, 0.1, 0.062, 0.022, P(3, 0.86), 0.01)); } f.torno([[0.062, 0.235], [0.088, 0.245], [0.092, 0.285], [0.07, 0.29]], P(3, 0.86), 16, true, 1, 0.92); break;
		case 'camisa': cuelloVuelto(f, TB); f.caja(0, 0.1, 0.105, 0.03, 0.26, 0.012, TB, 0.004); for (const y of [0.02, 0.08, 0.14, 0.2]) f.bola(0, y, 0.113, 0.008, 0x8f86a0, 1, 0.5, 6); break;
		case 'guayabera':
			cuelloVuelto(f, P(3, 0.96)); f.caja(0, 0.09, 0.104, 0.024, 0.28, 0.01, P(3, 0.95), 0.003); for (const y of [0.0, 0.055, 0.11, 0.165, 0.215]) f.bola(0, y, pecho(0, y) + 0.006, 0.007, TB, 1, 0.5, 6);
			for (const s of S) { for (const x of [0.034, 0.044, 0.086, 0.096]) { const p = (y: number) => [s * x * (y > 0.2 ? 0.82 : 1), y, pecho(x * (y > 0.2 ? 0.82 : 1), y) + 0.002]; for (const [a, b] of [[-0.04, 0.08], [0.08, 0.16], [0.16, 0.225]]) f.palo(p(a), p(b), 0.0035, TB, 4); } bolsillo(f, s * 0.065, 0.145, 0.036, 0.038, P(3, 0.97), 1.02, P(3, 0.9)); bolsillo(f, s * 0.068, 0.015, 0.042, 0.044, P(3, 0.97), 1.06, P(3, 0.9)); } break;
		case 'chaqueta':
			cuelloVuelto(f, P(3, 0.85)); f.caja(0, 0.1, 0.1055, 0.062, 0.29, 0.02, 0xfff6e6, 0.005); for (const s of S) { f.palo([s * 0.034, -0.02, 0.112], [s * 0.034, 0.23, 0.094], 0.009, TB, 6); f.caja(s * 0.078, 0.045, 0.1, 0.045, 0.018, 0.02, P(3, 0.8), 0.004); } f.torno([[0.12, -0.05], [0.14, -0.042], [0.14, -0.018], [0.125, -0.01]], TB, 18, true, 1, 0.84); break;
		case 'saco':
			f.en(0, 0.14, 0.101, -0.06, 0, 0, () => f.caja(0, 0, 0, 0.03, 0.2, 0.024, CR, 0.005, [2.9, 1]));
			for (const s of S) { f.en(s * 0.043, 0.15, 0.108, -0.12, s * 0.3, s * 0.3, () => f.caja(0, 0, 0, 0.034, 0.17, 0.016, P(3, 0.82), 0.006)); f.en(s * 0.024, 0.228, 0.106, 0, 0, s * 0.12, () => f.cojin(0, 0, 0, 0.042, 0.034, 0.022, TB, 0.009, 2)); f.en(s * 0.075, 0.02, pecho(0.075, 0.02, 1.07), 0, s * 0.45, 0, () => f.caja(0, 0, 0, 0.046, 0.014, 0.014, P(3, 0.82), 0.004)); }
			f.bola(0, 0.228, 0.114, 0.012, P(4, 0.85), 1, 0.7, 7); for (const y of [0.015, 0.055]) f.bola(0, y, 0.114, 0.01, P(3, 0.7), 1, 0.5, 7); f.bola(0.066, 0.18, pecho(0.066, 0.18, 1.09), 0.013, TB, 1, 0.6, 7); f.torno([[0.11, -0.06], [0.142, -0.056], [0.138, -0.02], [0.124, 0]], TA, 18, true, 1, 0.84); break;
		case 'kimono':
			f.tela(T.piel, 32, () => f.en(0, 0.215, 0.084, -0.35, 0, 0, () => f.caja(0, 0, 0, 0.05, 0.07, 0.012, PIEL, 0.004, [1.7, 1])));
			for (const s of S) { const z = s > 0 ? 0.004 : 0; f.palo([s * 0.062, 0.262, 0.045], [s * 0.034, 0.2, 0.098 + z], 0.0145, TB, 7); f.palo([s * 0.034, 0.2, 0.098 + z], [-s * 0.052, 0.06, 0.107 + z], 0.0145, TB, 7); } f.torno([[0.06, 0.25], [0.076, 0.254], [0.07, 0.278], [0.055, 0.28]], TB, 14, true, 1, 0.92);
			banda(f, 0.012, 0.082, 1.15, TB); banda(f, 0.038, 0.056, 1.18, P(3, 0.9)); if (!carga) f.cojin(0, 0.045, -0.13, 0.13, 0.09, 0.05, TB, 0.02, 2); break;
		case 'pijama': cuelloVuelto(f, TB); f.caja(0, 0.09, 0.108, 0.02, 0.28, 0.012, TB, 0.004); for (const y of [0.0, 0.06, 0.12, 0.18]) f.bola(0, y, 0.117, 0.009, P(3, 0.8), 1, 0.5, 6); bolsillo(f, 0.062, 0.15, 0.05, 0.05, TB, 1.05); break;
		case 'osito':
			f.bola(0, 0.06, 0.055, 0.105, TB, 1, 0.72, 16); for (const y of [0.185, 0.215]) f.bola(0, y, 0.115, 0.012, TB, 1, 0.5, 7); f.torno([[0.068, 0.235], [0.1, 0.24], [0.094, 0.275], [0.062, 0.28]], TA, 16, true, 1, 0.95);
			if (!carga) { f.en(0, 0.225, -0.095, -0.5, 0, 0, () => f.torno([[0.0, -0.05], [0.1, -0.035], [0.135, 0.02], [0.11, 0.055], [0.05, 0.03]], TA, 16, true, 1, 0.75)); for (const s of S) { f.bola(s * 0.09, 0.225, -0.185, 0.035, TA, 1, 0.7, 9); f.bola(s * 0.09, 0.227, -0.198, 0.02, TB, 1, 0.7, 8); } } break;
	}
}
/** Las mangas: brazo de arriba y antebrazo. */
export function manga(f: Forma, id: string, parte: 'brazo' | 'antebrazo') {
	const c = CORTE[id] ?? CORTE.camiseta, col = c.doble ? TB : TA, g = id === 'osito' || id === 'dino' || id === 'astronauta' ? 1.12 : id === 'chaleco' || id === 'beisbol' ? 0.95 : 1;
	if (parte === 'brazo') {
		if (c.manga === 'larga') f.torno([[0, 0.04], [0.05 * g, 0.026], [0.054 * g, -0.05], [0.049 * g, -M.brazo], [0, -M.brazo - 0.045]], col, 12);
		else if (c.manga === 'campana') f.torno([[0, 0.04], [0.052, 0.026], [0.062, -0.05], [0.068, -M.brazo], [0, -M.brazo - 0.05]], col, 12);
		else if (c.manga === 'bomba') { f.bola(0, -0.018, 0, id === 'princesa' ? 0.072 : 0.062, col, 0.95, 1, 12); if (id === 'princesa') f.torno([[0.044, -0.06], [0.058, -0.066], [0.056, -0.084], [0.04, -0.086]], TB, 12, false); }
		else if (c.manga === 'corta') { f.torno([[0, 0.04], [0.048, 0.028], [0.056, -0.03], [0.06, -0.078], [0.04, -0.08]], col, 12); if (id !== 'overol' && id !== 'jardinera') f.torno([[0.056, -0.062], [0.062, -0.066], [0.062, -0.082], [0.045, -0.083]], c.doble ? P(4, 0.85) : id === 'guayabera' ? P(3, 0.92) : TB, 12, false); }
		return;
	}
	if (c.manga === 'larga') {
		f.torno([[0, 0.03], [0.05 * g, 0.005], [0.05 * g, -0.05], [0.052 * g, -M.antebrazo + 0.018], [0.036, -M.antebrazo + 0.016]], col, 12);
		const puno: Color = id === 'abrigoL' || id === 'saco' ? P(3, 0.82) : id === 'osito' || id === 'dino' ? TA : id === 'medico' || id === 'mezclilla' ? P(3, 0.86) : c.doble ? P(4, 0.88) : TB;
		f.torno([[0.05 * g, -0.085], [0.057 * g, -0.09], [0.055 * g, -0.112], [0.038, -0.112]], puno, 12); if (id === 'osito') f.bola(0, -M.antebrazo - 0.03, 0.022, 0.022, TB, 1, 0.5, 8);
	}
	if (c.manga === 'campana') { f.torno([[0, 0.045], [0.066, 0.012], [0.08, -0.05], [0.092, -M.antebrazo + 0.024], [0.08, -M.antebrazo + 0.02], [0.04, -0.05]], col, 14); f.torno([[0.084, -0.082], [0.095, -0.088], [0.096, -0.104], [0.08, -0.103]], TB, 14, false); }
}

// ── Zapatos ──
/** `tapa`: el pantalón cubre la caña y esa parte no se dibuja. */
export function zapato(f: Forma, id: string, s: number, tapa = false) {
	const y = -M.pierna - M.pie;
	const suela = (c: Color, al = 0.022, w = 0.108, d = 0.168) => f.cojin(0, y + al / 2, 0.026, w, al, d, c, 0.011, 2), pie = () => f.tela(T.piel, 32, () => f.cojin(0, y + 0.04, 0.026, 0.084, 0.05, 0.14, PIEL, 0.024, 2)), tobillo = (r = 0.044) => f.tela(T.piel, 32, () => f.torno([[r, y + 0.09], [r + 0.002, y + 0.04]], PIEL, 10));
	switch (id) {
		case 'chancletas': suela(ZA, 0.02); pie(); f.palo([-0.042, y + 0.035, 0.03], [0, y + 0.07, 0.056], 0.01, ZB, 6); f.palo([0.042, y + 0.035, 0.03], [0, y + 0.07, 0.056], 0.01, ZB, 6); break;
		case 'cutarras': suela(ZB, 0.018); pie(); for (const z of [0.022, 0.058]) f.en(0, y + 0.012, z, Math.PI / 2, 0, 0, () => f.torno([[0.047, -0.011], [0.053, -0.009], [0.053, 0.009], [0.047, 0.011]], ZA, 14, false, 1, 1.12, 0.5, 0.5)); f.torno([[0.046, y + 0.056], [0.052, y + 0.06], [0.052, y + 0.076], [0.046, y + 0.08]], ZA, 12, false); f.bola(s * 0.052, y + 0.068, 0.0, 0.011, ORO, 1, 1, 7); break;
		case 'zapatillas': suela(ZB, 0.014); tobillo(); f.cojin(0, y + 0.034, 0.028, 0.1, 0.055, 0.155, ZA, 0.027, 3); for (const k of S) f.bola(k * 0.018, y + 0.066, 0.075, 0.016, ZB, 0.8, 0.7, 7); break;
		case 'pantuflas': suela(P(7, 0.85), 0.018, 0.118, 0.176); tobillo(); f.tela(T.peluche, 64, () => { f.cojin(0, y + 0.046, 0.03, 0.12, 0.075, 0.18, ZA, 0.036, 3); for (const k of S) f.en(k * 0.024, y + 0.088, 0.062, 0.75, 0, -k * 0.2, () => { f.bola(0, 0.02, 0, 0.018, ZA, 1.9, 0.6, 9); f.bola(0, 0.02, 0.006, 0.011, ZB, 2, 0.6, 7); }); }); for (const k of S) f.bola(k * 0.024, y + 0.058, 0.117, 0.007, 0x2a2440, 1, 0.6, 6); f.bola(0, y + 0.046, 0.121, 0.008, ZB, 0.8, 0.7, 6); break;
		case 'mocasines': suela(P(7, 0.6), 0.018, 0.108, 0.17); tobillo(); f.cojin(0, y + 0.038, 0.028, 0.102, 0.056, 0.16, ZA, 0.027, 3); f.cojin(0, y + 0.055, 0.075, 0.07, 0.032, 0.05, P(7, 0.86), 0.014, 2); f.caja(0, y + 0.069, 0.052, 0.076, 0.012, 0.022, P(7, 0.72), 0.004); f.caja(0, y + 0.078, 0.052, 0.04, 0.012, 0.018, ZB, 0.004); break;
		case 'medias': if (tapa) tobillo(); else { f.torno([[0.044, y + 0.04], [0.053, y + 0.07], [0.057, y + 0.13], [0.057, y + 0.17], [0.04, y + 0.17]], ZB, 12); for (const t of [0.142, 0.158]) f.torno([[0.05, y + t - 0.005], [0.0595, y + t - 0.004], [0.0595, y + t + 0.004], [0.05, y + t + 0.005]], ZA, 12, false); } suela(P(7, 0.7), 0.02, 0.108, 0.168); f.cojin(0, y + 0.038, 0.028, 0.102, 0.054, 0.158, ZA, 0.027, 3); f.caja(0, y + 0.066, 0.036, 0.088, 0.018, 0.02, ZA, 0.006); f.bola(s * 0.042, y + 0.07, 0.036, 0.01, ORO, 1, 1, 7); break;
		case 'botas': case 'lluvia': case 'vaqueras': {
			const t = id === 'lluvia' ? 0.165 : id === 'vaqueras' ? 0.17 : 0.135, v = id === 'vaqueras';
			suela(id === 'lluvia' ? ZB : v ? ZB : 0x2a2440, 0.024, 0.118, v ? 0.186 : 0.178); f.cojin(0, y + 0.05, 0.03, 0.112, 0.075, v ? 0.178 : 0.168, ZA, 0.035, 3); if (v) f.caja(0, y + 0.016, -0.045, 0.1, 0.03, 0.04, ZB, 0.008); if (tapa) { tobillo(0.05); break; } f.torno([[0.056, y + 0.04], [0.062, y + 0.09], [0.07, y + t], [0.055, y + t]], ZA, 12);
			if (v) { for (const k of S) f.en(0, y + t - 0.004, k * 0.052, 0, 0, 0, () => f.bola(0, 0, 0, 0.034, ZA, 0.8, 0.5, 8)); f.en(0, y + 0.115, 0.066, 0.06, 0, 0, () => { f.bola(0, 0, 0, 0.018, ZB, 1.3, 0.4, 8); for (const k of S) f.palo([k * 0.02, -0.02, 0], [k * 0.03, 0.03, 0], 0.005, ZB, 5); }); }
			else f.torno([[0.068, y + t - 0.02], [0.077, y + t - 0.016], [0.077, y + t + 0.008], [0.055, y + t + 0.008]], ZB, 12); break;
		}
		case 'altos': if (!tapa) { f.torno([[0.05, y + 0.05], [0.062, y + 0.08], [0.066, y + 0.132], [0.05, y + 0.134]], ZA, 12); f.torno([[0.05, y + 0.124], [0.07, y + 0.128], [0.069, y + 0.142], [0.05, y + 0.142]], ZB, 12, false); f.bola(s * 0.063, y + 0.092, 0.0, 0.02, ZB, 1, 1, 9, -1, 1, 0.4); f.caja(0, y + 0.1, 0.06, 0.034, 0.06, 0.012, ZB, 0.004); }
		// falls through
		case 'tenis': suela(CR, 0.026, 0.116, 0.176); f.cojin(0, y + 0.048, 0.024, 0.106, 0.066, 0.16, ZA, 0.03, 3); f.cojin(0, y + 0.036, 0.094, 0.1, 0.036, 0.04, ZB, 0.016, 2); if (id === 'tenis') f.torno([[0.05, y + 0.07], [0.056, y + 0.085], [0.05, y + 0.095]], ZB, 12); for (const k of [0, 1]) f.caja(0, y + 0.078 - k * 0.004, 0.05 + k * 0.022, 0.05, 0.007, 0.009, CR, 0.002); break;
		case 'plataforma': for (const [h, c] of [[0.011, ZA], [0.029, ZB], [0.045, ZA]] as const) f.cojin(0, y + h, 0.028, 0.124, 0.02, 0.184, c, 0.009, 2); f.cojin(0, y + 0.068, 0.028, 0.11, 0.052, 0.166, ZA, 0.025, 3); f.torno([[0.046, y + 0.08], [0.058, y + 0.09], [0.054, y + 0.104], [0.046, y + 0.104]], ZB, 12); f.en(0, y + 0.092, 0.068, 0.35, 0, 0, () => { f.bola(0, 0, 0, 0.018, ORO, 1, 0.5, 5); }); break;
		default: if (!MAS.q?.zapato(f, id, s, tapa, y, pie, tobillo, suela)) f.tela(T.piel, 32, () => f.cojin(0, y + 0.03, 0.026, 0.084, 0.06, 0.14, PIEL, 0.028, 2));
	}
}

// ── Cabeza ──
/** Hasta dónde sale la cabeza hacia adelante en (x, y). */
export const frente = (x: number, y: number, mas = 0) => { const R = K.r + mas, dx = Math.max(0, Math.abs(x) - (K.w / 2 - K.r)), dy = Math.max(0, Math.abs(y - K.y) - (K.h / 2 - K.r)); return K.d / 2 - K.r + Math.sqrt(Math.max(0.0004, R * R - dx * dx - dy * dy)); };
const florita = (f: Forma, r: number, c: Color, centro: Color) => { for (let e = 0; e < 5; e++) { const q = (e / 5) * Math.PI * 2; f.bola(Math.cos(q) * r, Math.sin(q) * r, 0, r * 0.8, c, 1, 0.6, 7); } f.bola(0, 0, r * 0.4, r * 0.55, centro, 1, 0.8, 7); };
export function sombrero(f: Forma, id: string, pelo: string) {
	const y = K.y, alto = pelo === 'afro' ? 0.15 : pelo === 'copete' ? 0.05 : 0, junta = (x: number) => (pelo === 'pompones' ? x * 0.42 : pelo === 'dosmonos' ? x * 0.5 : x);
	MAS.q?.sombrero(f, id, pelo, y, alto);
	switch (id) {
		case 'gorra': f.torno([[0.315, y + 0.095], [0.318, y + 0.13], [0.29, y + 0.22], [0.2, y + 0.29], [0, y + 0.31]], CA, 22, true, 1, 0.94); f.en(0, y + 0.115, 0.2, 0.18, 0, 0, () => f.cojin(0, 0, 0.09, 0.42, 0.03, 0.28, CB, 0.014, 2)); f.bola(0, y + 0.31, 0, 0.03, CB, 0.6, 1, 8); break;
		case 'panuelo': f.torno([[0.3, y + 0.095], [0.318, y + 0.12], [0.3, y + 0.21], [0.21, y + 0.28], [0, y + 0.3]], CA, 22, true, 1, 0.94); f.torno([[0.3, y + 0.088], [0.322, y + 0.096], [0.321, y + 0.12], [0.3, y + 0.124]], CB, 22, false, 1, 0.94); f.bola(0, y + 0.09, -0.3, 0.04, P(9, 0.86), 1, 0.8, 9); for (const s of S) f.en(s * 0.05, y + 0.02, -0.33, -0.2, 0, s * 0.45, () => f.cojin(0, 0, 0, 0.07, 0.15, 0.025, CA, 0.011, 2)); break;
		case 'pescador': f.torno([[0.3, y + 0.125], [0.31, y + 0.14], [0.285, y + 0.27], [0.25, y + 0.3], [0, y + 0.31]], CA, 22, true, 1, 0.94); f.torno([[0.3, y + 0.15], [0.345, y + 0.115], [0.41, y + 0.055], [0.4, y + 0.045], [0.3, y + 0.115]], CA, 24, true, 1, 0.95); f.torno([[0.306, y + 0.14], [0.318, y + 0.144], [0.312, y + 0.178], [0.3, y + 0.18]], CB, 22, true, 1, 0.94); f.torno([[0.4, y + 0.064], [0.414, y + 0.055], [0.411, y + 0.042], [0.396, y + 0.042]], CB, 24, true, 1, 0.95); break;
		case 'paja': f.tela(T.mimbre, 64, () => { f.torno([[0.26, y + 0.16], [0.36, y + 0.13], [0.5, y + 0.1], [0.5, y + 0.085], [0.3, y + 0.11]], CA, 26, true, 1, 0.98); f.torno([[0.305, y + 0.13], [0.295, y + 0.24], [0.24, y + 0.32], [0, y + 0.34]], CA, 24, true, 1, 0.95); }); f.torno([[0.303, y + 0.135], [0.314, y + 0.14], [0.31, y + 0.195], [0.296, y + 0.2]], CB, 24, true, 1, 0.95); break;
		case 'pintao':
			// El ala va doblada adelante y la copa lleva las vueltas negras del tejido.
			f.tela(T.mimbre, 64, () => { f.torno([[0.28, y + 0.15], [0.35, y + 0.135], [0.45, y + 0.15], [0.452, y + 0.138], [0.3, y + 0.112]], CA, 26, true, 1, 0.98); f.torno([[0.304, y + 0.13], [0.296, y + 0.23], [0.26, y + 0.3], [0.1, y + 0.315], [0, y + 0.295]], CA, 24, true, 1, 0.95); for (const [r, h] of [[0.4, 0.143], [0.365, 0.138]]) f.torno([[r - 0.012, y + h - 0.001], [r, y + h + 0.007], [r + 0.014, y + h + 0.004]], CB, 26, true, 1, 0.98); for (const [h, r] of [[0.205, 0.3], [0.235, 0.296], [0.265, 0.284]]) f.torno([[r - 0.01, y + h - 0.008], [r + 0.004, y + h - 0.005], [r + 0.001, y + h + 0.006], [r - 0.012, y + h + 0.008]], CB, 24, true, 1, 0.95); });
			f.torno([[0.302, y + 0.133], [0.315, y + 0.138], [0.31, y + 0.18], [0.296, y + 0.184]], CB, 24, true, 1, 0.95); break;
		case 'boina': f.en(0.03, y + 0.18, -0.02, 0, 0, -0.16, () => { f.torno([[0.27, -0.02], [0.35, 0.05], [0.31, 0.12], [0.16, 0.155], [0, 0.16]], CA, 22, true, 1, 0.96); f.palo([0, 0.15, 0], [0.01, 0.2, 0], 0.014, CB, 6); }); break;
		case 'lana': f.tela(T.listones, 48, () => { f.torno([[0.3, y + 0.1], [0.32, y + 0.14], [0.3, y + 0.23], [0.2, y + 0.3], [0, y + 0.325]], CA, 22, true, 1, 0.94); f.torno([[0.3, y + 0.08], [0.332, y + 0.09], [0.332, y + 0.155], [0.31, y + 0.165]], P(9, 0.88), 22, true, 1, 0.94); }); f.tela(T.peluche, 64, () => f.bola(0, y + 0.36, 0, 0.075, CB, 1, 1, 12)); break;
		case 'dormir': f.torno([[0.3, y + 0.1], [0.318, y + 0.14], [0.285, y + 0.23], [0.2, y + 0.3], [0.1, y + 0.34]], CA, 22, true, 1, 0.94); f.torno([[0.3, y + 0.085], [0.33, y + 0.094], [0.328, y + 0.142], [0.306, y + 0.15]], CB, 22, true, 1, 0.94); { const p = [[0, 0.32, 0], [0.09, 0.37, -0.02], [0.2, 0.35, -0.04], [0.31, 0.24, -0.05], [0.37, 0.1, -0.05]], r = [0.12, 0.1, 0.075, 0.05, 0.03]; for (let k = 0; k < 4; k++) f.palo([p[k][0], y + p[k][1], p[k][2]], [p[k + 1][0], y + p[k + 1][1], p[k + 1][2]], r[k], CA, 12, r[k + 1]); for (let k = 1; k < 4; k++) f.bola(p[k][0], y + p[k][1], p[k][2], r[k], CA, 1, 1, 12); f.tela(T.peluche, 64, () => f.bola(0.375, y + 0.07, -0.05, 0.055, CB, 1, 1, 10)); } break;
		case 'lazo': f.en(0.12, y + 0.255 + (alto ? alto - 0.02 : 0), 0.06, 0, 0.1, -0.3, () => { for (const s of S) f.en(0, 0, 0, 0, 0, s * 0.18, () => f.cojin(s * 0.09, 0.015, 0, 0.15, 0.13, 0.06, CA, 0.03, 3)); f.cojin(0, 0.01, 0.012, 0.058, 0.07, 0.075, CB, 0.025, 2); }); break;
		case 'flores': f.en(0, pelo === 'afro' ? y * -0.28 + 0.06 : 0, pelo === 'afro' ? 0.01 : 0, 0, 0, 0, () => { const n = 11, k0 = pelo === 'afro' ? 1.36 : 1; f.torno([[0.302 * k0, y + 0.12], [0.312 * k0, y + 0.13], [0.3 * k0, y + 0.14]], 0x3f9d57, 22, true, 1, 0.92); for (let k = 0; k < n; k++) { const g = (k / n) * Math.PI * 2 + 0.28, x = Math.cos(g) * 0.312 * k0, z = Math.sin(g) * 0.288 * k0; f.en(x, y + 0.135, z, 0, Math.PI / 2 - g, 0, () => { const c = k % 3 === 0 ? CB : k % 3 === 1 ? CA : CR; for (let e = 0; e < 5; e++) { const q = (e / 5) * Math.PI * 2; f.bola(Math.cos(q) * 0.03, Math.sin(q) * 0.03, 0.008, 0.024, c, 1, 0.6, 7); } f.bola(0, 0, 0.018, 0.016, 0xffb52e, 1, 0.8, 7); }); } }); break;
		case 'tembleques': { const e = pelo === 'afro' ? 1.42 : 1; for (const s of S) for (const [a, h, l, r] of [[0.28, 0.2, 0.05, 0.03], [0.62, 0.23, 0.075, 0.034], [0.98, 0.17, 0.07, 0.03], [0.95, 0.26, 0.05, 0.026], [1.28, 0.09, 0.055, 0.028], [0.55, 0.29, 0.06, 0.028]]) { const c = Math.sqrt(Math.max(0.05, 1 - (h / 0.33) ** 2)), x = s * Math.sin(a) * 0.32 * c * e, z = Math.cos(a) * 0.29 * c * e - 0.02, yy = y + h * (e > 1 ? 1.25 : 1); f.palo([x * 0.86, yy - 0.01, z * 0.86], [x + s * l * 0.7, yy + l * 0.6, z + l * 0.3], 0.004, ORO, 4); f.en(x + s * l * 0.7, yy + l * 0.6, z + l * 0.3, -0.35, s * a, 0, () => florita(f, r * 0.8, CA, CB)); } break; }
		case 'reina': f.torno([[0.196, y + 0.225], [0.212, y + 0.228], [0.212, y + 0.262], [0.196, y + 0.265], [0.19, y + 0.24]], CA, 20, false, 1, 0.94); for (let k = 0; k < 8; k++) { const g = (k / 8) * Math.PI * 2 + Math.PI / 2, x = Math.cos(g) * 0.204, z = Math.sin(g) * 0.192, h = k % 2 ? 0.07 : 0.1; f.en(x, y + 0.255, z, 0, Math.PI / 2 - g, 0, () => { f.torno([[0.044, 0], [0.026, h * 0.55], [0, h]], CA, 4, false, 1, 0.3, 0.125); f.bola(0, h + 0.008, 0, 0.014, k % 2 ? CA : CB, 1, 1, 8); if (k % 2 === 0) f.bola(0, 0.0, 0.012, 0.014, CB, 1, 0.6, 7); }); } break;
		case 'orejas': for (const s of S) f.en(s * junta(0.18), y + 0.24 + alto, 0.0, 0, 0, -s * 0.28, () => { f.torno([[0.1, -0.03], [0.075, 0.05], [0, 0.14]], CA, 4, false, 1, 0.42, 0.125); f.en(0, 0, 0.022, 0, 0, 0, () => f.torno([[0.062, -0.01], [0.045, 0.045], [0, 0.1]], CB, 4, false, 1, 0.42, 0.125)); }); break;
		case 'conejo': for (const s of S) f.en(s * junta(0.1), y + 0.225 + alto, 0.0, 0, 0, -s * 0.16, () => { f.bola(0, 0.13, 0, 0.062, CA, 2.5, 0.55, 12); f.bola(0, 0.13, 0.017, 0.036, CB, 2.9, 0.55, 10); }); break;
		case 'antenas': for (const s of S) { const q = (t: number) => [s * (0.09 + t * 0.1), y + 0.225 + alto + Math.sin(t * 1.5) * 0.19, 0.02 + t * 0.04]; for (let k = 0; k < 4; k++) f.palo(q(k / 4), q((k + 1) / 4), 0.009, CA, 6); const e = q(1); f.bola(e[0], e[1] + 0.02, e[2], 0.04, CB, 1, 1, 10); } break;
		case 'audifonos': f.en(0, 0, -0.01, 0, 0, 0, () => { const e = pelo === 'afro' ? 1.36 : 1, p = (k: number) => { const g = (k / 10) * Math.PI; return [Math.cos(g) * 0.325 * (e > 1 ? 1.2 : 1), y - 0.02 + Math.sin(g) * 0.33 * e, 0]; }; for (let k = 0; k < 10; k++) f.palo(p(k), p(k + 1), 0.022, CA, 7); for (const s of S) { f.bola(s * 0.31, y - 0.03, 0, 0.09, CB, 1.1, 1, 12, -1, 1, 0.55); f.bola(s * 0.345, y - 0.03, 0, 0.055, CA, 1, 1, 10, -1, 1, 0.5); } }); break;
	}
}
/** La losa de los cristales que dejan ver los ojos. */
const CRISTAL = 253;
export function gafas(f: Forma, id: string) {
	if (!id) return;
	const y = K.y - 0.042; if (MAS.q?.gafas(f, id) || faltaRopa([id])) return;
	if (id === 'buceo') {
		f.en(0, y + 0.012, frente(0.05, y) + 0.02, 0, 0, 0, () => { f.cojin(0, 0, 0, 0.36, 0.17, 0.06, LA, 0.03, 3); f.luce(0.2, () => f.tela(T.vidrio, 64, () => f.cojin(0, 0.004, 0.02, 0.3, 0.115, 0.044, LB, 0.02, 2))); });
		for (const s of S) { f.palo([s * 0.17, y + 0.012, frente(0.17, y) + 0.004], [s * 0.285, y + 0.012, 0.0], 0.022, 0x2a2440, 7); } f.palo([0.305, y - 0.12, 0.09], [0.315, y + 0.34, -0.02], 0.022, LA, 9); f.bola(0.315, y + 0.34, -0.02, 0.026, LB, 1, 1, 9); f.palo([0.305, y - 0.12, 0.09], [0.21, y - 0.15, 0.21], 0.018, LA, 8); return;
	}
	for (const s of S) f.en(s * 0.1, y, frente(0.1, y) + 0.012, 0, s * 0.16, 0, () => {
		// Cada par tiene su marco (LA) y su cristal (LB): los dos se pueden pintar y los dos se ven.
		if (id === 'redondos') { f.en(0, 0, 0, Math.PI / 2, 0, 0, () => { f.torno([[0.058, 0], [0.074, 0.004], [0.074, 0.016], [0.058, 0.018]], LA, 16); f.tela(CRISTAL, 32, () => f.torno([[0.062, 0.01], [0, 0.012]], LB, 16, false)); }); }
		else if (id === 'corazon') { const co = (k: number, z: number, c: Color) => f.en(0, 0, z, 0, 0, 0, () => { for (const q of S) f.bola(q * 0.034 * k, 0.018 * k, 0, 0.046 * k, c, 1, 0.28, 10); f.en(0, -0.02 * k, 0, 0, 0, Math.PI / 4, () => f.cojin(0, 0, 0, 0.082 * k, 0.082 * k, 0.026, c, 0.012 * k, 2)); }); co(1.06, 0, LA); co(0.7, 0.008, LB); f.bola(-0.026, 0.026, 0.019, 0.008, CR, 1, 0.4, 6); }
		else if (id === 'estrella') { const es = (k: number, z: number, c: Color) => f.en(0, 0, z, 0, 0, 0, () => { for (let e = 0; e < 5; e++) { const g = Math.PI / 2 + (e / 5) * Math.PI * 2; f.en(Math.cos(g) * 0.036 * k, Math.sin(g) * 0.036 * k, 0, 0, 0, g - Math.PI / 2, () => f.caja(0, 0.012 * k, 0, 0.056 * k, 0.062 * k, 0.022, c, 0.006 * k, [0.14, 1])); } f.bola(0, 0, 0.002, 0.044 * k, c, 1, 0.3, 10); }); es(1.06, 0, LA); es(0.62, 0.008, LB); f.bola(-0.012, 0.014, 0.021, 0.007, CR, 1, 0.4, 6); }
		else if (id === 'gato') { f.en(0, 0, 0, 0, 0, s * 0.16, () => { f.cojin(0, 0, 0, 0.15, 0.088, 0.026, LA, 0.03, 3); f.cojin(0, -0.004, 0.006, 0.108, 0.052, 0.024, LB, 0.018, 2); f.en(s * 0.075, 0.04, 0, 0, 0, s * -0.75, () => f.caja(0, 0.012, 0, 0.036, 0.054, 0.024, LA, 0.008, [0.2, 1])); }); }
		else { f.cojin(0, 0, 0, 0.158, 0.1, 0.03, LA, 0.014, 2); f.cojin(0, -0.002, 0.006, 0.128, 0.072, 0.026, LB, 0.01, 2); f.caja(-0.03, 0.018, 0.019, 0.04, 0.012, 0.004, CR, 0.001); }
	});
	f.palo([-0.03, y + 0.015, frente(0, y) + 0.014], [0.03, y + 0.015, frente(0, y) + 0.014], 0.009, LA, 6);
	for (const s of S) f.palo([s * 0.17, y + 0.01, frente(0.17, y) + 0.008], [s * 0.272, y + 0.01, 0.0], 0.009, LA, 6);
}

// ── Espalda ──
export function espalda(f: Forma, id: string, vuelo: number) {
	const correas = (c: Color) => { for (const s of S) { f.palo([s * 0.085, 0.235, -0.1], [s * 0.088, 0.255, 0.02], 0.016, c, 6); f.palo([s * 0.088, 0.255, 0.02], [s * 0.098, 0.08, 0.1], 0.016, c, 6); } };
	MAS.q?.espalda(f, id, correas);
	switch (id) {
		case 'mochila': f.cojin(0, 0.12, -0.16, 0.24, 0.27, 0.13, EA, 0.055, 3); f.cojin(0, 0.075, -0.235, 0.17, 0.12, 0.05, P(13, 0.9), 0.024, 3); f.caja(0, 0.11, -0.262, 0.05, 0.022, 0.014, EB, 0.004); correas(EB); f.palo([-0.03, 0.27, -0.15], [0.03, 0.27, -0.15], 0.012, EB, 6); break;
		case 'guitarraE': f.en(0, 0.1, -0.165, 0, Math.PI, 0.62, () => { f.tela(T.madera, 48, () => { f.en(0, -0.1, 0, Math.PI / 2, 0, 0, () => f.torno([[0, -0.03], [0.125, -0.03], [0.135, 0], [0.125, 0.03], [0, 0.03]], EA, 18, false)); f.en(0, 0.045, 0, Math.PI / 2, 0, 0, () => f.torno([[0, -0.029], [0.095, -0.029], [0.104, 0], [0.095, 0.029], [0, 0.029]], EA, 16, false)); f.caja(0, 0.25, 0.012, 0.036, 0.3, 0.03, EB, 0.006); f.caja(0, 0.425, 0.012, 0.062, 0.08, 0.026, EB, 0.01); }); f.en(0, -0.02, 0.031, Math.PI / 2, 0, 0, () => f.torno([[0.036, 0.002], [0, 0.003]], 0x3a2618, 14, false)); f.caja(0, -0.13, 0.034, 0.08, 0.016, 0.012, EB, 0.003); }); f.palo([-0.1, 0.24, 0.03], [0.1, 0.02, 0.09], 0.012, EB, 6); f.palo([-0.1, 0.24, 0.03], [-0.09, 0.235, -0.12], 0.012, EB, 6); break;
		case 'concha': f.en(0, 0.1, -0.075, 0, 0, 0, () => { f.en(0, 0, 0, -Math.PI / 2, 0, 0, () => { f.torno([[0.0, 0.14], [0.08, 0.125], [0.14, 0.08], [0.165, 0.02], [0.15, 0]], EA, 18, true, 1, 1.14); f.torno([[0.14, -0.012], [0.182, 0.0], [0.182, 0.022], [0.155, 0.034]], EB, 18, true, 1, 1.14); }); for (const [x, yy, r] of [[0, 0, 0.044], [0.075, 0.06, 0.032], [-0.075, 0.06, 0.032], [0.075, -0.06, 0.032], [-0.075, -0.06, 0.032], [0, 0.115, 0.03], [0, -0.115, 0.03]]) { const h = Math.hypot(x, yy); f.en(x, yy, -(h < 0.08 ? 0.142 - h * 0.19 : 0.127 - (h - 0.08) * 0.75), yy * 5, -x * 5, 0, () => f.bola(0, 0, 0, r, P(13, 0.78), 1, 0.2, 6)); }; }); correas(EB); break;
		case 'alas': for (const s of S) f.en(s * 0.03, 0.17, -0.12, 0, s * 0.45, 0, () => { f.luce(0.25, () => { f.en(s * 0.14, 0.09, 0, 0, 0, s * -0.7, () => f.bola(0, 0, 0, 0.1, EA, 1.75, 0.12, 14)); f.en(s * 0.11, -0.08, 0, 0, 0, s * -2.2, () => f.bola(0, 0, 0, 0.07, EB, 1.7, 0.14, 12)); f.en(s * 0.15, 0.1, -0.012, 0, 0, s * -0.7, () => f.bola(0, 0.02, 0, 0.055, EB, 1.7, 0.18, 10)); }); }); break;
		case 'mariposa': f.palo([0, 0.0, -0.13], [0, 0.24, -0.13], 0.018, EB, 8); for (const s of S) f.en(s * 0.015, 0.15, -0.135, 0, s * 0.5, 0, () => f.luce(0.2, () => { for (const [x, yy, g, r, l] of [[0.17, 0.12, -0.85, 0.125, 1.45], [0.13, -0.1, -2.25, 0.095, 1.4]]) f.en(s * x, yy, 0, 0, 0, s * g, () => { f.bola(0, 0, 0, r, EB, l, 0.09, 14); f.bola(0, -0.01, -0.004, r * 0.8, EA, l, 0.14, 13); f.bola(0, r * 0.62, -0.012, r * 0.24, CR, 1, 0.4, 8); f.bola(s * r * 0.36, r * 0.3, -0.014, r * 0.16, CR, 1, 0.4, 7); f.bola(0, -0.01, 0.004, r * 0.8, EA, l, 0.14, 13); }); })); break;
		case 'capa': case 'capaL': {
			const l = id === 'capaL', p: Perfil = l ? [[0.07, 0.262], [0.15, 0.2], [0.2, 0.05], [Math.max(0.24, vuelo * 0.9), -0.14], [Math.max(0.275, vuelo + 0.035), -0.33], [Math.max(0.265, vuelo + 0.025), -0.335], [0.13, 0.05]] : [[0.07, 0.262], [0.15, 0.2], [0.2, 0.05], [Math.max(0.24, vuelo * 0.92), -0.16], [Math.max(0.23, vuelo * 0.9), -0.17], [0.13, 0.1]];
			f.torno(p, EA, 20, true, 1, 0.95, 0.47, 0.56); const [r, y] = p[p.length - 3]; f.torno([[r - 0.014, y + 0.03], [r + 0.003, y + 0.01], [r + 0.005, y - 0.015], [r - 0.012, y - 0.012]], EB, 20, false, 1, 0.95, 0.47, 0.56);
			f.torno([[0.05, 0.255], [0.09, 0.25], [0.085, 0.28], [0.055, 0.285]], EB, 14); f.bola(0, 0.248, 0.085, 0.022, 0xffd98a, 1, 0.7, 8); if (l) f.torno([[0.075, 0.25], [0.13, 0.235], [0.155, 0.205], [0.145, 0.2], [0.07, 0.23]], P(13, 0.88), 20, true, 1, 0.9); break;
		}
	}
}

// ── En la mano ──
/** Lo que se lleva en la mano derecha. El origen es la palma y siempre va derecho hacia arriba. */
export function mano(f: Forma, id: string) {
	MAS.q?.mano(f, id);
	switch (id) {
		case 'globo': { const p = (t: number) => [t * 0.27 + Math.sin(t * 5) * 0.015, t * 0.62, 0.0]; for (let k = 0; k < 6; k++) f.palo(p(k / 6), p((k + 1) / 6), 0.0035, MB, 4); f.en(0.275, 0.78, 0, 0, 0, -0.12, () => { f.luce(0.12, () => f.torno([[0, -0.165], [0.05, -0.14], [0.115, -0.05], [0.13, 0.03], [0.1, 0.105], [0, 0.145]], MA, 18)); f.torno([[0.022, -0.182], [0, -0.155]], P(16, 0.8), 8); f.bola(-0.05, 0.06, 0.095, 0.024, CR, 1.3, 0.4, 8); }); break; }
		case 'paleta': f.torno([[0, -0.07], [0.016, -0.06], [0.05, 0.05], [0.044, 0.05]], MB, 14); f.torno([[0.05, 0.04], [0.054, 0.05], [0.05, 0.058]], P(17, 0.88), 14, false); f.tela(T.corcho, 64, () => f.bola(0, 0.062, 0, 0.056, MA, 1.05, 1, 13)); f.bola(0.012, 0.112, 0.01, 0.022, CR, 0.7, 1, 8); f.bola(0.0, 0.128, 0.012, 0.014, 0xef3f6b, 1, 1, 8); f.palo([0.02, 0.06, -0.01], [0.055, 0.165, -0.02], 0.007, 0x57a8f0, 6); break;
		case 'abanico': f.en(0, 0.0, 0.01, 0.1, 0.25, -0.35, () => { for (let k = 0; k < 9; k++) f.en(0, -0.03, k * 0.0012, 0, 0, 1.12 - k * 0.28, () => { f.caja(0, 0.1, 0, 0.044, 0.1, 0.008, k % 2 ? MA : P(16, 0.9), 0.003, [1.35, 1]); f.caja(0, 0.157, 0.001, 0.058, 0.02, 0.009, MB, 0.003); f.caja(0, 0.02, 0, 0.011, 0.08, 0.008, 0xb97a45, 0.002); }); f.bola(0, -0.03, 0.008, 0.013, ORO, 1, 1, 7); }); break;
		case 'ramo': f.torno([[0.012, -0.1], [0.02, -0.03], [0.062, 0.075], [0.056, 0.078]], CR, 12); f.torno([[0.016, -0.03], [0.026, -0.026], [0.026, -0.006], [0.018, -0.002]], MB, 10, false); for (let k = 0; k < 7; k++) { const g = k * 1.047 + 0.5, r = k === 6 ? 0 : 0.056; f.en(Math.cos(g) * r, 0.112 - r * 0.55, Math.sin(g) * r, -0.5 + (k === 6 ? 0 : 0.35 * Math.sin(g)), Math.cos(g) * r * 8, 0, () => florita(f, 0.021, k === 6 ? MB : k % 2 ? MA : CR, k === 6 ? MA : 0xffb52e)); } for (let k = 0; k < 6; k++) { const g = k * 1.05 + 0.4; f.bola(Math.cos(g) * 0.07, 0.066, Math.sin(g) * 0.07, 0.02, 0x3f9d57, 0.6, 1, 6); } break;
		case 'sombrilla': f.en(0, 0, 0, 0, 0, -0.17, () => { f.palo([0, -0.1, 0], [0, 0.86, 0], 0.011, 0xb97a45, 7); for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI, b = ((k + 1) / 4) * Math.PI, q = (g: number) => [0.022 - Math.cos(g) * 0.022, -0.1 - Math.sin(g) * 0.024, 0]; f.palo(q(a), q(b), 0.011, 0xb97a45, 6); } for (let k = 0; k < 8; k++) { f.torno([[0.4, 0.655], [0.33, 0.765], [0.19, 0.845], [0, 0.875]], k % 2 ? MB : MA, 3, true, 1, 1, k / 8, 1 / 8); f.torno([[0, 0.865], [0.19, 0.836], [0.33, 0.757], [0.396, 0.652]], k % 2 ? P(17, 0.8) : P(16, 0.8), 3, true, 1, 1, k / 8, 1 / 8); } f.bola(0, 0.885, 0, 0.02, MB, 1, 1, 8); }); break;
		case 'bolsito': f.en(0.015, -0.13, 0.01, 0, 0.35, 0, () => { f.cojin(0, 0, 0, 0.16, 0.12, 0.07, MA, 0.03, 3); f.cojin(0, 0.028, 0.014, 0.164, 0.07, 0.06, P(16, 0.88), 0.022, 3); f.cojin(0, 0.0, 0.045, 0.03, 0.026, 0.014, MB, 0.006, 2); for (let k = 0; k < 7; k++) { const q = (v: number) => { const g = (v / 7) * Math.PI; return [Math.cos(g) * 0.062, 0.05 + Math.sin(g) * 0.088, 0]; }; f.palo(q(k), q(k + 1), 0.009, MB, 6); } }); break;
		case 'varita': f.en(0, 0, 0, 0.35, 0, -0.25, () => { f.palo([0, -0.07, 0], [0, 0.2, 0], 0.01, MB, 7); f.luce(0.35, () => { for (let k = 0; k < 5; k++) { const g = Math.PI / 2 + (k / 5) * Math.PI * 2; f.en(Math.cos(g) * 0.036, 0.25 + Math.sin(g) * 0.036, 0, 0, 0, g - Math.PI / 2, () => f.caja(0, 0.012, 0, 0.056, 0.062, 0.028, MA, 0.007, [0.12, 0.6])); } f.bola(0, 0.25, 0, 0.042, MA, 1, 0.42, 9); }); for (const s of S) f.en(s * 0.012, 0.19, 0.0, 0, 0, s * 0.5, () => f.caja(s * 0.012, -0.045, 0, 0.012, 0.1, 0.004, MB, 0.001)); }); break;
		case 'osoM': f.tela(T.peluche, 64, () => f.en(0.0, -0.02, 0.045, 0, 0.15, 0, () => { f.bola(0, -0.05, 0, 0.06, MA, 1.1, 0.9, 11); f.bola(0, -0.05, 0.022, 0.044, MB, 1.1, 0.85, 10); f.bola(0, 0.055, 0, 0.066, MA, 0.92, 0.92, 12); for (const s of S) { f.bola(s * 0.048, 0.108, -0.004, 0.024, MA, 1, 0.6, 8); f.bola(s * 0.056, -0.028, 0.02, 0.024, MA, 1.4, 1, 8); f.bola(s * 0.036, -0.105, 0.025, 0.028, MA, 1, 1.3, 8); } f.bola(0, 0.038, 0.052, 0.027, MB, 0.8, 0.7, 9); })); f.en(0.0, -0.02, 0.045, 0, 0.15, 0, () => { for (const s of S) f.bola(s * 0.025, 0.066, 0.057, 0.0085, 0x2a2440, 1, 0.6, 6); f.bola(0, 0.046, 0.072, 0.008, 0x2a2440, 0.8, 0.6, 6); }); break;
	}
}
