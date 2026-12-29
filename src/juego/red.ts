// Jugar con más gente. El juego solo conoce un «Canal»: dice cómo estoy, manda recados y avisa quién está.
// Hoy hay tres: la sala de la página privada de Claude, el Worker propio (Durable Object, sin encender) y
// dos pestañas del mismo navegador, que sirve para probar. La plaza, con gente al azar, solo va por el Worker.
import { codigoNuevo } from '../nucleo/partida';

export interface Canal {
	readonly yo: string;
	/** Mi estado completo: el último es el que vale. */
	estado(e: object): void;
	/** Un recado para todos, o para una sola persona. Puede perderse: nada importante depende de que llegue. */
	enviar(m: object, a?: string): void;
	/** Pedir que saquen a alguien. En una casa manda quien la abrió; en la plaza, la mayoría. */
	sacar(id: string): void;
	cerrar(): void;
}
export interface Oidos { estado(id: string, e: unknown): void; mensaje(id: string, m: unknown): void; seFue(id: string): void; cayo(motivo: string): void; /** El apodo que tocó en la plaza, si el pedido ya lo tenía alguien. */ apodo?(a: unknown): void }

interface Quien { peer: string; sameTab: boolean; presence?: Record<string, unknown> }
interface Sala { emit(t: string, d: unknown): Promise<void>; on(t: string, f: (m: Quien & { data?: unknown }) => void, e?: (e: { code: string }) => void): () => void; presence(p: Record<string, unknown>): Promise<void>; peers(): readonly Quien[]; onPeers(f: (c: { peers: readonly Quien[]; left: readonly Quien[]; joined: readonly Quien[]; updated: readonly Quien[] }) => void, e?: (e: { code: string }) => void): () => void; leave?(): Promise<void> }
interface Claude { use(n: string): Promise<(Sala & { join(n: string): Promise<Sala> }) | null> }
export const enClaude = () => !!(window as unknown as { claude?: Claude }).claude?.use;

/** La sala de la página privada. */
async function porClaude(codigo: string, o: Oidos): Promise<Canal> {
	const base = await Promise.race([(window as unknown as { claude: Claude }).claude.use('room'), new Promise<null>((r) => setTimeout(() => r(null), 12000))]);
	if (!base) throw new Error('Esta página no pudo abrir la sala. Los dos tienen que haber entrado a Claude y poder ver la página.');
	const s = await base.join(`v-${codigo}`), quita: (() => void)[] = [], mal = (e: { code: string }) => o.cayo(`La sala se cerró (${e.code}).`);
	let yo = s.peers().find((q) => q.sameTab)?.peer ?? '';
	quita.push(s.onPeers((c) => { for (const q of c.peers) if (q.sameTab) yo = q.peer; for (const q of [...c.joined, ...c.updated]) if (!q.sameTab && q.presence && Object.keys(q.presence).length) o.estado(q.peer, q.presence.e); for (const q of c.left) if (!q.sameTab) o.seFue(q.peer); }, mal));
	quita.push(s.on('v', (m) => { const d = m.data as { a?: string; t?: string } | undefined; if (m.sameTab || (d?.a && d.a !== yo && d.t !== 'fuera')) return; o.mensaje(m.peer, m.data); }, mal));
	return { get yo() { return yo; }, estado: (e) => void s.presence({ e }).catch(() => {}), sacar: (id) => void s.emit('v', { t: 'fuera', a: id }).catch(() => {}), enviar: (m, a) => void s.emit('v', a ? { ...m, a } : m).catch((e: { code?: string }) => { if (e?.code === 'not_permitted') o.cayo('Para jugar juntos aquí hace falta permiso de colaborar en la página. Pídeselo a quien te invitó.'); }), cerrar: () => { quita.forEach((f) => f()); void s.leave?.().catch(() => {}); } };
}
type Sobre = { de: string; e?: object; m?: object; a?: string; x?: 'fuera'; adios?: 1; yo?: string; apodo?: unknown };
/** Lo común a los canales que solo reparten mensajes: repetir mi estado y notar los silencios. */
function reparte(manda: (s: Sobre) => void, o: Oidos, cierra: () => void): { canal: Canal; llega(s: Sobre): void } {
	let yo = codigoNuevo(); const vistos = new Map<string, number>(); let mio: object | null = null, ultimo = 0;
	const late = setInterval(() => { const t = Date.now(); if (mio && t - ultimo > 1500) { ultimo = t; manda({ de: yo, e: mio }); } for (const [k, v] of vistos) if (t - v > 9000) { vistos.delete(k); o.seFue(k); } }, 500);
	const irse = () => manda({ de: yo, adios: 1 });
	addEventListener('pagehide', irse);
	return {
		canal: { get yo() { return yo; }, estado: (e) => { mio = e; ultimo = Date.now(); manda({ de: yo, e }); }, enviar: (m, a) => manda({ de: yo, m, a }), sacar: (a) => manda({ de: yo, a, x: 'fuera', m: { t: 'fuera', a } }), cerrar: () => { irse(); clearInterval(late); removeEventListener('pagehide', irse); cierra(); } },
		llega: (s) => { if (typeof s?.yo === 'string') { yo = s.yo; return; } if (s?.apodo) { o.apodo?.(s.apodo); return; } if (!s || (s.a && s.a !== yo && !s.x) || typeof s.de !== 'string' || s.de === yo) return; if (s.adios) { vistos.delete(s.de); o.seFue(s.de); return; } vistos.set(s.de, Date.now()); if (s.e) o.estado(s.de, s.e); if (s.m) o.mensaje(s.de, s.m); }
	};
}
function porPestanas(codigo: string, o: Oidos): Canal {
	const b = new BroadcastChannel(`villamona-${codigo}`), r = reparte((s) => { try { b.postMessage(structuredClone(s)); } catch { /* ya cerró */ } }, o, () => setTimeout(() => b.close(), 50));
	b.onmessage = (e) => r.llega(e.data as Sobre);
	return r.canal;
}
/** El Worker propio: `servidor/sala.ts`. Reintenta solo si se corta. `ruta` dice a dónde, y en la plaza puede cambiar. */
function porServidor(url: string, ruta: (llenas: string[]) => Promise<string>, o: Oidos, plaza = false): Promise<Canal> {
	return new Promise((listo, falla) => {
		let ws: WebSocket | null = null, fuera = false, abierto = false, intentos = 0; const llenas: string[] = [];
		const r = reparte((s) => { if (ws?.readyState === 1) ws.send(JSON.stringify(s)); }, o, () => { fuera = true; ws?.close(); }), fin = (t: string) => { fuera = true; if (abierto) o.cayo(t); else falla(new Error(t)); };
		const otra = () => { if (fuera) return; if (++intentos > 5) { fin('No se pudo llegar a la sala. Revisa tu conexión.'); return; } setTimeout(() => void abrir(), Math.min(8000, 400 * 2 ** intentos)); };
		const abrir = async () => {
			let a: string; try { a = await ruta(llenas); } catch { otra(); return; } if (fuera) return;
			const w = (ws = new WebSocket(`${url.replace(/^http/, 'ws')}${a}`));
			w.onopen = () => { if (!abierto) { abierto = true; listo(r.canal); } };
			w.onmessage = (e) => { intentos = 0; try { r.llega(JSON.parse(String(e.data)) as Sobre); } catch { /* basura */ } };
			w.onclose = (e) => {
				if (fuera) return;
				if (e.code === 4000 && plaza) { llenas.push(a.match(/plaza\/(\w{8})/)![1]); otra(); return; }
				if (e.code === 4000) fin('Esa casa ya está llena.'); else if (e.code === 4003) fin(plaza ? 'Varias personas pidieron que salieras de la plaza.' : 'Quien vive en esa casa cerró la puerta.'); else otra();
			};
		};
		void abrir();
	});
}
export const SERVIDOR = (import.meta.env?.VITE_SALAS as string | undefined) ?? '';
export function hayCanal(): 'claude' | 'servidor' | 'pestanas' | '' { if (enClaude()) return 'claude'; if (SERVIDOR) return 'servidor'; return location.hash.includes('prueba') || /^(localhost|127\.)/.test(location.hostname) ? 'pestanas' : ''; }
const base = () => (SERVIDOR.startsWith('http') ? SERVIDOR : location.origin + SERVIDOR), falsa = () => { const i = new URLSearchParams(location.search).get('ip'); return i && /^(localhost|127\.)/.test(location.hostname) ? `ip=${i}` : ''; };
/** ¿Se puede ir a la plaza con gente al azar? */
export const hayPlaza = () => ['servidor', 'pestanas'].includes(hayCanal());
export function abrirPlaza(o: Oidos): Promise<Canal> {
	if (hayCanal() === 'pestanas') return Promise.resolve(porPestanas('plaza', o));
	return porServidor(base(), async (no) => { const q = await fetch(`${base()}/plaza${no.length ? `?no=${no.join('.')}` : ''}`); if (!q.ok) throw new Error('puerta'); const { codigo } = (await q.json()) as { codigo: string }; if (!/^[a-z0-9]{8}$/.test(codigo)) throw new Error('puerta'); const f = falsa(); return `/plaza/${codigo}${f ? `?${f}` : ''}`; }, o, true);
}
export async function abrirCanal(codigo: string, o: Oidos, clave = ''): Promise<Canal> {
	const c = hayCanal();
	if (c === 'claude') return porClaude(codigo, o);
	if (c === 'servidor') { const q = [clave && `d=${clave}`, falsa()].filter(Boolean).join('&'); return porServidor(base(), () => Promise.resolve(`/sala/${codigo}${q ? `?${q}` : ''}`), o); }
	if (c === 'pestanas') return porPestanas(codigo, o);
	throw new Error('Jugar con amigos todavía no está encendido aquí.');
}
/** Parte algo grande en recados pequeños y lo vuelve a juntar. */
export function trozos(q: object, tope = 2100): object[] { const t = JSON.stringify(q), id = codigoNuevo(5), n = Math.ceil(t.length / tope); return Array.from({ length: n }, (_, k) => ({ t: 'trozo', id, k, n, d: t.slice(k * tope, (k + 1) * tope) })); }
export class Juntador {
	private q = new Map<string, string[]>();
	poner(de: string, m: { id: string; k: number; n: number; d: string }): unknown | null {
		if (typeof m.d !== 'string' || !(m.n > 0 && m.n <= 200) || !(m.k >= 0 && m.k < m.n)) return null;
		const c = `${de}:${m.id}`, l = this.q.get(c) ?? []; l[m.k] = m.d; this.q.set(c, l);
		if (this.q.size > 12) this.q.delete(this.q.keys().next().value!);
		for (let i = 0; i < m.n; i++) if (l[i] === undefined) return null;
		this.q.delete(c);
		try { return JSON.parse(l.join('')); } catch { return null; }
	}
}
/** Un número corto que cambia si cambia la casa: sirve para notar que dos copias ya no son iguales. */
export function huellaDe(q: unknown): number { const t = JSON.stringify(q); let h = 7; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return h; }
