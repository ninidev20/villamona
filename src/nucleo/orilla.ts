// Lo que deja el mar en la arena: ocho cosas cada día, de siete clases, unas más raras que otras.
import { azarDe } from './oficios/comun';
export interface Concha { id: string; nombre: string; paga: number; /** De cada cien, cuántas salen. */ sale: number; color: number }
export const CONCHAS: Concha[] = [
	{ id: 'abanico', nombre: 'Concha abanico', paga: 3, sale: 30, color: 0xffc2cf }, { id: 'caracol', nombre: 'Caracol', paga: 4, sale: 24, color: 0xffd98a }, { id: 'vidrio', nombre: 'Vidrio de mar', paga: 5, sale: 16, color: 0x7fe0cf },
	{ id: 'estrella', nombre: 'Estrella de mar', paga: 6, sale: 13, color: 0xff8a5c }, { id: 'erizo', nombre: 'Galleta de mar', paga: 8, sale: 9, color: 0xfff6e6 }, { id: 'coral', nombre: 'Ramita de coral', paga: 10, sale: 6, color: 0xef3f6b }, { id: 'perla', nombre: 'Perla', paga: 25, sale: 2, color: 0xe9e2f2 }
];
export const CONCHA = new Map(CONCHAS.map((c) => [c.id, c]));
export const POR_DIA = 8;
/** Lo que hay hoy en la arena, siempre igual para el mismo día: qué es, y en qué parte de la orilla. */
export function delDia(dia: number, libre: (x: number, z: number) => boolean): { id: string; x: number; z: number }[] {
	const r = azarDe(dia * 7919 + 13), l: { id: string; x: number; z: number }[] = [];
	for (let k = 0; k < 400 && l.length < POR_DIA; k++) {
		const x = -15 + r() * 25, z = 0.9 + r() * 6.4, q = r() * 100; if (!libre(x, z) || l.some((c) => Math.hypot(c.x - x, c.z - z) < 1.6)) continue;
		let s = 0; l.push({ id: (CONCHAS.find((c) => (s += c.sale) > q) ?? CONCHAS[0]).id, x, z });
	}
	return l;
}
/** El castillo: cuántas paladas lleva y lo que se gana al terminarlo. */
export const PALADAS = 4, PREMIO_CASTILLO = 20;
export interface Orilla { dia: number; /** Cuáles de las de hoy ya recogió. */ cogidas: number[]; castillo: number; /** Cuántas de cada clase ha encontrado. */ conchas: Record<string, number> }
export const orillaNueva = (): Orilla => ({ dia: -1, cogidas: [], castillo: 0, conchas: {} });
export function leerOrilla(q: unknown): Orilla {
	const o = orillaNueva(), v = q as Partial<Orilla> | null; if (!v || typeof v !== 'object') return o; const ent = (n: unknown, tope: number) => (Number.isInteger(n) && (n as number) >= 0 ? Math.min(tope, n as number) : 0);
	o.dia = Number.isInteger(v.dia) ? Math.max(-1, Math.min(1e6, v.dia!)) : -1; o.castillo = ent(v.castillo, PALADAS); if (Array.isArray(v.cogidas)) o.cogidas = [...new Set(v.cogidas.filter((n) => Number.isInteger(n) && n >= 0 && n < POR_DIA))];
	if (v.conchas && typeof v.conchas === 'object') for (const c of CONCHAS) { const n = ent(v.conchas[c.id], 1e6); if (n) o.conchas[c.id] = n; } return o;
}
/** Al cambiar el día el mar borra lo de ayer. */
export function amaneceOrilla(o: Orilla, dia: number) { if (o.dia !== dia) { o.dia = dia; o.cogidas = []; o.castillo = 0; } }
