// Cuánto llevas de todo lo que hay: para el diario.
import { ENTRADAS } from './adentro';
import { CONCHAS } from './orilla';
import { corazones, reunidas } from './amistad';
import { FIESTAS } from './calendario';
import { TIPOS } from './casa';
import { HISTORIAS } from './historias';
import { COLECCIONES } from './muebles';
import { OFICIOS } from './oficios/comun';
import { PECES } from './oficios/pesca';
import type { Partida } from './partida';
import { PRENDAS } from './ropa';
import { VEHICULOS } from './vehiculos';
import { ENCARGOS, VECINOS } from './vecinos';
export interface Logro { nombre: string; lleva: number; de: number }
export function logros(p: Partida): Logro[] {
	const pagas = PRENDAS.filter((q) => !q.gratis);
	return [
		{ nombre: 'Capítulos de historias', lleva: p.historias.length, de: HISTORIAS.length },
		{ nombre: 'Corazones de amistad', lleva: VECINOS.reduce((n, v) => n + corazones(p.amistad[v.id] ?? 0), 0), de: VECINOS.length * 3 },
		{ nombre: 'Encargos distintos', lleva: new Set(p.hechos).size, de: ENCARGOS.length },
		{ nombre: 'Muebles de colección', lleva: COLECCIONES.reduce((n, c) => n + reunidas(p, c.id), 0), de: COLECCIONES.length * 8 },
		{ nombre: 'Prendas en tu ropero', lleva: pagas.filter((q) => p.ropa.includes(q.id)).length, de: pagas.length },
		{ nombre: 'Estrellas trabajando', lleva: Math.min(OFICIOS.length * 25, OFICIOS.reduce((n, o) => n + Math.min(25, p.trabajos[o.id].estrellas), 0)), de: OFICIOS.length * 25 },
		{ nombre: 'Cosas sacadas del mar', lleva: Object.keys(p.peces).length, de: PECES.length },
		{ nombre: 'Sitios que conoces por dentro', lleva: Object.keys(p.conoce).length, de: ENTRADAS.length }, { nombre: 'Conchas de la playa', lleva: Object.keys(p.orilla.conchas).length, de: CONCHAS.length }, { nombre: 'Casas', lleva: 1 + p.otras.length, de: TIPOS.length }, { nombre: 'Vehículos', lleva: Object.keys(p.garaje).length, de: VEHICULOS.length },
		{ nombre: 'Fiestas bailadas', lleva: FIESTAS.filter((f) => p.fiestas[f.id]).length, de: FIESTAS.length }
	];
}
/** De 0 a 100: cada cosa pesa igual. */
export const total = (l: Logro[]) => Math.floor((l.reduce((n, q) => n + Math.min(1, q.lleva / q.de), 0) / l.length) * 100);
