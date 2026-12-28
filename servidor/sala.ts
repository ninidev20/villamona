// El Worker de las salas: junta a quienes traen el mismo código y reparte lo que dice cada uno. No guarda
// nada: ni nombres, ni casas, ni quién estuvo. SIN ENCENDER: encenderlo se decide aparte.
import { DurableObject } from 'cloudflare:workers';
interface Entorno { SALAS: DurableObjectNamespace<Sala> }
export const TOPE = 8, LARGO = 6000;
export default {
	async fetch(pedido: Request, env: Entorno): Promise<Response> {
		const url = new URL(pedido.url), s = url.pathname.match(/\/sala\/([a-z0-9]{8})$/);
		if (!s) return new Response('No encontrado', { status: 404 });
		if (pedido.headers.get('upgrade') !== 'websocket') return new Response('Se espera WebSocket', { status: 426 });
		if (pedido.headers.get('origin') !== url.origin) return new Response('Origen no permitido', { status: 403 });
		return env.SALAS.getByName(s[1]).fetch(pedido);
	}
};
export class Sala extends DurableObject<Entorno> {
	async fetch(): Promise<Response> {
		const { 0: cliente, 1: servidor } = new WebSocketPair();
		if (this.ctx.getWebSockets().filter((w) => w.readyState === WebSocket.OPEN).length >= TOPE) { servidor.accept(); servidor.close(4000, 'llena'); } else this.ctx.acceptWebSocket(servidor);
		return new Response(null, { status: 101, webSocket: cliente });
	}
	webSocketMessage(ws: WebSocket, m: string | ArrayBuffer) { if (typeof m !== 'string' || m.length > LARGO) return; for (const w of this.ctx.getWebSockets()) if (w !== ws && w.readyState === WebSocket.OPEN) w.send(m); }
	webSocketClose(ws: WebSocket) { ws.close(); }
}
