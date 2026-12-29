// El puesto de raspados: llega gente, pide, espera y se cansa.
import { encima, hielo, puesto, REBANADAS, vaso } from '../../motor/oficios';
import { escala, giroXYZ, hacia, uno } from '../../motor/mates';
import { tintas, type Figura, type Luz, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { calificar, CURVA, ENCIMA, pedir, SIROPE, SIROPES, TURNO, valor, vasoVacio, type Vaso } from '../../nucleo/oficios/raspados';
import { alAzar } from '../../nucleo/ropa';
import { Actor } from '../actor';
import type { Juego } from '../juego.svelte';
import { Base, type Camara, type Mancha } from './base.svelte';

const X = 6, Z = 3.3, BLANCO = 0xf4fbff, VX = X + 0.42, TARIMA = 0.27;
interface Cliente { a: Actor; pide: Vaso; paciencia: number; estado: 'viene' | 'espera' | 'contento' | 'molesto'; t: number }
export class Raspados extends Base {
	readonly id = 'raspados' as const;
	queda = $state(TURNO);
	pide: Vaso | null = $state(null);
	mio: Vaso = $state(vasoVacio());
	/** De 0 a 1. */
	paciencia = $state(1);
	raspando = $state(false);
	/** Lo que dijo el último cliente. */
	voz: { t: string; n: number; bien: boolean } | null = $state(null);
	suma = $state(0); servidos = $state(0); perfectos = 0; idos = 0; racha = $state(0);
	readonly c: (typeof CURVA)[number];
	readonly siropes: typeof SIROPES; readonly encimas: typeof ENCIMA;
	private fila: Cliente[] = [];
	private m: { puesto: Malla; vaso: Malla; hielo: Malla; encima: Record<string, Malla> };
	private salto = 0; private ve = 0; private sal = 0;
	constructor(j: Juego, nivel: number, r?: () => number) {
		super(j, nivel, r); this.c = CURVA[nivel - 1]; this.siropes = SIROPES.slice(0, this.c.s); this.encimas = ENCIMA.slice(0, this.c.e);
		const p = j.pintor; this.m = { puesto: p.malla(puesto(this.siropes.map((s) => s.c))), vaso: p.malla(vaso()), hielo: p.malla(hielo()), encima: Object.fromEntries(ENCIMA.map((e) => [e.id, p.malla(encima(e.id))])) };
		for (let k = 0; k < 3; k++) { const a = new Actor(j.ropero, alAzar(this.r, () => true)); this.fila.push({ a, pide: pedir(nivel, this.r), paciencia: 1, estado: 'viene', t: 0 }); a.x = X + 2.2 + k * 0.9; a.z = Z - 0.95; a.giro = a.meta = -1.5; }
	}
	get primero() { return this.fila[0]; }
	get puntaje() { return Math.min(1, this.suma / this.c.meta); }
	get cuenta() { return [`${this.servidos === 1 ? '1 raspado vendido' : `${this.servidos} raspados vendidos`}, ${this.perfectos === 1 ? '1 perfecto' : `${this.perfectos} perfectos`}`, this.idos ? this.idos === 1 ? '1 persona se cansó de esperar' : `${this.idos} personas se cansaron de esperar` : 'Nadie se fue sin su raspado']; }
	paso(dt: number) {
		this.t += dt; this.queda = Math.max(0, this.queda - dt); if (this.queda <= 0 && !this.acabo) { this.raspando = false; this.acabo = true; return; }
		if (this.raspando && this.primero.estado === 'espera') { this.mio.hielo = Math.min(1, this.mio.hielo + dt * 0.62); this.sal -= dt; if (this.sal <= 0) { this.sal = 0.09; this.j.sonido.son('raspa'); this.j.chispa(VX + (this.r() - 0.5) * 0.1, 1.42, Z + 0.18, (this.r() - 0.5) * 0.3, -0.5, 0.1, T.pBrillo, 0xffffff, 0.3, 0.03); } }
		this.fila.forEach((c, k) => {
			const a = c.a; c.t += dt; let mx = X - 0.3 + k * 0.95 + (k ? 0.55 : 0), mz = Z - 0.8 - (k ? 0.15 : 0);
			if (c.estado === 'contento' || c.estado === 'molesto') { if (c.t < 0.85) { mx = a.x; mz = a.z; } else { mx = X - 4.2; mz = Z - 1.25; } }
			const dx = mx - a.x, dz = mz - a.z, d = Math.hypot(dx, dz), v = c.estado === 'viene' ? 2.6 : 2.2;
			if (d > 0.05) { const p = Math.min(d, v * dt); a.x += (dx / d) * p; a.z += (dz / d) * p; a.marcha = hacia(a.marcha, 1, 10, dt); a.meta = Math.atan2(dx, dz); if (a.gesto) a.hacer(''); }
			else { a.marcha = hacia(a.marcha, 0, 12, dt); a.meta = 0; if (k === 0 && c.estado === 'viene') { c.estado = 'espera'; c.t = 0; this.pide = c.pide; this.paciencia = 1; a.habla = 0.7; this.j.sonido.son('habla', this.r()); } }
			if (c.estado === 'espera') { c.paciencia = Math.max(0, c.paciencia - dt / this.c.paciencia); this.paciencia = c.paciencia; if (c.paciencia <= 0) { c.estado = 'molesto'; c.t = 0.4; this.idos++; this.racha = 0; this.dice('Esperé mucho. Mejor vuelvo otro día.', false); this.j.sonido.son('no'); this.limpiar(); } }
			// Detrás del puesto hay una tarima: así se les ve la cara.
			a.y = hacia(a.y, Math.abs(a.x - X - 0.35) < 2.15 ? TARIMA : 0, 14, dt); a.paso(dt, this.t + k);
		});
		const c = this.primero; if ((c.estado === 'contento' || c.estado === 'molesto') && c.a.x < X - 3.6) { this.fila.shift(); c.a.vestir(alAzar(this.r, () => true)); c.a.x = X + 3.4; c.a.z = Z - 0.95; c.estado = 'viene'; c.pide = pedir(this.nivel, this.r); c.paciencia = 1; c.t = 0; this.fila.push(c); }
		// Mientras quien ya compró se aleja, la fila avanza.
		else if ((c.estado === 'contento' || c.estado === 'molesto') && c.t > 0.95 && this.fila[1].estado === 'viene') { this.fila = [this.fila[1], this.fila[2], c]; }
		const ido = this.fila[2]; if (ido && (ido.estado === 'contento' || ido.estado === 'molesto') && ido.a.x < X - 3.6) { ido.a.vestir(alAzar(this.r, () => true)); ido.a.x = X + 3.6; ido.a.z = Z - 0.95; ido.estado = 'viene'; ido.pide = pedir(this.nivel, this.r); ido.paciencia = 1; ido.t = 0; }
		this.salto = Math.max(0, this.salto - dt * 4); this.ve = hacia(this.ve, this.mio.hielo, 16, dt);
	}
	private limpiar() { this.pide = null; this.mio = vasoVacio(); this.raspando = false; }
	private dice(t: string, bien: boolean) { this.voz = { t, bien, n: (this.voz?.n ?? 0) + 1 }; }
	raspar(si: boolean) { this.raspando = si && this.primero.estado === 'espera'; }
	echar(id: string) {
		if (this.primero.estado !== 'espera') return;
		if (this.mio.hielo < 0.12) { this.j.sonido.son('no'); this.dice('Primero el hielo.', false); return; }
		if (this.mio.capas.length >= 3) { this.j.sonido.son('no'); return; }
		this.mio.capas.push(id); this.salto = 1; this.j.sonido.son('agua'); for (let k = 0; k < 6; k++) this.j.chispa(VX + (this.r() - 0.5) * 0.18, 1.3 + this.r() * 0.15, Z + 0.2, 0, -0.5, 0, T.pBrillo, SIROPE.get(id)!.c, 0.35, 0.035);
	}
	poner(id: string) { if (this.primero.estado !== 'espera' || this.mio.hielo < 0.12) { this.j.sonido.son('no'); return; } const e = this.mio.encima, k = e.indexOf(id); if (k < 0) e.push(id); else e.splice(k, 1); this.salto = 1; this.j.sonido.son('pon'); }
	botar() { if (this.mio.hielo > 0) this.j.sonido.son('quita'); this.mio = vasoVacio(); }
	entregar() {
		const c = this.primero; if (c.estado !== 'espera' || this.mio.hielo < 0.05) { this.j.sonido.son('no'); return; }
		const n = calificar(c.pide, this.mio), v = valor(n, c.paciencia); this.servidos++; this.suma += v; c.t = 0;
		if (n >= 0.98) { this.perfectos++; this.racha++; c.estado = 'contento'; c.a.hacer('feliz'); this.j.sonido.son('logro'); this.j.lluvia(c.a.x, 1.2, c.a.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 9); this.dice(this.racha > 2 ? `¡${this.racha} perfectos seguidos!` : ['¡Así mismito!', '¡Qué rico!', '¡Perfecto!'][Math.floor(this.r() * 3)], true); }
		else { this.racha = 0; const bien = n >= 0.5; c.estado = bien ? 'contento' : 'molesto'; if (bien) c.a.hacer('saluda'); this.j.sonido.son(bien ? 'moneda' : 'no'); this.dice(bien ? (Math.abs(c.pide.hielo - this.mio.hielo) > 0.075 ? 'Casi: fíjate en la marca del hielo.' : c.pide.capas.join() !== this.mio.capas.join() ? 'Rico, pero el sirope no era así.' : 'Bien, aunque lo de encima no era ese.') : 'Eso no fue lo que pedí.', bien); }
		this.limpiar();
	}
	tecla(c: string, abajo: boolean) {
		if (c === 'Space') { this.raspar(abajo); return; } if (!abajo) return;
		const k = c.match(/^(?:Digit|Numpad)([1-9])$/)?.[1]; if (k) { const n = +k - 1; if (n < this.siropes.length) this.echar(this.siropes[n].id); else if (n - this.siropes.length < this.encimas.length) this.poner(this.encimas[n - this.siropes.length].id); }
		if (c === 'Enter' || c === 'KeyE') this.entregar(); if (c === 'Backspace' || c === 'KeyX') this.botar();
	}
	camara(h: boolean): Camara { return { mira: [X + (h ? 0 : 0.06), h ? 1.0 : 1.0, Z - 0.2], giro: 0, alza: 0.24, lejos: h ? 2.7 : 3.1, corre: h ? [0, 0.09] : [0, 0.05], fov: h ? 0.8 : 0.86 }; }
	figuras(l: Figura[], luces: Luz[], mancha: Mancha) {
		const f = (malla: Malla, huesos = uno(), t = tintas([])): Figura => ({ malla, huesos, tintas: t }), en = (x: number, y: number, z: number, k = 1, ky = k) => escala(giroXYZ(x, y, z, 0, 0, 0), k, ky, k);
		l.push(f(this.m.puesto, giroXYZ(X, 0, Z, 0, 0, 0)));
		for (const c of this.fila) { l.push(c.a.figura); mancha(c.a.x, c.a.y + 0.02, c.a.z, 0.3, 0.26, 0, 0.32); }
		const vy = 0.845, s = 1 + Math.sin(this.salto * Math.PI) * 0.05, zz = Z + 0.2, a = Math.max(0.02, this.ve), n = this.mio.capas.length;
		l.push(f(this.m.vaso, en(VX, vy, zz, s, 2 - s)));
		if (this.mio.hielo > 0.01) {
			const t = tintas([undefined, ...Array.from({ length: REBANADAS }, (_, k) => { const c = n ? SIROPE.get(this.mio.capas[Math.min(n - 1, Math.floor((k * n) / REBANADAS))])!.c : BLANCO; return { a: c, b: 0xffffff, losa: -1, den: 32 }; })]);
			const alto = 0.22 + a * 1.15; l.push(f(this.m.hielo, en(VX, vy + 0.262, zz, s, alto * (2 - s)), t));
			for (const e of this.mio.encima) l.push(f(this.m.encima[e], en(VX, vy + 0.262 + 0.26 * alto * (2 - s), zz, 1)));
		}
		void luces;
	}
	irse() { for (const c of this.fila) c.a.irse(); const p = this.j.pintor; for (const m of [this.m.puesto, this.m.vaso, this.m.hielo, ...Object.values(this.m.encima)]) p.soltar(m); }
}
