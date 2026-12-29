// El café: cuatro mesas, una barra y una bandeja. Aquí está todo el juego, sin dibujo: se puede probar con un robot.
import { barajar, uno } from './comun';
export type Plato = 'taza' | 'jugo' | 'pan' | 'torta';
export const PLATOS: { id: Plato; nombre: string; /** Segundos para que esté listo. */ t: number; c: number }[] = [{ id: 'taza', nombre: 'Café', t: 2, c: 0x8a4a34 }, { id: 'jugo', nombre: 'Jugo', t: 3, c: 0xffa03c }, { id: 'pan', nombre: 'Pan', t: 3.6, c: 0xe0a050 }, { id: 'torta', nombre: 'Torta', t: 1, c: 0xff86ad }];
/** Por nivel: platos en el menú, mesas abiertas, cuánto piden, paciencia, cada cuánto llega alguien y meta. `quema`: segundos que aguanta el pan en la plancha. */
export const CURVA = [
	{ platos: 2, mesas: 3, pide: 1, paciencia: 34, cada: 5.6, quema: 0, meta: 11 }, { platos: 3, mesas: 4, pide: 1, paciencia: 32, cada: 5, quema: 0, meta: 13 }, { platos: 4, mesas: 4, pide: 2, paciencia: 32, cada: 5, quema: 12, meta: 16 },
	{ platos: 4, mesas: 4, pide: 2, paciencia: 28, cada: 4.4, quema: 9, meta: 17.5 }, { platos: 4, mesas: 4, pide: 3, paciencia: 28, cada: 4, quema: 8, meta: 20 }
] as const;
export const TURNO = 85, BANDEJA = 2, PASO = 4.6, PASILLO = 0.98, COMER = 3.2;
export interface Mesa { x: number; z: number; estado: 'cerrada' | 'libre' | 'llega' | 'espera' | 'come'; pide: Plato[]; faltan: Plato[]; paciencia: number; t: number; /** Cambia con cada cliente. */ n: number }
export interface Puesto { x: number; plato: Plato; estado: 'libre' | 'hace' | 'listo' | 'quemado'; t: number }
export type Meta = { que: 'barra' | 'mesa'; k: number };
export type Pasa = { t: 'empieza' | 'recoge' | 'falta' | 'llena' | 'bota' | 'entrega' | 'completo' | 'nada' | 'sefue' | 'listo' | 'quema' | 'llega'; k: number };
export class Salon {
	queda = TURNO; suma = 0; servidos = 0; idos = 0; platos = 0; bandeja: Plato[] = []; cola: Meta[] = []; x: number; z = PASILLO; giro = 0; anda = false;
	mesas: Mesa[]; barra: Puesto[]; readonly c: (typeof CURVA)[number]; private falta = 0.4; private n = 0;
	constructor(readonly nivel: number, mesas: [number, number][], barra: number[], private r: () => number, private oye: (p: Pasa) => void = () => {}) {
		this.c = CURVA[nivel - 1]; this.mesas = mesas.map(([x, z], k) => ({ x, z, estado: k < this.c.mesas ? 'libre' : 'cerrada', pide: [], faltan: [], paciencia: 1, t: 0, n: 0 }));
		this.barra = barra.slice(0, this.c.platos).map((x, k) => ({ x, plato: PLATOS[k].id, estado: 'libre', t: 0 })); this.x = barra[1] ?? 0;
	}
	get puntaje() { return Math.min(1, this.suma / this.c.meta); }
	/** Agrega un mandado. Repetir el último lo deja igual. */
	ir(m: Meta) { const u = this.cola.at(-1); if (u && u.que === m.que && u.k === m.k) return; if (m.que === 'barra' ? !this.barra[m.k] : this.mesas[m.k]?.estado !== 'espera') return; if (this.cola.length < 4) this.cola.push(m); }
	private destino(m: Meta): [number, number] { if (m.que === 'barra') return [this.barra[m.k].x, PASILLO]; const q = this.mesas[m.k]; return [q.x + 0.56, q.z - 0.12]; }
	paso(dt: number) {
		this.queda = Math.max(0, this.queda - dt);
		// Gente que llega.
		this.falta -= dt; const libres = this.mesas.filter((m) => m.estado === 'libre');
		if (this.falta <= 0 && libres.length && this.queda > 9) { const m = uno(libres, this.r); m.estado = 'llega'; m.t = 0; m.n = ++this.n; m.paciencia = 1; m.pide = barajar([...PLATOS.slice(0, this.c.platos)], this.r).slice(0, 1 + Math.floor(this.r() * this.c.pide)).map((p) => p.id); m.faltan = [...m.pide]; this.falta = this.c.cada * (0.8 + this.r() * 0.4); }
		this.mesas.forEach((m, k) => {
			m.t += dt;
			if (m.estado === 'llega' && m.t > 1.5) { m.estado = 'espera'; m.t = 0; this.oye({ t: 'llega', k }); }
			else if (m.estado === 'espera') { m.paciencia -= dt / this.c.paciencia; if (m.paciencia <= 0) { m.estado = 'libre'; m.t = 0; this.idos++; this.cola = this.cola.filter((q) => q.que !== 'mesa' || q.k !== k); this.falta = Math.max(this.falta, 1.8); this.oye({ t: 'sefue', k }); } }
			else if (m.estado === 'come' && m.t > COMER) { m.estado = 'libre'; m.t = 0; this.falta = Math.max(this.falta, 1.2); }
		});
		this.barra.forEach((b, k) => { b.t += dt; if (b.estado === 'hace' && b.t >= PLATOS.find((p) => p.id === b.plato)!.t) { b.estado = 'listo'; b.t = 0; this.oye({ t: 'listo', k }); } else if (b.estado === 'listo' && b.plato === 'pan' && this.c.quema && b.t > this.c.quema) { b.estado = 'quemado'; b.t = 0; this.oye({ t: 'quema', k }); } });
		// Caminar: por el pasillo de la barra y luego a la mesa.
		const m = this.cola[0]; this.anda = !!m; if (!m) return;
		let resto = PASO * dt; const [dx, dz] = this.destino(m);
		while (resto > 0) {
			const derecho = Math.abs(this.x - dx) < 0.02, [tx, tz] = derecho ? [dx, dz] : Math.abs(this.z - PASILLO) > 0.02 ? [this.x, PASILLO] : [dx, PASILLO], a = tx - this.x, b = tz - this.z, d = Math.hypot(a, b);
			if (d > 0.01) this.giro = Math.atan2(a, b);
			if (d <= resto) { this.x = tx; this.z = tz; resto -= d; if (derecho) { this.cola.shift(); this.giro = m.que === 'barra' ? Math.PI : -Math.PI / 2; this.hace(m); return; } } else { this.x += (a / d) * resto; this.z += (b / d) * resto; return; }
		}
	}
	private hace(m: Meta) {
		const k = m.k;
		if (m.que === 'barra') {
			const b = this.barra[k];
			if (b.estado === 'libre') { b.estado = 'hace'; b.t = 0; this.oye({ t: 'empieza', k }); }
			else if (b.estado === 'hace') this.oye({ t: 'falta', k });
			else if (b.estado === 'quemado') { b.estado = 'libre'; b.t = 0; this.oye({ t: 'bota', k }); }
			else if (this.bandeja.length >= BANDEJA) this.oye({ t: 'llena', k });
			else { this.bandeja.push(b.plato); b.estado = 'libre'; b.t = 0; this.oye({ t: 'recoge', k }); }
			return;
		}
		const q = this.mesas[k]; if (q.estado !== 'espera') return; let dio = false;
		for (const p of [...this.bandeja]) { const i = q.faltan.indexOf(p); if (i >= 0) { q.faltan.splice(i, 1); this.bandeja.splice(this.bandeja.indexOf(p), 1); dio = true; this.platos++; q.paciencia = Math.min(1, q.paciencia + 0.12); } }
		if (!dio) { this.oye({ t: 'nada', k }); return; }
		if (q.faltan.length) { this.oye({ t: 'entrega', k }); return; }
		q.estado = 'come'; q.t = 0; this.servidos++; this.suma += (0.55 + q.pide.length * 0.45) * (0.72 + 0.28 * Math.min(1, q.paciencia * 1.4)); this.oye({ t: 'completo', k });
	}
	vaciar() { if (!this.bandeja.length) return false; this.bandeja = []; return true; }
}
