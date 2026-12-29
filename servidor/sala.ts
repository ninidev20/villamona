// El Worker de las salas. Las casas juntan a quienes traen el mismo código; las plazas, a gente al azar. No guarda
// nada: ni nombres, ni casas, ni quién estuvo. SIN ENCENDER: encenderlo se decide aparte.
import { DurableObject } from 'cloudflare:workers';
import { type Enchufe, type Ficha, Portero, Reparto } from './reglas';
interface Entorno { CASAS: EspacioNube<object>; PLAZAS: EspacioNube<object>; PUERTA: EspacioNube<Puerta>; ASSETS: { fetch(r: Request): Promise<Response> } }
/** Una puerta por lado del mundo: así nadie de Panamá cae en una plaza de España. */
const lado = (r: Request) => { const c = (r as { cf?: { continent?: string } }).cf?.continent; return c === 'EU' || c === 'AF' ? 'europa' : c === 'AS' || c === 'OC' ? 'asia' : 'america'; };
/** Atiende `…/sala/CODIGO`, `…/plaza/CODIGO` y `…/plaza`. Devuelve null si el pedido no es de las salas. */
export async function atenderSalas(pedido: Request, env: Entorno): Promise<Response | null> {
	const url = new URL(pedido.url), s = url.pathname.match(/\/(sala|plaza)\/([a-z0-9]{8})$/), puerta = /\/plaza$/.test(url.pathname);
	if (!s && !puerta) return null;
	const origen = pedido.headers.get('origin'); if (origen ? origen !== url.origin : !puerta) return new Response('Origen no permitido', { status: 403 });
	if (puerta) { if (pedido.method !== 'GET') return new Response('No se puede', { status: 405 }); const no = (url.searchParams.get('no') ?? '').split('.').filter((q) => /^[a-z0-9]{8}$/.test(q)).slice(0, 8); return Response.json({ codigo: await env.PUERTA.getByName(lado(pedido)).dame(no) }, { headers: { 'cache-control': 'no-store' } }); }
	if (pedido.headers.get('upgrade') !== 'websocket') return new Response('Se espera WebSocket', { status: 426 });
	const h = new Headers(pedido.headers); h.set('x-lado', lado(pedido)); return (s![1] === 'sala' ? env.CASAS : env.PLAZAS).getByName(s![2]).fetch(new Request(pedido, { headers: h }));
}
export default { fetch: async (pedido: Request, env: Entorno) => (await atenderSalas(pedido, env)) ?? env.ASSETS.fetch(pedido) };
abstract class Sala extends DurableObject<Entorno> {
	protected abstract reparto: Reparto;
	private de(ws: EnchufeNube): Enchufe { return { ficha: ws.deserializeAttachment() as Ficha, manda: (t) => { try { ws.send(t); } catch { /* ya se fue */ } }, cierra: (c, m) => { try { ws.close(c, m); } catch { /* ya se fue */ } } }; }
	protected todos(): Map<EnchufeNube, Enchufe> { return new Map(this.ctx.getWebSockets().filter((w) => w.readyState === WebSocket.OPEN && w.deserializeAttachment()).map((w) => [w, this.de(w)])); }
	async fetch(pedido: Request): Promise<Response> {
		const { 0: cliente, 1: servidor } = new WebSocketPair(), url = new URL(pedido.url), f = await this.reparto.entra([...this.todos().values()], pedido.headers.get('cf-connecting-ip') ?? '', url.pathname.slice(-8), url.searchParams.get('d') ?? '', Date.now());
		if (typeof f === 'number') { servidor.accept(); servidor.close(f, 'no'); } else { this.ctx.acceptWebSocket(servidor); servidor.serializeAttachment({ ...f, lado: pedido.headers.get('x-lado') ?? 'america' }); this.reparto.saluda(this.de(servidor)); this.cambio(); }
		return new Response(null, { status: 101, webSocket: cliente } as ResponseInit);
	}
	webSocketMessage(ws: EnchufeNube, m: string | ArrayBuffer) { const l = this.todos(), yo = l.get(ws); if (!yo) return; this.reparto.recibe(yo, m, [...l.values()], Date.now()); for (const [w, q] of l) if (w.readyState === WebSocket.OPEN && (q === yo || q.ficha.votos.length)) w.serializeAttachment(q.ficha); this.late(); }
	webSocketClose(ws: EnchufeNube) { const l = this.todos(), f = ws.deserializeAttachment() as Ficha | null; if (f) this.reparto.sale({ ...this.de(ws), ficha: f }, [...l.values()].filter((q) => q.ficha.id !== f.id)); try { ws.close(); } catch { /* ya cerró */ } this.cambio(); }
	webSocketError(ws: EnchufeNube) { this.webSocketClose(ws); }
	protected cambio() {}
	protected late() {}
}
export class Casa extends Sala { protected reparto = new Reparto(false); }
export class Plaza extends Sala {
	protected reparto = new Reparto(true); private aviso = 0; private lado = 'america';
	protected cambio() { this.aviso = Date.now(); const c = this.ctx.id.name, l = [...this.todos().keys()], q = l[0]?.deserializeAttachment() as { lado?: string } | undefined; this.lado = q?.lado ?? this.lado; if (c) this.ctx.waitUntil(this.env.PUERTA.getByName(this.lado).cuenta(c, l.length)); }
	protected late() { if (Date.now() - this.aviso > 30000) this.cambio(); }
}
/** La puerta de las plazas: dice a cuál entrar. */
export class Puerta extends DurableObject<Entorno> {
	private portero = new Portero();
	dame(no: string[]) { return this.portero.dame(Date.now(), no); }
	cuenta(codigo: string, n: number) { this.portero.cuenta(codigo, n, Date.now()); }
}
