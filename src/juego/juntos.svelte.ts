// Lo que se hace entre amigos del pueblito: regalarse muebles, armar una fiesta con piñata y trabajar en pareja.
// Cada quien cuida lo suyo: todo lo que llega de afuera se revisa antes de creerle.
import { muebleEnDemo } from '../nucleo/demo';
import { nuevoObjeto } from '../nucleo/casa';
import { MUEBLE } from '../nucleo/muebles';
import { OFICIO, type Oficio } from '../nucleo/oficios/comun';
import type { Partida } from '../nucleo/partida';
import { leerObjeto, type Objeto } from '../nucleo/casa';
/** Lo que necesita del juego. */
export interface Con { readonly p: Partida; readonly completa: boolean; readonly t: number; readonly yo: string; /** De quién es la casa donde estoy, o vacío si estoy afuera. */ readonly casaDe: string; nombre(id: string): string; /** Cuántos hay en mi casa, contándome. */ enMiCasa(): number; envia(m: object, para?: string): void; dice(t: string): void; suena(q: 'logro' | 'moneda' | 'llega' | 'zas' | 'no'): void; llego(titulo: string, texto: string, id: string): void; revienta(): void; guarda(): void }
export interface Fiesta { v: string; hasta: number; meta: number; quedan: number; golpe: number }
export interface Pareja { id: string; nombre: string; o: Oficio; /** Cómo va, de 0 a 1. */ va: number; estrellas: number; acabo: boolean; mia: { paga: number; estrellas: number } | null; premio: number }
export const DURA = 180, PREMIO = 40, EXTRA = 0.3, TOPE_REGALOS = 12, ESPERA = 20;
/** Lo que se puede regalar: ni lo de las tiendas, ni fotos, ni los recuerdos de una historia. */
export const regalable = (o: Pick<Objeto, 'id'>) => { const m = MUEBLE.get(o.id); return !!m && !m.fijo && !m.foto && !m.regalo; };
export class Juntos {
	/** Los regalos que mandé y todavía no me contestan. */
	enCamino: { r: string; id: string; n: number; hasta: number }[] = $state([]);
	fiesta: Fiesta | null = $state(null);
	invita: { id: string; nombre: string; o: Oficio } | null = $state(null);
	pareja: Pareja | null = $state(null);
	private propuse: { id: string; o: Oficio; hasta: number } | null = null; private recibi = new Map<string, number>(); private vistos = new Set<string>(); private avisa = 0; private dicho = '';
	constructor(private j: Con) {}
	// ── Regalos ──
	regalar(id: string, n: number): boolean {
		const o = this.j.p.casa.almacen.find((q) => q.n === n); if (!o || !regalable(o) || this.enCamino.some((q) => q.n === n)) return false;
		const r = Math.random().toString(36).slice(2, 10).padEnd(8, '0'); this.enCamino.push({ r, id, n, hasta: this.j.t + ESPERA }); this.j.envia({ t: 'regalo', r, o: { id: o.id, a: o.a, b: o.b, d: o.d } }, id); return true;
	}
	private llegaRegalo(id: string, m: { r?: unknown; o?: unknown }) {
		if (typeof m.r !== 'string' || !/^[a-z0-9]{8}$/.test(m.r)) return; const no = (por: string) => this.j.envia({ t: 'recibido', r: m.r, si: false, por }, id), clave = `${id}${m.r}`;
		const o = leerObjeto({ ...(m.o as object), n: 0, x: 0, z: 0, g: 0 }), q = o && MUEBLE.get(o.id), van = this.recibi.get(id) ?? 0; if (!o || !q || !regalable(o)) return; if (this.vistos.has(clave)) { this.j.envia({ t: 'recibido', r: m.r, si: true }, id); return; }
		if (!this.j.completa && !muebleEnDemo(q)) { no('demo'); this.j.dice(`${this.j.nombre(id)} quiso darte algo del juego completo`); return; } if (van >= TOPE_REGALOS) { no('tope'); return; }
		this.vistos.add(clave); this.recibi.set(id, van + 1); const c = this.j.p.casa; c.almacen.unshift({ ...nuevoObjeto(c, o.id), a: o.a, b: o.b, d: o.d }); this.j.guarda(); this.j.envia({ t: 'recibido', r: m.r, si: true }, id); this.j.llego(`¡Un regalo de ${this.j.nombre(id)}!`, 'Ya está entre lo que tienes guardado.', o.id);
	}
	private contesta(id: string, m: { r?: unknown; si?: unknown; por?: unknown }) {
		const e = this.enCamino.find((q) => q.r === m.r && q.id === id); if (!e) return; this.enCamino = this.enCamino.filter((q) => q !== e); const c = this.j.p.casa, nom = this.j.nombre(id);
		if (m.si !== true) { this.j.suena('no'); this.j.dice(m.por === 'demo' ? `${nom} juega la demo y no puede recibir eso` : `${nom} ya no puede recibir más hoy`); return; }
		// Si mientras tanto lo puse en la casa, se va igual: ya es de la otra persona.
		c.almacen = c.almacen.filter((q) => q.n !== e.n); c.objetos = c.objetos.filter((q) => q.n !== e.n); this.j.guarda(); this.j.suena('logro'); this.j.dice(`A ${nom} le llegó tu regalo`);
	}
	// ── La fiesta en casa ──
	/** Arma la fiesta en mi casa. La lleva quien vive ahí. */
	empezar() { if (this.j.casaDe !== this.j.yo) return; const meta = 10 + 6 * Math.max(1, Math.min(8, this.j.enMiCasa())); this.fiesta = { v: this.j.yo, hasta: this.j.t + DURA, meta, quedan: meta, golpe: -9 }; this.j.suena('logro'); this.cuenta(); }
	acabar() { if (this.fiesta?.v !== this.j.yo) return; this.fiesta = null; this.j.envia({ t: 'fiesta', s: 0 }); }
	private cuenta() { const f = this.fiesta; this.avisa = this.j.t + 4; if (f?.v === this.j.yo) this.j.envia({ t: 'fiesta', s: Math.max(1, Math.round(f.hasta - this.j.t)), m: f.meta, q: f.quedan }); }
	/** La fiesta de la casa donde estoy, si hay. */
	get aqui(): Fiesta | null { return this.fiesta && this.j.casaDe === this.fiesta.v ? this.fiesta : null; }
	pegar() { const f = this.aqui; if (!f || f.quedan <= 0 || this.j.t - f.golpe < 0.3) return; f.golpe = this.j.t; this.j.suena('zas'); if (f.v === this.j.yo) this.baja(); else this.j.envia({ t: 'palo' }, f.v); }
	private baja() { const f = this.fiesta!; if (f.quedan <= 0) return; f.quedan--; this.cuenta(); if (!f.quedan) this.reventar(); }
	/** Se rompió: a cada quien le toca lo suyo, una vez al día. */
	private reventar() { this.j.revienta(); if (this.j.p.pinata === this.j.p.dia) { this.j.dice('¡Se rompió la piñata!'); return; } this.j.p.pinata = this.j.p.dia; this.j.p.dinero += PREMIO; this.j.suena('moneda'); this.j.dice(`¡Se rompió la piñata! Te tocaron ${PREMIO} monedas`); this.j.guarda(); }
	private llegaFiesta(id: string, m: { s?: unknown; m?: unknown; q?: unknown }) {
		const ent = (v: unknown, a: number, b: number) => (Number.isInteger(v) ? Math.min(b, Math.max(a, v as number)) : a), s = ent(m.s, 0, DURA); if (this.fiesta && this.fiesta.v !== id && this.fiesta.v === this.j.yo) return; if (!s) { if (this.fiesta?.v === id) this.fiesta = null; return; }
		const meta = ent(m.m, 1, 58), quedan = Math.min(meta, ent(m.q, 0, 58)), a = this.fiesta?.v === id ? this.fiesta : null; this.fiesta = { v: id, hasta: this.j.t + s, meta, quedan, golpe: a && quedan < a.quedan ? this.j.t : a?.golpe ?? -9 }; if (!a) this.j.dice(`${this.j.nombre(id)} armó una fiesta en su casa`); else if (a.quedan > 0 && !quedan && this.aqui) this.reventar();
	}
	// ── El trabajo en pareja ──
	proponer(id: string, o: Oficio) { this.propuse = { id, o, hasta: this.j.t + 30 }; this.j.envia({ t: 'pareja', o }, id); this.j.dice(`Le preguntaste a ${this.j.nombre(id)}`); }
	/** Contesta a quien me invitó. Devuelve el trabajo si se acepta. */
	responder(si: boolean): Oficio | null { const q = this.invita; this.invita = null; if (!q) return null; this.j.envia({ t: 'dale', o: q.o, si }, q.id); if (!si) return null; this.unir(q.id, q.o); return q.o; }
	private unir(id: string, o: Oficio) { this.dicho = ''; this.pareja = { id, nombre: this.j.nombre(id), o, va: 0, estrellas: 0, acabo: false, mia: null, premio: 0 }; }
	/** Cuenta cómo voy, solo cuando cambia. */
	voy(va: number) { const q = this.pareja; if (!q || q.mia) return; const n = String(Math.round(va * 20)); if (n !== this.dicho) { this.dicho = n; this.j.envia({ t: 'voy', q: Math.round(va * 100) }, q.id); } }
	acabe(paga: number, estrellas: number) { const q = this.pareja; if (!q || q.mia) return; q.mia = { paga, estrellas }; this.j.envia({ t: 'voy', q: 100, e: estrellas, f: true }, q.id); this.ajusta(); }
	private ajusta() { const q = this.pareja; if (!q?.mia || !q.acabo || q.premio) return; if (!q.mia.estrellas || !q.estrellas) return; q.premio = Math.max(5, Math.round(q.mia.paga * EXTRA)); this.j.p.dinero += q.premio; this.j.suena('moneda'); this.j.dice(`Trabajaron bien los dos: ${q.premio} monedas más`); this.j.guarda(); }
	/** Un turno nuevo, o salir: la pareja ya no sigue. */
	soltar() { this.pareja = null; }
	/** Llega un recado. Devuelve el trabajo que hay que abrir, si dijeron que sí. */
	oye(id: string, q: unknown, ocupado: boolean): Oficio | null {
		const m = q as { t?: string; o?: unknown; si?: unknown; q?: unknown; e?: unknown; f?: unknown }; if (!m || typeof m !== 'object') return null;
		switch (m.t) {
			case 'regalo': this.llegaRegalo(id, q as object); break; case 'recibido': this.contesta(id, q as object); break; case 'fiesta': this.llegaFiesta(id, q as object); break;
			case 'palo': if (this.fiesta?.v === this.j.yo && this.fiesta.quedan > 0) { this.fiesta.golpe = this.j.t; this.baja(); } break;
			case 'pareja': { const o = m.o as Oficio; if (!OFICIO.has(o)) break; if (ocupado || this.invita) { this.j.envia({ t: 'dale', o, si: false }, id); break; } this.invita = { id, nombre: this.j.nombre(id), o }; this.j.suena('llega'); break; }
			case 'dale': { const w = this.propuse; if (!w || w.id !== id || w.o !== m.o || w.hasta < this.j.t) break; this.propuse = null; if (m.si !== true || ocupado) { this.j.dice(`${this.j.nombre(id)} no puede ahora`); break; } this.unir(id, w.o); return w.o; }
			case 'voy': { const w = this.pareja; if (w?.id !== id || w.acabo) break; w.va = Math.max(0, Math.min(1, (Number(m.q) || 0) / 100)); if (m.f === true) { w.acabo = true; w.estrellas = Math.max(0, Math.min(3, Math.floor(Number(m.e) || 0))); this.ajusta(); } break; }
		}
		return null;
	}
	seFue(id: string) { this.enCamino = this.enCamino.filter((q) => q.id !== id); if (this.fiesta?.v === id) this.fiesta = null; if (this.invita?.id === id) this.invita = null; if (this.pareja?.id === id && !this.pareja.acabo) this.pareja = null; }
	todosFuera() { this.enCamino = []; this.invita = null; this.pareja = null; this.propuse = null; if (this.fiesta?.v !== this.j.yo) this.fiesta = null; }
	paso() {
		const t = this.j.t; if (this.enCamino.some((q) => q.hasta < t)) { this.enCamino = this.enCamino.filter((q) => q.hasta >= t); this.j.dice('Ese regalo no llegó. Sigue contigo.'); }
		const f = this.fiesta; if (!f) return; if (f.hasta < t) { if (f.v === this.j.yo) this.acabar(); else this.fiesta = null; return; } if (f.v === this.j.yo && this.avisa < t) this.cuenta();
	}
}
