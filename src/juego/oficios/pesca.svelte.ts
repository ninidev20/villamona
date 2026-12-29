// La pesca en la punta del muelle: escoger una sombra, esperar y pelear con el hilo.
import { cana, corcho, hilo, pez } from '../../motor/oficios';
import { M as MED } from '../../motor/persona';
import { escala, giroXYZ, hacia, por, topar, uno } from '../../motor/mates';
import { tintas, type Figura, type Luz, type Malla } from '../../motor/pintor';
import { T } from '../../motor/losas';
import { CARNADAS, ESPERA_PICA, META, Pelea, PECES, sale, valeCaptura, type Pez } from '../../nucleo/oficios/pesca';
import type { Juego } from '../juego.svelte';
import { Base, type Camara, type Mancha } from './base.svelte';

const X = -9.1, Z = 18.55, Y = 0.12, MAR = -0.72, HM = 6;
const ZONA = { x0: X - 3.6, x1: X + 3.6, z0: 20.5, z1: 23.7 };
interface Sombra { x: number; z: number; g: number; mx: number; mz: number; pez: Pez; cm: number; asusta: number; ve: number; nace: number }
export class Pesca extends Base {
	readonly id = 'pesca' as const;
	conmigo = true;
	carnadas = $state(CARNADAS);
	estado: 'listo' | 'vuela' | 'espera' | 'pica' | 'pelea' | 'saca' | 'ficha' = $state('listo');
	aviso = $state('');
	tension = $state(0); lejos = $state(1); tira = $state(false); jalando = $state(false);
	/** El primer pez de la vida enseña los pasos, uno por uno, y no se escapa. */
	leccion = $state(false);
	/** Por qué se fue el último: sale en grande, con su dibujo. */
	fallo: { que: 'tarde' | 'roto' | 'flojo'; dice: string } | null = $state(null);
	/** La forma del que está peleando, para dibujarlo en la barra. */
	lucha: Pez | null = $state(null);
	/** Lo que acabas de sacar. */
	ficha: { pez: Pez; cm: number; record: boolean; primero: boolean } | null = $state(null);
	suma = $state(0); sacados: { id: string; cm: number }[] = $state([]);
	private sombras: Sombra[] = []; private va: Sombra | null = null; private pelea: Pelea | null = null;
	private f = { x: X, y: Y + 1, z: Z + 0.6, vx: 0, vz: 0 }; private de: [number, number, number] = [0, 0, 0]; private a: [number, number] = [X, 22]; private mira: [number, number] = [X, 22]; private porTecla = false; private teclas = new Set<string>();
	private te = 0; private mordiscos = 0; private hunde = 0; private cae = 0; private doble = 0; private tic = 0; private giraPez = 0;
	private m: { cana: Malla; hilo: Malla; corcho: Malla; pez: Map<string, Malla> }; private antes: [number, number, number];
	constructor(j: Juego, nivel: number, r?: () => number) {
		super(j, nivel, r); const p = j.pintor, y = j.yo; this.m = { cana: p.malla(cana()), hilo: p.malla(hilo()), corcho: p.malla(corcho()), pez: new Map([...new Set(PECES.map((q) => q.forma))].map((q) => [q, p.malla(pez(q))])) };
		this.leccion = !Object.keys(j.p.peces).length; this.antes = [y.x, y.z, y.meta]; y.x = X; y.z = Z; y.y = Y; y.marcha = 0; y.giro = y.meta = 0; for (let k = 0; k < 5; k++) this.nace(true); this.pose();
	}
	get puntaje() { return Math.min(1, this.suma / META[this.nivel - 1]); }
	get cuenta() { const g = [...this.sacados].sort((a, b) => b.cm - a.cm)[0]; return [`${this.sacados.length} de ${CARNADAS} ${this.sacados.length === 1 ? 'salió' : 'salieron'} del agua`, ...(g ? [`Lo más grande: ${PECES.find((p) => p.id === g.id)!.nombre.toLowerCase()} de ${g.cm} cm`] : []), `Has visto ${Object.keys(this.j.p.peces).length} de ${PECES.length} cosas que hay en el mar`]; }
	private nace(ya = false) { const { pez: q, cm } = sale(this.nivel, this.r), x = ZONA.x0 + this.r() * (ZONA.x1 - ZONA.x0), z = ZONA.z0 + this.r() * (ZONA.z1 - ZONA.z0); this.sombras.push({ x, z, g: this.r() * 6, mx: x, mz: z, pez: q, cm, asusta: 0, ve: 0, nace: ya ? 1 : 0 }); }
	private pose() { const y = this.j.yo; if (this.estado === 'ficha' || this.estado === 'saca') { if (y.gesto !== 'muestra') y.hacer('muestra'); } else if (y.gesto !== 'pesca') y.hacer('pesca'); y.tenso = this.estado === 'pelea' ? 0.45 + this.tension * 0.55 : this.cae > 0 ? -this.cae : 0; }
	private radio(s: Sombra) { return 0.42 + Math.min(1.5, s.cm / 105); }
	lanzar(x: number, z: number) {
		if (this.estado !== 'listo') return; this.a = [topar(x, ZONA.x0 - 0.4, ZONA.x1 + 0.4), topar(z, ZONA.z0 - 0.6, ZONA.z1 + 0.5)]; this.mira = [...this.a]; this.estado = 'vuela'; this.te = 0; this.cae = 1; const p = this.punta(); this.de = p; this.aviso = ''; this.j.sonido.son('lanza'); this.j.yo.meta = Math.atan2(this.a[0] - X, this.a[1] - Z);
	}
	/** Una sola acción: jala si pica, recoge si no. */
	accion() {
		if (this.estado === 'ficha') { if (this.te > 0.6) this.sigue(); return; }
		if (this.estado === 'pica') { const s = this.va!; this.pelea = new Pelea(this.leccion ? 0.15 : s.pez.brio * (0.85 + this.nivel * 0.03), this.nivel, this.r, this.leccion); this.lucha = s.pez; this.estado = 'pelea'; this.te = 0; this.jalando = true; this.j.sonido.son('zas'); this.salpica(14); this.aviso = ''; return; }
		// Tocar antes de tiempo no espanta a nadie: solo se le recuerda qué esperar.
		if (this.estado === 'espera' && this.te > 0.4) { if (this.va) { this.di('Todavía no: espera a que el corcho se hunda.'); this.j.sonido.son('no'); } else this.recoge(); }
	}
	private di(t: string) { this.aviso = t; this.dura = 3.2; }
	private dura = 0; private duraFallo = 0;
	private recoge() { this.va = null; this.estado = 'listo'; this.te = 0; this.hunde = 0; }
	private pierde(que: 'tarde' | 'roto' | 'flojo', dice: string) { this.fallo = { que, dice }; this.duraFallo = 3.6; this.lucha = null; this.j.sonido.son('no'); if (this.va) { this.va.asusta = 3; } this.pelea = null; this.jalando = false; this.gasta(); this.recoge(); }
	private gasta() { this.carnadas--; }
	private sigue() { this.ficha = null; this.estado = 'listo'; this.te = 0; if (this.carnadas <= 0) this.acabo = true; }
	private salpica(n: number, x = this.f.x, z = this.f.z) { for (let k = 0; k < n; k++) { const g = this.r() * 6.28, v = 0.4 + this.r() * 0.9; this.j.chispa(x, MAR + 0.05, z, Math.cos(g) * v, 1.2 + this.r() * 1.4, Math.sin(g) * v, T.pBrillo, 0xe9fbff, 0.6, 0.08); } this.j.sonido.son('agua'); }
	paso(dt: number) {
		this.t += dt; this.te += dt; this.dura -= dt; if (this.dura <= 0 && this.aviso) this.aviso = ''; this.duraFallo -= dt; if (this.fallo && (this.duraFallo <= 0 || this.estado === 'pica' || this.estado === 'pelea')) this.fallo = null; this.cae = Math.max(0, this.cae - dt * 3);
		const f = this.f, y = this.j.yo; y.x = X; y.z = Z; y.y = Y; y.marcha = 0; if (this.estado === 'saca' || this.estado === 'ficha') y.meta = Math.PI;
		else if (this.estado === 'listo') y.meta = Math.atan2(this.mira[0] - X, this.mira[1] - Z);
		// Las sombras.
		for (const s of this.sombras) {
			if (s === this.va && this.estado === 'pelea') { s.x = f.x; s.z = f.z; s.g = this.t * 2.4; continue; }
			s.nace = Math.min(1, s.nace + dt); s.asusta = Math.max(0, s.asusta - dt); if (s === this.va) { const d = Math.hypot(f.x - s.x, f.z - s.z) || 1, r = this.radio(s) * 0.55; s.mx = f.x - ((f.x - s.x) / d) * r; s.mz = f.z - ((f.z - s.z) / d) * r; } else if (Math.hypot(s.mx - s.x, s.mz - s.z) < 0.3 || (s.asusta > 0 && s.ve < 0.2)) { s.mx = ZONA.x0 + this.r() * (ZONA.x1 - ZONA.x0); s.mz = ZONA.z0 + this.r() * (ZONA.z1 - ZONA.z0); }
			const dx = s.mx - s.x, dz = s.mz - s.z, d = Math.hypot(dx, dz), v = s.asusta > 0 ? 2.8 : s === this.va ? 0.95 : 0.42; s.ve = hacia(s.ve, d > 0.04 ? v : 0, 3, dt); if (d > 0.02) { const p = Math.min(d, s.ve * dt); s.x += (dx / d) * p; s.z += (dz / d) * p; const g = Math.atan2(dx, dz), q = Math.atan2(Math.sin(g - s.g), Math.cos(g - s.g)); s.g += q * (1 - Math.exp(-5 * dt)); }
		}
		while (this.sombras.length < 5) this.nace();
		if (this.estado === 'listo') { const vx = (this.teclas.has('d') ? 1 : 0) - (this.teclas.has('i') ? 1 : 0), vz = (this.teclas.has('a') ? 1 : 0) - (this.teclas.has('b') ? 1 : 0); if (vx || vz) { this.mira[0] = topar(this.mira[0] - vx * dt * 3.2, ZONA.x0, ZONA.x1); this.mira[1] = topar(this.mira[1] + vz * dt * 3.2, ZONA.z0, ZONA.z1); } const p = this.punta(); f.x = p[0]; f.y = p[1] - 0.45; f.z = p[2]; }
		if (this.estado === 'vuela') { const t = Math.min(1, this.te / 0.7); f.x = this.de[0] + (this.a[0] - this.de[0]) * t; f.z = this.de[2] + (this.a[1] - this.de[2]) * t; f.y = this.de[1] + (MAR - this.de[1]) * t + Math.sin(t * Math.PI) * 1.1; if (t >= 1) { this.estado = 'espera'; this.te = 0; this.mordiscos = 0; this.salpica(7); for (const s of this.sombras) if (Math.hypot(s.x - f.x, s.z - f.z) < 0.35 + this.radio(s) * 0.3) { s.asusta = 1.6; } } }
		if (this.estado === 'espera') {
			this.hunde = hacia(this.hunde, 0, 9, dt); f.y = MAR + Math.sin(this.t * 2.2) * 0.018 - this.hunde * 0.1;
			if (!this.va && this.te > 0.5) { const alcance = 1.5 + this.te * 0.32, l = this.sombras.filter((s) => s.asusta <= 0 && Math.hypot(s.x - f.x, s.z - f.z) < alcance).sort((a, b) => Math.hypot(a.x - f.x, a.z - f.z) - Math.hypot(b.x - f.x, b.z - f.z)); if (l[0]) { this.va = l[0]; this.tic = 0.7 + this.r() * 0.7; } }
			else if (this.va && Math.hypot(this.va.x - f.x, this.va.z - f.z) < this.radio(this.va) * 0.55 + 0.12) { this.tic -= dt; if (this.tic <= 0) { if (this.mordiscos >= this.cuantos) { this.estado = 'pica'; this.te = 0; this.j.sonido.son('zas'); this.salpica(8); this.cuantos = Math.floor(this.r() * 3) + (this.nivel > 2 ? 1 : 0); } else { this.mordiscos++; this.hunde = 1; this.j.sonido.son('pica'); this.tic = 0.5 + this.r() * 1.1; } } }
		}
		if (this.estado === 'pica') { f.y = hacia(f.y, MAR - 0.35, 14, dt); if (!this.leccion && this.te > ESPERA_PICA[this.nivel - 1]) this.pierde('tarde', 'Tocaste tarde. Toca apenas el corcho se hunda.'); }
		if (this.estado === 'pelea') {
			const p = this.pelea!; p.paso(dt, this.jalando); this.tension = p.tension; this.lejos = p.lejos; this.tira = p.tirando || (p.avisa && !this.leccion);
			const a = this.punta(), k = topar(p.lejos, 0, 1), l = Math.sin(this.t * (p.tirando ? 5 : 2)) * (p.tirando ? 0.7 : 0.25) * k; f.x = hacia(f.x, X + (this.a[0] - X) * k + l, 6, dt); f.z = hacia(f.z, 20 + (this.a[1] - 20) * k + (p.tirando ? 0.4 : 0), 6, dt); f.y = MAR - 0.1; void a;
			this.tic -= dt; if (this.tic <= 0) { this.tic = p.tirando ? 0.12 : 0.3; if (p.tirando) { for (let q = 0; q < 3; q++) this.j.chispa(f.x + (this.r() - 0.5) * 0.4, MAR + 0.05, f.z, (this.r() - 0.5) * 1.6, 1.6, (this.r() - 0.5), T.pBrillo, 0xe9fbff, 0.45, 0.08); } if (this.jalando) this.j.sonido.son('carrete', this.tension); }
			if (p.fin === 'revento') this.pierde('roto', 'Se rompió el hilo: seguiste jalando mientras el pez tiraba.'); else if (p.fin === 'solto') this.pierde('flojo', 'Se soltó: dejaste el hilo flojo mucho rato.');
			else if (p.fin === 'saco') { this.estado = 'saca'; this.te = 0; this.salpica(18); this.jalando = false; this.de = [f.x, MAR, f.z]; }
		}
		if (this.estado === 'saca' && this.te > 0.75) {
			const s = this.va!, p = this.j.p, ant = p.peces[s.pez.id] ?? 0; this.ficha = { pez: s.pez, cm: s.cm, record: !!ant && s.cm > ant, primero: !ant }; p.peces[s.pez.id] = Math.max(ant, s.cm); this.suma += valeCaptura(s.pez, s.cm); this.sacados.push({ id: s.pez.id, cm: s.cm }); this.sombras.splice(this.sombras.indexOf(s), 1); this.va = null; this.gasta(); this.leccion = false; this.lucha = null; this.estado = 'ficha'; this.te = 0; this.j.sonido.son('logro'); this.j.lluvia(X, 1.8, Z, T.pEstrella, [0xffd35c, 0xfff6e6, 0x8fdcf0], 14);
		}
		if (this.estado === 'ficha' && this.te > 4.2) this.sigue();
		if (this.estado === 'listo' && this.carnadas <= 0 && this.te > (this.fallo ? 3.4 : 1.4)) this.acabo = true;
		this.doble = hacia(this.doble, this.estado === 'pelea' ? 0.25 + this.tension * 0.75 : 0, 8, dt); this.giraPez += dt; this.pose();
	}
	private cuantos = 1;
	/** Dónde está la mano y hacia dónde apunta la caña. */
	private base(): [number, number, number, number, number] { const h = this.j.yo.figura.huesos, o = HM * 16, a = MED.antebrazo + 0.01, x = h[o + 12] - h[o + 4] * a, y = h[o + 13] - h[o + 5] * a, z = h[o + 14] - h[o + 6] * a; return [x, y, z, -0.78 + this.cae * -0.9 + this.doble * -0.25, this.j.yo.giro]; }
	private get largo() { return 1.25; }
	private punta(): [number, number, number] { const [x, y, z, rx, ry] = this.base(), m = giroXYZ(x, y, z, rx, ry, 0), l = this.largo; return [m[8] * l + m[12], m[9] * l + m[13], m[10] * l + m[14]]; }
	tecla(c: string, abajo: boolean) {
		const d = ({ ArrowLeft: 'i', KeyA: 'i', ArrowRight: 'd', KeyD: 'd', ArrowUp: 'a', KeyW: 'a', ArrowDown: 'b', KeyS: 'b' } as Record<string, string>)[c];
		if (d) { this.porTecla = true; if (abajo) this.teclas.add(d); else this.teclas.delete(d); return; }
		if (c === 'Space' || c === 'KeyE' || c === 'Enter') { if (!abajo) { this.jalando = false; return; } this.porTecla = true; if (this.estado === 'listo') { if (this.te > 0.25 && this.carnadas > 0) this.lanzar(this.mira[0], this.mira[1]); } else if (this.estado === 'pelea') this.jalando = true; else this.accion(); }
	}
	baja(x: number, y: number) { this.porTecla = false; if (this.estado === 'listo') { const q = this.enMar(x, y); if (q && this.carnadas > 0) this.lanzar(q[0], q[1]); return; } if (this.estado === 'pelea') this.jalando = true; else this.accion(); }
	sube() { this.jalando = false; }
	private enMar(x: number, y: number) { const r = this.j.rayoEn(x, y); return r ? this.j.enPlano(r, MAR) : null; }
	camara(h: boolean): Camara { const c = this.estado === 'ficha' || this.estado === 'saca'; return c ? { mira: [X, 0.95, Z], giro: Math.PI, alza: 0.16, lejos: h ? 2.7 : 3.2, corre: h ? [this.j.alto <= 480 ? -0.17 : 0, 0] : [0, 0.06], fov: 0.74 } : { mira: [X, 0.1, h ? 20.6 : 20.9], giro: Math.PI, alza: h ? 0.56 : 0.7, lejos: h ? 5.0 : 6.9, corre: h ? [0, 0.02] : [0, 0.06], fov: h ? 0.8 : 0.86 }; }
	figuras(l: Figura[], luces: Luz[], mancha: Mancha) {
		void luces; const nada = tintas([]), pon = (malla: Malla, huesos: Float32Array, t = nada, sinSombra = false) => l.push({ malla, huesos, tintas: t, sinSombra }), f = this.f;
		for (const s of this.sombras) { if (s === this.va && this.estado === 'saca') continue; const r = this.radio(s), a = (0.6 - (s.asusta > 0 ? 0.2 : 0)) * s.nace, gx = Math.sin(s.g), gz = Math.cos(s.g), k = s.pez.forma === 'plano' ? 1.5 : s.pez.forma === 'globo' || s.pez.forma === 'cosa' ? 1.2 : 0.62, m = Math.sin(this.t * (3 + s.ve * 6) + s.cm) * 0.22; mancha(s.x, MAR, s.z, r * 0.44 * k, r * 0.62, s.g, a); mancha(s.x - gx * r * 0.62 + gz * m * r * 0.4, MAR + 0.002, s.z - gz * r * 0.62 - gx * m * r * 0.4, r * 0.2 * k, r * 0.26, s.g + m, a * 0.85); }
		if (this.estado === 'listo' && this.carnadas > 0 && !this.j.tactil) { const [x, z] = this.mira, q = this.j.manchas, n = 14, R = 0.3 + Math.sin(this.t * 4) * 0.03; for (let k = 0; k < n; k += 2) { const a = (k / n) * 6.283 + this.t, b = ((k + 1) / n) * 6.283 + this.t, P = (g: number, d: number) => [x + Math.cos(g) * d, MAR + 0.01, z + Math.sin(g) * d]; q.pon([P(a, R), P(b, R), P(b, R + 0.07), P(a, R + 0.07)], 999, 1, 0.96, 0.9, 0.9); } }
		const fuera = this.estado === 'saca' || this.estado === 'ficha', [hx, hy, hz, rx, ry] = this.base();
		if (!fuera) {
			pon(this.m.cana, escala(giroXYZ(hx, hy, hz, rx, ry, 0), 1, 1, this.largo)); const a = this.punta(), b = [f.x, f.y + (this.estado === 'pelea' ? 0 : 0.13), f.z], N = 6, flojo = this.estado === 'pelea' ? 0.12 * (1 - this.tension) : this.estado === 'listo' ? 0 : 0.35; let p = a as number[];
			for (let k = 1; k <= N; k++) { const t = k / N, q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * flojo, a[2] + (b[2] - a[2]) * t], dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], d = Math.hypot(dx, dy, dz) || 0.001; pon(this.m.hilo, escala(giroXYZ(p[0], p[1], p[2], -Math.asin(dy / d), Math.atan2(dx, dz), 0), 1, 1, d), nada, true); p = q; }
			if (this.estado !== 'pelea') { pon(this.m.corcho, escala(giroXYZ(f.x, f.y, f.z, 0, 0, this.estado === 'espera' ? Math.sin(this.t * 1.7) * 0.12 : 0), 1.35), nada, true); if (this.estado === 'espera') { const o = (this.t * 0.8) % 1; this.aro(f.x, f.z, 0.12 + o * 0.35, 0.3 * (1 - o)); } }
			else this.aro(f.x, f.z, 0.2 + ((this.t * 1.7) % 1) * 0.5, 0.5 * (1 - ((this.t * 1.7) % 1)));
			if (this.estado === 'pica') this.j.qChispas.n < 0;
		} else {
			const q = this.ficha ? this.ficha.pez : this.va!.pez, cm = this.ficha ? this.ficha.cm : this.va!.cm, g = topar(0.26 + (cm / 130) * 0.5, 0.32, 1.05), t = Math.min(1, this.te / 0.75), y = this.j.yo, sa = this.estado === 'saca', al = 1.42 + g * 0.1, x = sa ? this.de[0] + (X - this.de[0]) * t : X, yy = sa ? this.de[1] + (al - this.de[1]) * t + Math.sin(t * Math.PI) * 1.2 : al + Math.sin(this.giraPez * 3) * 0.012, z = sa ? this.de[2] + (Z - this.de[2]) * t : Z; void y;
			const [A, B, C] = q.cuerpo; pon(this.m.pez.get(q.forma)!, escala(giroXYZ(x, yy, z, sa ? this.te * 7 : q.forma === 'plano' ? -1.1 : 0, sa ? 0 : q.forma === 'globo' ? Math.PI * 0.8 : q.forma === 'plano' ? Math.PI : Math.PI / 2 + Math.sin(this.giraPez * 2) * 0.12, sa ? 0 : Math.sin(this.giraPez * 9) * 0.05), g), tintas([undefined, { a: A, b: A, losa: -1, den: 32 }, { a: B, b: B, losa: -1, den: 32 }, { a: C, b: C, losa: -1, den: 32 }]));
		}
	}
	private aro(x: number, z: number, R: number, a: number) { const q = this.j.manchas, n = 12, P = (g: number, d: number) => [x + Math.cos(g) * d, MAR + 0.006, z + Math.sin(g) * d]; for (let k = 0; k < n; k++) { const b = (k / n) * 6.283, c = ((k + 1) / n) * 6.283; q.pon([P(b, R), P(c, R), P(c, R + 0.035), P(b, R + 0.035)], 999, 1, 1, 1, a); } }
	/** Dónde poner el «¡YA!» en la pantalla. */
	get donde(): [number, number] { const [x, y] = this.j.pintor.pantalla(this.f.x, MAR + 0.45, this.f.z); return [x * this.j.ancho, y * this.j.alto]; }
	irse() { const y = this.j.yo; y.hacer(''); y.tenso = 0; [y.x, y.z] = [this.antes[0], this.antes[1]]; y.y = 0; y.giro = y.meta = this.antes[2]; const p = this.j.pintor; for (const m of [this.m.cana, this.m.hilo, this.m.corcho, ...this.m.pez.values()]) p.soltar(m); }
}
