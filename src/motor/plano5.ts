// El plano de la playa. El mar queda al fondo, del lado de −Z, para que se vea al llegar.
/** Dónde toca el agua la arena, qué tan hondo se llega y hasta dónde se puede nadar. */
export const ORILLA = { z: 1.0, nivel: -0.75, hondo: -1.36, fin: -8 };
export const FARO5 = { x: 12.6, z: 2.6 };
export const KIOSKO5 = { x: -9.6, z: 7.4 };
/** La torre del salvavidas: la tarima y su rampa. */
export const TORRE5 = { x0: 2.6, x1: 4.8, z0: 4.2, z1: 6.2, y: 1.35, rampa: 9.4 };
/** Tumbonas para acostarse al sol, con su sombrilla. */
export const TUMBONAS5: [number, number, number][] = [[-4.6, 5.0, 0], [-3.2, 5.0, 0], [6.9, 5.6, 0], [8.3, 5.6, 0]];
export const SOMBRILLAS5: [number, number, number][] = [[-3.9, 4.2, 0xef3f6b], [7.6, 4.8, 0x35c3b8]];
/** El flotador en forma de dona, dentro del agua. */
export const DONA5 = { x: -5.4, z: -3.4 };
/** Donde se levanta el castillo de arena. */
export const CASTILLO5 = { x: -0.6, z: 3.4 };
/** La hamaca entre dos palmas. */
export const HAMACA5 = { x: -13.6, z: 9.2 };
export const FAROLES5: [number, number][] = [[-6.2, 10.2], [0.4, 10.2], [7.2, 10.2], [13.2, 10.2]];
export const BANCAS5: [number, number, number][] = [[-2.9, 12.6, Math.PI], [3.9, 12.6, Math.PI], [10.3, 12.6, Math.PI]];
export const PALMAS5: [number, number, number, number][] = [[-14.9, 9.2, 3.3, 5.3], [-12.3, 9.2, 3.2, 1.2], [-15.2, 4.4, 3.8, 1.0], [9.8, 8.6, 3.4, 3.0], [0.6, 8.6, 3.5, 5.6], [15.6, 8.0, 3.7, 4.4], [-6.8, 13.4, 3.4, 0.7], [7.0, 13.6, 3.6, 5.8]];
/** Un banquito de rocas que sale del agua, para sentarse a mirar. */
export const ROCAS5: [number, number, number][] = [[10.6, 0.4, 0.7], [11.6, -0.8, 0.85], [13.0, -1.0, 1.0], [14.6, -0.2, 1.0], [15.8, 1.4, 1.1], [-14.8, 0.2, 0.9], [-15.9, 1.6, 1.0]];
export const LIMITE5 = { x0: -16.6, x1: 16.6, z0: ORILLA.fin, z1: 14 };
export const CAJAS5: number[][] = [
	[KIOSKO5.x - 1.75, KIOSKO5.z - 1.5, KIOSKO5.x + 1.75, KIOSKO5.z + 0.55],
	// Los lados de la torre, y su frente.
	[TORRE5.x0 - 0.12, TORRE5.z0 - 0.12, TORRE5.x1 + 0.12, TORRE5.z0 + 0.06], [TORRE5.x0 - 0.12, TORRE5.z0, TORRE5.x0 + 0.06, TORRE5.rampa], [TORRE5.x1 - 0.06, TORRE5.z0, TORRE5.x1 + 0.12, TORRE5.z1], [TORRE5.x0 + 1.15, TORRE5.z1, TORRE5.x0 + 1.3, TORRE5.rampa], [TORRE5.x0 + 1.15, TORRE5.z1 - 0.06, TORRE5.x1 + 0.12, TORRE5.z1 + 0.12],
	...TUMBONAS5.map(([x, z]) => [x - 0.32, z - 0.72, x + 0.32, z + 0.72]), [HAMACA5.x - 1.0, HAMACA5.z - 0.3, HAMACA5.x + 1.0, HAMACA5.z + 0.3]
];
export const REDONDOS5: number[][] = [[FARO5.x, FARO5.z, 1.42], ...Array.from({ length: 11 }, (_, k) => [FARO5.x + Math.cos(k * 0.571) * 1.45, FARO5.z + Math.sin(k * 0.571) * 1.45 - (Math.sin(k * 0.571) > 0.8 ? 0.5 : 0), 0.5 + (k % 3) * 0.12]), ...ROCAS5.map(([x, z, r]) => [x, z, r * 1.15]), ...ROCAS5.filter((_, k) => k % 2).map(([x, z, r]) => [x + r * 0.8, z + r * 0.5, r * 0.6]), ...[-0.85, 0, 0.85].map((x) => [KIOSKO5.x + x, KIOSKO5.z + 1.05, 0.2]), ...FAROLES5.map(([x, z]) => [x, z, 0.12]), ...PALMAS5.map(([x, z]) => [x, z, 0.22]), ...SOMBRILLAS5.map(([x, z]) => [x, z, 0.1]), [-15.9, 7.4, 0.14], [-16.0, 12.9, 0.5], [15.9, 12.9, 0.55], [2.0, 13.4, 0.45], [CASTILLO5.x, CASTILLO5.z, 0.5]];
export const ALTOS5: number[][] = [[KIOSKO5.x - 1.9, KIOSKO5.x + 1.9, KIOSKO5.z - 1.6, KIOSKO5.z + 0.9, 3.1], [FARO5.x - 1.3, FARO5.x + 1.3, FARO5.z - 1.3, FARO5.z + 1.3, 7]];
const pendiente = (z: number) => (z > 6 ? 0 : -(6 - z) * 0.15);
/** Altura del piso: la rampa y la tarima de la torre, la arena que baja y el fondo donde ya se nada. */
export function suelo5(x: number, z: number): number {
	const t = TORRE5; if (x > t.x0 && x < t.x1 && z > t.z0 - 0.1 && z <= t.z1) return t.y; if (x > t.x0 && x < t.x0 + 1.2 && z > t.z1 && z < t.rampa) return Math.max(0, (t.y * (t.rampa - z)) / (t.rampa - t.z1));
	return Math.max(ORILLA.hondo, pendiente(z));
}
/** Qué tan metido en el agua está algo a esta altura; 0 si está seco. */
export const mojado = (y: number) => Math.max(0, ORILLA.nivel - y);
