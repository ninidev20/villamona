// Raspados: qué piden, qué tan bien quedó y cuánto aguanta cada quien.
import { barajar, uno } from './comun';
export interface Sirope { id: string; nombre: string; c: number }
export const SIROPES: Sirope[] = [{ id: 'fresa', nombre: 'Fresa', c: 0xf0344f }, { id: 'limon', nombre: 'Limón', c: 0x8fd62e }, { id: 'uva', nombre: 'Uva', c: 0x8a48d6 }, { id: 'maracuya', nombre: 'Maracuyá', c: 0xffb91f }, { id: 'chicle', nombre: 'Chicle', c: 0x37b6f2 }, { id: 'tamarindo', nombre: 'Tamarindo', c: 0x9a5426 }];
export const SIROPE = new Map(SIROPES.map((s) => [s.id, s]));
export const ENCIMA: { id: string; nombre: string }[] = [{ id: 'leche', nombre: 'Leche' }, { id: 'malteada', nombre: 'Malteada' }, { id: 'cereza', nombre: 'Cereza' }];
export interface Vaso { hielo: number; capas: string[]; encima: string[] }
export const vasoVacio = (): Vaso => ({ hielo: 0, capas: [], encima: [] });
/** Por nivel: siropes, cosas de encima, capas más y menos, cuántas cosas encima, paciencia en segundos y meta. */
export const CURVA = [
	{ s: 3, e: 1, capas: [1, 2], en: 1, paciencia: 26, meta: 6.2 }, { s: 4, e: 2, capas: [1, 2], en: 1, paciencia: 24, meta: 6.4 }, { s: 5, e: 2, capas: [1, 3], en: 1, paciencia: 22, meta: 6.4 },
	{ s: 6, e: 3, capas: [2, 3], en: 2, paciencia: 21, meta: 6.4 }, { s: 6, e: 3, capas: [2, 3], en: 3, paciencia: 18, meta: 6.8 }
] as const;
export const TURNO = 80;
export function pedir(nivel: number, r: () => number): Vaso {
	const c = CURVA[nivel - 1], n = c.capas[0] + Math.floor(r() * (c.capas[1] - c.capas[0] + 1)), l: string[] = [];
	// Dos capas seguidas nunca son iguales: se vería como una sola.
	while (l.length < n) { const q = uno(SIROPES.slice(0, c.s), r).id; if (q !== l.at(-1)) l.push(q); }
	return { hielo: uno([0.5, 0.7, 0.9], r), capas: l, encima: barajar(ENCIMA.slice(0, c.e), r).slice(0, Math.floor(r() * (c.en + 1))).map((q) => q.id) };
}
/** Qué tan parecido quedó a lo que pidieron, de 0 a 1. */
export function calificar(p: Vaso, v: Vaso): number {
	const d = Math.abs(p.hielo - v.hielo), h = v.hielo <= 0.05 ? 0 : d <= 0.075 ? 1 : d <= 0.16 ? 0.6 : 0.2;
	const n = Math.max(p.capas.length, v.capas.length), c = p.capas.reduce((s, q, i) => s + (v.capas[i] === q ? 1 : 0), 0) / n;
	const t = new Set([...p.encima, ...v.encima]), e = t.size ? [...t].filter((q) => p.encima.includes(q) && v.encima.includes(q)).length / t.size : 1;
	return h * 0.25 + c * 0.5 + e * 0.25;
}
/** Lo que vale cada entrega: la nota y, un poco, la rapidez. Un vaso muy equivocado no vale nada. */
export const valor = (nota: number, paciencia: number) => (nota < 0.5 ? 0 : nota * (0.72 + 0.28 * Math.max(0, Math.min(1, paciencia * 1.35))));
