// Los vehículos en escena: se ponen debajo de quien va montado.
import { cuerpo, pedales, ruedaDe, RUEDAS } from '../motor/vehiculos';
import { giroXYZ, por } from '../motor/mates';
import { tintas, type Figura, type Malla, type Pintor } from '../motor/pintor';
import type { Vehiculo } from '../nucleo/vehiculos';
import type { Actor } from './actor';
export class Rodado {
	private m = new Map<string, Malla>();
	constructor(private pintor: Pintor) {}
	private malla(k: string, h: () => ReturnType<typeof cuerpo>): Malla { let q = this.m.get(k); if (!q) { q = this.pintor.malla(h()); this.m.set(k, q); } return q; }
	/** Agrega a la escena lo que lleva debajo `a`. */
	poner(l: Figura[], a: Actor) {
		const v = a.monta as Vehiculo; if (!v) return;
		const t = tintas([undefined, { a: a.pintura.a, b: a.pintura.a, losa: -1, den: 32 }, { a: a.pintura.b, b: a.pintura.b, losa: -1, den: 32 }]), raiz = giroXYZ(a.x, a.y, a.z, 0, a.giro, 0), c = this.malla(v, () => cuerpo(v));
		const pon = (malla: Malla, h: Float32Array) => l.push({ malla, huesos: h, tintas: t });
		if (v === 'patines') { for (const p of [a.pies.i, a.pies.d]) pon(c, por(raiz, giroXYZ(p[0], p[1] - 0.115, p[2], 0, p[0] < 0 ? -0.12 : 0.12, 0))); return; }
		pon(c, raiz); const R = this.malla(`${v}r`, () => ruedaDe(v)), { r, z, x } = RUEDAS[v];
		for (const q of z) for (const e of x ? [-x, x] : [0]) pon(R, por(raiz, giroXYZ(e, r, q, a.rodo / r, 0, 0)));
		if (v === 'bici') pon(this.malla('pedales', pedales), por(raiz, giroXYZ(0, 0.17, -0.03, a.pedal, 0, 0)));
	}
}
