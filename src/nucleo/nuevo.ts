// Lo de la última tanda: en las tiendas va de primero y lleva su cinta, para que quien vuelve lo encuentre.
import { CONJUNTOS } from './conjuntos';
import { ADORNOS } from './mascotas';
import { VENTA } from './muebles';
import { PEINADOS, PRENDAS } from './ropa';
/** De cada catálogo, desde cuál empieza lo nuevo. Con cada tanda se mueve. */
const DESDE = { muebles: 'sillonP', ropa: 'granjera', conjuntos: 'granjera', mascotas: 'vaquitaM', pelo: 'galaxia' } as const;
type Que = keyof typeof DESDE;
const TODOS: Record<Que, { id: string }[]> = { muebles: VENTA, ropa: PRENDAS, conjuntos: CONJUNTOS, mascotas: ADORNOS, pelo: PEINADOS };
export const NUEVOS = Object.fromEntries((Object.keys(DESDE) as Que[]).map((q) => [q, new Set(TODOS[q].slice(TODOS[q].findIndex((e) => e.id === DESDE[q])).map((e) => e.id))])) as Record<Que, Set<string>>;
/** Quien apenas empieza ve primero lo básico, que es lo que le alcanza. */
export const hayNuevo = (dia: number) => dia > 2;
export const primeroLoNuevo = <E extends { id: string }>(l: E[], q: Que, dia: number): E[] => (hayNuevo(dia) ? [...l.filter((e) => NUEVOS[q].has(e.id)), ...l.filter((e) => !NUEVOS[q].has(e.id))] : l);
