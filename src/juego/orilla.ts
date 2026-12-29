// La playa viva: el agua que sube y baja, lo que deja el mar, el castillo, la pelota, la dona y la luz del faro.
// Llega aparte, con el molde de los otros barrios.
import { giroXYZ } from '../motor/mates';
import { T } from '../motor/losas';
import { LISA, tintas, type Figura, type Luz, type Malla, type Quads } from '../motor/pintor';
import { castillo, concha, dona, pelota } from '../motor/playa';
import { CASTILLO5, DONA5, FARO5, HAMACA5, KIOSKO5, mojado, ORILLA, suelo5, TORRE5, TUMBONAS5 } from '../motor/plano5';
import type { Forma } from '../motor/forma';
import { amaneceOrilla, CONCHA, CONCHAS, delDia, PALADAS, PREMIO_CASTILLO, type Orilla as Marca } from '../nucleo/orilla';
import type { Actor } from './actor';
import type { Son } from './sonido';
/** Lo que la playa necesita del juego. */
export interface Playero {
	p: { orilla: Marca; dinero: number }; yo: Actor; hoy: number; pisable: (x: number, z: number, r?: number) => boolean; molde: (f: Forma) => Malla;
	son: (q: Son, k?: number) => void; decir: (t: string) => void; pagar: (n: number) => void; guardar: () => void; lluvia: (x: number, y: number, z: number, losa: number, c: number[], n: number) => void; chispa: (x: number, y: number, z: number, vx: number, vy: number, vz: number, losa: number, c: number, vida: number, tam: number) => void;
	sentarse: (x: number, y: number, z: number, giro: number) => void; ocupado: (x: number, z: number) => boolean; sentado: () => boolean; caminando: () => void; gente: () => Actor[];
}
type Pon = (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void;
const PIPA = 8;
export class Orilla {
	private hoy: { id: string; x: number; z: number }[] = []; private de = -99; private mallas = new Map<string, Malla>(); private n = tintas([]); private figs = new Map<string, Figura>();
	private bola = { x: -1.6, z: 7.6, y: 0, vx: 0, vz: 0, vy: 0, a: 0, b: 0 }; private toque = 0; private enDona = false; private pasoAgua = 0; private vez = 0;
	constructor(private j: Playero) {}
	private marca(): Marca { const j = this.j, o = j.p.orilla; amaneceOrilla(o, j.hoy); if (this.de !== j.hoy) { this.de = j.hoy; this.hoy = delDia(j.hoy, (x, z) => j.pisable(x, z, 0.3) && suelo5(x, z) < 0.2 && Math.abs(x + 1.6) + Math.abs(z - 7.6) > 1); } return o; }
	private fig(k: string, f: () => Forma): Figura { let q = this.figs.get(k); if (!q) { let m = this.mallas.get(k); if (!m) this.mallas.set(k, (m = this.j.molde(f()))); q = { malla: m, huesos: giroXYZ(0, 0, 0, 0, 0, 0), tintas: this.n }; this.figs.set(k, q); } return q; }
	nivel(t: number) { return ORILLA.nivel + Math.sin(t * 0.8) * 0.035; }
	paso(dt: number, t: number) {
		this.marca(); const j = this.j, y = j.yo, B = this.bola, agua = this.nivel(t);
		// En el agua no se rueda, y al caminar se salpica.
		if (this.enDona) { if (!j.sentado()) this.enDona = false; else { y.y = agua + 0.1 + Math.sin(t * 1.3) * 0.03; y.meta += dt * 0.12; } }
		else if (mojado(y.y) > 0.05 && y.marcha > 0.2) { this.pasoAgua -= dt * y.marcha; if (this.pasoAgua < 0) { this.pasoAgua = 0.42; j.son('agua'); for (let k = 0; k < 5; k++) j.chispa(y.x + (Math.random() - 0.5) * 0.4, agua + 0.03, y.z + (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 1.1, 0.9 + Math.random() * 0.6, (Math.random() - 0.5) * 1.1, T.pBrillo, 0xffffff, 0.5, 0.07); } }
		// La pelota: quien la toca la manda, rebota un poquito y el agua la devuelve.
		this.toque -= dt; for (const a of j.gente()) { const dx = B.x - a.x, dz = B.z - a.z, d = Math.hypot(dx, dz) || 1; if (d < 0.46 && Math.abs(B.y + suelo5(B.x, B.z) - a.y) < 0.9 && this.toque < 0) { const v = 2.2 + a.marcha * 2.6; B.vx = (dx / d) * v; B.vz = (dz / d) * v; B.vy = 1.8 + a.marcha * 1.4; this.toque = 0.25; j.son('pon'); } }
		const s0 = suelo5(B.x, B.z), hunde = s0 < agua - 0.1; B.vy -= 9 * dt; B.y += B.vy * dt; const piso = hunde ? agua - 0.12 - s0 : 0; if (B.y < piso) { B.y = piso; B.vy = Math.abs(B.vy) > 0.8 && !hunde ? -B.vy * 0.55 : 0; }
		if (hunde) B.vz += dt * 0.7; const roza = Math.exp(-(B.y > piso + 0.02 ? 0.25 : hunde ? 1.6 : 1.1) * dt); B.vx *= roza; B.vz *= roza; const nx = B.x + B.vx * dt, nz = B.z + B.vz * dt, ok = (x: number, z: number) => j.pisable(x, z, 0.24) && suelo5(x, z) - s0 < 0.25;
		if (ok(nx, B.z)) B.x = nx; else B.vx *= -0.6; if (ok(B.x, nz)) B.z = nz; else B.vz *= -0.6; B.a += B.vz * dt * 4.2; B.b -= B.vx * dt * 4.2;
	}
	cosas(c: Pon, sirve: string) {
		const j = this.j, o = this.marca(); if (sirve) return;
		this.hoy.forEach((q, k) => { if (!o.cogidas.includes(k)) c(`co:${k}`, `Recoger: ${CONCHA.get(q.id)!.nombre.toLowerCase()}`, q.x, suelo5(q.x, q.z) + 0.1, q.z, 0.8, () => this.recoge(k)); });
		if (o.castillo < PALADAS) c('castillo', ['Hacer un castillo', 'Ponerle torres', 'Subirle la torre alta', 'Ponerle la bandera'][o.castillo], CASTILLO5.x, suelo5(CASTILLO5.x, CASTILLO5.z) + 0.3, CASTILLO5.z, 1.15, () => this.palada());
		c('pipa', `Pedir una pipa fría (${PIPA})`, KIOSKO5.x, 1.1, KIOSKO5.z + 1.5, 1.35, () => { if (j.p.dinero < PIPA) { j.son('no'); j.decir('No te alcanzan las monedas'); return; } j.p.dinero -= PIPA; j.son('moneda'); j.yo.meta = Math.PI; j.yo.hacer('feliz'); setTimeout(() => j.son('pica'), 250); j.lluvia(j.yo.x, 1.2, j.yo.z, T.pCorazon, [0x86cf5b, 0xfff6e6], 9); j.decir(['Agua de pipa. El calor se rindió.', 'Fría, fría. Se te congeló la nariz.', 'La carnita también se come. Con cuchara.'][this.vez++ % 3]); j.guardar(); });
		for (const [k, [x, z]] of TUMBONAS5.entries()) if (!j.ocupado(x, z - 0.1)) c(`tu:${k}`, 'Echarme al sol', x, suelo5(x, z) + 0.4, z, 0.95, () => j.sentarse(x, suelo5(x, z) + 0.34, z - 0.1, 0));
		if (!j.ocupado(HAMACA5.x, HAMACA5.z)) c('hamaca', 'Mecerme en la hamaca', HAMACA5.x, 0.6, HAMACA5.z, 1.1, () => j.sentarse(HAMACA5.x, 0.44, HAMACA5.z, Math.PI));
		if (!j.ocupado(DONA5.x, DONA5.z)) c('dona', 'Subirme a la dona', DONA5.x, -0.6, DONA5.z, 1.2, () => { j.caminando(); j.sentarse(DONA5.x, ORILLA.nivel + 0.1, DONA5.z, 0); this.enDona = true; j.son('agua'); });
		c('vigia', 'Vigilar la playa', (TORRE5.x0 + TORRE5.x1) / 2 + 0.3, TORRE5.y + 0.6, TORRE5.z0 + 0.35, 0.9, () => { j.yo.meta = Math.PI; j.yo.hacer('heroe'); j.son('timbre'); j.decir(['Todo en calma. Un cangrejo sospechoso.', 'Nadie se ahoga. Alguien se quema.', 'Desde aquí se ve hasta mañana.'][this.vez++ % 3]); });
	}
	private recoge(k: number) {
		const j = this.j, o = j.p.orilla, q = this.hoy[k], w = CONCHA.get(q.id)!; if (o.cogidas.includes(k)) return; o.cogidas.push(k); const nueva = !o.conchas[q.id]; o.conchas[q.id] = (o.conchas[q.id] ?? 0) + 1; j.yo.meta = Math.atan2(q.x - j.yo.x, q.z - j.yo.z); j.yo.hacer('riega'); j.pagar(w.paga); j.lluvia(q.x, suelo5(q.x, q.z) + 0.2, q.z, T.pBrillo, [w.color, 0xffffff], 8);
		const van = Object.keys(o.conchas).length; if (nueva) j.son('logro'); j.decir(o.cogidas.length === this.hoy.length ? 'No quedó ni una. Mañana el mar trae más' : nueva ? `¡${w.nombre}! Es nueva: ${van} de ${CONCHAS.length} clases` : `${w.nombre}: ganaste ${w.paga}`);
	}
	private palada() { const j = this.j, o = j.p.orilla; o.castillo++; j.yo.meta = Math.atan2(CASTILLO5.x - j.yo.x, CASTILLO5.z - j.yo.z); j.yo.hacer('riega'); j.son('raspa'); j.lluvia(CASTILLO5.x, suelo5(CASTILLO5.x, CASTILLO5.z) + 0.4, CASTILLO5.z, LISA, [0xf2cf8f, 0xe8bf78], 10); if (o.castillo === PALADAS) { j.pagar(PREMIO_CASTILLO); j.son('logro'); j.decir(`¡Qué castillo! Ganaste ${PREMIO_CASTILLO}. El mar se lo lleva de noche`); } j.guardar(); }
	figuras(l: Figura[], luces: Luz[], q: Quads, t: number, noche: number, mancha: (x: number, y: number, z: number, w: number, d: number, g: number, a: number) => void) {
		const o = this.marca(), agua = this.nivel(t), B = this.bola;
		this.hoy.forEach((c, k) => { if (o.cogidas.includes(k)) return; const f = this.fig(`c${k}${c.id}`, () => concha(c.id)); f.malla = this.fig(`m${c.id}`, () => concha(c.id)).malla; f.huesos = giroXYZ(c.x, suelo5(c.x, c.z) + 0.02, c.z, 0, k * 1.7, 0); l.push(f); const b = Math.sin(t * 2.2 + k * 1.9); if (b > 0.72) q.pon([[c.x - 0.09, suelo5(c.x, c.z) + 0.24, c.z], [c.x + 0.09, suelo5(c.x, c.z) + 0.24, c.z], [c.x + 0.09, suelo5(c.x, c.z) + 0.42, c.z], [c.x - 0.09, suelo5(c.x, c.z) + 0.42, c.z]], T.pBrillo, 1, 1, 0.85, (b - 0.72) * 3.4); });
		{ const f = this.fig(`k${o.castillo}`, () => castillo(o.castillo)); f.huesos = giroXYZ(CASTILLO5.x, suelo5(CASTILLO5.x, CASTILLO5.z) - 0.03, CASTILLO5.z, 0, 0.2, 0); l.push(f); }
		{ const f = this.fig('bola', pelota), y = suelo5(B.x, B.z) + B.y; f.huesos = giroXYZ(B.x, y + 0.24, B.z, B.a, 0, B.b); l.push(f); if (y > agua) mancha(B.x, suelo5(B.x, B.z) + 0.012, B.z, 0.24, 0.22, 0, 0.3); }
		{ const f = this.fig('dona', dona); f.huesos = giroXYZ(DONA5.x, agua + Math.sin(t * 1.3) * 0.03, DONA5.z, Math.sin(t * 0.9) * 0.05, this.enDona ? this.j.yo.giro : t * 0.12, Math.sin(t * 1.1) * 0.05); l.push(f); }
		// El agua encima de la arena: cada vez más tapada, hasta que ya no se distingue del mar de más allá.
		const k = 1 - noche * 0.62, FILAS = 26, z0 = ORILLA.z + 0.7, z1 = -15; for (let i = 0; i < FILAS; i++) { const a = z0 + ((z1 - z0) * i) / FILAS, b = z0 + ((z1 - z0) * (i + 1)) / FILAS, m = (a + b) / 2, al = m > -4.5 ? 0.3 + Math.min(1, (z0 - m) / 5.6) * 0.5 : 0.8 * Math.max(0, 1 - (-4.5 - m) / 10); q.pon([[-60, agua, a], [60, agua, a], [60, agua, b], [-60, agua, b]], LISA, 0.36 * k, 0.83 * k, 0.8 * (k + noche * 0.08), al); }
		for (const a of this.j.gente()) if (mojado(a.y) > 0.08) for (const f of [0, 0.5]) { const v = (t * 0.6 + f) % 1, r = 0.28 + v * 0.5; q.pon([[a.x - r, agua + 0.012, a.z - r * 0.8], [a.x - r, agua + 0.012, a.z + r * 0.8], [a.x + r, agua + 0.012, a.z + r * 0.8], [a.x + r, agua + 0.012, a.z - r * 0.8]], -1, 1, 1, 1, (1 - v) * 0.4); }
		// De noche el faro barre la bahía.
		if (noche > 0.25) { const g = t * 0.5, y0 = suelo5(FARO5.x, FARO5.z) + 5.1; luces.push({ x: FARO5.x, y: y0, z: FARO5.z, r: 4 * noche, g: 3.2 * noche, b: 1.6 * noche, radio: 8 }); for (const s of [0, Math.PI]) { const dx = Math.sin(g + s), dz = Math.cos(g + s); for (let i = 0; i < 6; i++) { const a = 0.5 + i * 3.4, b = 0.5 + (i + 1) * 3.4, w = (v: number) => 0.16 + v * 0.075; q.pon([[FARO5.x + dx * a, y0 - w(a), FARO5.z + dz * a], [FARO5.x + dx * a, y0 + w(a), FARO5.z + dz * a], [FARO5.x + dx * b, y0 + w(b), FARO5.z + dz * b], [FARO5.x + dx * b, y0 - w(b), FARO5.z + dz * b]], LISA, 1, 0.95, 0.72, 0.3 * noche * (1 - i / 6)); } } }
	}
}
