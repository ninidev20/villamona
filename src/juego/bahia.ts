// La bahía: por dónde pasa la lancha, dónde se amarra y la vuelta de las boyas.
import type { Barrio } from '../nucleo/casa';
export interface Agua { /** Dónde se para uno en el muelle para subirse. */ sube: [number, number]; /** Dónde queda amarrada, y hacia dónde mira. */ amarra: [number, number, number]; /** La boya grande que lleva al otro muelle. */ cruza: { x: number; z: number; a: Barrio; texto: string }; cajas: number[][]; redondos: number[][]; z0: number }
export const ANCHO_BAHIA = 25, FONDO_BAHIA = 38, NIVEL = -0.6;
export const AGUAS: Partial<Record<Barrio, Agua>> = {
	calle: { sube: [-9.1, 18.3], amarra: [-7.2, 18.2, 0.1], cruza: { x: 21, z: 27, a: 'cerro', texto: 'Navegar al cerro' }, cajas: [[-10.2, 12, -8.0, 19.6]], redondos: [[-12.2, 16.4, 1.5]], z0: 16.2 },
	cerro: { sube: [-6.3, 17.0], amarra: [-8.1, 17.2, 0], cruza: { x: -21, z: 27, a: 'calle', texto: 'Navegar a la calle del mar' }, cajas: [[-7.1, 12, -5.0, 20.4], [-5.4, 13, 1.2, 20.6]], redondos: [[12, 31, 2.7]], z0: 14.9 }
};
/** Las ocho boyas de la vuelta, alrededor de la islita. */
export const BOYAS: [number, number][] = [[-10, 24], [-3, 27.5], [4, 25], [9, 26.4], [17, 28.4], [18, 34], [9.6, 35.4], [0, 34]];
export const navegable = (b: Barrio, x: number, z: number, r = 0.55): boolean => {
	const A = AGUAS[b]; if (!A || x < -ANCHO_BAHIA + r || x > ANCHO_BAHIA - r || z < A.z0 + r || z > FONDO_BAHIA - r) return false;
	return !A.cajas.some(([a, c, d, e]) => x > a - r && x < d + r && z > c - r && z < e + r) && !A.redondos.some(([a, c, q]) => Math.hypot(x - a, z - c) < q + r);
};
