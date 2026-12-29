// Cómo se guarda la partida para que no se pierda: en este aparato, con copia de respaldo, y en la cuenta de quien entró.
// Nada se borra sin dejar copia: la partida que se cambia por otra queda apartada y se puede volver a ella.
import { LLAVE } from '../nombre';
import type { Nube, Quien } from './cuenta';
const RESPALDO = 'nini.casas.respaldo', APARTADA = 'nini.casas.apartada', MARCA = 'nini.casas.nube';
/** Con qué versión de la cuenta coincide lo de este aparato, y si cambió desde entonces. */
export interface Marca { de: string; version: number; sucia: boolean }
export type Paso = 'nada' | 'subir' | 'bajar' | 'preguntar';
/** Qué hacer con las dos partidas. Solo se escoge en silencio cuando una sale de la otra; si no, decide la persona. */
export function queHacer(m: Marca | null, de: string, remota: { hay: boolean; version: number }, hayLocal: boolean): Paso {
	const mia = m?.de === de ? m : null, ajena = !!m && !mia;
	if (!remota.hay) return !hayLocal ? 'nada' : ajena ? 'preguntar' : 'subir';
	if (!hayLocal) return 'bajar'; if (!mia) return 'preguntar';
	return remota.version === mia.version ? (mia.sucia ? 'subir' : 'nada') : mia.sucia ? 'preguntar' : 'bajar';
}
/** Lo mínimo del guardado del navegador. Las pruebas ponen un mapa en su lugar. */
export type Cajon = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
const TOPE = 380_000;
type Suelta = { nombre?: unknown; casa?: { fotos?: unknown }; otras?: { fotos?: unknown }[] };
/** Lo que se sube. Las fotos pesan: si no caben, se quedan solo en este aparato. */
export function paraSubir(p: object): object { const q = { ...p, fecha: Date.now() }; if (JSON.stringify(q).length <= TOPE) return q; const c = q as Suelta; return { ...q, casa: { ...c.casa, fotos: {} }, otras: (c.otras ?? []).map((o) => ({ ...o, fotos: {} })) }; }
export const tieneNombre = (q: unknown) => !!q && typeof (q as Suelta).nombre === 'string' && (q as Suelta).nombre !== '';
const sirve = (t: string | null): unknown => { try { const q = JSON.parse(t ?? 'null') as Suelta | null; return q && typeof q === 'object' && (q.casa || tieneNombre(q)) ? q : null; } catch { return null; } };
/** Lo que el guardado necesita del juego. */
export interface Dueno { saca(): object; pone(q: unknown): void; estado(e: EstadoNube): void; pregunta(aqui: unknown, alla: unknown | null): void; falla(): void }
export type EstadoNube = '' | 'sin' | 'lista' | 'subiendo' | 'falla';
export class Guardado {
	private quien: Quien | null = null; private version = 0; private cada = 0; private subiendo = false; private pendiente: { datos: unknown; version: number } | null = null; private ultima = 0; private aviso = false;
	/** Otra pestaña guardó después: lo de aquí quedó viejo. */
	vieja = false;
	constructor(private d: Dueno, private c: Cajon | null, private n: Nube, private espera = 60_000) {}
	private pon(k: string, v: string | null): boolean { try { if (!this.c) return false; if (v === null) this.c.removeItem(k); else this.c.setItem(k, v); return true; } catch { return false; } }
	private saca(k: string): string | null { try { return this.c?.getItem(k) ?? null; } catch { return null; } }
	/** Lo guardado en este aparato. Si está dañado, sirve el respaldo de la última vez que abrió bien. */
	leer(): unknown { const t = this.saca(LLAVE), q = sirve(t); if (q) { if (tieneNombre(q)) this.pon(RESPALDO, t); return q; } return sirve(this.saca(RESPALDO)); }
	private get marca(): Marca | null { try { const q = JSON.parse(this.saca(MARCA) ?? 'null') as Marca | null; return q && typeof q.de === 'string' && Number.isInteger(q.version) ? { de: q.de, version: q.version, sucia: q.sucia !== false } : null; } catch { return null; } }
	private marcar(sucia: boolean) { if (this.quien) this.pon(MARCA, JSON.stringify({ de: this.quien.de, version: this.version, sucia } satisfies Marca)); else { const m = this.marca; if (m && sucia && !m.sucia) this.pon(MARCA, JSON.stringify({ ...m, sucia })); } }
	guardar(): boolean {
		if (this.vieja) return false; const p = this.d.saca(); if (!this.pon(LLAVE, JSON.stringify(p))) { if (!this.aviso) { this.aviso = true; this.d.falla(); } return false; }
		if (!this.pendiente) { this.marcar(true); this.luego(); } return true;
	}
	/** Se sube cada tanto, no con cada mueble que se mueve. */
	private luego() { if (!this.quien || this.cada || !tieneNombre(this.d.saca())) return; this.cada = setTimeout(() => { this.cada = 0; void this.subir(); }, Math.max(800, this.ultima + this.espera - Date.now())) as unknown as number; }
	/** Al esconder la página se sube ya, por si no vuelve. */
	ya() { if (this.quien && !this.pendiente && this.marca?.sucia) { clearTimeout(this.cada); this.cada = 0; void this.subir(); } }
	async conectar(q: Quien | null | undefined) {
		if (q === undefined) return; if (!q) { this.d.estado('sin'); return; } this.d.estado('subiendo'); const r = await this.n.lee(); if (!r) { this.d.estado('falla'); return; }
		const m = this.marca, p = this.d.saca(), hay = !!sirve(JSON.stringify(r.datos)); this.quien = q; const paso = queHacer(m, q.de, { hay, version: r.version }, tieneNombre(p)); this.version = r.version;
		if (paso === 'bajar') this.bajar(r); else if (paso === 'subir') await this.subir(); else if (paso === 'preguntar') { this.pendiente = r; this.d.estado('sin'); this.d.pregunta(p, hay ? r.datos : null); } else { if (m) this.marcar(m.sucia); this.d.estado('lista'); }
	}
	private bajar(r: { datos: unknown; version: number }) { this.version = r.version; this.apartar(); this.d.pone(r.datos); this.pon(LLAVE, JSON.stringify(this.d.saca())); this.marcar(false); this.d.estado('lista'); }
	private async subir(): Promise<void> {
		if (this.subiendo || !this.quien) return; this.subiendo = true; this.d.estado('subiendo'); this.marcar(false); const v = await this.n.guarda(paraSubir(this.d.saca()), this.version); this.subiendo = false; this.ultima = Date.now();
		if (v) { this.version = v; this.marcar(this.marca?.sucia ?? false); this.d.estado('lista'); if (this.marca?.sucia) this.luego(); return; }
		this.marcar(true); if (v === null) { this.d.estado('falla'); this.luego(); return; }
		// Otro aparato guardó en el medio.
		const r = await this.n.lee(); if (!r) { this.d.estado('falla'); return; } this.pendiente = r; this.d.estado('sin'); this.d.pregunta(this.d.saca(), r.datos);
	}
	/** Lo que escogió la persona cuando había dos partidas distintas. */
	async escoger(cual: 'aqui' | 'alla' | 'nueva') {
		const r = this.pendiente; if (!r) return; this.pendiente = null; if (cual === 'alla') { this.bajar(r); return; } this.version = r.version; if (cual === 'nueva') { this.apartar(); this.d.pone(null); this.pon(LLAVE, JSON.stringify(this.d.saca())); this.marcar(true); this.d.estado('lista'); return; }
		if (sirve(JSON.stringify(r.datos))) this.pon(APARTADA, JSON.stringify(r.datos)); await this.subir();
	}
	/** Aparta la partida de ahora antes de cambiarla por otra. */
	apartar() { const p = this.d.saca(); if (tieneNombre(p)) this.pon(APARTADA, JSON.stringify(p)); }
	get apartada(): unknown { return sirve(this.saca(APARTADA)); }
	/** Vuelve a la apartada, y la de ahora queda en su lugar. */
	volver() { const q = this.apartada; if (!q) return; this.apartar(); this.d.pone(q); this.guardar(); }
	/** Otra pestaña del mismo navegador guardó. */
	otra() { this.vieja = true; clearTimeout(this.cada); this.cada = 0; }
	/** Se vuelve a esta pestaña: se sigue donde quedó la otra. Devuelve si cambió algo. */
	alDia(): boolean { if (!this.vieja) return false; this.vieja = false; const q = sirve(this.saca(LLAVE)), m = this.marca; if (q) this.d.pone(q); if (m && m.de === this.quien?.de) this.version = m.version; return !!q; }
}
