// A dónde más se puede entrar: locales, casas de vecinos y las casas en venta. Aquí van solo las puertas, que el juego
// necesita desde el principio; lo que hay adentro (`interiores.ts`) llega aparte.
import { VIVIENDAS, type Barrio, type Vivienda } from './casa';
export type Interior = 'cafe' | 'taller' | 'vivero' | 'salon' | 'refugio' | 'carpa' | 'faro' | `piso:${string}` | `muestra:${Vivienda}`;
export interface Entrada { id: Interior; nombre: string; barrio: Barrio; /** Dónde está la puerta. */ x: number; z: number; /** Quién vive o trabaja ahí. */ de: string; /** En qué piso del edificio; 0 es la planta baja; nada si da a la calle. */ piso?: number }
const piso = (de: string, nombre: string, n: number): Entrada => ({ id: `piso:${de}`, nombre: `Casa de ${nombre}`, barrio: 'centro', x: 0, z: 0.85, de, piso: n });
export const ENTRADAS: Entrada[] = [
	{ id: 'cafe', nombre: 'El café', barrio: 'centro', x: -7.15, z: 0.85, de: 'berta' },
	{ id: 'taller', nombre: 'El taller', barrio: 'centro', x: 8.5, z: 0.85, de: 'gael' },
	{ id: 'vivero', nombre: 'El vivero', barrio: 'centro', x: 11.5, z: 12.3, de: 'ofelia' },
	{ id: 'salon', nombre: 'La peluquería', barrio: 'calle', x: -12.95, z: 1.8, de: 'fito' },
	{ id: 'refugio', nombre: 'El refugio', barrio: 'cerro', x: -10.7, z: 0.95, de: 'iris' },
	{ id: 'carpa', nombre: 'Casa de Simón', barrio: 'cerro', x: 5.4, z: -6.6, de: 'simon' },
	{ id: 'faro', nombre: 'El faro', barrio: 'playa', x: 12.6, z: 4.6, de: 'chelo' },
	piso('chelo', 'Don Chelo', 0), piso('coral', 'Coral', 0), piso('tono', 'Toño', 1), piso('berta', 'Berta', 1), piso('maruja', 'Maruja', 2), piso('fito', 'Fito', 2), piso('abril', 'Abril', 3), piso('nube', 'Nube', 3)
];
export const ENTRADA = new Map<string, Entrada>(ENTRADAS.map((e) => [e.id, e]));
/** La vivienda en venta que se está viendo por dentro, si es una. */
export const muestraDe = (l: string): Vivienda | null => { const t = l.startsWith('muestra:') ? l.slice(8) : ''; return t in VIVIENDAS ? (t as Vivienda) : null; };
export const esInterior = (l: string): l is Interior => ENTRADA.has(l) || !!muestraDe(l);
export const nombreDe = (l: Interior): string => ENTRADA.get(l)?.nombre ?? VIVIENDAS[muestraDe(l)!].nombre;
/** Lo que se gana por conocer un sitio por dentro. */
export const PREMIO_CONOCER = 15;
