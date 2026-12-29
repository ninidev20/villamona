// Lo mismo que `sala.ts`, en Bun, para probar en la propia máquina con varios navegadores.
import { join } from 'node:path';
import { type Enchufe, Portero, Reparto } from './reglas';
type Dato = { tipo: string; codigo: string; clave: string; ip: string; yo?: Enchufe };
const salas = new Map<string, { r: Reparto; l: Set<Enchufe> }>(), portero = new Portero();
const puerto = Number(process.env.PORT ?? 8787), raiz = join(import.meta.dir, '..', process.env.DIST ?? 'dist');
const sala = (d: Dato) => { const k = `${d.tipo}/${d.codigo}`; let s = salas.get(k); if (!s) { s = { r: new Reparto(d.tipo === 'plaza'), l: new Set() }; salas.set(k, s); } return s; };
const cuenta = (d: Dato) => { if (d.tipo === 'plaza') portero.cuenta(d.codigo, sala(d).l.size, Date.now()); };
Bun.serve<Dato>({
	port: puerto,
	async fetch(q, sv) {
		const u = new URL(q.url), m = u.pathname.match(/\/(sala|plaza)\/([a-z0-9]{8})$/);
		// Aquí todos vienen de la misma máquina: `?ip=` hace de cuenta que no.
		if (m) return sv.upgrade(q, { data: { tipo: m[1], codigo: m[2], clave: u.searchParams.get('d') ?? '', ip: u.searchParams.get('ip') ?? '' } }) ? undefined : new Response('Se espera WebSocket', { status: 426 });
		if (/\/plaza$/.test(u.pathname)) return Response.json({ codigo: portero.dame(Date.now(), (u.searchParams.get('no') ?? '').split('.')) });
		const f = Bun.file(join(raiz, (u.pathname.endsWith('/') ? `${u.pathname}index.html` : u.pathname).replace(/\.\./g, '')));
		return (await f.exists()) ? new Response(f) : new Response('No encontrado', { status: 404 });
	},
	websocket: {
		async open(w) { const d = w.data, s = sala(d), f = await s.r.entra([...s.l], d.ip, d.codigo, d.clave, Date.now()); if (typeof f === 'number') { w.close(f, 'no'); return; } d.yo = { ficha: f, manda: (t) => void w.send(t), cierra: (c, t) => w.close(c, t) }; s.l.add(d.yo); s.r.saluda(d.yo); cuenta(d); },
		message(w, m) { const d = w.data, s = sala(d); if (d.yo && s.l.has(d.yo)) s.r.recibe(d.yo, m, [...s.l], Date.now()); },
		close(w) { const d = w.data, s = sala(d); if (d.yo && s.l.delete(d.yo)) s.r.sale(d.yo, [...s.l]); cuenta(d); if (!s.l.size) salas.delete(`${d.tipo}/${d.codigo}`); }
	}
});
console.log(`http://localhost:${puerto}`);
