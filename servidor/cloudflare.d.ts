// Lo poco de Cloudflare que usa `sala.ts`. Sus tipos completos chocan con los de Bun y los del navegador.
interface EnchufeNube extends WebSocket { accept(): void; serializeAttachment(q: unknown): void; deserializeAttachment(): unknown }
interface EspacioNube<T> { getByName(nombre: string): { [K in keyof T]: T[K] extends (...a: infer A) => infer R ? (...a: A) => Promise<Awaited<R>> : never } & { fetch(r: Request): Promise<Response> } }
declare const WebSocketPair: { new (): { 0: EnchufeNube; 1: EnchufeNube } };
declare module 'cloudflare:workers' {
	export class DurableObject<E = unknown> { protected ctx: { id: { name?: string }; waitUntil(p: Promise<unknown>): void; acceptWebSocket(w: EnchufeNube): void; getWebSockets(): EnchufeNube[] }; protected env: E; constructor(ctx: unknown, env: E); }
}
