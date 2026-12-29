// El reparto: la moto, el vecindario visto desde arriba y una casa que brilla.
import { carrito, casita, flecha, paquete, rombo, vecindario } from '../../motor/oficios2';
import { escala, giroCorto, giroXYZ, hacia, por, uno as identidad } from '../../motor/mates';
import { Quads, tintas, type Escena, type Figura, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { CASITAS, CIRCULO, guia, HONDO, LARGO, TURNO, Vuelta, type Casita, type Pasa } from '../../nucleo/oficios/reparto';
import { alAzar } from '../../nucleo/ropa';
import { Actor } from '../actor';
import { aireDe } from '../aire';
import type { Juego } from '../juego.svelte';
import { Base } from './base.svelte';

const PARED = [0xffd98a, 0xffb3a6, 0xb9e4f7, 0xc8f0c8, 0xe3d3f7, 0xfff0d6, 0xffc9dc, 0xa9e8dd], TECHO = [0xef7b45, 0x148a94, 0xef3f6b, 0x6a5cc0, 0x3f9d57, 0x4a8fe0], PUERTA = [0xef3f6b, 0xffb52e, 0x35c3b8, 0x4a8fe0, 0xa57be8], CARRO = [0xffb52e, 0x35c3b8, 0xff7fa4, 0x57a8f0, 0xa57be8, 0x6cc152], CINTA = [0xef3f6b, 0x35c3b8, 0xa57be8, 0xffb52e];
const t1 = (a: number, b = a, c = a) => tintas([undefined, ...[a, b, c].map((q) => ({ a: q, b: q, losa: -1, den: 32 }))]);
export class Reparto extends Base {
	readonly id = 'reparto' as const;
	queda = $state(TURNO); suma = $state(0); entregas = $state(0); cuidado = $state(1);
	voz: { t: string; bien: boolean; n: number } | null = $state(null);
	/** El dedo en la pantalla: dónde empezó y dónde va. */
	palanca: { x: number; y: number; dx: number; dy: number } | null = $state(null);
	readonly s: Vuelta; private vozT = 0; private teclas = new Set<string>(); private ojo: [number, number, number] = [0, 12, 8]; private mira: [number, number, number] = [0, 0, 0]; private apunta = 0; private tiembla = 0; private cual = 0; private humoT = 0;
	private m: { suelo: Malla; casas: Malla[]; carro: Malla; paquete: Malla; rombo: Malla; flecha: Malla }; private quietas: { f: Figura; x: number; z: number }[]; private readonly manchas = new Quads(300); private antes: [number, number, number]; private espera: { a: Actor; c: Casita }; private feliz: { a: Actor; t: number };
	constructor(j: Juego, nivel: number, r?: () => number) {
		super(j, nivel, r); const p = j.pintor, y = j.yo; this.m = { suelo: p.malla(vecindario()), casas: [p.malla(casita(0)), p.malla(casita(1))], carro: p.malla(carrito()), paquete: p.malla(paquete()), rombo: p.malla(rombo()), flecha: p.malla(flecha()) };
		this.quietas = CASITAS.map((c) => ({ x: c.x, z: c.z, f: { malla: this.m.casas[(c.n * 3 + (c.n >> 2)) % 2], huesos: escala(giroXYZ(c.x, 0.12, c.z, 0, c.s > 0 ? 0 : Math.PI, 0), 1, 0.8, 1), tintas: t1(PARED[(c.n * 5) % PARED.length], TECHO[(c.n * 7) % TECHO.length], PUERTA[(c.n * 3) % PUERTA.length]) } }));
		this.antes = [y.x, y.z, y.meta]; y.hacer(''); y.y = 0; this.s = new Vuelta(nivel, this.r, (q) => this.pasa(q)); this.espera = { a: new Actor(j.ropero, alAzar(this.r, () => true)), c: this.s.meta }; this.feliz = { a: new Actor(j.ropero, alAzar(this.r, () => true)), t: 0 }; this.enPuerta(); y.giro = y.meta = this.s.giro; this.mira = [this.s.x, 0, this.s.z];
	}
	get puntaje() { return Math.min(1, this.suma / this.s.c.meta); }
	get cuenta() { const s = this.s; return [`${s.entregas === 1 ? '1 paquete entregado' : `${s.entregas} paquetes entregados`}, ${s.perfectas} sin un rasguño`, s.golpes ? s.golpes === 1 ? '1 golpe en el camino' : `${s.golpes} golpes en el camino` : 'Ni un solo golpe']; }
	private dice(t: string, bien: boolean) { this.voz = { t, bien, n: (this.voz?.n ?? 0) + 1 }; this.vozT = 1.8; }
	private enPuerta() { const c = this.s.meta, a = this.espera.a; this.espera.c = c; a.x = c.x + 0.42; a.z = c.z + c.s * 1.42; a.y = 0.13; a.giro = a.meta = c.s > 0 ? 0 : Math.PI; a.marcha = 0; a.hacer(''); }
	private pasa(p: Pasa) {
		const s = this.s, so = this.j.sonido;
		if (p.t === 'golpe') { so.son('choque'); this.tiembla = Math.min(1, p.fuerza / 8); this.dice(s.cuidado > 0.4 ? '¡Cuidado con el paquete!' : '¡Pobre paquete!', false); for (let k = 0; k < 8; k++) this.j.chispa(s.x, 0.5, s.z, (this.r() - 0.5) * 3, 1.4, (this.r() - 0.5) * 3, T.pEstrella, [0xffd35c, 0xffffff][k % 2], 0.5, 0.14); }
		if (p.t === 'charco') { so.son('agua'); for (let k = 0; k < 8; k++) this.j.chispa(s.x + (this.r() - 0.5) * 0.6, 0.15, s.z + (this.r() - 0.5) * 0.6, (this.r() - 0.5) * 2, 1.5, (this.r() - 0.5) * 2, T.pBrillo, 0xbfefff, 0.5, 0.1); }
		if (p.t === 'entrega') {
			const bien = s.suma - this.suma > 0.99, v = this.espera; so.son('logro'); so.son('moneda'); this.dice(bien ? ['¡Intacto!', '¡Llegó perfecto!', '¡Qué rapidez!'][Math.floor(this.r() * 3)] : 'Entregado, con golpecitos.', true);
			[this.feliz.a, v.a] = [v.a, this.feliz.a]; this.feliz.t = 2.2; this.feliz.a.hacer('feliz'); this.j.lluvia(v.c.px, 1.2, v.c.pz, T.pCorazon, [0xff7fa4, 0xef3f6b, 0xffd35c], 12); v.a.vestir(alAzar(this.r, () => true)); this.enPuerta(); this.suma = s.suma; this.entregas = s.entregas; this.cual++;
		}
	}
	paso(dt: number) {
		this.t += dt; const k = (a: string, b: string) => (this.teclas.has(a) || this.teclas.has(b) ? 1 : 0), s = this.s, p = this.palanca; let x = k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft'), z = k('KeyS', 'ArrowDown') - k('KeyW', 'ArrowUp'); if (p) { const l = Math.hypot(p.dx, p.dy), q = Math.min(1, l / 52); if (l > 7) { x = (p.dx / l) * q; z = (p.dy / l) * q; } }
		// Dos pasos cortos por cuadro: así no se traspasa nada en un aparato lento.
		for (let e = 0; e < 2; e++) s.paso(dt / 2, x, z);
		this.queda = s.queda; this.cuidado = s.cuidado; this.vozT -= dt; if (this.voz && this.vozT <= 0) this.voz = null; if (s.queda <= 0) { this.acabo = true; return; }
		const y = this.j.yo; y.monta = 'moto'; y.pintura = this.j.p.garaje.moto ?? { a: 0xef3f6b, b: 0xfff6e6 }; y.x = s.x; y.z = s.z; y.y = 0; y.giro = y.meta = s.giro; y.rapidez = s.v; y.marcha = Math.min(1, s.v / 6); if (y.gesto) y.hacer('');
		const [gx, gz] = guia(s.x, s.z, s.meta); this.apunta += giroCorto(Math.atan2(gx - s.x, gz - s.z) - this.apunta) * (1 - Math.exp(-10 * dt)); this.tiembla = Math.max(0, this.tiembla - dt * 3); this.feliz.t -= dt;
		const e = this.espera.a; e.tg += 0; if (!e.gesto && Math.hypot(s.x - e.x, s.z - e.z) < 9 && this.r() < dt) e.hacer('saluda'); e.paso(dt, this.t); if (this.feliz.t > 0) this.feliz.a.paso(dt, this.t);
		if (s.v > 2 && (this.humoT -= dt) < 0) { this.humoT = 0.12; this.j.chispa(s.x - Math.sin(s.giro) * 0.6, 0.2, s.z - Math.cos(s.giro) * 0.6, 0, 0.5, 0, T.pBrillo, 0xffffff, 0.4, 0.07); }
	}
	baja(x: number, y: number) { this.palanca = { x, y, dx: 0, dy: 0 }; }
	mueve(x: number, y: number) { const p = this.palanca; if (!p) return; let dx = x - p.x, dy = y - p.y; const l = Math.hypot(dx, dy), n = { x: p.x, y: p.y, dx, dy }; if (l > 62) { dx *= 62 / l; dy *= 62 / l; n.x = x - dx; n.y = y - dy; n.dx = dx; n.dy = dy; } this.palanca = n; }
	sube() { this.palanca = null; }
	tecla(c: string, abajo: boolean) { if (abajo) this.teclas.add(c); else { this.teclas.delete(c); if (c === 'Space') this.teclas.clear(); } }
	escena(dt: number, horizontal: boolean): Escena {
		const s = this.s, j = this.j, bajo = j.alto <= 480, fov = 0.62, alza = 1.1, lejos = horizontal ? (bajo ? 14.5 : 16.5) : 19, X = LARGO / 2, Z = HONDO / 2, asp = j.ancho / j.alto, mx = Math.max(0, X + 2 - Math.tan(fov / 2) * asp * lejos), cx = Math.max(-mx, Math.min(mx, s.x + s.vx * 0.42)), cz = Math.max(-Z + 4, Math.min(Z - 3.5, s.z + s.vz * 0.42)), q = this.t < 0.1 ? 1e3 : 3.6;
		this.mira = [hacia(this.mira[0], cx, q, dt + 0.0001), 0, hacia(this.mira[2], cz, q, dt + 0.0001)]; const te = this.tiembla * 0.16, ax = Math.sin(this.t * 71) * te, az = Math.cos(this.t * 63) * te; this.ojo = [this.mira[0] + ax, Math.sin(alza) * lejos, this.mira[2] + Math.cos(alza) * lejos + az];
		const l: Figura[] = [], m = this.manchas, nada = tintas([]), lx = Math.tan(fov / 2) * asp * lejos + 4; m.n = 0;
		const man = (x: number, z: number, w: number, d: number, g: number, a: number, y = 0.012, losa = -1, c = [0.13, 0.07, 0.2]) => { const co = Math.cos(g), se = Math.sin(g), k = (u: number, v: number) => [x + u * co + v * se, y, z - u * se + v * co]; m.pon([k(-w, -d), k(-w, d), k(w, d), k(w, -d)], losa, c[0], c[1], c[2], a); };
		l.push({ malla: this.m.suelo, huesos: identidad(), tintas: nada }); for (const c of this.quietas) if (Math.abs(c.x - this.mira[0]) < lx && c.z > this.mira[2] - 17 && c.z < this.mira[2] + 10) l.push(c.f);
		for (const c of s.charcos) { for (let e = 0; e < 4; e++) man(c.x + Math.cos(e * 1.9 + c.r * 9) * c.r * 0.3, c.z + Math.sin(e * 1.9 + c.r * 9) * c.r * 0.24, c.r * (0.72 - e * 0.05), c.r * (0.62 - e * 0.04), e * 0.7, 0.75, 0.011 + e * 0.0006, -1, [0.45, 0.8, 0.95]); man(c.x + 0.1, c.z - 0.1, c.r * 0.36, c.r * 0.26, 0.4, 0.7, 0.015, -1, [0.9, 1, 1]); }
		for (const c of s.carros) { l.push({ malla: this.m.carro, huesos: giroXYZ(c.x, Math.abs(Math.sin(this.t * 9 + c.c)) * 0.012, c.z, 0, c.giro, 0), tintas: t1(CARRO[c.c % CARRO.length]) }); man(c.x, c.z, 0.55, 0.95, c.giro, 0.42); }
		// La casa que espera: un círculo en el piso, un rombo encima y alguien en la puerta.
		const g = s.meta, la = 1 + Math.sin(this.t * 5) * 0.06; for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2 + this.t * 0.7; man(g.px + Math.cos(a) * CIRCULO * la, g.pz + Math.sin(a) * CIRCULO * la, 0.09, 0.17, -a, 0.95, 0.03, 999, [1, 0.75, 0.24]); } man(g.px, g.pz, CIRCULO, CIRCULO, 0, 0.5, 0.02, -1, [1, 0.85, 0.4]);
		l.push({ malla: this.m.rombo, huesos: giroXYZ(g.x, 2.6 + Math.sin(this.t * 3) * 0.14, g.z, 0, this.t * 2.2, 0), tintas: nada }, this.espera.a.figura); man(this.espera.a.x, this.espera.a.z, 0.3, 0.26, 0, 0.3, 0.145); if (this.feliz.t > 0) { l.push(this.feliz.a.figura); man(this.feliz.a.x, this.feliz.a.z, 0.3, 0.26, 0, 0.3, 0.145); }
		const y = j.yo, raiz = giroXYZ(s.x, 0, s.z, 0, s.giro, 0); l.push(y.figura); j.rodado.poner(l, y); man(s.x, s.z, 0.34, 0.72, s.giro, 0.42); const roto = (1 - s.cuidado) * 0.5; l.push({ malla: this.m.paquete, huesos: por(raiz, giroXYZ(0, 0.5 + Math.abs(Math.sin(this.t * 13)) * 0.012 * Math.min(1, s.v / 4), -0.53, roto * 0.3, 0, Math.sin(this.cual * 2.4) * 0.06 + roto * 0.35)), tintas: t1(CINTA[this.cual % CINTA.length]) });
		const R = 1.25 + Math.sin(this.t * 6) * 0.06; if (Math.hypot(s.x - g.px, s.z - g.pz) > 2.6) l.push({ malla: this.m.flecha, huesos: giroXYZ(s.x + Math.sin(this.apunta) * R, 0.16, s.z + Math.cos(this.apunta) * R, 0, this.apunta, 0), tintas: nada });
		const aire = aireDe(11, false); return { ojo: this.ojo, mira: this.mira, fov, corre: [0, horizontal ? -0.02 : 0], t: this.t, figuras: l, luces: [], aire, foco: [this.mira[0], 0, this.mira[2] - 1], radio: horizontal ? 13 : 11.5, mar: false, manchas: m, chispas: j.qChispas };
	}
	irse() { const y = this.j.yo; [y.x, y.z, y.meta] = this.antes; y.giro = y.meta; y.monta = ''; y.rapidez = 0; y.marcha = 0; y.hacer(''); this.espera.a.irse(); this.feliz.a.irse(); const p = this.j.pintor; for (const m of [this.m.suelo, ...this.m.casas, this.m.carro, this.m.paquete, this.m.rombo, this.m.flecha]) p.soltar(m); }
}
