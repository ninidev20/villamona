// Los vehículos: cuánto cuestan, qué tan rápido van y cómo se sienten.
export type Vehiculo = 'patines' | 'bici' | 'moto' | 'carro' | 'lancha';
export interface FichaVehiculo { id: Vehiculo; nombre: string; dice: string; precio: number; /** Metros por segundo; a pie son 2.75. */ v: number; /** Qué tan rápido responde: menos es más resbaloso. */ agarre: number; a: number; b: number; partes: [string, string]; /** Quién lo vende. */ de?: string }
export const VEHICULOS: FichaVehiculo[] = [
	{ id: 'patines', nombre: 'Patines', dice: 'Resbalan rico y caben en la mochila.', precio: 260, v: 4.1, agarre: 3.4, a: 0xef3f6b, b: 0xffd98a, partes: ['Bota', 'Ruedas'] },
	{ id: 'bici', nombre: 'Bicicleta', dice: 'Con canasta, timbre y flores.', precio: 750, v: 5.4, agarre: 5, a: 0x35c3b8, b: 0xb97a45, partes: ['Marco', 'Asiento'] },
	{ id: 'moto', nombre: 'Moto', dice: 'Chiquita y redonda. De un barrio a otro en un ratito.', precio: 2200, v: 6.8, agarre: 4.2, a: 0xff7fa4, b: 0xfff6e6, partes: ['Cuerpo', 'Asiento'] },
	{ id: 'carro', nombre: 'Carrito', dice: 'Sin puertas y con techo de rayas. Atrás cabe tu mascota.', precio: 4800, v: 7.6, agarre: 3.6, a: 0x35c3b8, b: 0xfff6e6, partes: ['Cuerpo', 'Asientos'] },
	{ id: 'lancha', de: 'coral', nombre: 'Lancha', dice: 'Para dar vueltas por la bahía y pasar de un muelle a otro.', precio: 6500, v: 7.2, agarre: 1.7, a: 0xef3f6b, b: 0xfff6e6, partes: ['Casco', 'Asientos'] }
];
export const VEHICULO = new Map(VEHICULOS.map((v) => [v.id, v]));
export type Garaje = Partial<Record<Vehiculo, { a: number; b: number }>>;
export function leerGaraje(q: unknown): Garaje {
	const g: Garaje = {}; if (!q || typeof q !== 'object') return g;
	const c = (v: unknown, si: number) => (typeof v === 'number' && isFinite(v) ? Math.max(0, Math.min(0xffffff, Math.floor(v))) : si);
	for (const v of VEHICULOS) { const o = (q as Record<string, { a?: unknown; b?: unknown }>)[v.id]; if (o && typeof o === 'object') g[v.id] = { a: c(o.a, v.a), b: c(o.b, v.b) }; }
	return g;
}
