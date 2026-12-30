// Una persona en escena: su malla, sus colores, su cara y su pose.
import { caraDe, huesosNuevos, PIES, posar, type Gesto } from '../motor/animar';
import { giroCorto, hacia } from '../motor/mates';
import { caras, persona, tintasDe } from '../motor/persona';
import { CAPAS, type Figura, type Malla, type Pintor } from '../motor/pintor';
import { faltaRopa } from '../motor/prendas';
import { PARTES, type Aspecto } from '../nucleo/ropa';
import type { Vehiculo } from '../nucleo/vehiculos';

/** Las mallas dependen de qué lleva puesto; los colores van aparte y cambiarlos no cuesta nada. */
export class Vestidor {
	private mallas = new Map<string, Malla>();
	private capas = Array.from({ length: CAPAS / 4 }, (_, k) => k * 4);
	constructor(readonly pintor: Pintor) {}
	/** Vestidas con algo que viene en camino: al llegar se rehacen en su mismo lugar, y quien las lleva no se entera. */
	private porLlegar = new Map<Malla, Aspecto>();
	llegoRopa() { for (const [m, a] of this.porLlegar) if (!m.muerta) Object.assign(m, this.pintor.malla(persona(a))); this.porLlegar.clear(); }
	malla(a: Aspecto): Malla {
		const k = [a.pelo, a.modo, ...PARTES.map((q) => a.puesto[q]?.id ?? '')].join('|');
		let m = this.mallas.get(k);
		if (m) { this.mallas.delete(k); this.mallas.set(k, m); return m; }
		m = this.pintor.malla(persona(a)); this.mallas.set(k, m); if (faltaRopa([...PARTES.map((q) => a.puesto[q]?.id), `pelo:${a.pelo}`])) this.porLlegar.set(m, { ...a, puesto: { ...a.puesto } });
		// Las que hace rato no se usan se sueltan. Las que alguien lleva puestas, nunca: sin su malla, esa persona
		// se dibujaría con lo último que quedó en la tarjeta de video, como el pasto o los faroles del barrio.
		if (this.mallas.size > 60) for (const [v, q] of this.mallas) { if (q === m || this.puesta(q)) continue; this.mallas.delete(v); this.pintor.soltar(q); break; }
		return m;
	}
	/** Quienes están en el juego ahora. */
	readonly gente = new Set<Actor>();
	private puesta(m: Malla) { for (const a of this.gente) if (a.figura.malla === m) return true; return false; }
	capa() { return this.capas.pop() ?? 0; }
	devolver(c: number) { this.capas.push(c); }
}
export class Actor {
	x = 0; y = 0; z = 0; giro = 0; marcha = 0; fase = Math.random() * 6; gesto: Gesto = ''; tg = 0; habla = 0; tenso = 0;
	/** Las manos ocupadas en otra cosa: lo que llevaba se guarda. */
	ocupado = false;
	/** En qué va montado, con qué colores, cuánto ha rodado y por dónde van los pedales. */
	monta: Vehiculo | '' = ''; pintura = { a: 0, b: 0 }; rodo = 0; pedal = 0;
	pies: { i: [number, number, number]; d: [number, number, number] } = { i: [0, 0, 0], d: [0, 0, 0] };
	/** Cara fija para la foto; −1 es la que toque. */
	cara = -1;
	/** Hacia dónde quiere mirar. */
	meta = 0;
	/** Metros por segundo, si va montado. */
	rapidez = 0;
	readonly figura: Figura;
	private capa: number;
	private firma = '';
	constructor(private v: Vestidor, public aspecto: Aspecto, public nombre = '') {
		this.capa = v.capa();
		this.figura = { malla: v.malla(aspecto), huesos: huesosNuevos(), tintas: tintasDe(aspecto), cara: this.capa };
		v.gente.add(this); this.vestir(aspecto);
	}
	vestir(a: Aspecto) {
		this.aspecto = a; this.moldear(); this.figura.tintas = tintasDe(a);
		const f = [a.piel, a.ojos, a.mirada, a.rubor, a.pecas, a.ojo2, a.cejas, a.boca, a.tinte, a.labios, a.sombra, a.carita].join();
		if (f !== this.firma) { this.firma = f; this.v.pintor.ponerCaras(this.capa, caras(a)); }
	}
	hacer(g: Gesto) { const cama = (g === 'acostado') !== (this.gesto === 'acostado'); this.gesto = g; this.tg = 0; if (cama) this.moldear(); }
	/** Para dormir se quita los lentes y el sombrero, menos el gorro de dormir. */
	private moldear() { const a = this.aspecto; this.figura.malla = this.v.malla(this.gesto === 'acostado' ? { ...a, puesto: a.puesto.cabeza?.id === 'dormir' ? { cabeza: a.puesto.cabeza } : {} } : a); }
	paso(dt: number, t: number) {
		if (this.monta) { this.rodo += this.rapidez * dt; this.pedal += this.rapidez * dt * 1.9; }
		this.tg += dt; this.habla = Math.max(0, this.habla - dt);
		this.giro += giroCorto(this.meta - this.giro) * (1 - Math.exp(-14 * dt));
		this.fase += dt * (3 + this.marcha * 8.2) * (this.marcha > 0.02 ? 1 : 0);
		const fin = { saluda: 1.8, feliz: 1.1, corazon: 2.4, risa: 1.8, modela: 1.3, riega: 1.4 } as Record<string, number>;
		if (this.gesto && fin[this.gesto] && this.tg > fin[this.gesto]) this.hacer('');
		posar({ x: this.x, y: this.y, z: this.z, giro: this.giro, marcha: this.marcha, fase: this.fase, gesto: this.gesto, tg: this.tg, t: t + this.capa, tenso: this.tenso, lleva: !!this.aspecto.puesto.mano && !this.ocupado, monta: this.monta, pedal: this.pedal }, this.figura.huesos);
		if (this.monta === 'patines') { this.pies.i = [...PIES.i]; this.pies.d = [...PIES.d]; }
		this.figura.cara = this.capa + (this.cara >= 0 ? this.cara : caraDe(this.gesto, t + this.capa * 0.37, this.habla > 0));
	}
	/** Se acerca a donde dice la red que está. */
	seguir(x: number, y: number, z: number, giro: number, dt: number) {
		const d = Math.hypot(x - this.x, z - this.z);
		if (d > 3) { this.x = x; this.z = z; } else { this.x = hacia(this.x, x, 9, dt); this.z = hacia(this.z, z, 9, dt); }
		this.y = hacia(this.y, y, 12, dt); this.meta = giro;
	}
	irse() { this.v.gente.delete(this); this.v.devolver(this.capa); }
}
