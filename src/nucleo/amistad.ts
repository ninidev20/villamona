// La amistad con los vecinos: puntos que nunca bajan, tres corazones, y las colecciones que abren.
import { COLECCIONES, MUEBLES, type Coleccion, type Mueble } from './muebles';
import { nuevoObjeto } from './casa';
import type { Partida } from './partida';

/** Puntos para cada corazón. Un encargo da 10: el primero sale con dos, el último con unos diez. */
export const CORAZONES = [20, 55, 100];
export const PUNTOS = { encargo: 10, estrella: 2, visita: 2, pedido: 2 };
export const corazones = (puntos: number) => CORAZONES.filter((q) => puntos >= q).length;
/** Cuánto lleva hacia el corazón que sigue, de 0 a 1. Lleno si ya están los tres. */
export const hacia = (puntos: number) => { const k = corazones(puntos); if (k === CORAZONES.length) return 1; const a = k ? CORAZONES[k - 1] : 0; return (puntos - a) / (CORAZONES[k] - a); };
/** Suma puntos y devuelve el corazón nuevo, si salió uno. */
export function acercarse(p: Partida, id: string, n: number): number { const a = p.amistad[id] ?? 0, b = Math.min(999, a + n); p.amistad[id] = b; return corazones(b) > corazones(a) ? corazones(b) : 0; }

export const piezasDe = (c: Coleccion) => MUEBLES.filter((m) => m.col === c);
/** Si ya se puede comprar: lo básico siempre, lo de colección con los corazones que pide. */
export const abierto = (p: Partida, m: Mueble) => !m.col || corazones(p.amistad[COLECCIONES.find((q) => q.id === m.col)!.de] ?? 0) >= m.pide!;
/** Piezas de una colección que alguna vez fueron suyas. */
export const reunidas = (p: Partida, c: Coleccion) => piezasDe(c).filter((m) => p.tuvo.includes(m.id)).length;
/** Apunta una pieza y, si completa su colección, entrega el trofeo. Devuelve la colección completada. */
export function apuntar(p: Partida, m: Mueble): (typeof COLECCIONES)[number] | null {
	if (!m.col) return null;
	if (!p.tuvo.includes(m.id)) p.tuvo.push(m.id);
	const c = COLECCIONES.find((q) => q.id === m.col)!;
	if (p.trofeos.includes(c.id) || reunidas(p, c.id) < piezasDe(c.id).length) return null;
	p.trofeos.push(c.id); p.casa.almacen.unshift({ ...nuevoObjeto(p.casa, 'trofeo'), a: c.trofeo });
	return c;
}
