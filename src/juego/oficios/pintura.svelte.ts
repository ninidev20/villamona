// Pintura: mirar el cuadro, taparlo y volver a pintarlo de memoria.
import { AN, COLORES, CURVA_P, encargar, LIENZOS, REPASO, valePintura, type Encargo } from '../../nucleo/oficios/pintura';
import type { Juego } from '../juego.svelte';
import { Base, type Camara } from './base.svelte';
export class Pintura extends Base {
	readonly id = 'pintura' as const;
	conVecino = true;
	e: Encargo = $state.raw(null as unknown as Encargo);
	fase: 'mira' | 'pinta' | 'repasa' | 'final' = $state('mira');
	puesto: (number | null)[] = $state([]);
	color = $state(0); repaso = $state(false); resta = $state(0); hechos = $state(0); suma = $state(0); ultimo = $state({ bien: 0, de: 0 });
	/** Zona escogida con el teclado. */
	zona = $state(-1);
	private usados: string[] = []; private perfectos = 0;
	constructor(j: Juego, nivel: number, r?: () => number) { super(j, nivel, r); this.nuevo(); }
	get puntaje() { return Math.min(1, this.suma / LIENZOS); }
	get cuenta() { return [`${this.perfectos} de ${LIENZOS} ${this.perfectos === 1 ? 'cuadro igualito' : 'cuadros igualitos'}`, ...(this.hechos ? ['Abril ya los colgó en su sala'] : [])]; }
	get lienzo() { return Math.min(LIENZOS, this.hechos + (this.fase === 'final' ? 0 : 1)); }
	private nuevo() { this.e = encargar(this.nivel, this.r, this.usados); this.usados.push(this.e.cuadro.id); this.puesto = this.e.cuadro.zonas.map((_, z) => (this.e.faltan.includes(z) ? null : this.e.colores[z])); this.color = this.e.paleta[0]; this.repaso = false; this.zona = -1; this.fase = 'mira'; this.resta = CURVA_P[this.nivel - 1].ver; }
	get pintadas() { return this.e.faltan.filter((z) => this.puesto[z] !== null).length; }
	/** El color que se ve ahora en una zona. */
	ve(z: number): number | null { const c = this.fase === 'mira' || this.fase === 'repasa' ? this.e.colores[z] : this.puesto[z]; return c === null ? null : COLORES[c][1]; }
	paso(dt: number) {
		this.t += dt; if (this.fase === 'pinta') return; const antes = Math.ceil(this.resta); this.resta -= dt; if (this.fase === 'mira' && Math.ceil(this.resta) < antes && this.resta > 0 && this.resta < 3) this.j.sonido.son('toque');
		if (this.resta > 0) return; if (this.fase === 'final') { if (this.hechos >= LIENZOS) this.acabo = true; else this.nuevo(); } else { this.fase = 'pinta'; this.j.sonido.son('gira'); }
	}
	pintar(z: number) { if (this.fase !== 'pinta' || !this.e.faltan.includes(z)) return; this.puesto[z] = this.color; this.zona = z; this.j.sonido.son('pinta'); }
	escoger(c: number) { this.color = c; this.j.sonido.son('toque'); }
	mirar() { if (this.fase === 'mira') { this.resta = 0.01; return; } if (this.fase !== 'pinta' || this.repaso) return; this.repaso = true; this.fase = 'repasa'; this.resta = REPASO; this.j.sonido.son('gira'); }
	terminar() {
		if (this.fase === 'final') { this.resta = 0; return; } if (this.fase !== 'pinta' || this.pintadas < this.e.faltan.length) { if (this.fase === 'pinta') this.j.sonido.son('no'); return; }
		const de = this.e.faltan.length, bien = this.e.faltan.filter((z) => this.puesto[z] === this.e.colores[z]).length; this.ultimo = { bien, de }; this.suma += valePintura(bien, de, this.repaso); this.hechos++; if (bien === de) this.perfectos++; this.fase = 'final'; this.resta = 3.6; this.j.sonido.son(bien === de ? 'logro' : bien ? 'moneda' : 'no');
	}
	private centro(z: number): [number, number] { let x = 0, y = 0, n = 0; this.e.celdas.forEach((q, k) => { if (q === z) { x += k % AN; y += Math.floor(k / AN); n++; } }); return [x / n, y / n]; }
	tecla(c: string, abajo: boolean) {
		if (!abajo) return; const k = c.match(/^(?:Digit|Numpad)([1-9])$/)?.[1]; if (k && +k <= this.e.paleta.length) { this.escoger(this.e.paleta[+k - 1]); return; }
		const d = ({ ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] } as Record<string, [number, number]>)[c], l = this.e.faltan;
		if (d) { if (this.zona < 0 || !l.includes(this.zona)) { this.zona = l[0]; return; } const [x, y] = this.centro(this.zona); let m = -1, d0 = 1e9; for (const z of l) if (z !== this.zona) { const [a, b] = this.centro(z), al = (a - x) * d[0] + (b - y) * d[1], ot = Math.abs((a - x) * d[1]) + Math.abs((b - y) * d[0]); if (al > 0.2 && al + ot * 1.5 < d0) { d0 = al + ot * 1.5; m = z; } } if (m < 0) m = l[(l.indexOf(this.zona) + (d[0] + d[1] > 0 ? 1 : l.length - 1)) % l.length]; this.zona = m; this.j.sonido.son('toque'); return; }
		if (c === 'Space') { if (this.zona >= 0) this.pintar(this.zona); else if (this.fase === 'mira') this.mirar(); } if (c === 'KeyM') this.mirar(); if (c === 'Enter' || c === 'KeyE') { if (this.fase === 'mira') this.mirar(); else this.terminar(); }
	}
	camara(h: boolean): Camara { return { mira: [8.3, 0.95, 5.1], giro: -0.75 + Math.sin(this.t * 0.12) * 0.1, alza: 0.2, lejos: h ? 4.0 : 4.6, corre: h ? [-0.3, 0] : [0, 0.3] }; }
}
