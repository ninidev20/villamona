// El mismo reparto que `sala.ts`, en Bun, para probar en la propia máquina con dos navegadores.
import { join } from 'node:path';
const salas = new Map<string, Set<Bun.ServerWebSocket<{ s: string }>>>(), TOPE = 8, LARGO = 6000;
const puerto = Number(process.env.PORT ?? 8787), raiz = join(import.meta.dir, '..', process.env.DIST ?? 'dist');
Bun.serve<{ s: string }>({
	port: puerto,
	async fetch(q, sv) {
		const u = new URL(q.url), m = u.pathname.match(/\/sala\/([a-z0-9]{8})$/);
		if (m) return sv.upgrade(q, { data: { s: m[1] } }) ? undefined : new Response('Se espera WebSocket', { status: 426 });
		const f = Bun.file(join(raiz, u.pathname === '/' ? 'index.html' : u.pathname.replace(/\.\./g, '')));
		return (await f.exists()) ? new Response(f) : new Response('No encontrado', { status: 404 });
	},
	websocket: {
		open(w) { const l = salas.get(w.data.s) ?? new Set(); if (l.size >= TOPE) { w.close(4000, 'llena'); return; } l.add(w); salas.set(w.data.s, l); },
		message(w, m) { if (typeof m !== 'string' || m.length > LARGO) return; for (const o of salas.get(w.data.s) ?? []) if (o !== w) o.send(m); },
		close(w) { const l = salas.get(w.data.s); l?.delete(w); if (!l?.size) salas.delete(w.data.s); }
	}
});
console.log(`http://localhost:${puerto}`);
