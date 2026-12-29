// El café: caminar entre la barra y las mesas de la terraza, con dos manos y gente sentada esperando.
import { bandeja, humo, maquina, plato } from '../../motor/oficios2';
import { CAFE, MESAS } from '../../motor/centro';
import { escala, giroXYZ, hacia, por } from '../../motor/mates';
import { tintas, type Figura, type Luz, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { BANDEJA, COMER, PLATOS, Salon, TURNO, type Meta, type Pasa, type Plato } from '../../nucleo/oficios/cafe';
import { alAzar } from '../../nucleo/ropa';
import { Actor } from '../actor';
import type { Juego } from '../juego.svelte';
import { Base, type Camara, type Mancha } from './base.svelte';

export const BARRA = [-11.75, -10.75, -9.75, -8.75].map((x) => x + CAFE.x + 9.5);
const ZB = 0.24, YB = 0.785, YM = 0.645, ASIENTO = 0.4;
interface Sitio { x: number; y: number }
export interface VeMesa { estado: string; pide: { p: Plato; ya: boolean }[]; paciencia: number; n: number }
export interface VePuesto { plato: Plato; estado: string; va: number }
interface Quien { a: Actor; modo: 'fuera' | 'viene' | 'mesa' | 'va'; t: number }
export class Cafe extends Base {
	readonly id = 'cafe' as const;
	conmigo = true;
	queda = $state(TURNO); suma = $state(0);
	/** Copia de lo que pasa en el salón, para los botones. */
	mesas: VeMesa[] = $state.raw([]); barra: VePuesto[] = $state.raw([]); lleva: Plato[] = $state.raw([]); cola: Meta[] = $state.raw([]);
	/** Dónde va cada botón en la pantalla. */
	sitios: { mesas: Sitio[]; barra: Sitio[] } = $state.raw({ mesas: [], barra: [] });
	voz: { t: string; bien: boolean; n: number } | null = $state(null);
	readonly s: Salon; private gente: Quien[]; private firma = ''; private antes: [number, number, number]; private vozT = 0; private sirve: { p: Plato; k: number; t: number; n: number }[] = []; private horizontal = true;
	private m: { plato: Record<string, Malla>; maq: Malla[]; bandeja: Malla; humo: Malla };
	constructor(j: Juego, nivel: number, r?: () => number) {
		super(j, nivel, r); const p = j.pintor, y = j.yo;
		this.m = { plato: Object.fromEntries(PLATOS.map((q) => [q.id, p.malla(plato(q.id))])), maq: PLATOS.map((q) => p.malla(maquina(q.id))), bandeja: p.malla(bandeja()), humo: p.malla(humo()) };
		this.s = new Salon(nivel, MESAS, BARRA, this.r, (q) => this.pasa(q)); this.gente = MESAS.map(() => ({ a: new Actor(j.ropero, alAzar(this.r, () => true)), modo: 'fuera', t: 0 }));
		this.antes = [y.x, y.z, y.meta]; y.monta = ''; y.y = 0; y.hacer(''); this.copia();
	}
	get puntaje() { return Math.min(1, this.suma / this.s.c.meta); }
	get cuenta() { const s = this.s; return [`${s.servidos} ${s.servidos === 1 ? 'mesa atendida' : 'mesas atendidas'}, ${s.platos} ${s.platos === 1 ? 'plato servido' : 'platos servidos'}`, s.idos ? `${s.idos} ${s.idos === 1 ? 'persona se cansó' : 'personas se cansaron'} de esperar` : 'Nadie se fue sin comer']; }
	private dice(t: string, bien: boolean) { this.voz = { t, bien, n: (this.voz?.n ?? 0) + 1 }; this.vozT = 2.2; }
	private pasa(p: Pasa) {
		const so = this.j.sonido, k = p.k, g = this.gente?.[k], m = MESAS[k], nombre = (q: number) => PLATOS[q].nombre;
		switch (p.t) {
			case 'empieza': so.son(k === 1 ? 'raspa' : k === 0 ? 'agua' : 'pon'); break;
			case 'listo': so.son('timbre'); this.j.lluvia(BARRA[k], YB + 0.5, ZB + 0.2, T.pBrillo, [0xffffff, 0xffd98a], 5); break;
			case 'recoge': so.son('pon'); break;
			case 'falta': so.son('no'); this.dice('Todavía no está listo.', false); break;
			case 'llena': so.son('no'); this.dice('La bandeja está llena.', false); break;
			case 'quema': so.son('choque'); this.dice(`¡Se quemó el ${nombre(k).toLowerCase()}!`, false); break;
			case 'bota': so.son('quita'); break;
			case 'nada': so.son('no'); this.dice('Eso no fue lo que pidió.', false); break;
			case 'entrega': so.son('moneda'); break;
			case 'completo': so.son('logro'); this.suma = this.s.suma; if (g) { g.a.habla = 0.8; } this.j.lluvia(m[0], 1.25, m[1] - 0.5, T.pCorazon, [0xff7fa4, 0xef3f6b], 9); break;
			case 'sefue': so.son('no'); this.dice('Se cansó de esperar.', false); break;
			case 'llega': so.son('habla', this.r()); if (g) g.a.habla = 0.7; break;
		}
	}
	private copia() {
		const s = this.s, f = JSON.stringify([s.mesas.map((m) => [m.estado, m.faltan, m.n, Math.ceil(m.paciencia * 40)]), s.barra.map((b) => [b.estado, b.estado === 'hace' ? Math.floor(b.t * 8) : 0]), s.bandeja, s.cola]); if (f === this.firma) return; this.firma = f;
		this.mesas = s.mesas.map((m) => { const f = [...m.faltan]; return { estado: m.estado, n: m.n, paciencia: m.paciencia, pide: m.pide.map((p) => { const i = f.indexOf(p); if (i >= 0) f.splice(i, 1); return { p, ya: i < 0 }; }) }; });
		this.barra = s.barra.map((b) => ({ plato: b.plato, estado: b.estado, va: b.estado === 'hace' ? b.t / PLATOS.find((p) => p.id === b.plato)!.t : b.estado === 'libre' ? 0 : 1 })); this.lleva = [...s.bandeja]; this.cola = s.cola.map((q) => ({ ...q }));
	}
	ir(que: Meta['que'], k: number) { const n = this.s.cola.length; this.s.ir({ que, k }); if (this.s.cola.length > n) this.j.sonido.son('toque'); this.copia(); }
	vaciar() { if (this.s.vaciar()) { this.j.sonido.son('quita'); this.copia(); } }
	paso(dt: number) {
		this.t += dt; const s = this.s, antes = s.mesas.map((m) => m.faltan.length); s.paso(dt); this.queda = s.queda; this.vozT -= dt; if (this.voz && this.vozT <= 0) this.voz = null; if (s.queda <= 0) { this.acabo = true; return; }
		s.mesas.forEach((m, k) => { if (m.faltan.length < antes[k]) { const f = [...m.faltan]; for (const p of m.pide) { const i = f.indexOf(p); if (i >= 0) { f.splice(i, 1); continue; } if (!this.sirve.some((q) => q.k === k && q.p === p && q.n === m.n)) this.sirve.push({ p, k, t: 0, n: m.n }); } } });
		for (const q of this.sirve) q.t += dt; this.sirve = this.sirve.filter((q) => { const m = s.mesas[q.k]; return m.n === q.n && (m.estado === 'espera' || m.estado === 'come'); });
		// Yo, con la bandeja al frente.
		const y = this.j.yo; y.x = s.x; y.z = s.z; y.y = 0; y.meta = s.giro; y.marcha = hacia(y.marcha, s.anda ? 1 : 0, 14, dt); if (y.gesto !== 'sirve') y.hacer('sirve');
		this.gente.forEach((g, k) => this.vive(g, k, dt)); this.copia(); this.mide();
	}
	private vive(g: Quien, k: number, dt: number) {
		const m = this.s.mesas[k], [mx, mz] = MESAS[k], a = g.a; g.t += dt;
		if (m.estado === 'llega' && g.modo !== 'viene' && m.t < 1) { g.modo = 'viene'; g.t = 0; a.vestir(alAzar(this.r, () => true)); a.hacer(''); a.x = mx + 0.5; a.z = mz + 3; a.y = 0; }
		if (g.modo === 'viene') { const p1: [number, number] = [mx + 0.5, mz - 0.45], lejos = a.z > mz - 0.35, d: [number, number] = lejos ? p1 : [mx, mz - 0.62]; this.camina(a, d, 3.1, dt); if (m.estado !== 'llega') { g.modo = 'mesa'; a.x = mx; a.z = mz - 0.62; a.y = ASIENTO; a.marcha = 0; a.meta = a.giro = 0; a.hacer('sentado'); } }
		else if (g.modo === 'mesa') { if (m.estado === 'libre') { g.modo = 'va'; g.t = 0; a.y = 0; a.x = mx + 0.5; a.z = mz - 0.45; a.hacer(''); } else { a.meta = m.estado === 'espera' && m.paciencia < 0.3 ? Math.sin(this.t * 22) * 0.12 : 0; if (m.estado === 'come' && this.r() < dt * 2.4) a.habla = 0.35; } }
		else if (g.modo === 'va') { this.camina(a, [mx + 0.5, mz + 6], 3.2, dt); if (g.t > 1.7) g.modo = 'fuera'; }
		if (g.modo !== 'fuera') a.paso(dt, this.t + k);
	}
	private camina(a: Actor, d: [number, number], v: number, dt: number) { const x = d[0] - a.x, z = d[1] - a.z, l = Math.hypot(x, z); if (l < 0.03) { a.marcha = 0; return; } const p = Math.min(l, v * dt); a.x += (x / l) * p; a.z += (z / l) * p; a.meta = Math.atan2(x, z); a.marcha = 1; }
	private mide() { const { pintor: p, ancho, alto } = this.j, q = (x: number, y: number, z: number): Sitio => { const [a, b] = p.pantalla(x, y, z); return { x: Math.round(a * ancho), y: Math.round(b * alto) }; }, n = { mesas: MESAS.map(([x, z]) => q(x, 0.3, z + 0.42)), barra: BARRA.slice(0, this.s.c.platos).map((x) => q(x, YB + 0.64, ZB)) }; const s = this.sitios, l = (a: Sitio[], b: Sitio[]) => a.length === b.length && a.every((v, k) => v.x === b[k].x && v.y === b[k].y); if (!l(n.mesas, s.mesas) || !l(n.barra, s.barra)) this.sitios = n; }
	baja(x: number, y: number) { let d0 = 62, r: [Meta['que'], number] | null = null; const { ancho, alto, pintor: p } = this.j, ve = (que: Meta['que'], k: number, X: number, Y: number, Z: number) => { const [a, b] = p.pantalla(X, Y, Z), d = Math.hypot(a * ancho - x, b * alto - y); if (d < d0) { d0 = d; r = [que, k]; } }; MESAS.forEach(([a, b], k) => ve('mesa', k, a, 0.7, b - 0.2)); this.barra.forEach((_, k) => ve('barra', k, BARRA[k], YB + 0.2, ZB)); if (r) this.ir(r[0], r[1]); }
	tecla(c: string, abajo: boolean) { if (!abajo) return; const n = c.match(/^(?:Digit|Numpad)([1-4])$/)?.[1]; if (n) this.ir('barra', +n - 1); const m = ['KeyQ', 'KeyW', 'KeyE', 'KeyR'].indexOf(c); if (m >= 0) this.ir('mesa', m); if (c === 'KeyX' || c === 'Backspace') this.vaciar(); }
	camara(h: boolean): Camara {
		this.horizontal = h; const asp = this.j.ancho / this.j.alto, bajo = this.j.alto <= 480, fov = h ? 0.62 : 0.72, W = h ? 6.5 : 6.8, H = 3.5, util = h ? (bajo ? 0.84 : 0.72) : 0.6;
		return { mira: [CAFE.x - 0.02, 0.62, 1.5], giro: 0, alza: h ? 0.56 : 0.6, lejos: Math.max(W / (2 * Math.tan(fov / 2) * asp), H / util / (2 * Math.tan(fov / 2))), corre: [0, h ? (bajo ? 0.0 : 0.0) : 0.03], fov };
	}
	figuras(l: Figura[], luces: Luz[], mancha: Mancha) {
		void luces; const nada = tintas([]), f = (malla: Malla, huesos: Float32Array): Figura => ({ malla, huesos, tintas: nada }), en = (x: number, y: number, z: number, k = 1, g = 0) => escala(giroXYZ(x, y, z, 0, g, 0), k, k, k), s = this.s;
		s.barra.forEach((b, k) => { const q = b.estado === 'hace' ? 1 + Math.sin(this.t * 26) * 0.025 : 1; l.push(f(this.m.maq[k], escala(giroXYZ(BARRA[k] - 0.14, YB, ZB - 0.02, 0, 0, b.estado === 'hace' ? Math.sin(this.t * 31) * 0.02 : 0), 1, q, 1))); if (b.estado === 'listo') l.push(f(this.m.plato[b.plato], en(BARRA[k] + 0.28, YB + Math.abs(Math.sin(this.t * 5)) * 0.05, ZB + 0.12, 1.15))); if (b.estado === 'quemado') l.push(f(this.m.humo, en(BARRA[k], YB + 0.42 + Math.sin(this.t * 3) * 0.03, ZB + 0.12))); });
		for (const g of this.gente) if (g.modo !== 'fuera') { l.push(g.a.figura); if (g.modo !== 'mesa') mancha(g.a.x, 0.014, g.a.z, 0.3, 0.26, 0, 0.32); }
		for (const q of this.sirve) { const [x, z] = MESAS[q.k], m = s.mesas[q.k], i = m.pide.indexOf(q.p), n = m.pide.length, k = Math.min(1, q.t * 7) * (m.estado === 'come' ? Math.max(0.25, 1 - (m.t / COMER) * 0.5) : 1); l.push(f(this.m.plato[q.p], en(x + (i - (n - 1) / 2) * 0.23, YM, z + 0.17, k))); }
		const y = this.j.yo, base = por(giroXYZ(y.x, y.y, y.z, 0, y.giro, 0), giroXYZ(0, 0.52 + Math.abs(Math.sin(y.fase)) * 0.018 * y.marcha, 0.29, 0, 0, 0)); l.push(f(this.m.bandeja, base)); s.bandeja.forEach((p, k) => l.push(f(this.m.plato[p], por(base, giroXYZ(s.bandeja.length < 2 ? 0 : k ? 0.1 : -0.1, 0.004, 0, 0, 0, 0)))));
		// A dónde voy.
		const d = s.cola[0]; if (d) { const [x, z] = d.que === 'barra' ? [BARRA[d.k], 0.98] : [MESAS[d.k][0] + 0.56, MESAS[d.k][1] - 0.12]; mancha(x, 0.016, z, 0.24, 0.24, 0, 0.16); }
	}
	irse() { const y = this.j.yo; [y.x, y.z, y.meta] = this.antes; y.hacer(''); y.marcha = 0; for (const g of this.gente) g.a.irse(); const p = this.j.pintor; for (const m of [...Object.values(this.m.plato), ...this.m.maq, this.m.bandeja, this.m.humo]) p.soltar(m); void BANDEJA; }
}
