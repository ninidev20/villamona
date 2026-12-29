// El plano del pueblito: ocho lotes en U alrededor de una plaza. Las casas las pone el grupo que esté conectado.
import type { Vivienda } from '../nucleo/casa';
/** x, z y hacia dónde mira el frente de cada lote. El 0 es de quien abrió el pueblito. */
export const LOTES4: [number, number, number][] = [[-4.3, 0, 0], [4.3, 0, 0], [-13, 0, 0], [13, 0, 0], [-20.4, 9.6, Math.PI / 2], [20.4, 9.6, -Math.PI / 2], [-20.4, 18.2, Math.PI / 2], [20.4, 18.2, -Math.PI / 2]];
/** Qué ocupa cada vivienda desde su frente: medio ancho, fondo, cuánto sale el portal, y su alto. */
export const HUELLA: Record<Vivienda, [medio: number, fondo: number, sale: number, alto: number]> = { mar: [3, 5, 1.35, 4.2], patio: [3, 5, 1.35, 4.2], altos: [3, 5, 1.35, 6.4], apto: [3.4, 5, 0.55, 9.6], cabana: [2.8, 5, 1.1, 4.6], bote: [2.6, 4.2, 0.1, 2.9] };
export const ARBOL4 = { x: 0, z: 11.4 };
export const MESA4 = { x: -8.2, z: 15.2 };
export const FAROLES4: [number, number][] = [[-8.7, 3.9], [8.7, 3.9], [-15.2, 13.9], [15.2, 13.9], [-4.6, 19.6], [4.6, 19.6]];
export const LIMITE4 = { x0: -20.3, x1: 20.3, z0: 0.2, z1: 23.2 };
export const BANCAS4: [number, number, number][] = [[0, 9.35, Math.PI], [0, 13.45, 0], [-2.05, 11.4, -Math.PI / 2], [2.05, 11.4, Math.PI / 2], [8.2, 17.0, 0]];
export const CAJAS4: number[][] = [[MESA4.x - 1.05, MESA4.z - 0.85, MESA4.x + 1.05, MESA4.z + 0.85]];
export const REDONDOS4: number[][] = [[ARBOL4.x, ARBOL4.z, 1.0], ...FAROLES4.map(([x, z]) => [x, z, 0.12]), [-1.9, 22.6, 0.2], [1.9, 22.6, 0.2], [8.2, 13.6, 1.05], [-13.2, 21.8, 0.35], [13.2, 21.8, 0.35], [-8.65, -0.1, 0.5], [8.65, -0.1, 0.5]];
/** Pasa un punto de la casa (de frente a +Z) a donde quedó en su lote. */
export const enLote = (k: number, x: number, z: number): [number, number] => { const [a, b, g] = LOTES4[k], c = Math.round(Math.cos(g)), s = Math.round(Math.sin(g)); return [a + x * c + z * s, b - x * s + z * c]; };
/** Lo que estorba una vivienda en su lote: el cuerpo, y el portal con hueco para la puerta. */
export function estorba(k: number, t: Vivienda): number[][] {
	const [m, f, p] = HUELLA[t], caja = (x0: number, z0: number, x1: number, z1: number) => { const a = enLote(k, x0, z0), b = enLote(k, x1, z1); return [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[0], b[0]), Math.max(a[1], b[1])]; };
	return [caja(-m, -f, m, Math.min(p, 0.35)), ...(p > 1 ? [caja(-m, 0.2, -0.75, p), caja(0.75, 0.2, m, p)] : [])];
}
