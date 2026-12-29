// La mudanza: acomodar cajas y muebles en el camión hasta que no quede un hueco.
import { bulto, camion } from '../../motor/oficios';
import { giroXYZ, hacia, por, uno as identidad } from '../../motor/mates';
import { Quads, tintas, type Escena, type Figura, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { MUEBLE } from '../../nucleo/muebles';
import { caja, cabeAhi, CAMIONES, cargar, girada, lleno, ocupa, TIEMPO, valeMudanza, type Pieza } from '../../nucleo/oficios/mudanza';
import type { Juego } from '../juego.svelte';
import { tintasMueble } from '../retratos';
import { aireDe } from '../aire';
import { Base } from './base.svelte';

const COLOR = [0xef3f6b, 0x26b9b0, 0xffb52e, 0x6a3fb0, 0x4a8fe0, 0x4fae5e, 0xff8a5c, 0xff7fa4, 0x8f7ad0, 0x9ac93a];
interface Ver { x: number; y: number; z: number; g: number; k: number; base: Malla; propia: boolean; tinta: Float32Array; mueble: { malla: Malla; tintas: Float32Array; m: Float32Array } | null; tiembla: number }
export class Mudanza extends Base {
	readonly id = 'mudanza' as const;
	queda = $state(0); listos = $state(0);
	/** Cuántas cosas faltan por subir. */
	faltan = $state(0);
	fase: 'llega' | 'juega' | 'sale' = $state('llega');
	saltado = $state(false);
	private w = 4; private h = 4; private piezas: Pieza[] = []; private ver: Ver[] = []; private mCamion: Malla | null = null; private cz = 0; private te = 0;
	private agarre: { n: number; dx: number; dz: number; x0: number; y0: number; movio: boolean; antes: Pieza; sube: number } | null = null; private dedo: [number, number] = [0, 0];
	private sel = -1; private tecl = false; private cur: [number, number] = [0, 0]; private aire = 0;
	private ojo: [number, number, number] = [0, 10, 6]; private mira: [number, number, number] = [0, 0, 0]; private h1 = true;
	readonly total: number;
	constructor(j: Juego, nivel: number, r?: () => number) { super(j, nivel, r); this.total = TIEMPO[nivel - 1]; this.queda = this.total; this.otro(); }
	private subidos() { const t = this.piezas.reduce((s, p) => s + p.celdas.length, 0); return t ? this.piezas.reduce((s, p) => s + (p.en ? p.celdas.length : 0), 0) / t : 0; }
	get puntaje() { void this.faltan; return valeMudanza(this.listos, this.fase === 'juega' ? this.subidos() : 0, this.queda / this.total); }
	get cuenta() { return [`${this.listos} de ${CAMIONES} camiones salieron llenos`, this.listos === CAMIONES ? `Te sobraron ${Math.ceil(this.queda)} segundos` : this.queda > 0 ? 'Quedó un camión a medio llenar' : 'Se acabó el tiempo antes del último']; }
	private limpia() { const p = this.j.pintor; for (const v of this.ver) if (v.propia) p.soltar(v.base); if (this.mCamion) p.soltar(this.mCamion); this.ver = []; this.mCamion = null; }
	private otro() {
		this.limpia(); const c = cargar(this.nivel, this.r, (id) => MUEBLE.has(id)), p = this.j.pintor; this.w = c.w; this.h = c.h; this.piezas = c.piezas; this.mCamion = p.malla(camion(c.w, c.h)); this.agarre = null; this.sel = -1; this.saltado = false;
		this.ver = c.piezas.map((q, n): Ver => { const [cw, ch] = caja(q.celdas), m = q.mueble ? MUEBLE.get(q.mueble)! : null, col = COLOR[n % COLOR.length]; let mu: Ver['mueble'] = null; if (m) { const kx = (cw - 0.2) / m.w, kz = (ch - 0.2) / m.d, k = Math.min(1.45, (kx + kz) / 2), h = giroXYZ(0, 0.11, 0, 0, 0, 0); for (let e = 0; e < 3; e++) { h[e] *= kx; h[4 + e] *= Math.min(k, 0.72 / m.h); h[8 + e] *= kz; } mu = { malla: this.j.mallaDe(m.id), tintas: tintasMueble({ id: m.id, a: m.a, b: m.b, d: 'liso' }), m: h }; } return { x: 0, y: 0, z: 0, g: q.g, k: 0.6, base: p.malla(bulto(q.celdas, !mu)), propia: true, tinta: tintas([undefined, { a: col, b: 0xffffff, losa: -1, den: 32 }]), mueble: mu, tiembla: 0 }; });
		this.faltan = c.piezas.length; this.fase = 'llega'; this.te = 0; this.cz = -16; this.coloca(true);
	}
	/** Dónde descansa cada pieza que está afuera. */
	private puesto(n: number): [number, number, number] {
		const N = this.piezas.length; if (this.h1) { const col = N > 6 ? 3 : 2, filas = Math.ceil(N / col), dx = 2.75, dz = Math.min(2.7, (this.h + 3.4) / filas); return [this.w / 2 + 2.2 + (n % col) * dx, (Math.floor(n / col) - (filas - 1) / 2) * dz - 0.5, N > 6 ? 0.6 : 0.68]; }
		const col = N > 6 ? 4 : N > 4 ? 3 : 2, filas = Math.ceil(N / col), an = Math.max(this.w + 1.6, 6.4), dx = an / col; return [((n % col) - (col - 1) / 2) * dx, this.h / 2 + 1.75 + Math.floor(n / col) * 2.15, Math.min(0.66, dx / 3.1)]; void filas;
	}
	private destino(p: Pieza): [number, number, number] { if (!p.en) return this.puesto(p.n); const [a, b] = caja(girada(p.celdas, p.g)); return [p.en[0] + a / 2 - this.w / 2, p.en[1] + b / 2 - this.h / 2, 1]; }
	private coloca(ya = false) { this.piezas.forEach((p, n) => { const v = this.ver[n], [x, z, k] = this.destino(p); if (ya) { v.x = x; v.z = z + (this.h1 ? 0 : 0); v.k = k; v.g = p.g; v.y = 3 + n * 0.8; } }); }
	private get caeEn() { return this.fase === 'juega'; }
	paso(dt: number) {
		this.t += dt; this.te += dt;
		if (this.fase === 'juega') { this.queda = Math.max(0, this.queda - dt); if (this.queda <= 0) { this.acabo = true; return; } }
		if (this.fase === 'llega') { this.cz = hacia(this.cz, 0, 5, dt); if (this.te > 1) { this.fase = 'juega'; this.te = 0; this.cz = 0; } }
		if (this.fase === 'sale') { this.cz -= dt * dt * 0 + dt * Math.pow(Math.max(0, this.te - 0.55), 2) * 30; if (this.te > 1.6) { if (this.listos >= CAMIONES) this.acabo = true; else this.otro(); } }
		this.piezas.forEach((p, n) => {
			const v = this.ver[n]; let [x, z, k] = this.destino(p), y = 0; const a = this.agarre;
			if (a && a.n === n) { const q = this.enPiso(this.dedo[0], this.dedo[1]); if (q) { x = q[0] + a.dx; z = q[1] + a.dz - a.sube; k = 1; } y = a.movio ? 0.75 : 0.1; if (a.movio) v.x = x; if (a.movio) v.z = z; }
			else if (this.tecl && this.sel === n && this.aire) { const [c, d] = caja(girada(p.celdas, p.g)); x = this.cur[0] + c / 2 - this.w / 2; z = this.cur[1] + d / 2 - this.h / 2; k = 1; y = 0.75 + Math.sin(this.t * 5) * 0.05; }
			v.x = hacia(v.x, x, 18, dt); v.z = hacia(v.z, z, 18, dt); v.y = hacia(v.y, y, this.te < 1.5 && this.fase !== 'sale' && !this.listos ? 7 : 16, dt); v.k = hacia(v.k, k, 16, dt); v.g = hacia(v.g, p.g, 20, dt); v.tiembla = Math.max(0, v.tiembla - dt * 2.6);
		});
	}
	private enPiso(x: number, y: number) { const r = this.j.rayoEn(x, y); return r ? this.j.enPlano(r, 0.3) : null; }
	private cual(x: number, y: number): number {
		const q = this.enPiso(x, y); if (!q) return -1; let mejor = -1, d0 = 0.75;
		this.piezas.forEach((p, n) => { const v = this.ver[n], c = girada(p.celdas, p.g), [a, b] = caja(c); for (const [i, k] of c) { const cx = v.x + (i + 0.5 - a / 2) * v.k, cz = v.z + (k + 0.5 - b / 2) * v.k, d = Math.max(Math.abs(q[0] - cx), Math.abs(q[1] - cz)) / v.k; if (d < d0) { d0 = d; mejor = n; } } }); return mejor;
	}
	baja(x: number, y: number) {
		if (this.fase !== 'juega') return; this.tecl = false; if (this.aire) { this.aire = 0; } const n = this.cual(x, y); if (n < 0) return; const q = this.enPiso(x, y)!, v = this.ver[n], p = this.piezas[n], fuera = !p.en; this.dedo = [x, y];
		this.agarre = { n, dx: fuera ? (v.x - q[0]) / v.k : v.x - q[0], dz: fuera ? (v.z - q[1]) / v.k : v.z - q[1], x0: x, y0: y, movio: false, antes: { ...p, en: p.en && [...p.en] }, sube: this.j.tactil ? 1.1 : 0 }; this.sel = n; this.j.sonido.son('toque');
	}
	mueve(x: number, y: number) { const a = this.agarre; if (!a) return; this.dedo = [x, y]; if (!a.movio && Math.hypot(x - a.x0, y - a.y0) > 9) { a.movio = true; const p = this.piezas[a.n]; p.en = null; this.cuenta1(); } }
	sube() {
		const a = this.agarre; if (!a) return; this.agarre = null; const p = this.piezas[a.n], v = this.ver[a.n]; if (!a.movio) { this.girar(a.n); return; }
		// Cuenta dónde se soltó, no el último dibujo: en un equipo lento se queda atrás.
		const q = this.enPiso(this.dedo[0], this.dedo[1]); if (q) { v.x = q[0] + a.dx; v.z = q[1] + a.dz - a.sube; }
		const en = this.celdaDe(v.x, v.z, p); if (en) { p.en = en; this.golpe(a.n); } else { const cerca = Math.abs(v.x) < this.w / 2 + 0.4 && Math.abs(v.z) < this.h / 2 + 0.4; if (cerca) { this.j.sonido.son('no'); v.tiembla = 1; if (a.antes.en && cabeAhi(this.piezas, p, a.antes.en, this.w, this.h)) p.en = a.antes.en; } else this.j.sonido.son('quita'); }
		this.cuenta1();
	}
	/** La esquina más cercana donde sí cabe, con un poco de perdón. Una pieza larga que asoma por la orilla se arrima hacia adentro. */
	private celdaDe(x: number, z: number, p: Pieza): [number, number] | null { const [a, b] = caja(girada(p.celdas, p.g)), arrima = (v: number, tope: number) => (v < 0 && v > -1.2 ? 0 : v > tope && v < tope + 1.2 ? tope : v), fx = arrima(x + this.w / 2 - a / 2, this.w - a), fz = arrima(z + this.h / 2 - b / 2, this.h - b); let m: [number, number] | null = null, d0 = 0.86; for (let i = Math.floor(fx); i <= Math.floor(fx) + 1; i++) for (let k = Math.floor(fz); k <= Math.floor(fz) + 1; k++) { const d = Math.hypot(i - fx, k - fz); if (d < d0 && cabeAhi(this.piezas, p, [i, k], this.w, this.h)) { d0 = d; m = [i, k]; } } return m; }
	private golpe(n: number) { const v = this.ver[n]; this.j.sonido.son('pon'); for (let k = 0; k < 6; k++) this.j.chispa(v.x + (this.r() - 0.5) * 1.2, 0.15, v.z + (this.r() - 0.5) * 1.2, (this.r() - 0.5) * 1.4, 0.8, (this.r() - 0.5) * 1.4, T.pBrillo, 0xfff6e6, 0.35, 0.16); if (lleno(this.piezas)) this.salir(); }
	private salir() { this.fase = 'sale'; this.te = 0; this.listos++; this.sel = -1; this.aire = 0; this.j.sonido.son('logro'); this.j.lluvia(0, 1.4, 0, T.pEstrella, [0xffd35c, 0xffffff, 0xff7fa4], 26); }
	private cuenta1() { this.faltan = this.piezas.filter((p) => !p.en).length; }
	girar(n: number) { const p = this.piezas[n]; if (!p) return; const g = p.g + 1; if (p.en) { const [a, b] = caja(girada(p.celdas, p.g)), [c, d] = caja(girada(p.celdas, g)), op: [number, number][] = [[Math.round(p.en[0] + (a - c) / 2), Math.round(p.en[1] + (b - d) / 2)], [p.en[0], p.en[1]], [p.en[0] + a - c, p.en[1]], [p.en[0], p.en[1] + b - d], [p.en[0] + a - c, p.en[1] + b - d]], ok = op.find((e) => cabeAhi(this.piezas, p, e, this.w, this.h, g)); p.en = ok ?? null; if (!ok) this.ver[n].tiembla = 1; } p.g = g; this.j.sonido.son('gira'); this.cuenta1(); if (lleno(this.piezas) && this.fase === 'juega') this.salir(); }
	/** Devuelve todo a la acera. */
	vaciar() { if (this.fase !== 'juega') return; for (const p of this.piezas) p.en = null; this.aire = 0; this.j.sonido.son('quita'); this.cuenta1(); }
	tecla(c: string, abajo: boolean) {
		if (!abajo || this.fase !== 'juega') return; this.tecl = true; const N = this.piezas.length, d = ({ ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1] } as Record<string, [number, number]>)[c];
		if (this.sel < 0) this.sel = 0;
		if (d) { const p = this.piezas[this.sel]; if (this.aire) { const [a, b] = caja(girada(p.celdas, p.g)); this.cur = [Math.max(0, Math.min(this.w - a, this.cur[0] + d[0])), Math.max(0, Math.min(this.h - b, this.cur[1] + d[1]))]; } else { const s = this.ver[this.sel]; let m = -1, d0 = 1e9; for (let n = 0; n < N; n++) if (n !== this.sel) { const dx = this.ver[n].x - s.x, dz = this.ver[n].z - s.z, al = dx * d[0] + dz * d[1], ot = Math.abs(dx * d[1] + dz * d[0]); if (al > 0.3 && al + ot * 2 < d0) { d0 = al + ot * 2; m = n; } } if (m >= 0) this.sel = m; } this.j.sonido.son('toque'); return; }
		if (c === 'KeyR') { if (this.aire) { const p = this.piezas[this.sel]; p.g++; const [a, b] = caja(girada(p.celdas, p.g)); this.cur = [Math.min(this.cur[0], this.w - a), Math.min(this.cur[1], this.h - b)]; this.j.sonido.son('gira'); } else this.girar(this.sel); return; }
		if (c === 'Space' || c === 'Enter' || c === 'KeyE') { const p = this.piezas[this.sel]; if (!this.aire) { this.aire = 1; const [a, b] = caja(girada(p.celdas, p.g)); this.cur = p.en ? [...p.en] : [Math.floor((this.w - a) / 2), Math.floor((this.h - b) / 2)]; p.en = null; this.cuenta1(); this.j.sonido.son('quita'); } else if (cabeAhi(this.piezas, p, this.cur, this.w, this.h)) { p.en = [...this.cur]; this.aire = 0; this.ver[this.sel].x = this.destino(p)[0]; this.golpe(this.sel); this.cuenta1(); const s = this.piezas.findIndex((q) => !q.en); if (s >= 0) this.sel = s; } else { this.j.sonido.son('no'); this.ver[this.sel].tiembla = 1; } }
		if (c === 'Backspace' || c === 'KeyX') { if (this.aire) { this.aire = 0; this.j.sonido.son('quita'); } else { this.piezas[this.sel].en = null; this.cuenta1(); } }
	}
	private readonly manchas = new Quads(200);
	escena(dt: number, horizontal: boolean): Escena {
		if (horizontal !== this.h1) { this.h1 = horizontal; this.coloca(this.te < 0.2 || this.t < 0.2); }
		const N = this.piezas.length, col = N > 6 ? 3 : 2, filas = Math.ceil(N / (N > 6 ? 4 : N > 4 ? 3 : 2)), x0 = horizontal ? -this.w / 2 - 0.7 : -Math.max(this.w / 2 + 0.6, 3.3), x1 = horizontal ? this.w / 2 + 2.2 + (col - 1) * 2.75 + 1.35 : -x0, z0 = -this.h / 2 - 2.3, z1 = horizontal ? this.h / 2 + 1.0 : this.h / 2 + 1.75 + (filas - 1) * 2.15 + 1.15;
		// Todo tiene que entrar en la pantalla, con lo de arriba y lo de abajo libre para los botones.
		const alza = 1.12, fov = 0.5, asp = this.j.ancho / this.j.alto, bajo = this.j.alto <= 480, util = horizontal ? (bajo ? 0.86 : 0.8) : 0.8, W = x1 - x0, H = (z1 - z0) * Math.sin(alza) + 0.5, d = Math.max(H / util / (2 * Math.tan(fov / 2)), W / (0.95 * 2 * Math.tan(fov / 2) * asp)) + 0.6, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, k = this.t < 0.1 ? 1e3 : 6;
		this.mira = [hacia(this.mira[0], cx, k, dt + 0.001), 0, hacia(this.mira[2], cz, k, dt + 0.001)]; const D = hacia(Math.hypot(this.ojo[1], this.ojo[2] - this.mira[2]), d, k, dt + 0.001); this.ojo = [this.mira[0], Math.sin(alza) * D, this.mira[2] + Math.cos(alza) * D];
		const l: Figura[] = [], m = this.manchas, nada = tintas([]), manch = (x: number, z: number, w: number, h: number, a: number, y = -0.62) => m.pon([[x - w, y, z - h], [x - w, y, z + h], [x + w, y, z + h], [x + w, y, z - h]], -1, 0.13, 0.07, 0.2, a); m.n = 0; const raizC = giroXYZ(0, 0, this.cz, 0, 0, 0);
		if (this.mCamion) { l.push({ malla: this.mCamion, huesos: raizC, tintas: nada }); manch(0, this.cz - 0.5, this.w / 2 + 0.9, this.h / 2 + 2.1, 0.4); }
		this.piezas.forEach((p, n) => {
			const v = this.ver[n], enC = p.en !== null, tz = enC ? this.cz : 0, s = Math.sin(this.t * 60) * v.tiembla * 0.07, raiz = giroXYZ(v.x + s, v.y + (enC || this.agarre?.n === n || v.k > 0.9 ? 0.005 : -0.55), v.z + tz, 0, (-v.g * Math.PI) / 2, 0), elegida = this.tecl && this.sel === n; for (let e = 0; e < 12; e++) raiz[e] *= v.k * (elegida && !this.aire ? 1.05 + Math.sin(this.t * 6) * 0.03 : 1);
			l.push({ malla: v.base, huesos: raiz, tintas: v.tinta }); if (v.mueble) l.push({ malla: v.mueble.malla, huesos: por(raiz, v.mueble.m), tintas: v.mueble.tintas });
			const [a, b] = caja(girada(p.celdas, p.g)); if (!enC && v.y < 0.4) manch(v.x, v.z, (a / 2 + 0.25) * v.k, (b / 2 + 0.25) * v.k, 0.3);
			if (elegida && !this.aire) for (const [q, w, u, o] of [[0, 1, a, b]] as const) { void q; void w; const R = 0.16, x = v.x, z = v.z + tz, y = enC ? 0.8 : 0.3, X = (u / 2) * v.k + R, Z = (o / 2) * v.k + R; for (const [ax, az, bx, bz] of [[-X, -Z, X, -Z + 0.09], [-X, Z - 0.09, X, Z], [-X, -Z, -X + 0.09, Z], [X - 0.09, -Z, X, Z]]) m.pon([[x + ax, y, z + az], [x + ax, y, z + bz], [x + bx, y, z + bz], [x + bx, y, z + az]], 999, 0.2, 0.13, 0.31, 1); }
			// La sombra de colores dice si ahí cabe.
			const lleva = this.agarre?.n === n && this.agarre.movio, tec = this.tecl && this.aire && this.sel === n;
			if (lleva || tec) { const en = tec ? this.cur : this.celdaDe(v.x, v.z, p), bien = tec ? cabeAhi(this.piezas, p, this.cur, this.w, this.h) : !!en; if (en) for (const [i, k2] of girada(p.celdas, p.g)) { const X = i + en[0] - this.w / 2, Z = k2 + en[1] - this.h / 2; m.pon([[X + 0.05, 0.012, Z + 0.05], [X + 0.05, 0.012, Z + 0.95], [X + 0.95, 0.012, Z + 0.95], [X + 0.95, 0.012, Z + 0.05]], 999, ...((bien ? [0.31, 0.75, 0.42] : [0.94, 0.25, 0.3]) as [number, number, number]), 0.75); } }
		});
		void identidad; const aire = aireDe(11, true); aire.sol = [-0.34, 0.86, 0.38]; aire.solColor = [0.9, 0.84, 0.74];
		return { ojo: this.ojo, mira: this.mira, fov, corre: [0, horizontal ? (bajo ? -0.02 : -0.03) : -0.035], t: this.t, figuras: l, luces: [], aire, foco: [this.mira[0], 0, this.mira[2]], radio: Math.max(W, z1 - z0) * 0.62, mar: false, manchas: m, chispas: this.j.qChispas, fondo: [1, 0.8, 0.5] };
	}
	/** Para probar: pone todo donde va. */
	get estado() { return { w: this.w, h: this.h, piezas: this.piezas, ocupa: this.piezas.map(ocupa) }; }
	irse() { this.limpia(); }
}
