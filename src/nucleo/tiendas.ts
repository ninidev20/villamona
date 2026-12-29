// Las dos tiendas por dentro: mismo sistema de la casa, con muestras que no se mueven.
import { MUEBLE } from './muebles';
import type { Casa, Objeto, Sitio } from './casa';
import type { Aspecto } from './ropa';
import { ASPECTO, poner } from './ropa';

export const SITIOS: Record<'muebleria' | 'ropa', Sitio> = {
	muebleria: { x0: -5, x1: 5, z0: -3.4, z1: 3.4, alto: 2.6, puerta: 0 },
	ropa: { x0: -4.4, x1: 4.4, z0: -3.4, z1: 3.4, alto: 2.6, puerta: 0 }
};
type Fila = [string, number, number, number?, number?, number?, number?, string?];
const arma = (l: Fila[], pared: number, pared2: number, papel: Casa['cuartos'][0]['papel'], piso: Casa['cuartos'][0]['piso'], tono: number): Casa => {
	const objetos: Objeto[] = l.map(([id, x, z, g = 0, a, b, y, d], n) => { const m = MUEBLE.get(id)!; return { n: n + 1, id, x, z, g, a: a ?? m.a, b: b ?? m.b, d: (d ?? m.disenoA ?? 'liso') as Objeto['d'], ...(y === undefined ? (m.va === 'pared' ? { y: m.alto } : {}) : { y }), ...(m.luz ? { on: true } : {}) }; });
	// Lo pequeño se sube solo a la mesa que tenga debajo.
	for (const o of objetos) if (MUEBLE.get(o.id)!.va === 'encima') { const t = objetos.find((q) => MUEBLE.get(q.id)!.tapa !== undefined && Math.abs(q.x - o.x) < MUEBLE.get(q.id)!.w / 2 && Math.abs(q.z - o.z) < MUEBLE.get(q.id)!.d / 2); if (t) o.en = t.n; }
	return { dueno: 'tienda', tipo: 'mar', sigue: 999, almacen: [], fachada: { pared: 0, techo: 0, puerta: 0 }, cuartos: [{ pared, pared2, papel, piso, tono }], objetos };
};
export const TIENDAS: Record<'muebleria' | 'ropa', Casa> = {
	muebleria: arma([
		['mostrador', 0, -1.75], ['tetera', 0.0, -1.75], ['sofa', -3.4, -2.9], ['tapete', -3.4, -1.9, 0, 0xfff6e6, 0x35c3b8, undefined, 'olas'], ['mesita', -3.4, -1.75], ['florero', -3.4, -1.75], ['lampara', -4.65, -1.9],
		['camaDoble', 3.6, -2.4], ['velador', 2.2, -3.1], ['luna', 2.2, -3.1], ['ropero', -4.7, 0.2, 2], ['estante', -4.8, 1.7, 2], ['redonda', -2.6, 1.5], ['silla', -3.4, 1.5, 2], ['silla', -1.8, 1.5, 6, 0xfff3df, 0x35c3b8], ['torta', -2.6, 1.5],
		['nevera', 4.6, 0.3, 6], ['estufa', 4.65, 1.2, 6], ['gabinete', 4.65, 2.1, 6], ['tapeteR', 2.4, 1.4], ['sillon', 2.0, 0.9, 1], ['monstera', 3.1, 2.7], ['palmita', -4.5, 2.9], ['puff', 2.9, 2.0, 7, 0xffd98a],
		['ventana', -1.7, -3.4], ['paisaje', -3.4, -3.4, 0, undefined, undefined, 1.7], ['reloj', 0, -3.4, 0, undefined, undefined, 1.95], ['repisa', 1.0, -3.4, 0, undefined, undefined, 1.35], ['lucecitas', 3.6, -3.4, 0, undefined, undefined, 2.2]
	], 0xa6ece0, 0xfff6e6, 'rombos', 'tablas', 0xdba869),
	ropa: arma([
		['mostrador', 0, -1.75, 0, 0xffb9c6], ['perchero', -3.2, -2.9], ['perchero', 3.2, -2.9], ['perchero', -4.0, 0.2, 2], ['tocador', 4.1, -0.6, 6], ['banqueta', 3.35, -0.6, 0, 0xff7fa4], ['tarima', -2.0, 1.1], ['tarima', 2.0, 1.1], ['tarima', 3.5, 2.4],
		['tapeteR', 0, 0.7, 0, 0xffc2cf, 0xfff6e6, undefined, 'corazones'], ['sillon', -3.6, 2.6, 1, 0xa57be8], ['monstera', -2.7, 3.0, 0, 0xfff6e6], ['ventana', -1.7, -3.4, 0, undefined, 0xa57be8], ['ventana', 1.7, -3.4, 0, undefined, 0xa57be8], ['banderines', 0, -3.4, 0, undefined, undefined, 2.2], ['lucecitas', -3.4, -3.4, 0, undefined, undefined, 2.25], ['lucecitas', 3.4, -3.4, 0, undefined, undefined, 2.25], ['radio', 0.0, -1.75]
	], 0xffc2cf, 0xfff6e6, 'rayas', 'damero', 0xe9e2f2)
};
const maniqui = (pelo: string, puesto: Aspecto['puesto']): Aspecto => ({ ...ASPECTO, piel: 0xe9e2f2, tinte: 0xcfc4d6, ojos: 0x8f86a0, rubor: 0, pelo, puesto });
const c = (id: string, a?: number, b?: number, d?: string) => { const p = poner(id); return { ...p, a: a ?? p.a, b: b ?? p.b, d: (d ?? p.d) as typeof p.d }; };
/** Los maniquíes de La Percha, cada uno en su tarima. */
export const MANIQUIES: { x: number; z: number; giro: number; aspecto: Aspecto }[] = [
	{ x: -2.0, z: 1.1, giro: 0.35, aspecto: maniqui('mono', { arriba: c('pollera'), zapatos: c('cutarras'), cabeza: c('tembleques'), mano: c('abanico') }) },
	{ x: 2.0, z: 1.1, giro: -0.35, aspecto: maniqui('corto', { arriba: c('chaqueta'), abajo: c('doblado'), zapatos: c('botas'), lentes: c('sol') }) },
	{ x: 3.5, z: 2.4, giro: -0.8, aspecto: maniqui('bob', { arriba: c('sueter', 0xffd98a, 0xff8a5c, 'hojas'), abajo: c('faldaL', 0x35c3b8), zapatos: c('zapatillas', 0xfff6e6), cabeza: c('boina'), espalda: c('mochila') }) }
];
