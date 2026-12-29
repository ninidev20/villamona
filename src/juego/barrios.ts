// Los barrios al aire libre: qué estorba, dónde se sienta uno, qué puertas hay y cómo se pasa de uno a otro.
import { CAJAS, FAROLES, LIMITE, REDONDOS, suelo } from '../motor/barrio';
import { ALTOS2, BANCAS2, CAJAS2, FAROLES2, LIMITE2, REDONDOS2 } from '../motor/centro';
import type { Barrio as Fuera } from '../nucleo/casa';
import type { Lugar } from './juego.svelte';
export type { Fuera };
export interface Puerta { a: Lugar; x: number; z: number; /** Cómo se dice al acercarse. */ texto: string }
export interface Paso { a: Fuera; x: number; z: number; r: number; texto: string; /** Dónde aparece quien llega por aquí, y hacia dónde mira. */ llega: [number, number, number] }
export interface FichaBarrio {
	nombre: string; cajas: number[][]; redondos: number[][]; limite: { x0: number; x1: number; z0: number; z1: number }; suelo: (x: number, z: number) => number;
	faroles: [number, number][]; bancas: [number, number, number][]; /** x0, x1, z0, z1, alto: por ahí no pasa la cámara. */ altos: number[][]; puertas: Puerta[]; pasos: Paso[]; mar: boolean;
	/** Luz de noche frente a cada puerta. */ luces: [number, number][]; /** Pasos en madera, tierra o piedra. */ letrero: [number, number]
}
export const BARRIOS: Record<Fuera, FichaBarrio> = {
	calle: {
		nombre: 'La calle del mar', cajas: CAJAS, redondos: REDONDOS, limite: LIMITE, suelo, faroles: FAROLES, bancas: [[3.4, 8.3, Math.PI], [1.3, 6.25, Math.PI / 2], [-2.2, 6.9, 0]],
		altos: [[-11.6, -5.4, -5, 0.5, 4.2], [-2.9, 2.9, -5, 0.5, 4.2], [5.4, 11.6, -5, 0.5, 4.2]], mar: true, luces: [[-8.5, 1.6], [0, 1.6], [8.5, 1.6]], letrero: [-3.45, 1.5],
		puertas: [{ a: 'ropa', x: -8.5, z: 0.85, texto: 'Entrar a La Percha' }, { a: 'casa', x: 0, z: 0.75, texto: 'Entrar a mi casa' }, { a: 'muebleria', x: 8.5, z: 0.85, texto: 'Entrar a la mueblería' }],
		pasos: [{ a: 'centro', x: 13.7, z: 3.1, r: 1.15, texto: 'Ir al centro', llega: [13.0, 3.1, -Math.PI / 2] }]
	},
	centro: {
		nombre: 'El centro', cajas: CAJAS2, redondos: REDONDOS2, limite: LIMITE2, suelo: () => 0, faroles: FAROLES2, bancas: BANCAS2, altos: ALTOS2, mar: false, luces: [[-9.5, 1.6], [0, 1.6], [9.5, 1.6], [11.5, 13]], letrero: [-3.75, 1.35],
		puertas: [{ a: 'casa', x: 0, z: 0.85, texto: 'Entrar a mi casa' }],
		pasos: [{ a: 'calle', x: -15.9, z: 5.0, r: 1.5, texto: 'Ir a la calle del mar', llega: [-14.7, 5.0, Math.PI / 2] }]
	}
};
export const esFuera = (l: string): l is Fuera => l in BARRIOS;
