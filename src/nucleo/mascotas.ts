// Las mascotas: qué especies hay, qué se les pone y cómo se guardan. Nunca pasan hambre ni se ponen tristes:
// si un día no juegas, te esperan igual.
import type { Losa } from '../motor/losas';
export type Especie = 'perro' | 'gato' | 'conejo' | 'pato' | 'tortuga' | 'capibara';
export interface FichaEspecie { id: Especie; nombre: string; dice: string; /** Lo que se deja en el refugio para la comida de las demás. */ aporte: number; /** Metros por segundo a toda carrera. */ v: number; a: number; b: number; partes: [string, string]; pelajes: Losa[]; nombres: string[] }
export const ESPECIES: FichaEspecie[] = [
	{ id: 'perro', nombre: 'Perrito', dice: 'Ya te quiere. Te quería desde antes.', aporte: 250, v: 3.6, a: 0xe0a566, b: 0xfff6e6, partes: ['Pelo', 'Barriga y manchas'], pelajes: ['liso', 'manchas'], nombres: ['Canelo', 'Patacón', 'Trapo', 'Chispa'] },
	{ id: 'gato', nombre: 'Gatito', dice: 'Te escogió. No preguntes por qué.', aporte: 250, v: 3.6, a: 0xf2994a, b: 0xfff6e6, partes: ['Pelo', 'Barriga y patas'], pelajes: ['atigrado', 'liso', 'manchas'], nombres: ['Michel', 'Pepita', 'Bigote', 'Siesta'] },
	{ id: 'conejo', nombre: 'Conejito', dice: 'Oye todo. Opina poco.', aporte: 300, v: 3.4, a: 0xfff6e6, b: 0xffc2cf, partes: ['Pelo', 'Orejas y manchas'], pelajes: ['liso', 'manchas'], nombres: ['Algodón', 'Tilín', 'Botón', 'Rábano'] },
	{ id: 'pato', nombre: 'Patito', dice: 'Camina como si supiera a dónde va.', aporte: 350, v: 3.2, a: 0xffd957, b: 0xff9a3c, partes: ['Plumas', 'Pico y patas'], pelajes: ['liso'], nombres: ['Cuaco', 'Lucho', 'Charco', 'Pío'] },
	{ id: 'tortuga', nombre: 'Tortuguita', dice: 'Llega cuando llega. Y llega contenta.', aporte: 400, v: 3.0, a: 0x86cf5b, b: 0xb97a45, partes: ['Piel', 'Caparazón'], pelajes: ['rombos', 'flores', 'estrellas', 'liso'], nombres: ['Prisa', 'Coraza', 'Lunes', 'Balboa'] },
	{ id: 'capibara', nombre: 'Capibara', dice: 'No hay problema que no se le resbale.', aporte: 600, v: 3.3, a: 0xb8794a, b: 0x7d4c33, partes: ['Pelo', 'Hocico y patas'], pelajes: ['liso', 'manchas'], nombres: ['Calma', 'Don Paz', 'Yuca', 'Domingo'] }
];
export const ESPECIE = new Map(ESPECIES.map((e) => [e.id, e]));
export const PELAJE: Partial<Record<Losa, string>> = { liso: 'Liso', manchas: 'Manchas', atigrado: 'Atigrado', rombos: 'Rombos', flores: 'Flores', estrellas: 'Estrellas' };
export type Va = 'cabeza' | 'cuello' | 'espalda';
export const VAS: { id: Va; nombre: string }[] = [{ id: 'cabeza', nombre: 'Cabeza' }, { id: 'cuello', nombre: 'Cuello' }, { id: 'espalda', nombre: 'Espalda' }];
export interface Adorno { id: string; nombre: string; va: Va; precio: number; a: number; b: number }
const q = (id: string, nombre: string, va: Va, precio: number, a: number, b: number): Adorno => ({ id, nombre, va, precio, a, b });
export const ADORNOS: Adorno[] = [
	q('lacito', 'Lacito', 'cabeza', 30, 0xef3f6b, 0xfff6e6), q('pajita', 'Sombrero de paja', 'cabeza', 60, 0xf2e3c4, 0xef3f6b), q('gorrito', 'Gorro de lana', 'cabeza', 55, 0x57a8f0, 0xfff6e6), q('florones', 'Corona de flores', 'cabeza', 80, 0xff7fa4, 0xffd98a), q('mandarina', 'Una mandarina', 'cabeza', 25, 0xffa03c, 0x3f9d57), q('fiestero', 'Gorro de fiesta', 'cabeza', 45, 0xa57be8, 0xffd98a),
	q('panuelo', 'Pañuelo', 'cuello', 35, 0xef3f6b, 0xfff6e6), q('cascabel', 'Collar con cascabel', 'cuello', 40, 0x35c3b8, 0xffcf5a), q('corbatin', 'Corbatín', 'cuello', 50, 0x2c62c9, 0xfff6e6), q('bufanda', 'Bufanda', 'cuello', 60, 0xffb52e, 0xef3f6b),
	q('capita', 'Capa', 'espalda', 90, 0xef3f6b, 0xffcf5a), q('alitas', 'Alitas', 'espalda', 120, 0xfff6e6, 0xffc2cf), q('mochilita', 'Mochilita', 'espalda', 95, 0x86cf5b, 0xffb52e), q('chaleco', 'Suéter', 'espalda', 85, 0xa57be8, 0xfff6e6),
	q('coronita', 'Coronita', 'cabeza', 110, 0xffcf5a, 0xef3f6b), q('vaquero', 'Sombrero vaquero', 'cabeza', 75, 0xb8794a, 0x54302a), q('chefcito', 'Gorro de chef', 'cabeza', 65, 0xfff6e6, 0xef3f6b), q('unicornito', 'Cuernito mágico', 'cabeza', 100, 0xffd98a, 0xff9ec4),
	q('ranita', 'Gorro de ranita', 'cabeza', 70, 0x6cbb58, 0xffc2cf), q('antenitas', 'Antenitas', 'cabeza', 40, 0x4b4360, 0xffd98a), q('fresita', 'Gorro de fresa', 'cabeza', 70, 0xef3f6b, 0x3f9d57), q('lentitos', 'Lentes de sol', 'cabeza', 60, 0x2a2440, 0x57a8f0),
	q('perlas', 'Collar de perlas', 'cuello', 85, 0xfff6e6, 0xff7fa4), q('hawaiano', 'Collar de flores', 'cuello', 55, 0xff7fa4, 0xffb52e), q('medalla', 'Medalla', 'cuello', 65, 0xef3f6b, 0xffcf5a), q('babero', 'Babero', 'cuello', 35, 0xaddcff, 0xef3f6b),
	q('mariposita', 'Alas de mariposa', 'espalda', 130, 0xff8a5c, 0x4b4360), q('cohetito', 'Cohete', 'espalda', 160, 0xef3f6b, 0xcfc4d6), q('flotador', 'Flotador', 'espalda', 70, 0xef3f6b, 0xfff6e6), q('concha2', 'Caparazón', 'espalda', 110, 0x3f9d57, 0xf2e3c4), q('tutu', 'Tutú', 'espalda', 95, 0xffc2cf, 0xef3f6b), q('regalito', 'Un regalo', 'espalda', 50, 0x35c3b8, 0xef3f6b),
	q('vaquitaM', 'Orejas de vaquita', 'cabeza', 65, 0xfff6e6, 0x4b3a45), q('zanaM', 'Una zanahoria', 'cabeza', 25, 0xff8a3c, 0x3f9d57), q('pollitoA', 'Un pollito', 'cabeza', 60, 0xffd957, 0xff9a3c), q('lunaM', 'Diadema de luna', 'cabeza', 95, 0x3a3f8f, 0xffe08a), q('dormilon', 'Gorro de dormir', 'cabeza', 55, 0x8fc4f2, 0xffffff), q('girasolito', 'Girasol', 'cabeza', 35, 0xffc23c, 0x8a5233),
	q('cencerro', 'Cencerro', 'cuello', 50, 0xef3f6b, 0xffcf5a), q('lazoG', 'Lazo gigante', 'cuello', 60, 0xff7fa4, 0xfff6e6), q('estrellaC', 'Collar de estrella', 'cuello', 75, 0x3a3f8f, 0xffe08a),
	q('alforjas', 'Alforjas con cosecha', 'espalda', 120, 0xb97a45, 0xfff6e6), q('mantita', 'Mantita de cuadros', 'espalda', 70, 0xef3f6b, 0xfff6e6), q('dragoncito', 'Alas de dragón', 'espalda', 150, 0x6cbb58, 0xffd98a), q('nubecitaM', 'Una nube', 'espalda', 100, 0xffffff, 0x8fc4f2), q('abejitaM', 'Disfraz de abejita', 'espalda', 115, 0xffc23c, 0x4b3a45), q('pollitosM', 'Pollitos de paseo', 'espalda', 130, 0xffd957, 0xe0b878)
];
export const ADORNO = new Map(ADORNOS.map((e) => [e.id, e]));
export interface Puesto { id: string; a: number; b: number }
export interface Mascota { n: number; especie: Especie; nombre: string; a: number; b: number; d: Losa; lleva: Partial<Record<Va, Puesto>>; /** Cariño: solo sube. */ carino: number; /** Último día en que la acariciaste, y el último en que te trajo algo. */ mimo: number; trajo: number }
export const TOPE_MASCOTAS = 6;
/** Cariño para que empiece a traerte cosas. */
export const CARINO = { mimo: 5, trae: 15, tope: 100 };
export const nuevaMascota = (n: number, especie: Especie, nombre = ''): Mascota => { const e = ESPECIE.get(especie)!; return { n, especie, nombre: nombre || e.nombres[n % e.nombres.length], a: e.a, b: e.b, d: e.pelajes[0], lleva: {}, carino: 0, mimo: -1, trajo: -1 }; };
const limpio = (v: unknown) => (typeof v === 'string' ? v.replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, 12) : '');
export const nombreDeMascota = limpio;
const num = (v: unknown, a: number, b: number, si: number) => (typeof v === 'number' && isFinite(v) ? Math.min(b, Math.max(a, Math.floor(v))) : si);
export function leerMascota(o: unknown, n: number): Mascota | null {
	const e = o as Mascota, f = e && typeof e === 'object' ? ESPECIE.get(e.especie) : undefined; if (!f) return null;
	const m = nuevaMascota(num(e.n, 0, 1e6, n), f.id, limpio(e.nombre)); m.a = num(e.a, 0, 0xffffff, f.a); m.b = num(e.b, 0, 0xffffff, f.b); if (f.pelajes.includes(e.d)) m.d = e.d;
	for (const v of VAS) { const p = e.lleva?.[v.id], d = p && typeof p === 'object' ? ADORNO.get(p.id) : undefined; if (d?.va === v.id) m.lleva[v.id] = { id: d.id, a: num(p!.a, 0, 0xffffff, d.a), b: num(p!.b, 0, 0xffffff, d.b) }; }
	m.carino = num(e.carino, 0, CARINO.tope, 0); m.mimo = num(e.mimo, -1, 1e6, -1); m.trajo = num(e.trajo, -1, 1e6, -1); return m;
}
export function leerMascotas(q: unknown): Mascota[] { const l: Mascota[] = []; if (Array.isArray(q)) for (const o of q.slice(0, TOPE_MASCOTAS)) { const m = leerMascota(o, l.length); if (!m) continue; if (l.some((e) => e.n === m.n)) m.n = Math.max(...l.map((e) => e.n)) + 1; l.push(m); } return l; }
/** Lo que viaja por la red: sin nombre, porque el nombre es texto escrito. */
export const cuentaMascota = (m: Mascota): string => JSON.stringify([m.especie, m.a, m.b, m.d, ...VAS.map((v) => { const p = m.lleva[v.id]; return p ? [p.id, p.a, p.b] : 0; })]);
export function oyeMascota(t: unknown): Mascota | null {
	if (typeof t !== 'string' || t.length > 260) return null;
	try { const [especie, a, b, d, ...l] = JSON.parse(t) as [Especie, number, number, Losa, ...([string, number, number] | 0)[]]; return leerMascota({ n: 0, especie, nombre: '', a, b, d, lleva: Object.fromEntries(VAS.map((v, k) => [v.id, Array.isArray(l[k]) ? { id: (l[k] as [string, number, number])[0], a: (l[k] as [string, number, number])[1], b: (l[k] as [string, number, number])[2] } : undefined])) }, 0); } catch { return null; }
}
/** Lo que puede traerte: monedas que se encontró por ahí. */
export const hallazgo = (m: Mascota, dia: number): number => 15 + ((dia * 7 + m.n * 13) % 5) * 5 + Math.floor(m.carino / 25) * 5;
/** Una caricia: el cariño sube una vez al día. Devuelve si subió. */
export function acariciar(m: Mascota, dia: number): boolean { if (m.mimo === dia) return false; m.mimo = dia; m.carino = Math.min(CARINO.tope, m.carino + CARINO.mimo); return true; }
