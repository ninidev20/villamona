// El plano del cerro: niveles, estorbos, bancas y muelle. Va aparte del molde, igual que el del centro.
/** El segundo nivel: de dónde a dónde va y qué tan alto queda. */
export const ALTO3 = { x0: 3.6, x1: 15.6, z0: -9.6, z1: -1.6, y: 2.1 };
export const ESCALERA = { x0: 8.2, x1: 10, z0: -1.6, z1: 2.5 };
export const MUELLE3 = { x0: -6.8, x1: -5.3, z0: 12.2, z1: 20 };
/** El brazo del muelle que pasa por delante del bote de vivir. */
export const BRAZO3 = { x0: -5.4, x1: 0.6, z0: 18.5, z1: 20 };
export const BOTE3 = { x: -1.9, y: -0.36, z: 18.2 };
export const TELESCOPIO = { x: 6.0, z: -2.5 };
export const FOGATA = { x: 6.4, z: -5.9 };
export const FAROLES3: [number, number][] = [[-3.4, 3.1], [6.9, 4.0], [-7.6, 11.4], [3.6, 11.2]];
export const CAJAS3: number[][] = [
	[-14.0, -9.6, -7.4, 0.55], [-7.4, -3, -2.8, 1.75], [-2.8, -9.6, 3.6, 1.35], [-16.6, -9.6, -14, 0.8],
	// El borde del segundo nivel, y los lados de la escalera.
	[3.4, -9.6, 3.8, -1.4], [3.6, -1.95, 8.2, -1.3], [10, -1.95, 15.6, -1.3], [7.95, -1.7, 8.2, 2.5], [10, -1.7, 10.25, 2.5],
	// La quebrada, la orilla de piedra y el agua.
	[12.0, -9.6, 14.2, 13.2], [14.2, -1.6, 16.6, 13.4], [-16.6, 13, -6.75, 21], [-5.35, 13, 16.6, 18.55], [0.55, 18, 16.6, 21],
	// El campamento, la mesa de la radio.
	[4.2, -9.4, 7.0, -7.0], [-12.2, 9.4, -9.4, 10.5]
];
export const REDONDOS3: number[][] = [[FOGATA.x, FOGATA.z, 0.5], [TELESCOPIO.x, TELESCOPIO.z, 0.32], ...FAROLES3.map(([x, z]) => [x, z, 0.12]), [-14.6, 3.0, 0.3], [5.4, 9.4, 0.35], [-1.6, 9.6, 0.35], [-13.6, 11.9, 0.35], [10.9, 8.6, 0.35], [10.6, -8.2, 0.8], [3.35, 1.6, 0.14], [-7.0, 2.5, 0.2],
	// Las patas del arco, los pinos bajitos y los arbustos.
	[-14.7, 3.0, 0.72], [-15.6, 3.5, 0.3], [-15.6, 7.3, 0.25], [-14.9, 8.4, 0.5], [-9.0, 9.7, 0.15], [-6.5, -5.0, 0.88], [-4.2, -6.5, 1.15], [14.9, -8.4, 0.7], [15.0, -4.4, 0.75], [2.6, 12.2, 0.42], [8.6, 11.7, 0.6], [6.2, 0.1, 0.6], [11.3, 0.4, 0.48], [11.2, 5.2, 0.42], [-3.2, 3.6, 0.42], [-3.2, 12.2, 0.42]];
export const LIMITE3 = { x0: -16.4, x1: 15.6, z0: -9.5, z1: 20 };
export const BANCAS3: [number, number, number][] = [[4.7, -2.75, 0], [0.2, 11.6, 0], [-13.0, 4.0, Math.PI], [9.4, 5.9, Math.PI]];
/** Troncos alrededor de la fogata: también son para sentarse. */
export const TRONCOS: [number, number, number][] = [[7.7, -5.4, -Math.PI / 2 - 0.4], [5.0, -5.3, Math.PI / 2 + 0.4]];
export const ALTOS3: number[][] = [[-14, -7.4, -5, 0.4, 4.2], [-2.8, 2.8, -5, 0.4, 4.6], [3.4, 15.8, -9.8, -1.5, 2.0], [-4.1, 0.4, 14.2, 18.3, 2.7]];
/** Altura del piso: la escalera sube de a poquito y el muelle va derecho. */
export function suelo3(x: number, z: number): number {
	const a = ALTO3, e = ESCALERA; if (x > a.x0 && z < a.z1 && z > a.z0 - 1) return a.y; if (x > e.x0 - 0.1 && x < e.x1 + 0.1 && z >= e.z0 && z < e.z1) return (a.y * (e.z1 - z)) / (e.z1 - e.z0);
	return (z > 12.45 && x > MUELLE3.x0 - 0.1 && x < MUELLE3.x1 + 0.1) || (z > BRAZO3.z0 - 0.1 && x > MUELLE3.x0 - 0.1 && x < BRAZO3.x1 + 0.1) ? 0.12 : 0;
}
