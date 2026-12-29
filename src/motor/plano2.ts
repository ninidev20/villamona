// El plano del centro: dónde está cada cosa. Va aparte del molde para que el juego lo sepa desde el principio.
export const CAFE = { x: -9.5, z: 0 };
/** Las mesas de la terraza: x, z. */
export const MESAS: [number, number][] = [[-11.9, 2.1], [-10.3, 2.65], [-8.7, 2.65], [-7.1, 2.1]];
export const LAGUNA = { x: 3.2, z: 12.4, r: 2.1 };
export const FAROLES2: [number, number][] = [[-4.6, 2.95], [4.6, 2.95], [-6.3, 11.4], [6.6, 12.2]];
export const CAJAS2: number[][] = [[-12.8, -5, -6.2, 0.62], [-3.4, -5, 3.4, 0.55], [6.4, -5, 12.6, 0.55], [-15.2, 9.2, -13.0, 10.9], [-12.4, 9.2, -10.2, 10.9], [-9.6, 9.2, -7.4, 10.9], [8.9, 8.9, 14.1, 12.05], [12.7, 0.55, 14.4, 1.7]];
export const REDONDOS2: number[][] = [...MESAS.map(([x, z]) => [x, z, 0.42]), [LAGUNA.x, LAGUNA.z, LAGUNA.r + 0.12], [-2.6, 12.6, 1.5], ...FAROLES2.map(([x, z]) => [x, z, 0.12]), [-5.4, 9.2, 0.3], [6.2, 9.4, 0.3], [-0.2, 15.6, 0.3], [-14.4, 14.6, 0.3], [14.2, 14.6, 0.3], [4.9, 1.7, 0.42], [-4.9, 1.7, 0.42], [14.9, 3.0, 0.12], [-3.75, 1.35, 0.14], [-14.9, 1.6, 0.6],
	// Las patas de los arcos, las sillas del café y los arbustos.
	[-16.1, 3.1, 0.2], [-16.1, 6.9, 0.2], [15.7, 3.1, 0.2], [15.7, 6.9, 0.2], [-11.9, 1.4, 0.16], [-10.3, 2.0, 0.16], [-8.7, 2.0, 0.16], [-7.1, 1.4, 0.16], [-12.6, 11.4, 0.2], [-6.6, 8.5, 0.42], [-6.0, 16.1, 0.42], [-1.5, 8.5, 0.34], [1.5, 8.5, 0.34], [6.9, 8.4, 0.48], [7.4, 16.1, 0.42], [15.2, 11.6, 0.6]];
export const LIMITE2 = { x0: -16.4, x1: 16, z0: 0.2, z1: 16.6 };
export const BANCAS2: [number, number, number][] = [[-5.1, 13.4, Math.PI / 2], [0.2, 10.0, 0], [3.2, 15.4, Math.PI], [7.2, 14.4, -Math.PI / 2]];
/** Lo alto que no deja pasar la cámara: x0, x1, z0, z1, alto. */
export const ALTOS2: number[][] = [[-12.9, -6.1, -5, 0.5, 5.4], [-3.5, 3.5, -5, 0.5, 9.6], [6.3, 12.7, -5, 0.5, 3.9], [8.8, 14.2, 8.8, 11.8, 2.6], [-15.3, -7.3, 9.0, 11.0, 2.3]];
