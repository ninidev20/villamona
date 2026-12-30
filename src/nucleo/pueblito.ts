// El pueblito: las casas de un grupo de amigos en un mismo vecindario. Aquí solo se sabe quién está y en qué lote vive;
// de dónde sale el grupo lo resuelve `juego/grupo.ts`.
import { casaInicial, leerCasa, TIPOS, type Casa, type Vivienda } from './casa';
export const LOTES = 8;
export interface PorFuera { tipo: Vivienda; /** Tiene segundo piso. */ arriba?: boolean; fachada: Casa['fachada'] }
/** Alguien del grupo, con su casa por fuera. Lo de adentro se pide al tocar la puerta. */
export interface Vecino { id: string; nombre: string; lote: number; por: PorFuera; /** Cerró la puerta: se ve, pero no se entra. */ cerrada: boolean; /** Deja que las visitas decoren. */ decoran: boolean; /** Cambia cuando cambia lo de adentro. */ huella: number }
/** Lo que cada quien cuenta de su casa junto con su estado. Sin lote todavía, no dice cuál. */
export const anuncio = (lote: number, c: Casa, cerrada: boolean, decoran: boolean, h: number) => ({ ...(lote >= 0 ? { lt: lote } : {}), fa: `${c.tipo}|${c.fachada.pared}|${c.fachada.techo}|${c.fachada.puerta}`, ...(c.arriba ? { al: 1 } : {}), ce: cerrada ? 1 : 0, dc: decoran ? 1 : 0, h });
/** Lee una casa por fuera. Lo dañado se cambia por lo de siempre, igual que en una partida. */
export function leerPorFuera(q: unknown): PorFuera | null {
	const m = String(q ?? '').match(/^([a-z]{3,8})\|(\d{1,8})\|(\d{1,8})\|(\d{1,8})$/); if (!m || !TIPOS.includes(m[1] as Vivienda)) return null; const tipo = m[1] as Vivienda;
	return { tipo, fachada: leerCasa({ ...casaInicial('', tipo), fachada: { pared: +m[2], techo: +m[3], puerta: +m[4] } }, '').fachada };
}
export class Vecindario {
	readonly otros = new Map<string, Vecino>();
	/** Mi lote; −1 mientras se oye quién está. El 0 es de quien abre el grupo. */
	constructor(public mio = -1) {}
	/** Llega o se actualiza alguien. Devuelve si cambió algo de lo que se ve por fuera. */
	llega(id: string, nombre: string, e: Record<string, unknown>): boolean {
		const por = leerPorFuera(e.fa), lote = Number(e.lt ?? NaN); if (!por || !Number.isInteger(lote) || lote < 0 || lote >= LOTES) return false;
		if (e.al === 1) por.arriba = true; const a = this.otros.get(id), v: Vecino = { id, nombre, lote, por, cerrada: e.ce === 1, decoran: e.dc === 1, huella: Number(e.h) || 0 }; if (!a && this.otros.size >= LOTES - 1) return false;
		this.otros.set(id, v); return !a || a.lote !== lote || a.por.tipo !== por.tipo || a.por.arriba !== por.arriba;
	}
	seFue(id: string) { const v = this.otros.get(id); this.otros.delete(id); return v; }
	/** Escoge un lote libre. El de quien abrió se deja de último, por si se le cortó y vuelve. */
	elige(): boolean { const usados = new Set([...this.otros.values()].map((v) => v.lote)); for (const k of [1, 2, 3, 4, 5, 6, 7, 0]) if (!usados.has(k)) { this.mio = k; return true; } return false; }
	/** Dos que escogieron el mismo lote a la vez: se queda el de identificador menor y el otro se muda. Devuelve si me tocó a mí. */
	acomoda(yo: string): boolean { return this.mio >= 0 && [...this.otros.values()].some((v) => v.lote === this.mio && v.id < yo) && this.elige(); }
	/** De quién es el reloj del grupo: del lote más bajo. Vacío si es el mío. Si esa persona se va, sigue el próximo. */
	get reloj(): string { let q = '', m = this.mio < 0 ? LOTES : this.mio; for (const v of this.otros.values()) if (v.lote < m) { m = v.lote; q = v.id; } return q; }
	/** Quién vive en un lote; null si está libre. */
	enLote(k: number): Vecino | 'yo' | null { if (k === this.mio) return 'yo'; for (const v of this.otros.values()) if (v.lote === k) return v; return null; }
}
