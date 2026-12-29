// Las reglas de una sala, sin red: quién entra, qué se reparte y a quién se saca. La usan el Worker (`sala.ts`)
// y el servidor de pruebas (`local.ts`). No guarda nada: todo vive mientras la gente está conectada.
import { apodoLibre, type Apodo, codigoDe, limpiarEstado, TOPE_CASA, TOPE_PLAZA } from '../src/nucleo/linea';
export interface Ficha { id: string; ip: string; /** Abrió esta casa: es quien manda en ella. */ dueno: boolean; /** Cuántos recados le quedan por mandar, y desde cuándo se cuentan. */ cubo: number; t: number; /** Quiénes pidieron sacarle. */ votos: string[]; /** Con qué apodo se le ve en la plaza. */ apodo?: Apodo }
export interface Enchufe { ficha: Ficha; manda(t: string): void; cierra(codigo: number, motivo: string): void }
export const LARGO = 6000, CIERRE = { llena: 4000, fuera: 4003, mucho: 4008 } as const;
/** Recados por segundo que aguanta cada persona, y cuántos seguidos: la casa viaja en trozos y necesita más. */
const RITMO = { casa: [30, 260], plaza: [14, 40] } as const, VETO = 600000, POR_IP = 4;
const nuevoId = () => crypto.randomUUID().replaceAll('-', '').slice(0, 12);
export class Reparto {
	private vetados = new Map<string, number>();
	constructor(readonly plaza: boolean) {}
	/** Quien llega: su ficha, o el código con que se le cierra la puerta. */
	async entra(todos: Enchufe[], ip: string, codigo: string, clave: string, ahora: number): Promise<Ficha | number> {
		const veto = this.vetados.get(ip); if (ip && veto && veto > ahora) return CIERRE.fuera;
		if (todos.length >= (this.plaza ? TOPE_PLAZA : TOPE_CASA) || (this.plaza && ip && todos.filter((q) => q.ficha.ip === ip).length >= POR_IP)) return CIERRE.llena;
		return { id: nuevoId(), ip, dueno: !this.plaza && clave.length >= 16 && clave.length <= 64 && (await codigoDe(clave)) === codigo, cubo: RITMO[this.plaza ? 'plaza' : 'casa'][1], t: ahora, votos: [] };
	}
	saluda(yo: Enchufe) { yo.manda(JSON.stringify({ yo: yo.ficha.id })); }
	recibe(yo: Enchufe, texto: unknown, todos: Enchufe[], ahora: number) {
		if (typeof texto !== 'string' || texto.length > LARGO) return; const f = yo.ficha, [ritmo, tope] = RITMO[this.plaza ? 'plaza' : 'casa'];
		f.cubo = Math.min(tope, f.cubo + ((ahora - f.t) / 1000) * ritmo) - 1; f.t = ahora; if (f.cubo < -tope) { yo.cierra(CIERRE.mucho, 'demasiados recados'); return; } if (f.cubo < 0) return;
		let s: { e?: unknown; m?: unknown; a?: unknown; x?: unknown; adios?: unknown }; try { s = JSON.parse(texto); } catch { return; } if (!s || typeof s !== 'object') return;
		const otros = todos.filter((q) => q !== yo), a = typeof s.a === 'string' ? otros.find((q) => q.ficha.id === s.a) : undefined;
		if (s.x === 'fuera') { if (a) this.saca(yo, a, otros, ahora); return; }
		if (s.adios) { this.sale(yo, todos); return; }
		if (s.e) {
			const e: Record<string, unknown> | null = this.plaza ? limpiarEstado(s.e) : typeof s.e === 'object' ? { ...(s.e as object), d: f.dueno ? 1 : 0 } : null;
			if (!e) return;
			if (this.plaza) { const pide = e.nn as Apodo, a = apodoLibre(pide, otros.flatMap((q) => (q.ficha.apodo ? [q.ficha.apodo] : []))); f.apodo = a; if (a[0] !== pide[0] || a[1] !== pide[1]) yo.manda(JSON.stringify({ apodo: a })); (e as { nn: Apodo }).nn = a; }
			this.reparte(otros, { de: f.id, e }); return;
		}
		if (!s.m || typeof s.m !== 'object') return;
		if (!this.plaza) { this.reparte(a ? [a] : otros, { de: f.id, m: s.m }); return; }
		// En la plaza solo hay un recado: invitar a una persona a tu casa, y su respuesta.
		const m = s.m as { t?: unknown; c?: unknown; si?: unknown }; if (!a) return;
		if (m.t === 'invita' && typeof m.c === 'string' && /^[a-z0-9]{8}$/.test(m.c)) this.reparte([a], { de: f.id, m: { t: 'invita', c: m.c } }); else if (m.t === 'responde') this.reparte([a], { de: f.id, m: { t: 'responde', si: m.si === true } });
	}
	/** En una casa saca quien la abrió. En la plaza, cuando lo pide más de la mitad de los demás, y mínimo dos. */
	private saca(yo: Enchufe, a: Enchufe, otros: Enchufe[], ahora: number) {
		if (!this.plaza) { if (!yo.ficha.dueno) return; } else { if (!a.ficha.votos.includes(yo.ficha.id)) a.ficha.votos.push(yo.ficha.id); const hay = a.ficha.votos.filter((v) => v === yo.ficha.id || otros.some((q) => q.ficha.id === v)).length, resto = otros.length; if (hay < Math.max(2, Math.floor(resto / 2) + 1)) return; }
		// En una misma conexión puede vivir quien abrió la casa: a esa no se le cierra la puerta.
		if (a.ficha.ip && a.ficha.ip !== yo.ficha.ip) { if (this.vetados.size > 200) this.vetados.clear(); this.vetados.set(a.ficha.ip, ahora + VETO); }
		this.reparte(otros.filter((q) => q !== a).concat(yo), { de: a.ficha.id, adios: 1 }); a.cierra(CIERRE.fuera, 'fuera');
	}
	sale(yo: Enchufe, todos: Enchufe[]) { this.reparte(todos.filter((q) => q !== yo), { de: yo.ficha.id, adios: 1 }); }
	private reparte(l: Enchufe[], s: object) { const t = JSON.stringify(s); for (const q of l) q.manda(t); }
}
/** Reparte a la gente entre plazas: llena primero la que ya tiene más, para que nadie caiga en una vacía. */
export class Portero {
	private plazas = new Map<string, { n: number; t: number }>();
	cuenta(codigo: string, n: number, ahora: number) { if (n) this.plazas.set(codigo, { n, t: ahora }); else this.plazas.delete(codigo); }
	dame(ahora: number, no: string[] = []): string {
		for (const [k, q] of this.plazas) if (ahora - q.t > 90000) this.plazas.delete(k);
		const l = [...this.plazas].filter(([k, q]) => q.n < TOPE_PLAZA && !no.includes(k)).sort((a, b) => b[1].n - a[1].n)[0]; if (l) { l[1].n++; return l[0]; }
		const c = nuevoId().slice(0, 8); this.plazas.set(c, { n: 1, t: ahora }); return c;
	}
}
