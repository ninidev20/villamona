// El plano de la granja: las camas de tierra al centro, los animales a los lados, el puesto junto al camino.
export const LIMITE6 = { x0: -15.8, x1: 15.8, z0: -4.3, z1: 12.4 };
/** Dónde va cada cama: seis por fila, y cada fila se abre con «Más tierra». */
export const cama6 = (k: number): [number, number] => [-4.75 + (k % 6) * 1.9, 4.6 - Math.floor(k / 6) * 1.7];
export const CAMA6 = { w: 1.5, d: 1.26 };
export const GRANERO6 = { x: 0, z: -6.2 }, MOLINO6 = { x: -5.7, z: -6.6 }, SILO6 = { x: 4.3, z: -6.4 }, POZO6 = { x: 6.75, z: 3.1 }, ESPANTO6 = { x: 0, z: -2.3 }, COMEDERO6 = { x: -6.7, z: 3.2 }, PUESTO6 = { x: 10.9, z: 4.7 }, PIZARRA6 = { x: 8.1, z: 5.3 }, COLMENA6 = { x: -3.4, z: 10.6 };
/** Los tres corrales: x0, z0, x1, z1, y de qué lado queda la entrada. */
export const CERCOS6 = { gallinero: [-14.4, -3.6, -8.2, 2.3, 1], corral: [-14.4, 4.5, -8.2, 10.4, 1], establo: [8.2, -3.6, 14.4, 2.3, -1] } as const;
export const PUERTA6 = 0.75;
/** Donde queda el hueco para entrar. */
export const entrada6 = (c: keyof typeof CERCOS6): [number, number] => { const [x0, z0, x1, z1, s] = CERCOS6[c]; return [s > 0 ? x1 : x0, (z0 + z1) / 2]; };
export const CASITAS6 = { gallinero: [-11.3, -2.5], corral: [-11.3, 9.4], establo: [11.3, -2.4] } as const;
export const FAROLES6: [number, number][] = [[-6.9, 8.95], [5.6, 8.95], [13.6, 8.95]];
export const BANCAS6: [number, number, number][] = [[0.4, 9.7, Math.PI], [9.6, 9.9, Math.PI]];
/** Mangos: x, z, alto. */
export const ARBOLES6: [number, number, number][] = [[3.6, 11.4, 2.9], [12.6, 11.6, 3.1], [-6.6, 11.9, 2.8]];
const cerca = (c: keyof typeof CERCOS6): number[][] => { const [x0, z0, x1, z1, s] = CERCOS6[c], g = 0.08, m = (z0 + z1) / 2, e = s > 0 ? x1 : x0, o = s > 0 ? x0 : x1; return [[x0 - g, z0 - g, x1 + g, z0 + g], [x0 - g, z1 - g, x1 + g, z1 + g], [o - g, z0, o + g, z1], [e - g, z0, e + g, m - PUERTA6], [e - g, m + PUERTA6, e + g, z1]]; };
export const CAJAS6: number[][] = [
	[GRANERO6.x - 2.7, -9, GRANERO6.x + 2.7, GRANERO6.z + 2.1], [PUESTO6.x - 1.6, PUESTO6.z - 0.9, PUESTO6.x + 1.6, PUESTO6.z + 0.75], [PIZARRA6.x - 0.6, PIZARRA6.z - 0.2, PIZARRA6.x + 0.6, PIZARRA6.z + 0.2], [COMEDERO6.x - 0.32, COMEDERO6.z - 0.75, COMEDERO6.x + 0.32, COMEDERO6.z + 0.75],
	...(Object.keys(CERCOS6) as (keyof typeof CERCOS6)[]).flatMap(cerca), ...Object.values(CASITAS6).map(([x, z]) => [x - 1.45, z - 0.95, x + 1.45, z + 0.85])
];
export const REDONDOS6: number[][] = [[MOLINO6.x, MOLINO6.z, 1.3], [SILO6.x, SILO6.z, 1.15], [POZO6.x, POZO6.z, 0.62], [ESPANTO6.x, ESPANTO6.z, 0.42], [-3.8, -5.1, 0.7], [COLMENA6.x, COLMENA6.z, 0.5], ...FAROLES6.map(([x, z]) => [x, z, 0.12]), ...ARBOLES6.map(([x, z]) => [x, z, 0.3]), [15.3, 6.1, 0.14], [-4.9, 11.5, 0.45], [7.4, 11.4, 0.5], [15.0, 10.4, 0.5], [-15.2, 3.4, 0.5]];
export const ALTOS6: number[][] = [[GRANERO6.x - 2.9, GRANERO6.x + 2.9, -9, GRANERO6.z + 2.3, 4.6], [PUESTO6.x - 1.8, PUESTO6.x + 1.8, PUESTO6.z - 1.1, PUESTO6.z + 1.2, 2.5]];
