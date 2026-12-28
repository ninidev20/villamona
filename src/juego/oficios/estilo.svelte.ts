// Estilista: gente que llega con antojos y un perchero con lo justo.
import { giroXYZ, hacia, uno } from '../../motor/mates';
import { Quads, tintas, type Escena, type Figura } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { alAzar, PRENDA, type Aspecto, type Parte } from '../../nucleo/ropa';
import { armar, CURVA_E, HUECOS, pedidoDe, TURNO_E, valeEstilo, type Pedido } from '../../nucleo/oficios/estilo';
import { Actor } from '../actor';
import { aireDe } from '../aire';
import type { Juego } from '../juego.svelte';
import { Base } from './base.svelte';

const FONDOS = [[1, 0.79, 0.84], [0.7, 0.88, 0.95], [1, 0.87, 0.6], [0.82, 0.78, 0.96], [0.72, 0.92, 0.78]];
export class Estilo extends Base {
	readonly id = 'estilo' as const;
	queda = $state(TURNO_E); suma = $state(0); vestidos = $state(0); encantados = 0;
	pedido: Pedido = $state.raw(null as unknown as Pedido);
	lleva: Partial<Record<Parte, number>> = $state({});
	fase: 'llega' | 'viste' | 'opina' = $state('llega');
	/** Qué deseos se cumplieron, cuando ya se mostró. */
	juicio: boolean[] | null = $state(null); frase = $state('');
	hueco = $state(0);
	private a: Actor; private b: Actor; private te = 0; private fondo = [...FONDOS[0]]; private nf = 0; private ax = 3; private bx = -9; private giro = 0; private arrastra: number | null = null; private yaSalio = true;
	readonly huecos: Parte[]; private readonly manchas = new Quads(60); private tarima: Figura; private D = 3; private corre: [number, number] = [0, 0];
	constructor(j: Juego, nivel: number, r?: () => number) {
		super(j, nivel, r); this.huecos = HUECOS[nivel - 1]; this.a = new Actor(j.ropero, alAzar(this.r, () => true)); this.b = new Actor(j.ropero, alAzar(this.r, () => true));
		this.tarima = { malla: j.mallaDe('tarima'), huesos: uno(), tintas: tintas([undefined, { a: 0xfff6e6, b: 0xffffff, losa: -1, den: 32 }, { a: 0xff7fa4, b: 0xffffff, losa: -1, den: 32 }]) }; this.nuevo();
	}
	get puntaje() { return Math.min(1, this.suma / CURVA_E[this.nivel - 1].meta); }
	get cuenta() { return [`${this.vestidos} ${this.vestidos === 1 ? 'persona salió vestida' : 'personas salieron vestidas'}`, `${this.encantados} con todo lo que ${this.encantados === 1 ? 'pidió' : 'pidieron'}`]; }
	private nuevo() { this.pedido = pedidoDe(this.nivel, this.r, this.pedido?.saluda); this.lleva = { ...this.pedido.empieza }; this.juicio = null; this.frase = ''; this.fase = 'llega'; this.te = 0; this.ax = 3.2; this.giro = 0; const q = alAzar(this.r, () => true); this.a.vestir({ ...q, puesto: {} }); this.ponle(); this.a.marcha = 1; }
	private ponle() { const puesto: Aspecto['puesto'] = {}; for (const [k, o] of Object.entries(armar(this.pedido.perchero, this.lleva))) if (o!.p) puesto[k as Parte] = o!.p; if (!puesto.zapatos) puesto.zapatos = { id: 'tenis', a: 0xfff6e6, b: 0xcfc4d6, d: 'liso' }; this.a.vestir({ ...this.a.aspecto, puesto }); }
	opcion(k: Parte) { return this.pedido.perchero[k]![this.lleva[k] ?? 0]; }
	nombre(k: Parte) { const o = this.opcion(k); return o.p ? PRENDA.get(o.p.id)!.nombre : 'Nada'; }
	/** El vestido y el overol ya cubren las piernas. */
	get tapado() { const o = this.pedido.perchero.arriba![this.lleva.arriba ?? 0]; return !!(o.p && PRENDA.get(o.p.id)?.entero); }
	cambia(k: Parte, d: number) { if (this.fase === 'opina') return; const n = this.pedido.perchero[k]!.length; this.lleva = { ...this.lleva, [k]: ((this.lleva[k] ?? 0) + d + n) % n }; this.hueco = this.huecos.indexOf(k); this.ponle(); this.j.sonido.son('viste'); if (this.fase === 'viste') this.a.hacer(''); }
	mostrar() {
		if (this.fase !== 'viste') return; const a = armar(this.pedido.perchero, this.lleva); this.juicio = this.pedido.deseos.map((d) => d.cumple(a)); const n = this.juicio.filter(Boolean).length, de = this.juicio.length; this.vestidos++; this.suma += valeEstilo(n, de); this.fase = 'opina'; this.te = 0; this.giro = 0;
		if (n === de) { this.encantados++; this.a.hacer('modela'); this.frase = ['¡Me encanta!', '¡Así me veo por dentro!', '¡Me lo llevo puesto!', '¡Qué guapura!'][Math.floor(this.r() * 4)]; this.j.sonido.son('logro'); this.j.lluvia(0, 1.5, 0, T.pCorazon, [0xff7fa4, 0xef3f6b, 0xffffff], 14); } else if (n) { this.a.hacer('saluda'); this.frase = 'Mmm, casi casi.'; this.j.sonido.son('moneda'); } else { this.frase = 'Esto no es lo mío.'; this.j.sonido.son('no'); }
	}
	paso(dt: number) {
		this.t += dt; this.te += dt; this.queda = Math.max(0, this.queda - dt);
		if (this.queda <= 0 && this.fase !== 'opina') { this.acabo = true; return; }
		if (this.fase === 'llega') { this.ax = Math.max(0, this.ax - dt * 3.6); this.a.meta = this.ax > 0 ? -1.2 : 0; this.a.marcha = hacia(this.a.marcha, this.ax > 0 ? 1 : 0, 14, dt); if (this.ax <= 0) { this.fase = 'viste'; this.te = 0; this.a.hacer('saluda'); this.a.habla = 0.8; this.j.sonido.son('habla', this.r()); } }
		if (this.fase === 'viste') { this.a.marcha = hacia(this.a.marcha, 0, 14, dt); this.a.meta = this.giro; }
		if (this.fase === 'opina') { this.a.meta = 0; if (this.te > (this.juicio!.every(Boolean) ? 1.7 : 2.3)) { [this.a, this.b] = [this.b, this.a]; this.bx = 0; this.nf = (this.nf + 1) % FONDOS.length; if (this.queda <= 0) { this.acabo = true; return; } this.nuevo(); } }
		if (this.bx > -5) { this.bx -= dt * 3.6; this.b.meta = -1.4; this.b.marcha = hacia(this.b.marcha, 1, 14, dt); if (this.b.gesto) this.b.hacer(''); }
		const alto = (x: number) => (Math.abs(x) < 0.5 ? 0.155 : 0);
		for (const [q, x] of [[this.a, this.ax], [this.b, this.bx]] as const) { q.x = x; q.z = 0; q.y = hacia(q.y, alto(x), 16, dt); q.paso(dt, this.t); }
	}
	baja(x: number) { this.arrastra = x; } mueve(x: number) { if (this.arrastra === null || this.fase !== 'viste') return; this.giro += (x - this.arrastra) * 0.012; this.arrastra = x; } sube() { this.arrastra = null; }
	tecla(c: string, abajo: boolean) {
		if (!abajo) return; const n = this.huecos.length; if (c === 'ArrowUp' || c === 'KeyW') this.hueco = (this.hueco + n - 1) % n; else if (c === 'ArrowDown' || c === 'KeyS') this.hueco = (this.hueco + 1) % n;
		else if (c === 'ArrowLeft' || c === 'KeyA') this.cambia(this.huecos[this.hueco], -1); else if (c === 'ArrowRight' || c === 'KeyD') this.cambia(this.huecos[this.hueco], 1); else if (c === 'Enter' || c === 'Space' || c === 'KeyE') this.mostrar();
	}
	escena(dt: number, horizontal: boolean): Escena {
		const j = this.j, bajo = j.alto <= 480, filas = this.huecos.length, panel = horizontal ? Math.min(410, j.ancho * 0.46) : 0, abajo = horizontal ? 0 : filas * 50 + 82, arriba = horizontal ? 0 : 172, tapa = horizontal ? (bajo ? 0 : 165) : 0, libre = horizontal ? j.alto - tapa - (bajo ? 10 : 30) : Math.max(140, j.alto - abajo - arriba), fov = 0.5;
		// La persona mide 1.35 con todo y tarima, y tiene que entrar en lo que dejan libre los paneles.
		const d = topaD((1.62 * j.alto) / libre / (2 * Math.tan(fov / 2)), horizontal ? (bajo ? 3.4 : 3.6) : 3.2); this.D = this.t < 0.05 ? d : hacia(this.D, d, 8, dt); const c: [number, number] = horizontal ? [bajo ? (215 + j.ancho - panel - 10) / 2 / j.ancho - 0.5 : -(panel + 10) / 2 / j.ancho, -(tapa / 2 / j.alto)] : [0, (abajo - arriba) / 2 / j.alto]; this.corre = this.t < 0.05 ? c : [hacia(this.corre[0], c[0], 8, dt), hacia(this.corre[1], c[1], 8, dt)];
		this.fondo = this.fondo.map((v, k) => hacia(v, FONDOS[this.nf][k], 4, dt)); const m = this.manchas; m.n = 0; const man = (x: number, y: number, w: number, a: number) => m.pon([[x - w, y, -w * 0.9], [x - w, y, w * 0.9], [x + w, y, w * 0.9], [x + w, y, -w * 0.9]], -1, 0.13, 0.07, 0.2, a);
		man(0, -0.02, 0.76, 0.28); man(this.ax, this.a.y + 0.01, 0.3, 0.3); if (this.bx > -5) man(this.bx, this.b.y + 0.01, 0.3, 0.3); const aire = aireDe(10, true); aire.sol = [0.35, 0.72, 0.6]; aire.solColor = [0.86, 0.8, 0.7]; void giroXYZ;
		return { ojo: [0, 0.98, this.D], mira: [0, 0.68, 0], fov, corre: this.corre, t: this.t, figuras: [this.tarima, this.a.figura, ...(this.bx > -5 ? [this.b.figura] : [])], luces: [], aire, foco: [0, 0.6, 0], radio: 2, mar: false, manchas: m, chispas: j.qChispas, fondo: this.fondo };
	}
	irse() { this.a.irse(); this.b.irse(); }
}
const topaD = (v: number, menos: number) => Math.max(v, menos);
