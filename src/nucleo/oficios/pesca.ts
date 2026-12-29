// Pesca: qué hay en el mar, cómo pelea cada pez y cómo aguanta el hilo.
import { topar } from '../../motor/mates';
export interface Pez { id: string; nombre: string; /** Largo en centímetros. */ cm: [number, number]; vale: number; /** Qué tan duro pelea, de 0 a 1. */ brio: number; raro: number; nivel: number; cuerpo: [number, number, number]; forma: 'pez' | 'globo' | 'plano' | 'largo' | 'cosa'; dice: string }
export const PECES: Pez[] = [
	{ id: 'sardina', nombre: 'Sardina', cm: [10, 22], vale: 0.55, brio: 0.05, raro: 10, nivel: 1, cuerpo: [0x8fb4d9, 0xeaf3f7, 0x4a6f9c], forma: 'pez', dice: 'Chiquita, pero cuenta.' },
	{ id: 'jurel', nombre: 'Jurel', cm: [28, 55], vale: 0.8, brio: 0.1, raro: 8, nivel: 1, cuerpo: [0x9fc7b0, 0xfff1b8, 0xe0b52e], forma: 'pez', dice: 'Con patacones, por favor.' },
	{ id: 'pargo', nombre: 'Pargo rojo', cm: [30, 68], vale: 1, brio: 0.16, raro: 7, nivel: 1, cuerpo: [0xef5a4e, 0xffd0c0, 0xc93a34], forma: 'pez', dice: '¡Ese es el del domingo!' },
	{ id: 'globo', nombre: 'Pez globo', cm: [14, 34], vale: 0.95, brio: 0.1, raro: 5, nivel: 1, cuerpo: [0xffd35c, 0xfff6e6, 0xc98a2e], forma: 'globo', dice: 'Se infló del susto.' },
	{ id: 'corvina', nombre: 'Corvina', cm: [38, 84], vale: 1.1, brio: 0.25, raro: 6, nivel: 2, cuerpo: [0xc9d3dc, 0xffffff, 0x8f9fb0], forma: 'pez', dice: 'Huele a ceviche.' },
	{ id: 'loro', nombre: 'Pez loro', cm: [26, 56], vale: 1.2, brio: 0.22, raro: 5, nivel: 2, cuerpo: [0x2ec4b6, 0xff86ad, 0x3b7de0], forma: 'pez', dice: 'No habla. Ya le pregunté.' },
	{ id: 'mantarraya', nombre: 'Raya', cm: [45, 110], vale: 1.35, brio: 0.45, raro: 4, nivel: 3, cuerpo: [0x6b6f9e, 0xf1ecf7, 0x4b4f7c], forma: 'plano', dice: 'Vuela debajo del agua.' },
	{ id: 'sierra', nombre: 'Sierra', cm: [55, 120], vale: 1.4, brio: 0.6, raro: 4, nivel: 3, cuerpo: [0x5f8fc7, 0xeaf3f7, 0xffc93c], forma: 'largo', dice: 'Rapidísima. Tú más.' },
	{ id: 'dorado', nombre: 'Dorado', cm: [60, 140], vale: 1.7, brio: 0.75, raro: 3, nivel: 4, cuerpo: [0xffc22e, 0xfff1b8, 0x1fa27a], forma: 'largo', dice: 'Brilla como moneda nueva.' },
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

/** La pelea: jalar acerca y tensa; aflojar descansa el hilo. El pez alterna calma y tirones, y siempre avisa antes de tirar. */
export class Pelea {
	lejos = 1; tension = 0.25; tirando = false; /** Está por tirar: hay tiempo de soltar. */ avisa = false; flojo = 0; /** Cuánto lleva el hilo a punto de romperse. */ rojo = 0; fin: '' | 'saco' | 'revento' | 'solto' = ''; private cambia = 1.6; private suelta = 0;
	/** `leccion`: el primer pez no se escapa, y espera a que uno haga cada cosa. */
	constructor(readonly brio: number, readonly nivel: number, private r: () => number, readonly leccion = false) {}
	paso(dt: number, jala: boolean) {
		if (this.fin) return; const b = this.brio; this.suelta = jala ? 0 : this.suelta + dt;
		if (this.leccion && this.tirando) { if (this.suelta > 0.9) this.cambia = 0; else this.cambia = 1; } else if (!this.leccion || jala) this.cambia -= dt;
		if (this.cambia <= 0) { this.tirando = !this.tirando && b > 0.02; this.cambia = this.tirando ? 0.6 + this.r() * (0.35 + b * 0.9) : 1.5 + this.r() * (1.7 - b * 0.8); }
		this.avisa = !this.tirando && b > 0.02 && this.cambia < AVISO; const f = this.tirando ? 1 : 0;
		this.tension = topar(this.tension + dt * (jala ? 0.1 + b * 0.16 + f * (0.5 + b * 1.6) - (f ? 0 : Math.max(0, this.tension - 0.45) * (0.5 - b * 0.35)) : -1.25 + f * (0.2 + b * 0.35)), 0, this.leccion ? 0.94 : 1);
		this.lejos = topar(this.lejos + dt * (jala ? -(0.3 - b * 0.12) * (f ? (this.leccion ? 0 : 0.2) : 1) : this.leccion ? 0 : 0.01 + f * (0.02 + b * 0.05)), 0, 1.15);
		// En rojo el hilo cruje un momento antes de romperse.
		if (this.tension >= 1) { this.rojo += dt; if (this.rojo > 0.6 - b * 0.25) { this.fin = 'revento'; return; } } else this.rojo = Math.max(0, this.rojo - dt);
		// Con el hilo flojo mucho rato, se suelta.
		if (this.tension <= 0 && !this.leccion) { this.flojo += dt; if (this.flojo > 4.5 - b * 1.5) { this.fin = 'solto'; return; } } else this.flojo = Math.max(0, this.flojo - dt * 3);
		if (this.lejos <= 0) this.fin = 'saco';
	}
}
/** Con cuántos segundos de ventaja avisa. */
export const AVISO = 0.5;
/** Cuánto espera el corcho hundido a que uno jale. */
export const ESPERA_PICA = [2.4, 2.1, 1.8, 1.6, 1.4];
