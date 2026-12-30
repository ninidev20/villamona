// Los barrios al aire libre: qué estorba, dónde se sienta uno, qué puertas hay y cómo se pasa de uno a otro.
import type { Puesto } from '../nucleo/horarios';
import { CAJAS, FAROLES, LIMITE, REDONDOS, suelo } from '../motor/barrio';
import { ALTOS2, BANCAS2, CAJAS2, FAROLES2, LIMITE2, REDONDOS2 } from '../motor/plano2';
import { ALTOS3, BANCAS3, BOTE3, CAJAS3, FAROLES3, LIMITE3, REDONDOS3, suelo3, TRONCOS } from '../motor/plano3';
import { BANCAS4, CAJAS4, enLote, estorba, FAROLES4, HUELLA, LIMITE4, LOTES4, REDONDOS4 } from '../motor/plano4';
import { ALTOS5, BANCAS5, CAJAS5, FAROLES5, LIMITE5, REDONDOS5, suelo5 } from '../motor/plano5';
import { ALTOS6, BANCAS6, CAJAS6, FAROLES6, LIMITE6, REDONDOS6 } from '../motor/plano6';
import { ENTRADAS } from '../nucleo/adentro';
import type { Barrio as Fuera, Vivienda } from '../nucleo/casa';
import type { Lugar } from './juego.svelte';
export type { Fuera };
export interface Puerta { a: Lugar; x: number; z: number; /** Cómo se dice al acercarse. */ texto: string }
export interface Paso { a: Fuera; x: number; z: number; r: number; texto: string; /** Dónde aparece quien llega por aquí, y hacia dónde mira. */ llega: [number, number, number] }
export interface Solar { tipos: Vivienda[]; x: number; y: number; z: number; puerta: [number, number] }
export interface FichaBarrio {
	nombre: string; cajas: number[][]; redondos: number[][]; limite: { x0: number; x1: number; z0: number; z1: number }; suelo: (x: number, z: number) => number;
	faroles: [number, number][]; bancas: [number, number, number][]; /** x0, x1, z0, z1, alto: por ahí no pasa la cámara. */ altos: number[][]; puertas: Puerta[]; pasos: Paso[]; mar: boolean;
	/** Luz de noche frente a cada puerta. */ luces: [number, number][]; /** Dónde se levantan las viviendas de aquí, y su puerta. */ solares: Solar[]; /** Pasos en madera, tierra o piedra. */ letrero: [number, number]
}
const BANCAS: [number, number, number][] = [[3.4, 8.3, Math.PI], [1.3, 6.25, Math.PI / 2], [-2.2, 6.9, 0]];
/** Las bancas y los troncos también estorban: nadie los atraviesa. */
const deBanca = (l: [number, number, number][]) => l.map(([x, z, g]) => (Math.abs(Math.sin(g)) > 0.7 ? [x - 0.2, z - 0.7, x + 0.2, z + 0.7] : [x - 0.7, z - 0.2, x + 0.7, z + 0.2]));
const deTronco = (l: [number, number, number][]) => l.flatMap(([x, z, g]) => [-0.42, 0, 0.42].map((k) => [x + Math.cos(g) * k, z - Math.sin(g) * k, 0.17]));
/** Las puertas que dan a la calle, con lo que dicen al acercarse. */
const puertas = (b: Fuera, dice: Record<string, string>): Puerta[] => ENTRADAS.filter((e) => e.barrio === b && !e.piso).map((e) => ({ a: e.id, x: e.x, z: e.z, texto: dice[e.id] ?? `Entrar a ${e.nombre}` }));
export const BARRIOS: Record<Fuera, FichaBarrio> = {
	calle: {
		nombre: 'La calle del mar', cajas: [...CAJAS, ...deBanca(BANCAS)], redondos: REDONDOS, limite: LIMITE, suelo, faroles: FAROLES, bancas: BANCAS,
		altos: [[-11.6, -5.4, -5, 0.5, 4.2], [-2.9, 2.9, -5, 0.5, 4.2], [5.4, 11.6, -5, 0.5, 4.2]], mar: true, luces: [[-8.5, 1.6], [0, 1.6], [8.5, 1.6]], letrero: [-3.45, 1.5], solares: [{ tipos: ['mar', 'patio', 'altos'], x: 0, y: 0, z: 0, puerta: [0, 0.75] }],
		puertas: [...puertas('calle', { salon: 'Entrar a la peluquería' }), { a: 'ropa', x: -8.5, z: 0.85, texto: 'Entrar a La Percha' }, { a: 'muebleria', x: 8.5, z: 0.85, texto: 'Entrar a la mueblería' }],
		pasos: [{ a: 'centro', x: 13.7, z: 3.1, r: 1.15, texto: 'Ir al centro', llega: [13.0, 3.1, -Math.PI / 2] }, { a: 'playa', x: 13.3, z: 11.9, r: 1.2, texto: 'Ir a la playa', llega: [12.4, 11.7, -Math.PI / 2] }, { a: 'granja', x: -13.4, z: 9.3, r: 1.2, texto: 'Ir a la granja', llega: [-11.6, 9.4, Math.PI / 2] }]
	},
	centro: {
		nombre: 'El centro', cajas: [...CAJAS2, ...deBanca(BANCAS2)], redondos: REDONDOS2, limite: LIMITE2, suelo: () => 0, faroles: FAROLES2, bancas: BANCAS2, altos: ALTOS2, mar: false, luces: [[-9.5, 1.6], [0, 1.6], [9.5, 1.6], [11.5, 13]], letrero: [-3.75, 1.35], solares: [{ tipos: ['apto'], x: 0, y: 0, z: 0, puerta: [0, 0.85] }],
		puertas: puertas('centro', { cafe: 'Entrar al café', taller: 'Entrar al taller', vivero: 'Entrar al vivero' }),
		pasos: [{ a: 'calle', x: -15.9, z: 5.0, r: 1.5, texto: 'Ir a la calle del mar', llega: [-14.7, 5.0, Math.PI / 2] }, { a: 'cerro', x: 15.4, z: 5.0, r: 1.4, texto: 'Ir al cerro', llega: [14.4, 5.0, -Math.PI / 2] }]
	},
	cerro: {
		nombre: 'El cerro', cajas: [...CAJAS3, ...deBanca(BANCAS3)], redondos: [...REDONDOS3, ...deTronco(TRONCOS)], limite: LIMITE3, suelo: suelo3, faroles: FAROLES3, bancas: BANCAS3, altos: ALTOS3, mar: true, luces: [[-10.7, 1.4], [0, 1.6], [-10.8, 10.8], [-2.3, 18.9]], letrero: [3.35, 1.6],
		solares: [{ tipos: ['cabana'], x: 0, y: 0, z: 0, puerta: [0, 1.1] }, { tipos: ['bote'], x: BOTE3.x, y: BOTE3.y, z: BOTE3.z, puerta: [-2.35, 18.45] }],
		puertas: puertas('cerro', { refugio: 'Entrar al refugio', carpa: 'Entrar a la carpa' }), pasos: [{ a: 'centro', x: -15.7, z: 5.4, r: 1.4, texto: 'Ir al centro', llega: [-14.4, 5.4, Math.PI / 2] }]
	},
	playa: {
		nombre: 'La playa', cajas: [...CAJAS5, ...deBanca(BANCAS5)], redondos: REDONDOS5, limite: LIMITE5, suelo: suelo5, faroles: FAROLES5, bancas: BANCAS5, altos: ALTOS5, mar: true, luces: [[-9.6, 8.4], [12.6, 4.6]], letrero: [0, -99], solares: [],
		puertas: puertas('playa', { faro: 'Entrar al faro' }), pasos: [{ a: 'calle', x: -15.8, z: 8.6, r: 1.25, texto: 'Ir a la calle del mar', llega: [-14.0, 7.3, 2.2] }]
	},
	granja: {
		nombre: 'La granja', cajas: [...CAJAS6, ...deBanca(BANCAS6)], redondos: REDONDOS6, limite: LIMITE6, suelo: () => 0, faroles: FAROLES6, bancas: BANCAS6, altos: ALTOS6, mar: false, luces: [[0, -3.4], [10.9, 6.2]], letrero: [0, -99], solares: [], puertas: [],
		pasos: [{ a: 'calle', x: 15.4, z: 7.5, r: 1.3, texto: 'Ir a la calle del mar', llega: [13.9, 7.5, -Math.PI / 2] }]
	},
	// Lo que depende de quién esté lo llena `poblar`.
	pueblito: {
		nombre: 'El pueblito', cajas: [], redondos: REDONDOS4, limite: LIMITE4, suelo: () => 0, faroles: FAROLES4, bancas: BANCAS4, altos: [], mar: false, luces: [], letrero: [0, -99], solares: [], puertas: [],
		pasos: [{ a: 'calle', x: 0, z: 22.4, r: 1.3, texto: 'Ir a la calle del mar', llega: [0, 20.6, Math.PI] }]
	}
};
/** Pone en el plano del pueblito las viviendas que hay ahora: qué estorba, qué tapa la cámara y dónde se alumbra. */
export function poblar(casas: ({ tipo: Vivienda; arriba?: unknown } | null)[]) {
	const p = BARRIOS.pueblito; p.cajas = [...CAJAS4, ...deBanca(BANCAS4)]; p.altos = []; p.luces = [];
	casas.forEach((c, k) => { const t = c?.tipo, l = estorba(k, t ?? 'mar'); p.cajas.push(l[0]); if (!t) return; p.cajas.push(...l.slice(1)); p.altos.push([l[0][0], l[0][2], l[0][1], l[0][3], c.arriba ? Math.max(6.4, HUELLA[t][3]) : HUELLA[t][3]]); p.luces.push(enLote(k, 0, 1.6)); });
}
poblar(LOTES4.map(() => null));
/** El camino al pueblito sale de la calle, y solo existe mientras haya un grupo. */
export const AL_PUEBLITO: Paso = { a: 'pueblito', x: -13.2, z: 4.2, r: 1.05, texto: 'Ir al pueblito', llega: [-12.3, 5.2, 0] };
/** Los sitios que salen en el mapa: a dónde se puede ir de un toque. Las viviendas y los vecinos se agregan solos. */
export const SITIOS_MAPA: Record<Fuera, { id: string; nombre: string; icono: string; x: number; z: number }[]> = {
	calle: [{ id: 'ropa', nombre: 'La Percha', icono: 'percha', x: -8.5, z: 1.7 }, { id: 'muebleria', nombre: 'Mueblería', icono: 'caja', x: 8.5, z: 1.7 }, { id: 'salon', nombre: 'Peluquería', icono: 'brocha', x: -12.95, z: 1.8 }, { id: 'muelle', nombre: 'Muelle', icono: 'gota', x: -9.1, z: 17 }],
	centro: [{ id: 'cafe', nombre: 'Cafetería', icono: 'corazon', x: -6.6, z: 1.2 }, { id: 'edificio', nombre: 'Edificio', icono: 'casa', x: 0, z: 1.9 }, { id: 'taller', nombre: 'Taller', icono: 'rueda', x: 8.5, z: 1.9 }, { id: 'vivero', nombre: 'Vivero', icono: 'sol', x: 11.5, z: 12.9 }, { id: 'laguna', nombre: 'Laguna', icono: 'gota', x: 3.2, z: 15 }],
	playa: [{ id: 'faro', nombre: 'Faro', icono: 'estrella', x: 12.6, z: 5.0 }, { id: 'pipas', nombre: 'Pipas', icono: 'corazon', x: -9.6, z: 8.6 }, { id: 'torre', nombre: 'Torre', icono: 'camara', x: 3.2, z: 9.8 }, { id: 'agua', nombre: 'El agua', icono: 'gota', x: -3.6, z: 0.6 }],
	granja: [{ id: 'camas', nombre: 'La siembra', icono: 'sol', x: 0, z: 6.0 }, { id: 'puesto', nombre: 'El puesto', icono: 'moneda', x: 10.9, z: 6.4 }, { id: 'gallinero', nombre: 'Gallinero', icono: 'huella', x: -7.6, z: -0.6 }],
	pueblito: [{ id: 'arbol', nombre: 'El árbol', icono: 'estrella', x: 0, z: 14.6 }, { id: 'mesa', nombre: 'La mesa', icono: 'corazon', x: -8.2, z: 16.6 }],
	cerro: [{ id: 'refugio', nombre: 'Refugio', icono: 'huella', x: -10.7, z: 1.6 }, { id: 'mirador', nombre: 'Mirador', icono: 'estrella', x: 6.6, z: -3.4 }, { id: 'lanchas', nombre: 'Lanchas', icono: 'gota', x: -6, z: 16.6 }]
};
/** Dónde está una vivienda en su barrio; si no es de ahí, el primer solar. */
export const solarDe = (b: Fuera, t: Vivienda): Solar => BARRIOS[b === 'pueblito' ? 'calle' : b].solares.find((s) => s.tipos.includes(t)) ?? BARRIOS[b === 'pueblito' || b === 'playa' || b === 'granja' ? 'calle' : b].solares[0];
export const esFuera = (l: string): l is Fuera => l in BARRIOS;
/** A qué altura va un vecino en su puesto: el piso de ahí, y el asiento si está sentado. */
export const alturaDePuesto = (p: Puesto) => (esFuera(p.lugar) ? BARRIOS[p.lugar].suelo(p.x, p.z) : 0) + (p.y ?? 0);
