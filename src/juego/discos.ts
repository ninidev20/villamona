// Los discos: canciones con su propia banda, escritas para este juego. Llegan aparte, con las ventanas.
// Una melodía es una fila de notas `nota:pasos`; el paso es un cuarto de golpe y `-` es silencio.
// Un fondo es un ritmo por compás: 0 el bajo, 9 su quinta, 8 su octava, 1 a 4 las voces del acorde, 5 a 7 las mismas más arriba, c el acorde entero.
export type Familia = 'emocion' | 'jardin' | 'otros';
export type Instrumento = 'metal' | 'cuerdas' | 'picado' | 'bajo' | 'chip' | 'guitarra' | 'solo' | 'arpa' | 'flauta' | 'campana' | 'pellizco' | 'colchon' | 'acordeon' | 'teclas' | 'caja' | 'pajaro' | 'bombo' | 'tarola' | 'platillo' | 'palmas' | 'timbal' | 'raspa' | 'sacude' | 'choque' | 'gota';
interface Voz { i: Instrumento; n: string; v: number }
interface Fondo { i: Instrumento; r: string; v: number; /** Cuántos pasos dura cada nota. */ d?: number; o?: number }
interface Parte { ac: string; voces: Voz[]; fondo: Fondo[] }
export interface Disco { id: string; nombre: string; dice: string; familia: Familia; golpes: number; compas: 12 | 16; hamaca?: number; /** Cuánta sala tiene. */ aire: number; fuerza: number; orden: string; partes: Record<string, Parte> }

const f = (i: Instrumento, r: string, v: number, d?: number, o?: number): Fondo => ({ i, r, v, d, o });
export const DISCOS: Disco[] = [
	{ id: 'vela', nombre: 'A toda vela', dice: 'Trompetas y tambores de aventura', familia: 'emocion', golpes: 134, compas: 16, aire: 0.26, fuerza: 0.45, orden: 'ABAB', partes: {
		A: { ac: 'dm|bb|c|dm|dm|bb|c|a', voces: [{ i: 'metal', v: 0.36, n: 'd5:6 a4:2 d5:4 f5:4  f5:6 d5:2 bb4:8  e5:6 c5:2 e5:4 g5:4  f5:4 e5:2 d5:2 a4:8  d5:6 a4:2 d5:4 a5:4  bb5:6 a5:2 f5:4 d5:4  g5:4 e5:4 c5:4 g5:4  a5:4 g5:2 e5:2 c#5:8' }],
			fondo: [f('choque', 'x...............' + '................'.repeat(7), 0.2), f('picado', '1.221.221.331.22', 0.13, 1), f('bajo', '0...0...0...9.0.', 0.34, 3), f('timbal', 'x..x..x.x..x..x.', 0.4), f('tarola', '....x.......x.xx', 0.15)] },
		B: { ac: 'f|c|gm|bb|f|c|a|a', voces: [{ i: 'metal', v: 0.36, n: 'a5:8 c6:4 a5:4  g5:8 e5:4 c5:4  bb5:6 a5:2 g5:4 d5:4  f5:8 d5:4 f5:4  a5:8 f5:4 a5:4  c6:8 g5:4 e5:4  a5:4 e5:4 c#5:4 e5:4  a5:12 -:4' }],
			fondo: [f('choque', 'x...............' + '................'.repeat(3), 0.2), f('cuerdas', 'c...............', 0.11, 16), f('picado', '1.2.3.2.1.2.3.2.', 0.12, 1, 1), f('bajo', '0.0.0.0.0.0.9.8.', 0.3, 2), f('timbal', 'x...x..xx...x.x.', 0.4), f('tarola', '....x..x....x...', 0.16)] }
	} },
	{ id: 'cometas', nombre: 'Carrera de cometas', dice: 'Electrónica, la más rápida', familia: 'emocion', golpes: 160, compas: 16, aire: 0.12, fuerza: 0.6, orden: 'ABAB', partes: {
		A: { ac: 'f|g|am|c|f|g|c|c', voces: [{ i: 'chip', v: 0.3, n: 'c5:2 f5:2 a5:2 c6:4 a5:2 f5:4  d5:2 g5:2 b5:2 d6:4 b5:2 g5:4  e5:2 a5:2 c6:2 e6:4 c6:2 a5:4  g5:2 e6:2 d6:2 c6:6 g5:4  a5:2 c6:2 f6:4 e6:2 c6:2 a5:4  b5:2 d6:2 g6:4 f6:2 d6:2 b5:4  c6:4 e6:4 g5:4 e6:4  c6:8 -:8' }],
			fondo: [f('chip', '1234123412341234', 0.035, 1), f('bajo', '..0...0...0...0.', 0.27, 2), f('bombo', 'x...x...x...x...', 0.52), f('platillo', '..x...x...x...x.', 0.1), f('palmas', '....x.......x...', 0.2)] },
		B: { ac: 'am|f|c|g|am|f|c|g', voces: [{ i: 'chip', v: 0.3, n: 'a5:4 -:2 a5:2 c6:4 b5:4  a5:6 f5:2 c5:8  g5:4 -:2 g5:2 c6:4 d6:4  b5:6 g5:2 d5:8  a5:4 c6:4 e6:4 c6:4  f6:6 e6:2 c6:4 a5:4  e6:4 g5:4 c6:4 e6:4  d6:8 b5:4 g5:4' }],
			fondo: [f('cuerdas', 'c.......c.......', 0.07, 8), f('chip', '1.3.2.3.1.3.2.3.', 0.05, 1, 1), f('bajo', '0.8.0.8.0.8.0.8.', 0.27, 2), f('bombo', 'x...x...x...x.x.', 0.52), f('platillo', 'x.xxx.xxx.xxx.xx', 0.08), f('palmas', '....x.......x..x', 0.2)] }
	} },
	{ id: 'final', nombre: 'La gran final', dice: 'Guitarras y palmas de estadio', familia: 'emocion', golpes: 148, compas: 16, aire: 0.2, fuerza: 0.5, orden: 'ABAB', partes: {
		A: { ac: 'em|c|g|d|em|c|d|d', voces: [{ i: 'solo', v: 0.29, n: 'e5:3 g5:3 b5:6 a5:4  g5:3 e5:3 c5:6 e5:4  d5:3 g5:3 b5:6 d6:4  a5:8 f#5:4 d5:4  e5:3 g5:3 b5:6 e6:4  c6:3 b5:3 g5:6 e5:4  f#5:3 a5:3 d6:6 a5:4  f#5:4 a5:4 d6:8' }],
			fondo: [f('guitarra', '0.0.0.0.0.0.0.0.', 0.15, 2, 1), f('guitarra', '9.9.9.9.9.9.9.9.', 0.1, 2, 1), f('bajo', '0.0.0.0.0.0.0.0.', 0.3, 2), f('bombo', 'x.....x.x.x.....', 0.55), f('tarola', '....x.......x...', 0.34), f('platillo', 'x.x.x.x.x.x.x.x.', 0.08)] },
		B: { ac: 'c|d|em|g|c|d|g|g', voces: [{ i: 'solo', v: 0.29, n: 'e6:6 d6:2 c6:4 g5:4  d6:6 c6:2 a5:4 f#5:4  b5:6 g5:2 e5:8  b5:4 d6:4 g5:4 b5:4  e6:6 d6:2 c6:4 e6:4  f#6:6 e6:2 d6:4 a5:4  g6:8 d6:4 b5:4  g5:12 -:4' }],
			fondo: [f('choque', 'x...............' + '................'.repeat(3), 0.18), f('guitarra', '0.......0.....0.', 0.17, 7, 1), f('guitarra', '9.......9.....9.', 0.12, 7, 1), f('cuerdas', 'c...............', 0.06, 16), f('bajo', '0...0.0.0...0.0.', 0.32, 3), f('bombo', 'x...x...x...x...', 0.55), f('palmas', '....x.......x...', 0.34), f('tarola', '....x.......x.x.', 0.22)] }
	} },
	{ id: 'vals', nombre: 'Vals de las rosas', dice: 'Arpa y flauta, para dar vueltas', familia: 'jardin', golpes: 126, compas: 12, aire: 0.34, fuerza: 0.85, orden: 'AABA', partes: {
		A: { ac: 'g|em|c|d|g|em|am|d', voces: [{ i: 'flauta', v: 0.21, n: 'b4:4 d5:4 g5:4  g5:6 f#5:2 e5:4  e5:4 g5:4 c6:4  a5:8 f#5:4  b5:6 a5:2 g5:4  e5:4 g5:4 b5:4  c6:4 b5:2 a5:2 e5:4  d5:8 -:4' }],
			fondo: [f('arpa', '0...c...c...', 0.21, 8), f('campana', '........7...' + '............', 0.05, 6)] },
		B: { ac: 'c|g|am|em|c|g|d|g', voces: [{ i: 'flauta', v: 0.21, n: 'c6:8 g5:4  b5:8 g5:4  a5:4 c6:4 e6:4  b5:8 -:4  e6:6 d6:2 c6:4  d6:6 b5:2 g5:4  a5:4 d6:4 f#5:4  g5:12' }],
			fondo: [f('arpa', '0.1.2.3.5.3.', 0.17, 6), f('cuerdas', 'c...........', 0.06, 12), f('campana', '....5.......', 0.05, 6)] }
	} },
	{ id: 'mariposas', nombre: 'Mariposas', dice: 'Campanitas y cuerdas a saltitos', familia: 'jardin', golpes: 116, compas: 16, aire: 0.24, fuerza: 2, orden: 'AABB', partes: {
		A: { ac: 'd|bm|g|a|d|bm|g,a|d', voces: [{ i: 'campana', v: 0.17, n: 'f#5:2 a5:2 d6:2 a5:2 f#5:4 -:4  d5:2 f#5:2 b5:2 f#5:2 d5:4 -:4  g5:2 b5:2 d6:2 b5:2 e6:2 d6:2 b5:4  a5:2 c#6:2 e6:4 c#6:4 -:4  f#6:4 d6:2 a5:2 f#5:4 a5:4  b5:4 d6:2 b5:2 f#5:4 b5:4  g5:2 b5:2 d6:4 c#6:2 a5:2 e5:4  d5:2 a5:2 d6:4 -:8' }],
			fondo: [f('pellizco', '0...3.2.9...3.2.', 0.32, 2), f('sacude', 'x.x.x.x.x.x.x.xx', 0.04), f('pajaro', '................'.repeat(3) + '..........x.....', 0.05)] },
		B: { ac: 'g|d|em|a|g|d|a|d', voces: [{ i: 'flauta', v: 0.22, n: 'b5:6 a5:2 g5:4 d5:4  a5:6 g5:2 f#5:4 d5:4  g5:4 b5:4 e6:4 b5:4  c#6:8 a5:4 e5:4  d6:6 b5:2 g5:4 b5:4  a5:4 f#5:4 d5:4 f#5:4  e5:4 a5:4 c#6:4 e6:4  d6:12 -:4' }],
			fondo: [f('arpa', '1.2.3.2.1.2.3.2.', 0.12, 4), f('pellizco', '0.......9.......', 0.32, 3), f('sacude', '..x...x...x...x.', 0.05), f('campana', '..............7.' + '................', 0.05, 4)] }
	} },
	{ id: 'rocio', nombre: 'Rocío de la mañana', dice: 'Arpa lenta, con pajaritos', familia: 'jardin', golpes: 72, compas: 16, aire: 0.45, fuerza: 1.33, orden: 'AB', partes: {
		A: { ac: 'fmaj7|dm7|bbmaj7|c|fmaj7|am7|bbmaj7|c', voces: [{ i: 'campana', v: 0.3, n: 'c6:8 a5:8  f5:6 a5:2 c6:8  d6:8 a5:4 f5:4  g5:12 -:4  a5:4 c6:4 f6:8  e6:8 c6:4 a5:4  d6:6 c6:2 a5:8  g5:8 e5:4 g5:4' }],
			fondo: [f('arpa', '0.1.2.3.5.3.2.1.', 0.13, 8), f('colchon', 'c...............', 0.05, 16), f('pajaro', '......x.........' + '................' + '............x...' + '................', 0.045)] },
		B: { ac: 'dm7|c|bbmaj7|fmaj7|dm7|c|bbmaj7|c', voces: [{ i: 'flauta', v: 0.24, n: 'f6:8 d6:4 a5:4  e6:8 c6:8  d6:4 f5:4 a5:4 d6:4  c6:16  a5:4 d6:4 f6:8  g6:8 e6:4 c6:4  d6:8 a5:8  g5:16' }],
			fondo: [f('arpa', '0.1.2.3.5.6.5.3.', 0.12, 8), f('colchon', 'c...............', 0.06, 16), f('pajaro', '................' + '....x...........' + '................' + '................', 0.045)] }
	} },
	{ id: 'cumbia', nombre: 'Cumbia del patio', dice: 'Acordeón y tambor, para bailar', familia: 'otros', golpes: 98, compas: 16, aire: 0.14, fuerza: 0.53, orden: 'AABB', partes: {
		A: { ac: 'am|dm|e7|am|f|c|e7|am', voces: [{ i: 'acordeon', v: 0.2, n: 'a5:2 c6:2 e6:4 -:2 d6:2 c6:4  d6:4 f6:2 d6:2 a5:4 -:4  b5:2 d6:2 e6:4 -:2 d6:2 b5:4  c6:4 a5:4 e5:4 -:4  a5:2 c6:2 f6:4 -:2 e6:2 c6:4  e6:4 g6:2 e6:2 c6:4 -:4  g#5:2 b5:2 d6:4 e6:4 b5:4  a5:8 -:8' }],
			fondo: [f('bajo', '0.......9...8...', 0.4, 4), f('acordeon', '..c...c...c...c.', 0.035, 1), f('raspa', 'x.xxx.xxx.xxx.xx', 0.07), f('timbal', 'x.....x.x.....x.', 0.26), f('bombo', '....x.......x.x.', 0.3)] },
		B: { ac: 'dm|am|e7|am|dm|am|e7|am', voces: [{ i: 'acordeon', v: 0.2, n: 'f6:3 e6:3 d6:2 a5:8  e6:3 d6:3 c6:2 a5:8  d6:3 c6:3 b5:2 g#5:8  a5:2 b5:2 c6:2 d6:2 e6:8  f6:3 e6:3 d6:2 f6:8  e6:3 c6:3 a5:2 e6:8  d6:3 b5:3 g#5:2 e5:8  a5:8 -:8' }],
			fondo: [f('bajo', '0.......9...8...', 0.4, 4), f('acordeon', '..c...c...c...c.', 0.035, 1), f('raspa', 'x.xxx.xxx.xxx.xx', 0.07), f('timbal', 'x.....x.x...x.xx', 0.28), f('bombo', '....x.......x.x.', 0.3), f('palmas', '....x.......x...', 0.12)] }
	} },
	{ id: 'cafe', nombre: 'Café con lluvia', dice: 'Piano suave, para decorar sin prisa', familia: 'otros', golpes: 78, compas: 16, hamaca: 0.22, aire: 0.2, fuerza: 0.56, orden: 'AABA', partes: {
		A: { ac: 'dm7|g7|cmaj7|am7|fmaj7|em7|dm7|g7', voces: [{ i: 'teclas', v: 0.33, n: 'a5:6 f5:2 -:2 d5:2 c5:4  b4:6 d5:2 f5:8  e5:6 g5:2 -:2 b5:2 g5:4  a5:8 e5:4 c5:4  a5:4 c6:4 e5:4 a5:4  g5:6 b5:2 d5:8  f5:4 a5:2 c6:2 a5:4 f5:4  d5:8 -:8' }],
			fondo: [f('teclas', 'c.....c.........', 0.075, 6), f('bajo', '0.........0.9...', 0.28, 5), f('bombo', 'x......x..x.....', 0.4), f('tarola', '....x.......x...', 0.12), f('platillo', 'x.x.x.x.x.x.x.x.', 0.045), f('gota', 'x..x.x..x.xx..x.', 0.03)] },
		B: { ac: 'fmaj7|g7|em7|am7|dm7|g7|cmaj7|cmaj7', voces: [{ i: 'teclas', v: 0.33, n: 'c6:8 a5:4 e5:4  b5:6 a5:2 g5:4 d5:4  g5:8 b5:4 g5:4  e5:12 -:4  d5:4 f5:4 a5:4 c6:4  b5:6 g5:2 f5:4 d5:4  e5:8 g5:8  -:16' }],
			fondo: [f('teclas', '1.2.3.4.3.2.3.2.', 0.08, 4), f('colchon', 'c...............', 0.04, 16), f('bajo', '0.......9.......', 0.28, 7), f('bombo', 'x.........x.....', 0.38), f('tarola', '....x.......x...', 0.1), f('gota', 'x..x.x..x.xx..x.', 0.03)] }
	} },
	{ id: 'cajita', nombre: 'Cajita de sueños', dice: 'De cuerda, para antes de dormir', familia: 'otros', golpes: 88, compas: 12, aire: 0.38, fuerza: 1.78, orden: 'AB', partes: {
		A: { ac: 'f|c|dm|bb|f|c|bb|f', voces: [{ i: 'caja', v: 0.22, n: 'a5:4 c6:4 f6:4  e6:8 c6:4  d6:4 f6:4 a5:4  bb5:8 d6:4  c6:4 a5:4 f5:4  g5:4 c6:4 e6:4  d6:6 c6:2 bb5:4  a5:12' }], fondo: [f('caja', '0...2...3...', 0.11, 6, 1), f('caja', '..5...6.....', 0.04, 4, 1)] },
		B: { ac: 'dm|am|bb|f|gm|c|f|f', voces: [{ i: 'caja', v: 0.22, n: 'f6:8 d6:4  e6:8 c6:4  d6:4 bb5:4 f5:4  c6:8 -:4  bb5:4 d6:4 g6:4  e6:8 g5:4  a5:4 c6:4 a5:4  f5:12' }], fondo: [f('caja', '0...2...3...', 0.11, 6, 1), f('caja', '..5...6...5.', 0.04, 4, 1), f('colchon', 'c...........', 0.035, 12)] }
	} }
];

// ── De la partitura a los golpes ──
const NOTA: Record<string, number> = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 }, GRADOS: Record<string, number[]> = { '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10] };
const altura = (s: string) => NOTA[s[0].toLowerCase()] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0);
export interface Golpe { i: Instrumento; n: number; d: number; v: number; canta?: true }
export interface Armado { /** Segundos por paso. */ N: number; pasos: Golpe[][]; acordes: number[][] }
/** Las voces de un acorde, todas entre el fa y el mi de en medio: así un acorde se mueve poco hasta el siguiente. */
function voces(ac: string): { bajo: number; v: number[] } { const m = /^([a-g][#b]?)(.*)$/.exec(ac)!, r = altura(m[1]); return { bajo: 36 + ((r + 12 - 4) % 12) + 4, v: GRADOS[m[2]].map((g) => 53 + ((r + g + 12 - 5) % 12)).sort((a, b) => a - b) }; }
const guardados = new Map<string, Armado>();
export function armar(q: Disco): Armado {
	const ya = guardados.get(q.id); if (ya) return ya;
	const C = q.compas, pasos: Golpe[][] = [], acordes: number[][] = [];
	for (const l of q.orden) {
		const p = q.partes[l], ac = p.ac.split('|').map((a) => a.split(',')), base = pasos.length, L = ac.length * C; for (let k = 0; k < L; k++) { pasos.push([]); acordes.push(voces(ac[Math.floor(k / C)][Math.floor(((k % C) / C) * ac[Math.floor(k / C)].length)]).v); }
		for (const z of p.voces) { let t = 0; for (const e of z.n.split(/\s+/)) { const [n, d] = e.split(':'); if (n !== '-') pasos[base + t].push({ i: z.i, n: 12 + altura(n) + 12 * +n.at(-1)!, d: +d, v: z.v, canta: true }); t += +d; } if (t !== L) throw new Error(q.id + t); }
		for (const z of p.fondo) for (let k = 0; k < L; k++) {
			const s = z.r[k % z.r.length]; if (s === '.') continue; const o = 12 * (z.o ?? 0), d = z.d ?? 1, a = ac[Math.floor(k / C)], { bajo, v } = voces(a[Math.floor(((k % C) / C) * a.length)]), pon = (n: number) => pasos[base + k].push({ i: z.i, n: n + o, d, v: z.v });
			if (s === 'x') pon(0); else if (s === 'c') for (const n of v) pon(n); else if (s === '0') pon(bajo); else if (s === '9') pon(bajo + 7); else if (s === '8') pon(bajo + 12); else { const n = +s; pon(n > 4 ? v[(n - 5) % v.length] + 12 : v[(n - 1) % v.length] + (n > v.length ? 12 : 0)); }
		}
	}
	const r = { N: 60 / q.golpes / 4, pasos, acordes }; guardados.set(q.id, r); return r;
}

// ── La banda: cada instrumento se fabrica con osciladores y ruido ──
export class Banda {
	private sala: ConvolverNode; private seco: GainNode; private mojado: GainNode; private ruido: AudioBuffer;
	constructor(private c: BaseAudioContext, salida: AudioNode) {
		const n = Math.floor(c.sampleRate * 1.7), b = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let v = 0; for (let i = 0; i < n; i++) { v = v * 0.55 + (Math.random() * 2 - 1) * 0.45; d[i] = v * (1 - i / n) ** 3.2; } }
		this.sala = c.createConvolver(); this.sala.buffer = b; this.mojado = c.createGain(); this.seco = c.createGain(); this.seco.connect(salida); this.sala.connect(this.mojado); this.mojado.connect(salida); this.seco.connect(this.sala);
		const r = c.createBuffer(1, c.sampleRate, c.sampleRate), q = r.getChannelData(0); for (let i = 0; i < q.length; i++) q[i] = Math.random() * 2 - 1; this.ruido = r;
	}
	pon(q: Disco) { const t = this.c.currentTime; this.mojado.gain.setTargetAtTime(q.aire * 1.6, t, 0.05); this.seco.gain.setTargetAtTime(q.fuerza, t, 0.05); }
	private osc(tipo: OscillatorType, f: number, t: number, fin: number, a: AudioNode, desafina = 0) { const o = this.c.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (desafina) o.detune.value = desafina; o.connect(a); o.start(t); o.stop(fin); return o; }
	/** Un volumen que sube en `sube`, se queda en `queda` y se suelta al final. */
	private env(t: number, v: number, sube: number, baja: number, queda: number, d: number, suelta: number) { const g = this.c.createGain(), p = g.gain; p.setValueAtTime(0.0001, t); p.linearRampToValueAtTime(v, t + sube); if (queda > 0) { p.setTargetAtTime(v * queda, t + sube, baja); p.setTargetAtTime(0.0001, t + Math.max(sube, d), suelta / 3); } else p.exponentialRampToValueAtTime(0.0003, t + sube + baja); g.connect(this.seco); return g; }
	private filtro(tipo: BiquadFilterType, f: number, q: number, a: AudioNode) { const x = this.c.createBiquadFilter(); x.type = tipo; x.frequency.value = f; x.Q.value = q; x.connect(a); return x; }
	private golpe(t: number, d: number, tipo: BiquadFilterType, f: number, q: number, v: number) { const s = this.c.createBufferSource(); s.buffer = this.ruido; s.connect(this.filtro(tipo, f, q, this.env(t, v, 0.002, d, 0, 0, 0))); s.start(t, Math.random() * 0.6, d + 0.05); }
	toca(q: Golpe, t: number, N: number) {
		const f = 440 * 2 ** ((q.n - 69) / 12), d = q.d * N, v = q.v;
		switch (q.i) {
			case 'metal': { const g = this.env(t, v, 0.03, 0.12, 0.72, d * 0.92, 0.12), x = this.filtro('lowpass', 600, 0.8, g); x.frequency.setValueAtTime(700, t); x.frequency.linearRampToValueAtTime(Math.min(5200, f * 5), t + 0.06); x.frequency.setTargetAtTime(f * 3, t + 0.08, 0.2); for (const k of [-6, 6]) this.osc('sawtooth', f, t, t + d + 0.2, x, k); this.osc('square', f / 2, t, t + d + 0.2, x).detune.value = 3; break; }
			case 'cuerdas': { const g = this.env(t, v, Math.min(0.18, d * 0.3), 0.3, 0.85, d * 0.95, 0.35), x = this.filtro('lowpass', Math.min(3200, f * 4 + 500), 0.4, g); for (const k of [-9, 0, 9]) this.osc('sawtooth', f, t, t + d + 0.45, x, k); break; }
			case 'picado': { const x = this.filtro('lowpass', 2400, 0.5, this.env(t, v, 0.008, 0.13, 0, 0, 0)); for (const k of [-7, 7]) this.osc('sawtooth', f, t, t + 0.18, x, k); break; }
			case 'colchon': { const g = this.env(t, v, d * 0.3, 0.5, 0.9, d * 0.9, 0.9), x = this.filtro('lowpass', 1300, 0.3, g); for (const k of [-6, 6]) this.osc('triangle', f, t, t + d + 1, x, k); this.osc('sine', f * 2, t, t + d + 1, g).detune.value = 4; break; }
			case 'bajo': { const g = this.env(t, v, 0.008, 0.16, 0.6, d * 0.85, 0.07), x = this.filtro('lowpass', 520, 1, g); this.osc('sine', f, t, t + d + 0.1, g); this.osc('sawtooth', f, t, t + d + 0.1, x); break; }
			case 'chip': { const g = this.env(t, v, 0.004, 0.09, 0.55, d * 0.8, 0.05); this.osc('square', f, t, t + d + 0.08, g); break; }
			case 'guitarra': { const g = this.env(t, v, 0.005, 0.2, 0.6, d * 0.85, 0.06), x = this.filtro('lowpass', 1900, 0.9, g); for (const k of [-10, 0, 10]) this.osc('sawtooth', f, t, t + d + 0.1, x, k); break; }
			case 'solo': { const g = this.env(t, v, 0.012, 0.2, 0.75, d * 0.93, 0.1), x = this.filtro('lowpass', 3400, 2.2, g), o = [this.osc('sawtooth', f, t, t + d + 0.15, x, -5), this.osc('square', f, t, t + d + 0.15, x, 5)]; if (d > 0.35) this.tiembla(o, t + 0.18, t + d + 0.15, 6, 16); break; }
			case 'arpa': { const l = Math.min(1.9, 0.5 + 220 / f), g = this.env(t, v, 0.003, l, 0, 0, 0); this.osc('triangle', f, t, t + l + 0.05, g); this.osc('sine', f * 2, t, t + 0.35, this.env(t, v * 0.35, 0.002, 0.3, 0, 0, 0)); break; }
			case 'flauta': { const g = this.env(t, v, 0.06, 0.2, 0.85, d * 0.94, 0.13), o = [this.osc('sine', f, t, t + d + 0.2, g)]; const h = this.env(t, v * 0.16, 0.05, 0.2, 0.7, d * 0.9, 0.1); o.push(this.osc('triangle', f * 2, t, t + d + 0.2, h)); this.golpe(t, 0.09, 'bandpass', f * 2, 2, v * 0.3); if (d > 0.3) this.tiembla(o, t + 0.2, t + d + 0.2, 5.2, 13); break; }
			case 'campana': { const g = this.env(t, v, 0.002, 1.3, 0, 0, 0); this.osc('sine', f, t, t + 1.35, g); this.osc('sine', f * 2.76, t, t + 0.5, this.env(t, v * 0.3, 0.002, 0.4, 0, 0, 0)); this.osc('sine', f * 5.4, t, t + 0.15, this.env(t, v * 0.12, 0.001, 0.12, 0, 0, 0)); break; }
			case 'caja': { const g = this.env(t, v, 0.002, 1.5, 0, 0, 0); this.osc('triangle', f, t, t + 1.55, g); this.osc('sine', f * 4.02, t, t + 0.3, this.env(t, v * 0.3, 0.001, 0.25, 0, 0, 0)); this.golpe(t, 0.012, 'highpass', 5000, 0.7, v * 0.25); break; }
			case 'pellizco': { const g = this.env(t, v, 0.003, 0.2, 0, 0, 0); this.osc('triangle', f, t, t + 0.25, g); this.osc('sine', f * 3, t, t + 0.08, this.env(t, v * 0.2, 0.002, 0.06, 0, 0, 0)); break; }
			case 'teclas': { const g = this.env(t, v, 0.006, 0.5, 0.35, d * 0.95, 0.3), o = [this.osc('sine', f, t, t + d + 0.4, g), this.osc('triangle', f, t, t + d + 0.4, g, 4)]; this.osc('sine', f * 4, t, t + 0.2, this.env(t, v * 0.14, 0.003, 0.15, 0, 0, 0)); this.tiembla(o, t, t + d + 0.4, 4.3, 5); break; }
			case 'acordeon': { const g = this.env(t, v, 0.025, 0.1, 0.85, d * 0.93, 0.06), x = this.filtro('lowpass', 3000, 0.6, g); for (const k of [-11, 11]) this.osc('square', f, t, t + d + 0.1, x, k); this.osc('sawtooth', f, t, t + d + 0.1, x); break; }
			case 'pajaro': for (let k = 0; k < 4; k++) { const s = t + k * 0.1 + Math.random() * 0.02, h = 2500 + Math.random() * 900, o = this.osc('sine', h, s, s + 0.1, this.env(s, v, 0.012, 0.07, 0, 0, 0)); o.frequency.linearRampToValueAtTime(h * (k % 2 ? 1.25 : 0.8), s + 0.07); } break;
			case 'bombo': { const o = this.osc('sine', 150, t, t + 0.3, this.env(t, v, 0.003, 0.24, 0, 0, 0)); o.frequency.exponentialRampToValueAtTime(46, t + 0.11); break; }
			case 'timbal': { const o = this.osc('sine', 125, t, t + 0.45, this.env(t, v, 0.004, 0.38, 0, 0, 0)); o.frequency.exponentialRampToValueAtTime(72, t + 0.16); this.golpe(t, 0.05, 'lowpass', 900, 0.7, v * 0.5); break; }
			case 'tarola': { this.golpe(t, 0.15, 'highpass', 1500, 0.6, v); const o = this.osc('triangle', 210, t, t + 0.1, this.env(t, v * 0.8, 0.002, 0.08, 0, 0, 0)); o.frequency.exponentialRampToValueAtTime(150, t + 0.08); break; }
			case 'palmas': for (const k of [0, 0.011, 0.023]) this.golpe(t + k, k ? 0.13 : 0.02, 'bandpass', 1500, 1.1, v); break;
			case 'platillo': this.golpe(t, 0.045, 'highpass', 7500, 0.7, v); break;
			case 'choque': this.golpe(t, 1.3, 'highpass', 4200, 0.5, v); break;
			case 'raspa': this.golpe(t, 0.05, 'bandpass', 4600, 2.2, v * 1.6); break;
			case 'sacude': this.golpe(t, 0.05, 'bandpass', 6800, 1.2, v * 1.5); break;
			case 'gota': this.golpe(t + Math.random() * 0.06, 0.02, 'bandpass', 3000 + Math.random() * 3000, 5, v * 2.2); break;
		}
	}
	private tiembla(o: OscillatorNode[], t: number, fin: number, veces: number, cuanto: number) { const l = this.c.createOscillator(), g = this.c.createGain(); l.frequency.value = veces; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(cuanto, t + 0.15); l.connect(g); for (const q of o) g.connect(q.detune); l.start(t); l.stop(fin); }
	cerrar() { this.seco.disconnect(); this.mojado.disconnect(); }
}
export const DISCO = new Map(DISCOS.map((q) => [q.id, q]));
