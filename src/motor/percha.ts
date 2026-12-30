// Dónde se cuelgan los adornos de mascota. Los básicos están en `mascotas.ts`; los demás llegan aparte y se apuntan aquí.
import type { Color, Forma } from './forma';
export interface Percha { /** Tamaño de la cabeza y grueso del cuello. */ k: number; R: number; lr: number; largo: number; tortuga: boolean; aro: (f: Forma, r: number, h: number, c: Color, g?: number, lados?: number) => void; flor: (f: Forma, x: number, y: number, z: number, r: number, c: Color, d: Color) => void }
export type Colgados = Record<string, (f: Forma, q: Percha, t: Color, u: Color) => void>;
/** En la coronilla. */
export const EN_CABEZA: Colgados = {};
/** En el cuello, echado hacia adelante. */
export const EN_CUELLO: Colgados = {};
/** Sobre el lomo: el origen queda en el centro del lomo, arriba. */
export const EN_LOMO: Colgados = {};
const BASICOS = new Set('lacito|pajita|gorrito|florones|mandarina|fiestero|panuelo|cascabel|corbatin|bufanda|capita|alitas|mochilita|chaleco'.split('|'));
/** Si a lo que lleva puesto todavía no le ha llegado el molde. */
export const faltaAdorno = (ids: (string | undefined)[]) => ids.some((id) => !!id && !BASICOS.has(id) && !EN_CABEZA[id] && !EN_CUELLO[id] && !EN_LOMO[id]);
