// Lo que todo trabajo le da al juego: un paso, controles y, si quiere, cámara o escena propia.
import type { Escena, Figura, Luz } from '../../motor/pintor';
import type { Oficio } from '../../nucleo/oficios/comun';
import type { Juego } from '../juego.svelte';

export interface Camara { mira: [number, number, number]; giro: number; alza: number; lejos: number; corre: [number, number]; fov?: number }
export type Mancha = (x: number, y: number, z: number, w: number, d: number, g: number, a: number) => void;
export abstract class Base {
	abstract readonly id: Oficio;
	/** Lo cierra el propio trabajo cuando se acaba el turno. */
	acabo = $state(false);
	t = 0;
	constructor(readonly j: Juego, readonly nivel: number, readonly r: () => number = Math.random) {}
	abstract paso(dt: number): void;
	/** De 0 a 1. */
	abstract get puntaje(): number;
	/** Dos o tres renglones para el final. */
	abstract get cuenta(): string[];
	/** Con cámara se dibuja el barrio; sin ella hace falta escena(). */
	camara?(horizontal: boolean): Camara;
	/** Si quien juega se ve en su sitio de siempre. */
	conmigo = false;
	/** Si quien da el trabajo sigue en la calle a la vista. */
	conVecino = false;
	figuras?(l: Figura[], luces: Luz[], mancha: Mancha): void;
	escena?(dt: number, horizontal: boolean): Escena;
	tecla?(c: string, abajo: boolean): void;
	baja?(x: number, y: number): void; mueve?(x: number, y: number): void; sube?(x: number, y: number): void;
	irse() {}
}
