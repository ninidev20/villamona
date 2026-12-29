// El desfile: quien juega camina hasta la punta de la pasarela, posa tres veces y Fito dice qué le pareció.
import { hacia, uno } from '../motor/mates';
import { Quads, tintas, type Escena, type Figura } from '../motor/pintor';
import { pasarela } from '../motor/oficios';
import { T } from '../motor/losas';
import type { Gesto } from '../motor/animar';
import { VECINOS } from '../nucleo/vecinos';
import { Actor } from './actor';
import { aireDe } from './aire';
import type { Juego } from './juego.svelte';

const POSES: Gesto[] = ['cintura', 'paz', 'heroe'], CAMINA = 2.6, POSA = 1.05;
const SILLAS: [string, number, number][] = [['maruja', -1.5, 0.5], ['fito', -1.55, 1.75], ['nube', 1.5, 0.5], ['abril', 1.55, 1.75], ['chelo', 1.5, -0.75]];
export class Desfile {
	/** Ya posó y toca el veredicto. */
	fin = $state(false);
	private t = 0; private yo: Actor; private gente: Actor[]; private fondo: Figura; private luz = 0; private pose = -1; private cam: number[] = [0, 1.3, 5.2]; private readonly manchas = new Quads(40); private a: [number, number] = [0, 0];
	constructor(private j: Juego, private bien: boolean[]) {
		this.yo = new Actor(j.ropero, $state.snapshot(j.p.aspecto) as Actor['aspecto']); this.yo.z = -3.6; this.yo.y = 0.36;
		this.gente = SILLAS.map(([id, x, z]) => { const a = new Actor(j.ropero, VECINOS.find((v) => v.id === id)!.aspecto); a.x = x; a.z = z; a.giro = a.meta = Math.atan2(-x, 1.4 - z) * 0.8; return a; });
		this.fondo = { malla: j.pintor.malla(pasarela()), huesos: uno(), tintas: tintas([]) };
	}
	paso(dt: number) {
		this.t += dt; const y = this.yo, t = this.t; this.luz = Math.max(0, this.luz - dt * 4);
		if (t < CAMINA) { y.marcha = hacia(y.marcha, 0.85, 10, dt); y.z = -3.6 + (t / CAMINA) * 5.1; y.meta = 0; if (Math.floor(t / 0.32) !== Math.floor((t - dt) / 0.32)) this.j.sonido.son('paso', 1); }
		else {
			y.marcha = hacia(y.marcha, 0, 16, dt); const k = Math.floor((t - CAMINA) / POSA);
			if (k !== this.pose && k < 3) { this.pose = k; y.hacer(POSES[k]); y.meta = [0.35, -0.35, 0][k]; this.luz = 1; this.j.sonido.son('foto'); }
			if (k >= 3 && !this.fin) { this.fin = true; const n = this.bien.filter(Boolean).length; y.hacer(n > 1 ? 'feliz' : ''); this.gente.forEach((g, i) => g.hacer(n === 3 ? (i % 2 ? 'feliz' : 'corazon') : n ? 'saluda' : '')); this.j.sonido.son(n > 1 ? 'logro' : n ? 'moneda' : 'no'); if (n > 1) this.j.lluvia(0, 1.7, 1.5, T.pEstrella, [0xffcf5a, 0xff7fa4, 0xffffff], n * 8); }
		}
		y.paso(dt, t); this.gente.forEach((g, i) => { g.x = SILLAS[i][1]; g.paso(dt, t + i * 1.7); });
	}
	saltar() { if (!this.fin && this.t > 0.3) { this.t = Math.max(this.t, CAMINA + POSA * 3); this.yo.z = 1.5; } }
	escena(dt: number, horizontal: boolean): Escena {
		const cerca = Math.min(1, Math.max(0, (this.t - CAMINA + 0.7) / 1.1)), k = cerca * cerca * (3 - 2 * cerca), lejos = horizontal ? 1 : 1.32, z = this.yo.z, m = this.manchas; m.n = 0;
		const pon = (x: number, y: number, zz: number, w: number, a: number) => m.pon([[x - w, y, zz - w * 0.9], [x - w, y, zz + w * 0.9], [x + w, y, zz + w * 0.9], [x + w, y, zz - w * 0.9]], -1, 0.13, 0.07, 0.2, a);
		pon(this.yo.x, 0.375, z, 0.3, 0.35); for (const g of this.gente) pon(g.x, 0.012, g.z, 0.3, 0.34);
		const ojo = [Math.sin(this.t * 0.5) * 0.35 * (1 - k), 1.45 - k * 0.15, 1.5 + (4.3 - k * 1.15) * lejos]; this.cam = this.t < 0.05 ? ojo : this.cam.map((v, i) => hacia(v, ojo[i], 7, dt));
		const c: [number, number] = this.fin ? (horizontal ? [-0.17, 0] : [0, 0.17]) : [0, 0]; this.a = [hacia(this.a[0], c[0], 6, dt), hacia(this.a[1], c[1], 6, dt)];
		const aire = aireDe(10, true), b = this.luz * 1.6; aire.sol = [0.3, 0.8, 0.55]; aire.solColor = [0.5 + b, 0.46 + b, 0.5 + b]; aire.arriba = [0.44, 0.38, 0.56]; aire.abajo = [0.3, 0.22, 0.36];
		const luces = [-2.6, -0.6, 1.5].flatMap((q, i) => [{ x: 0, y: 2.6, z: q, r: [2.6, 1.7, 2.4][i], g: [1.5, 1.7, 1.9][i], b: [2.0, 2.4, 1.3][i], radio: 3.6 }]);
		return { ojo: this.cam as [number, number, number], mira: [0, 0.98 + k * 0.02, Math.min(1.5, z + 0.5) * (1 - k) + 1.5 * k], fov: 0.62, corre: this.a, t: this.t, figuras: [this.fondo, this.yo.figura, ...this.gente.map((g) => g.figura)], luces, aire, foco: [0, 0.6, 0.3], radio: 3.4, mar: false, manchas: m, chispas: this.j.qChispas, fondo: [0.2, 0.13, 0.33] };
	}
	irse() { this.yo.irse(); this.gente.forEach((g) => g.irse()); this.j.pintor.soltar(this.fondo.malla); }
}
