// Pesca: qué hay en el mar, cómo pelea cada pez y cómo aguanta el hilo.
import { topar } from '../../motor/mates';
export interface Pez { id: string; nombre: string; /** Largo en centímetros. */ cm: [number, number]; vale: number; /** Qué tan duro pelea, de 0 a 1. */ brio: number; raro: number; nivel: number; cuerpo: [number, number, number]; forma: 'pez' | 'globo' | 'plano' | 'largo' | 'cosa'; dice: string }
export const PECES: Pez[] = [
	{ id: 'sardina', nombre: 'Sardina', cm: [10, 22], vale: 0.55, brio: 0.05, raro: 10, nivel: 1, cuerpo: [0x8fb4d9, 0xeaf3f7, 0x4a6f9c], forma: 'pez', dice: 'Chiquita, pero cuenta.' },
	{ id: 'jurel', nombre: 'Jurel', cm: [28, 55], vale: 0.8, brio: 0.25, raro: 8, nivel: 1, cuerpo: [0x9fc7b0, 0xfff1b8, 0xe0b52e], forma: 'pez', dice: 'Con patacones, por favor.' },
	{ id: 'pargo', nombre: 'Pargo rojo', cm: [30, 68], vale: 1, brio: 0.38, raro: 7, nivel: 1, cuerpo: [0xef5a4e, 0xffd0c0, 0xc93a34], forma: 'pez', dice: '¡Ese es el del domingo!' },
	{ id: 'globo', nombre: 'Pez globo', cm: [14, 34], vale: 0.95, brio: 0.2, raro: 5, nivel: 1, cuerpo: [0xffd35c, 0xfff6e6, 0xc98a2e], forma: 'globo', dice: 'Se infló del susto.' },
	{ id: 'corvina', nombre: 'Corvina', cm: [38, 84], vale: 1.1, brio: 0.45, raro: 6, nivel: 2, cuerpo: [0xc9d3dc, 0xffffff, 0x8f9fb0], forma: 'pez', dice: 'Huele a ceviche.' },
	{ id: 'loro', nombre: 'Pez loro', cm: [26, 56], vale: 1.2, brio: 0.4, raro: 5, nivel: 2, cuerpo: [0x2ec4b6, 0xff86ad, 0x3b7de0], forma: 'pez', dice: 'No habla. Ya le pregunté.' },
	{ id: 'mantarraya', nombre: 'Raya', cm: [45, 110], vale: 1.35, brio: 0.55, raro: 4, nivel: 3, cuerpo: [0x6b6f9e, 0xf1ecf7, 0x4b4f7c], forma: 'plano', dice: 'Vuela debajo del agua.' },
	{ id: 'sierra', nombre: 'Sierra', cm: [55, 120], vale: 1.4, brio: 0.68, raro: 4, nivel: 3, cuerpo: [0x5f8fc7, 0xeaf3f7, 0xffc93c], forma: 'largo', dice: 'Rapidísima. Tú más.' },
	{ id: 'dorado', nombre: 'Dorado', cm: [60, 140], vale: 1.7, brio: 0.8, raro: 3, nivel: 4, cuerpo: [0xffc22e, 0xfff1b8, 0x1fa27a], forma: 'largo', dice: 'Brilla como moneda nueva.' },
	{ id: 'vela', nombre: 'Pez vela', cm: [150, 290], vale: 2.2, brio: 0.95, raro: 2, nivel: 5, cuerpo: [0x2c62c9, 0xeaf3f7, 0x6a3fc0], forma: 'largo', dice: 'De este se habla veinte años.' },
	{ id: 'bota', nombre: 'Bota vieja', cm: [27, 31], vale: 0.3, brio: 0, raro: 2.4, nivel: 1, cuerpo: [0x7d4c33, 0xc9b08a, 0x4b2e22], forma: 'cosa', dice: 'Falta la otra. Sigue buscando.' }
];
export const PEZ = new Map(PECES.map((p) => [p.id, p]));
export const CARNADAS = 6;
/** Lo que hay que juntar para llegar a puntaje completo, por nivel. */
export const META = [3.8, 4.1, 4.5, 5, 5.5];
/** Escoge qué nada por ahí. Las sombras grandes son de peces grandes: vale la pena mirar. */
export function sale(nivel: number, r: () => number): { pez: Pez; cm: number } {
	const l = PECES.filter((p) => p.nivel <= nivel), t = l.reduce((s, p) => s + p.raro, 0); let k = r() * t, pez = l[0];
	for (const p of l) { k -= p.raro; if (k <= 0) { pez = p; break; } }
	return { pez, cm: Math.round(pez.cm[0] + (pez.cm[1] - pez.cm[0]) * Math.pow(r(), 1.5)) };
}
/** Cuánto suma: la clase y un poco el tamaño. */
export const valeCaptura = (p: Pez, cm: number) => p.vale * (0.85 + 0.3 * ((cm - p.cm[0]) / Math.max(1, p.cm[1] - p.cm[0])));

/** La pelea: jalar acerca y tensa; aflojar descansa el hilo. El pez alterna calma y tirones. */
export class Pelea {
	lejos = 1; tension = 0.35; tirando = false; flojo = 0; fin: '' | 'saco' | 'revento' | 'solto' = ''; private cambia = 1.3; private t = 0;
	constructor(readonly brio: number, readonly nivel: number, private r: () => number) {}
	paso(dt: number, jala: boolean) {
		if (this.fin) return; this.t += dt; this.cambia -= dt;
		if (this.cambia <= 0) { this.tirando = !this.tirando && this.brio > 0.02; this.cambia = this.tirando ? 0.55 + this.r() * (0.5 + this.brio) : 1.0 + this.r() * (1.5 - this.brio * 0.7); }
		const f = this.tirando ? 1 : 0, b = this.brio;
		this.tension += dt * (jala ? 0.34 + b * 0.22 + f * (0.75 + b * 0.75) : -0.95 + f * (0.28 + b * 0.3));
		this.lejos += dt * (jala ? -(0.28 - b * 0.08) * (f ? 0.25 : 1) : 0.015 + f * (0.03 + b * 0.05));
		if (this.tension >= 1) { this.fin = 'revento'; this.tension = 1; return; }
		// Con el hilo flojo mucho rato, se suelta.
		if (this.tension <= 0) { this.tension = 0; this.flojo += dt; if (this.flojo > 2.4 - b * 0.8) { this.fin = 'solto'; return; } } else this.flojo = Math.max(0, this.flojo - dt * 2);
		this.lejos = topar(this.lejos, 0, 1.15); if (this.lejos <= 0) this.fin = 'saco';
	}
}
