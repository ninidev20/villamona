// El baño de mascotas: jabón, agua y un adorno. Si se sacude, hay que soltar un ratito.
import { bola as pompas, cepillo, lodo, regadera, tina } from '../../motor/oficios3';
import { MOLDES } from '../../motor/mascotas';
import { giroXYZ, hacia, por, uno } from '../../motor/mates';
import { tintas, type Figura, type Luz, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { ADORNO, ADORNOS, type Mascota } from '../../nucleo/mascotas';
import { CURVA_B, llega, TURNO_B, valeBano, type Cliente } from '../../nucleo/oficios/bano';
import { Bicho, Mallas } from '../manada';
import type { Juego } from '../juego.svelte';
import { Base, type Camara, type Mancha } from './base.svelte';
const X = -12.3, Z = 2.1, PISO = 0.36, GIRO = -0.62;
interface Sucio { sitio: number; /** 0 lodo, 1 espuma, 2 limpio. */ paso: number; va: number }
export class Bano extends Base {
	readonly id = 'bano' as const;
	conVecino = true;
	queda = $state(TURNO_B);
	c: Cliente = $state.raw(null as unknown as Cliente);
	fase: 'llega' | 'lava' | 'viste' | 'sale' = $state('llega');
	manchas: Sucio[] = $state([]);
	/** Avisa que se va a sacudir, y luego se sacude. */
	sacude: '' | 'aviso' | 'ya' = $state('');
	voz: { t: string; bien: boolean; n: number } | null = $state(null);
	suma = $state(0); hechas = $state(0); frotando = $state(false); sel = $state(0);
	private perfectas = 0; private sustos = 0; private t0 = 0; private tf = 0; private prox = 5; private ts = 0; private tecla1 = false;
	private raton: [number, number] | null = null; private rap = 0; private b: Bicho; private x = X - 1.6; private son = 0;
	private m: { tina: Malla; lodo: Malla; pompas: Malla; cepillo: Malla; agua: Malla };
	private aqui: [number, number, number] = [X, 1, Z];
	constructor(j: Juego, nivel: number, r?: () => number) { super(j, nivel, r); const p = j.pintor; this.m = { tina: p.malla(tina()), lodo: p.malla(lodo()), pompas: p.malla(pompas()), cepillo: p.malla(cepillo()), agua: p.malla(regadera()) }; this.c = llega(nivel, this.r); this.b = new Bicho(new Mallas(p), this.c.m); this.nuevo(false); }
	get puntaje() { return Math.min(1, this.suma / CURVA_B[this.nivel - 1].meta); }
	get cuenta() { return [`${this.hechas === 1 ? '1 mascota limpia' : `${this.hechas} mascotas limpias`}, ${this.perfectas === 1 ? '1 perfecta' : `${this.perfectas} perfectas`}`, 'Iris jura que ya no se van a meter en el charco']; }
	/** Con qué se lava ahora: primero jabón, después agua. */
	get conAgua() { return this.manchas.length > 0 && this.manchas.every((q) => q.paso > 0); }
	get limpias() { return this.manchas.filter((q) => q.paso === 2).length; }
	private nuevo(otra = true) { if (otra) this.c = llega(this.nivel, this.r, this.c.m.especie); this.manchas = this.c.manchas.map((s) => ({ sitio: s, paso: 0, va: 0 })); this.b.vestir({ ...this.c.m, lleva: {} }); this.fase = 'llega'; this.tf = 0; this.x = X - 1.9; this.sustos = 0; this.sacude = ''; this.prox = 3.5 + this.r() * 3; this.sel = 0; }
	private pasa(f: typeof this.fase) { this.fase = f; this.tf = 0; }
	/** Dónde queda en el mundo cada sitio del cuerpo que se ensucia. */
	private donde(s: number): [number, number, number, number] {
		const q = MOLDES[this.c.m.especie], [ly, lz, lr] = q.lomo, r = q.corona[2], cab = s > 4, h = this.b.figura.huesos.subarray(cab ? 16 : 0, cab ? 32 : 16), L: [number, number, number][] = [[lr * 0.93, 0.0, lz - 0.015], [lr * 0.88, 0.0, q.largo * 0.75], [lr * 0.62, ly * 0.72, lz - 0.07], [lr * 0.5, ly * 0.8, lz + 0.06], [lr * 0.8, -0.03, -q.largo * 0.95], [r * 0.98, q.ojo[1] + 0.02, -0.01], [r * 0.35, q.corona[0] - 0.012, r * 0.55]];
		const [x, y, z] = L[s]; return [h[0] * x + h[4] * y + h[8] * z + h[12], h[1] * x + h[5] * y + h[9] * z + h[13], h[2] * x + h[6] * y + h[10] * z + h[14], cab ? 1 : 0];
	}
	private frota(k: number, n: number) {
		const q = this.manchas[k]; if (!q || q.paso === 2 || (q.paso === 1) !== this.conAgua) return; q.va += n; this.son -= n; const [x, y, z] = this.donde(q.sitio);
		if (this.son <= 0) { this.son = 0.22; this.j.sonido.son(this.conAgua ? 'agua' : 'raspa'); } if (this.r() < 0.4) this.j.chispa(x, y + 0.03, z + 0.04, (this.r() - 0.5) * 0.6, 0.5, 0.3, T.pBrillo, this.conAgua ? 0x8fdcf0 : 0xffffff, 0.4, 0.06);
		if (q.va >= 1) { q.va = 0; q.paso++; this.j.sonido.son('pon'); const l = this.manchas.findIndex((e, i) => i > k && e.paso === q.paso - 1), m = l < 0 ? this.manchas.findIndex((e) => e.paso === q.paso - 1) : l; if (m >= 0) this.sel = m; else if (this.limpias === this.manchas.length) { this.pasa('viste'); this.sacude = ''; this.frotando = false; this.b.hacer('feliz'); this.j.sonido.son('moneda'); this.j.lluvia(X, 0.9, Z, T.pBrillo, [0xffffff, 0x8fdcf0], 10); } else this.sel = this.manchas.findIndex((e) => e.paso === 1); }
	}
	paso(dt: number) {
		this.t += dt; this.tf += dt; this.queda = Math.max(0, this.queda - dt); if (this.queda <= 0) { this.acabo = true; return; }
		const b = this.b; b.rapidez = 0; let giro = GIRO, y = PISO;
		if (this.fase === 'llega') { const k = Math.min(1, this.tf / 0.9); this.x = X - 1.9 + 1.9 * k; y = k < 1 ? PISO * k + Math.sin(k * Math.PI * 2.5) ** 2 * 0.12 : PISO; giro = k < 1 ? Math.PI / 2 : GIRO; b.rapidez = k < 1 ? 1.8 : 0; if (k >= 1) { this.pasa('lava'); this.t0 = this.t; b.meta = GIRO; this.j.sonido.son('agua'); this.j.lluvia(X, 0.5, Z, T.pBrillo, [0xffffff, 0x8fdcf0], 8); } }
		if (this.fase === 'sale') { const k = Math.max(0, this.tf - 0.9); this.x = X + k * 2.4; y = k > 0 ? Math.max(0, PISO - k * 0.6) : PISO; giro = k > 0 ? Math.PI / 2 : GIRO; b.rapidez = k > 0 ? 2.2 : 0; if (k > 0.9) this.nuevo(); }
		if (this.fase === 'lava') {
			this.prox -= dt; if (!this.sacude && this.prox < 0) { this.sacude = 'aviso'; this.ts = 0.95; this.j.sonido.son('habla', 0.9); } else if (this.sacude) { this.ts -= dt; if (this.ts <= 0) { if (this.sacude === 'aviso') { this.sacude = 'ya'; this.ts = 0.75; this.j.sonido.son('agua'); for (let k = 0; k < 14; k++) this.j.chispa(X, 0.65, Z, (this.r() - 0.5) * 2.4, 1 + this.r(), (this.r() - 0.2) * 1.8, T.pBrillo, k % 2 ? 0xffffff : 0x8fdcf0, 0.7, 0.08); } else { this.sacude = ''; this.prox = CURVA_B[this.nivel - 1].sacude * (0.7 + this.r() * 0.6); } } }
			const act = this.tecla1 || (this.raton && this.frotando);
			// Quien no suelta mientras se sacude, la asusta y le toca volver a empezar esa mancha.
			if (act && this.sacude === 'ya') { this.sustos++; this.frotando = this.tecla1 = false; for (const q of this.manchas) if (q.va > 0) q.va = 0; this.dice('¡Ay! Cuando se sacude, suelta.', false); this.j.sonido.son('no'); }
			else if (this.tecla1) this.frota(this.sel, dt * 1.7); else if (this.raton && this.frotando) { this.rap = hacia(this.rap, 0, 5, dt); const k = this.cerca(...this.raton); if (k >= 0) { this.sel = k; this.frota(k, dt * (0.35 + Math.min(2.6, this.rap * 0.011))); } }
		}
		b.x = this.x; b.y = y; b.z = Z; b.meta = giro + (this.sacude === 'ya' ? Math.sin(this.t * 46) * 0.35 : 0); if (this.sacude === 'ya') b.giro = b.meta; if (b.gesto === 'feliz' && this.fase === 'lava') b.hacer(''); b.paso(dt, this.t);
		const q = this.manchas[this.sel]; if (this.fase === 'lava' && q) { const [x, y2, z] = this.donde(q.sitio); this.aqui = [hacia(this.aqui[0], x, 14, dt), hacia(this.aqui[1], y2, 14, dt), hacia(this.aqui[2], z, 14, dt)]; } else this.aqui = [hacia(this.aqui[0], X + 0.65, 8, dt), hacia(this.aqui[1], 0.62, 8, dt), hacia(this.aqui[2], Z + 0.2, 8, dt)];
	}
	private dice(t: string, bien: boolean) { this.voz = { t, bien, n: (this.voz?.n ?? 0) + 1 }; }
	/** La mancha que toca lavar más cerca del dedo. */
	private cerca(px: number, py: number): number { let m = -1, d0 = 62; const quiere = this.conAgua ? 1 : 0; this.manchas.forEach((q, k) => { if (q.paso !== quiere) return; const [x, y, z] = this.donde(q.sitio), [sx, sy, de] = this.j.pintor.pantalla(x, y, z); if (!de) return; const d = Math.hypot(sx * this.j.ancho - px, sy * this.j.alto - py); if (d < d0) { d0 = d; m = k; } }); return m; }
	/** Le pone un adorno y se va. */
	vestir(id: string) {
		if (this.fase !== 'viste') return; const bien = id === this.c.quiere, a = ADORNO.get(id)!, v = valeBano(bien, this.sustos, this.t - this.t0, this.manchas.length); this.b.vestir({ ...this.c.m, lleva: { [a.va]: { id, a: a.a, b: a.b } } } as Mascota); this.suma += v; this.hechas++; if (bien && !this.sustos) this.perfectas++;
		this.dice(bien ? (this.sustos ? '¡Quedó linda!' : '¡Como nueva, y sin un susto!') : 'No era eso, pero le luce.', bien); this.j.sonido.son(bien ? 'logro' : 'moneda'); this.b.hacer('feliz'); this.j.lluvia(X, 1, Z, T.pCorazon, [0xff7fa4, 0xef3f6b], bien ? 9 : 3); this.pasa('sale');
	}
	baja(x: number, y: number) { this.raton = [x, y]; this.frotando = true; this.rap = 60; }
	mueve(x: number, y: number) { if (this.raton) this.rap = Math.min(300, this.rap + Math.hypot(x - this.raton[0], y - this.raton[1])); this.raton = [x, y]; }
	sube() { this.frotando = false; this.raton = null; }
	tecla(c: string, abajo: boolean) {
		if (c === 'Space') { this.tecla1 = abajo && this.fase === 'lava'; return; } if (!abajo) return;
		const k = c.match(/^(?:Digit|Numpad)([1-9])$/)?.[1]; if (k && this.fase === 'viste' && +k <= this.c.elige.length) { this.vestir(this.c.elige[+k - 1]); return; }
		if (this.fase === 'lava' && /^(Arrow|Key[AWSD])/.test(c)) { const q = this.conAgua ? 1 : 0, l = this.manchas.flatMap((e, i) => (e.paso === q ? [i] : [])); if (l.length) { const i = l.indexOf(this.sel), d = /Right|Down|KeyD|KeyS/.test(c) ? 1 : -1; this.sel = l[(i + d + l.length) % l.length]; this.j.sonido.son('toque'); } }
	}
	camara(h: boolean): Camara { return { mira: [X, 0.66, Z], giro: 0.1, alza: 0.3, lejos: h ? 2.5 : 2.9, corre: h ? [0, 0.02] : [0, 0.08] }; }
	figuras(l: Figura[], _luces: Luz[], mancha: Mancha) {
		const n = tintas([]), M = this.m; l.push({ malla: M.tina, huesos: giroXYZ(X, 0, Z, 0, 0, 0), tintas: n }, this.b.figura); mancha(X, 0.012, Z, 0.66, 0.5, 0, 0.34); if (Math.abs(this.x - X) > 0.7) mancha(this.x, 0.014, Z, 0.2, 0.2, 0, 0.3);
		if (this.fase === 'lava' || this.fase === 'llega') this.manchas.forEach((q, k) => { if (q.paso === 2) return; const [x, y, z] = this.donde(q.sitio), e = q.paso ? 1 - q.va * 0.75 : 1, h = giroXYZ(x, y, z, 0.2 * k, k * 1.3, 0); for (let i = 0; i < 12; i++) if (i % 4 < 3) h[i] *= e; l.push({ malla: q.paso ? M.pompas : M.lodo, huesos: h, tintas: n }); if (!q.paso && q.va > 0.15) { const g = giroXYZ(x, y + 0.01, z + 0.015, 0, k + 1, 0); for (let i = 0; i < 12; i++) if (i % 4 < 3) g[i] *= q.va; l.push({ malla: M.pompas, huesos: g, tintas: n }); } });
		const mueve = this.frotando || this.tecla1, [x, y, z] = this.aqui, w = mueve && this.fase === 'lava' ? Math.sin(this.t * 22) * 0.035 : 0; l.push({ malla: this.conAgua || this.fase !== 'lava' ? M.agua : M.cepillo, huesos: por(giroXYZ(x + w, y + (this.conAgua ? 0.2 : 0.07) + Math.abs(w) * 0.4, z + 0.09, 0, 0.3, 0), uno()), tintas: n }); void ADORNOS;
		if (this.conAgua && mueve && this.fase === 'lava') for (let k = 0; k < 2; k++) this.j.chispa(x + (this.r() - 0.5) * 0.08, y + 0.2, z + 0.08, 0, -1.6, 0, T.pBrillo, 0x8fdcf0, 0.16, 0.05);
	}
}
