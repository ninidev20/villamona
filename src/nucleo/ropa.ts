// Qué ropa hay, cuánto cuesta y cómo se guarda el aspecto de una persona.
import { OJOS, PELOS, PIELES, TELAS } from './colores';
import { DISENOS, type Losa } from '../motor/losas';

export const PARTES = ['arriba', 'abajo', 'zapatos', 'cabeza', 'lentes', 'espalda'] as const;
export type Parte = (typeof PARTES)[number];
/** Una prenda puesta: cuál es, sus dos colores y su diseño. */
export interface Puesta { id: string; a: number; b: number; d: Losa }
export interface Aspecto {
	piel: number; ojos: number; mirada: number; rubor: number; pecas: boolean;
	pelo: string; tinte: number;
	puesto: Partial<Record<Parte, Puesta>>;
}
export interface Prenda { id: string; nombre: string; parte: Parte; precio: number; a: number; b: number; d?: Losa; /** Si admite diseños. */ tela?: boolean; /** Cubre también las piernas. */ entero?: boolean; tipo: string; gratis?: boolean }

const p = (parte: Parte, id: string, nombre: string, precio: number, a: number, b: number, tipo: string, mas: Partial<Prenda> = {}): Prenda => ({ id, nombre, parte, precio, a, b, tipo, tela: parte === 'arriba' || parte === 'abajo', ...mas });
export const PRENDAS: Prenda[] = [
	p('arriba', 'camiseta', 'Camiseta', 0, 0xffb52e, 0xfff6e6, 'camiseta', { gratis: true }),
	p('arriba', 'marinera', 'Camiseta marinera', 0, 0xfff6e6, 0x2c62c9, 'camiseta', { d: 'rayasH', gratis: true }),
	p('arriba', 'blusa', 'Blusa de vuelos', 90, 0xffc2cf, 0xfff6e6, 'blusa'),
	p('arriba', 'sueter', 'Suéter tejido', 110, 0x35c3b8, 0xfff6e6, 'sueter', { d: 'zigzag' }),
	p('arriba', 'capucha', 'Abrigo con capucha', 140, 0xa57be8, 0xffd98a, 'abrigo'),
	p('arriba', 'camisa', 'Camisa de botones', 100, 0xaddcff, 0xfff6e6, 'camisa'),
	p('arriba', 'chaqueta', 'Chaqueta corta', 160, 0x2c62c9, 0xffb52e, 'abrigo'),
	p('arriba', 'overol', 'Overol', 150, 0x57a8f0, 0xfff6e6, 'overol', { entero: true }),
	p('arriba', 'vestido', 'Vestido de vuelo', 170, 0xef3f6b, 0xfff6e6, 'vestido', { d: 'puntos', entero: true }),
	p('arriba', 'vestidoL', 'Vestido largo', 210, 0x35c3b8, 0xfff6e6, 'vestido', { d: 'flores', entero: true }),
	p('arriba', 'bata', 'Vestido de tirantes', 130, 0xffd98a, 0xff7fa4, 'vestido', { d: 'frutas', entero: true }),
	p('abajo', 'corto', 'Pantalón corto', 0, 0x2c62c9, 0xfff6e6, 'pantalon', { gratis: true }),
	p('abajo', 'largo', 'Pantalón', 0, 0x4b4360, 0xfff6e6, 'pantalon', { gratis: true }),
	p('abajo', 'doblado', 'Pantalón doblado', 90, 0x57a8f0, 0xfff6e6, 'pantalon'),
	p('abajo', 'ancho', 'Pantalón ancho', 110, 0xf2e3c4, 0xb8794a, 'pantalon'),
	p('abajo', 'falda', 'Falda plisada', 100, 0xb3224f, 0xffd98a, 'falda', { d: 'cuadros' }),
	p('abajo', 'faldaL', 'Falda larga', 120, 0xa57be8, 0xfff6e6, 'falda', { d: 'flores' }),
	p('zapatos', 'tenis', 'Tenis', 0, 0xfff6e6, 0xef3f6b, 'tenis', { gratis: true }),
	p('zapatos', 'chancletas', 'Chancletas', 30, 0x35c3b8, 0xffd98a, 'chancletas'),
	p('zapatos', 'zapatillas', 'Zapatillas con lazo', 80, 0xff7fa4, 0xfff6e6, 'zapatillas'),
	p('zapatos', 'botas', 'Botas', 120, 0x7d4c33, 0xf2e3c4, 'botas'),
	p('zapatos', 'lluvia', 'Botas de lluvia', 90, 0xffb52e, 0xfff6e6, 'botas'),
	p('cabeza', 'gorra', 'Gorra', 60, 0xef3f6b, 0xfff6e6, 'gorra'),
	p('cabeza', 'paja', 'Sombrero de paja', 90, 0xf2e3c4, 0xef3f6b, 'sombrero'),
	p('cabeza', 'boina', 'Boina', 70, 0x283a86, 0xffb52e, 'boina'),
	p('cabeza', 'lazo', 'Lazo grande', 50, 0xff7fa4, 0xfff6e6, 'lazo'),
	p('cabeza', 'flores', 'Corona de flores', 110, 0xff8a5c, 0xffd98a, 'corona'),
	p('cabeza', 'orejas', 'Orejitas de gato', 80, 0x4b4360, 0xffc2cf, 'orejas'),
	p('cabeza', 'audifonos', 'Audífonos', 130, 0xfff6e6, 0x35c3b8, 'audifonos'),
	p('lentes', 'redondos', 'Lentes redondos', 60, 0x4b4360, 0xaddcff, 'lentes'),
	p('lentes', 'corazon', 'Lentes de corazón', 90, 0xef3f6b, 0xffc2cf, 'lentes'),
	p('lentes', 'sol', 'Lentes de sol', 80, 0x2a2440, 0x4b4360, 'lentes'),
	p('espalda', 'mochila', 'Mochila', 100, 0xff8a5c, 0xfff6e6, 'mochila'),
	p('espalda', 'alas', 'Alitas', 260, 0xaddcff, 0xfff6e6, 'alas'),
	p('espalda', 'capa', 'Capa corta', 180, 0x6a3fb0, 0xffd98a, 'capa')
];
export const PRENDA = new Map(PRENDAS.map((q) => [q.id, q]));
export const PEINADOS: { id: string; nombre: string }[] = [
	{ id: 'corto', nombre: 'Corto' }, { id: 'bob', nombre: 'Melena' }, { id: 'largo', nombre: 'Largo' }, { id: 'coletas', nombre: 'Coletas' }, { id: 'cola', nombre: 'Cola alta' }, { id: 'mono', nombre: 'Moño' },
	{ id: 'dosmonos', nombre: 'Dos moños' }, { id: 'afro', nombre: 'Afro' }, { id: 'rizos', nombre: 'Rizos' }, { id: 'trenzas', nombre: 'Trenzas' }, { id: 'puntas', nombre: 'Puntas' }, { id: 'rapado', nombre: 'Rapado' }
];
export const OPCIONAL: Record<Parte, boolean> = { arriba: false, abajo: false, zapatos: false, cabeza: true, lentes: true, espalda: true };
export const poner = (id: string): Puesta => { const q = PRENDA.get(id)!; return { id, a: q.a, b: q.b, d: q.d ?? 'liso' }; };

export const ASPECTO: Aspecto = { piel: PIELES[2], ojos: OJOS[1], mirada: 0, rubor: 1, pecas: false, pelo: 'coletas', tinte: PELOS[1], puesto: { arriba: poner('camiseta'), abajo: poner('corto'), zapatos: poner('tenis') } };

/** Un aspecto al azar con lo que se tenga. */
export function alAzar(r: () => number, tiene: (id: string) => boolean): Aspecto {
	const de = <V>(l: readonly V[]) => l[Math.floor(r() * l.length)];
	const puesto: Aspecto['puesto'] = {};
	for (const q of PARTES) {
		if (OPCIONAL[q] && r() < 0.55) continue;
		const l = PRENDAS.filter((e) => e.parte === q && (e.gratis || tiene(e.id)));
		if (!l.length) continue;
		const e = de(l);
		puesto[q] = { id: e.id, a: de(TELAS), b: de(TELAS), d: e.tela && r() < 0.6 ? de(DISENOS).id : 'liso' };
	}
	return { piel: de(PIELES), ojos: de(OJOS), mirada: Math.floor(r() * 4), rubor: Math.floor(r() * 3), pecas: r() < 0.25, pelo: de(PEINADOS).id, tinte: r() < 0.7 ? de(PELOS.slice(0, 8)) : de(PELOS), puesto };
}

const color = (v: unknown, si: number) => (typeof v === 'number' && v >= 0 && v <= 0xffffff ? Math.floor(v) : si);
const DIS = new Set<string>(DISENOS.map((d) => d.id));
/** Lee un aspecto que viene de un guardado o de otra persona: lo que no entienda lo cambia por algo válido. */
export function leerAspecto(q: unknown): Aspecto {
	const o = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>, r = structuredClone(ASPECTO);
	r.piel = color(o.piel, r.piel); r.ojos = color(o.ojos, r.ojos); r.tinte = color(o.tinte, r.tinte);
	r.mirada = Math.min(3, Math.max(0, Math.floor(Number(o.mirada) || 0))); r.rubor = Math.min(2, Math.max(0, Math.floor(Number(o.rubor) || 0))); r.pecas = o.pecas === true;
	if (PEINADOS.some((e) => e.id === o.pelo)) r.pelo = o.pelo as string;
	const l = o.puesto as Record<string, Puesta> | undefined;
	if (l && typeof l === 'object') for (const k of PARTES) {
		const e = l[k], z = e && PRENDA.get(String(e.id));
		if (z && z.parte === k) r.puesto[k] = { id: z.id, a: color(e.a, z.a), b: color(e.b, z.b), d: DIS.has(e.d) ? e.d : 'liso' };
	}
	return r;
}
