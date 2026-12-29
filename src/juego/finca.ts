// La granja viva: las camas y lo que crece en ellas, los animales, la colmena, el molino y lo que se puede hacer con cada cosa.
// Llega aparte, con el molde de los otros barrios.
import { giroXYZ, por } from '../motor/mates';
import { T } from '../motor/losas';
import { LISA, tintas, type Figura, type Malla, type Quads } from '../motor/pintor';
import { abeja, animal, aspas, brote, cama, casitaGranja, colmena, CUELLO6, enVenta, monte, pienso, regalito, siembra } from '../motor/granja';
import { cama6, CASITAS6, CERCOS6, COLMENA6, COMEDERO6, entrada6, GRANERO6, MOLINO6, PIZARRA6, PUESTO6 } from '../motor/plano6';
import type { Forma } from '../motor/forma';
import { alDia, BICHO, camasDe, MEJORA, CAMAS, cosechar, darComida, lista, mielLista, PLANTA, porRecoger, PRODUCTO, recoger, regar, sacarMiel, sembrar, seSiembra, tantos, tiene, type Corral, type Granja, type Ser } from '../nucleo/granja';
import type { Actor } from './actor';
import type { Son } from './sonido';
export type HojaGranja = 'semillas' | 'vender' | 'pedidos' | 'animales' | 'mejoras';
/** Lo que la granja necesita del juego. */
export interface Granjero {
	p: { granja: Granja; dinero: number }; yo: Actor; completa: boolean; /** Horas del juego desde el principio. */ hora: number; hoy: number; llueve: boolean; /** Quién puede hacer pedidos. */ gente: string[];
	molde: (f: Forma) => Malla; son: (q: Son, k?: number) => void; decir: (t: string) => void; guardar: () => void; lluvia: (x: number, y: number, z: number, losa: number, c: number[], n: number) => void; abrir: (q: HojaGranja) => void; cobro: () => void;
}
type Pon = (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void;
type Pisa = { x: number; z: number; mx: number; mz: number; giro: number; meta: number; espera: number; marcha: number; fase: number; come: number };
/** Por dónde anda cada animal: su corral, sin la casita. */
const PATIO: Record<Corral, [number, number, number, number]> = { gallinero: [-13.8, -1.1, -8.9, 1.8], corral: [-13.8, 5.1, -8.9, 8.0], establo: [9.1, -0.9, 13.7, 1.6] };
const COLOR: Record<string, [number, number][]> = { gallina: [[0xfff6e6, 0xf2d9b8], [0xd98a4a, 0xb5652f], [0x6b5566, 0x4b3a45], [0xffd98a, 0xf2b93c]], pato: [[0xfff6e6, 0xfff6e6], [0xc9a98a, 0x3f9d57]], oveja: [[0xfff6e6, 0], [0xf6e3ee, 0], [0x8a7a90, 0]], cabra: [[0xfff6e6, 0xb97a45], [0xd9b08a, 0x8a5233], [0xe9e2f2, 0x5a4a5c]], vaca: [[0xfff6e6, 0x4b3a45], [0xfff6e6, 0xb5652f], [0xf2c79a, 0xfff6e6]] };
const PASO: Record<string, number> = { gallina: 0.6, pato: 0.5, oveja: 0.45, cabra: 0.65, vaca: 0.38 }, TAM: Record<string, number> = { gallina: 0.13, pato: 0.14, oveja: 0.3, cabra: 0.26, vaca: 0.42 };
const de = (id: string) => PRODUCTO.get(id)!.nombre.toLowerCase(), u = (c: number) => ({ a: c, b: c, losa: -1, den: 32 });
export class Finca {
	private mallas = new Map<string, Malla>(); private figs = new Map<string, Figura>(); private pies = new Map<number, Pisa>(); private reloj = 0; private nada = tintas([]); private seca = tintas([undefined, u(0xc58d62)]); private mojada = tintas([undefined, u(0x7a4a33)]); private salta = new Map<number, number>(); private vez = 0; private esperaba = -1;
	constructor(private j: Granjero) {}
	private malla(k: string, f: () => Forma): Malla { let m = this.mallas.get(k); if (!m) this.mallas.set(k, (m = this.j.molde(f()))); return m; }
	private fig(k: string, m: string, f: () => Forma, t = this.nada): Figura { let q = this.figs.get(k); if (!q) { q = { malla: this.malla(m, f), huesos: giroXYZ(0, 0, 0, 0, 0, 0), tintas: t }; this.figs.set(k, q); } q.malla = this.malla(m, f); q.tintas = t; return q; }
	/** Pone todo al día: lo que creció mientras no se miraba, y lo que pidieron. */
	alDia() { const j = this.j; alDia(j.p.granja, j.hora, Date.now(), j.completa, j.gente, j.llueve); }
	paso(dt: number, t: number) {
		this.reloj -= dt; if (this.reloj <= 0) { this.reloj = 0.5; this.alDia(); const n = porRecoger(this.j.p.granja); if (this.esperaba >= 0 && n > this.esperaba) this.j.son('llega'); this.esperaba = n; }
		for (const [k, v] of this.salta) { const q = v - dt; if (q > 0) this.salta.set(k, q); else this.salta.delete(k); }
		for (const s of this.j.p.granja.seres) this.anda(s, dt, t);
	}
	private pie(s: Ser): Pisa { let q = this.pies.get(s.n); if (!q) { const [a, b, c, d] = PATIO[BICHO.get(s.id)!.en], x = a + Math.random() * (c - a), z = b + Math.random() * (d - b); q = { x, z, mx: x, mz: z, giro: Math.random() * 6, meta: 0, espera: Math.random() * 3, marcha: 0, fase: 0, come: 0 }; q.meta = q.giro; this.pies.set(s.n, q); } return q; }
	private anda(s: Ser, dt: number, t: number) {
		const q = this.pie(s), en = BICHO.get(s.id)!.en, [a, b, c, d] = PATIO[en], y = this.j.yo, cerca = Math.hypot(y.x - q.x, y.z - q.z), v = PASO[s.id]; void t;
		// Con alguien al lado se quedan quietos y lo miran: así se les puede tocar.
		if (cerca < 1.25) { q.marcha = Math.max(0, q.marcha - dt * 5); q.meta = Math.atan2(y.x - q.x, y.z - q.z); q.espera = 1.2; q.come = Math.max(0, q.come - dt * 4); }
		else if (q.espera > 0) { q.espera -= dt; q.marcha = Math.max(0, q.marcha - dt * 5); q.come = Math.min(1, q.come + dt * 2); if (q.espera <= 0) { q.mx = a + Math.random() * (c - a); q.mz = b + Math.random() * (d - b); } }
		else { const dx = q.mx - q.x, dz = q.mz - q.z, l = Math.hypot(dx, dz); q.come = Math.max(0, q.come - dt * 4); if (l < 0.15) q.espera = 1.5 + Math.random() * 5; else { q.meta = Math.atan2(dx, dz); q.marcha = Math.min(1, q.marcha + dt * 3); q.x += (dx / l) * v * q.marcha * dt; q.z += (dz / l) * v * q.marcha * dt; } }
		// Nadie se monta encima de otro.
		for (const o of this.j.p.granja.seres) if (o.n !== s.n && BICHO.get(o.id)!.en === en) { const w = this.pie(o), dx = q.x - w.x, dz = q.z - w.z, l = Math.hypot(dx, dz) || 0.01, m = TAM[s.id] + TAM[o.id]; if (l < m) { q.x += (dx / l) * (m - l) * 0.5; q.z += (dz / l) * (m - l) * 0.5; } }
		q.x = Math.max(a, Math.min(c, q.x)); q.z = Math.max(b, Math.min(d, q.z)); let g = q.meta - q.giro; g -= Math.round(g / (Math.PI * 2)) * Math.PI * 2; q.giro += g * Math.min(1, dt * 5); q.fase += dt * q.marcha * v * 15;
	}
	/** La semilla escogida, si todavía se puede sembrar. */
	get semilla(): string { const g = this.j.p.granja, q = PLANTA.get(g.semilla)!; return seSiembra(g, q, this.j.completa) ? g.semilla : 'lechuga'; }
	/** Cuánto falta, en minutos de verdad. */
	private falta(k: number): string { const c = this.j.p.granja.camas[k]!, f = PLANTA.get(c.id)!.horas - c.c, h = c.r * 2 >= f ? f / 2 : f - c.r, m = Math.ceil((h * 50) / 60); return m <= 1 ? 'falta un minuto' : `faltan ${m} minutos`; }
	cosas(c: Pon) {
		const j = this.j, g = j.p.granja, n = camasDe(g);
		for (let k = 0; k < n; k++) { const [x, z] = cama6(k), q = g.camas[k];
			if (!q) c(`ca:${k}`, `Sembrar ${PLANTA.get(this.semilla)!.nombre.toLowerCase()} (${PLANTA.get(this.semilla)!.semilla})`, x, 0.3, z, 0.95, () => this.siembra(k)); else if (lista(q)) c(`ca:${k}`, `Cosechar ${PRODUCTO.get(q.id)!.varios}`, x, 0.5, z, 0.95, () => this.cosecha(k)); else if (q.r <= 0) c(`ca:${k}`, 'Regar', x, 0.4, z, 0.95, () => this.riega(k)); else c(`ca:${k}`, `${PLANTA.get(q.id)!.nombre}: ${this.falta(k)}`, x, 0.4, z, 0.72, () => { j.son('toque'); j.decir('Ya tiene agua: así crece el doble de rápido'); }); }
		if (n < CAMAS) { const [x, z] = cama6(n + 2); c('monte', 'Abrir más tierra', x + 0.95, 0.3, z, 1.5, () => j.abrir('mejoras')); }
		for (const s of g.seres) { const q = this.pie(s), b = BICHO.get(s.id)!, l = tiene(s); if (l) c(`se:${s.n}`, `Recoger ${tantos(b.da, l)}`, q.x, 0.4, q.z, 1.15, () => this.recoge(s.n)); else if (s.mimo !== j.hoy) c(`se:${s.n}`, `Acariciar a ${s.nombre}`, q.x, 0.4, q.z, 1.1, () => this.mima(s.n)); }
		if (g.seres.length) c('comedero', g.comida > 0 ? 'El comedero está lleno' : 'Llenar el comedero', COMEDERO6.x, 0.4, COMEDERO6.z, 1.15, () => this.llena());
		if (g.m.colmena) { const l = mielLista(g); c('colmena', l ? `Sacar ${tantos('miel', l)}` : 'Mirar la colmena', COLMENA6.x, 0.7, COLMENA6.z, 1.2, () => this.saca()); } else c('colmena', 'Poner una colmena', COLMENA6.x, 0.6, COLMENA6.z, 1.1, () => j.abrir('mejoras'));
		c('puesto', 'Vender en el puesto', PUESTO6.x, 1.0, PUESTO6.z + 0.9, 1.5, () => j.abrir('vender')); c('pizarra', 'Ver los pedidos', PIZARRA6.x, 1.0, PIZARRA6.z + 0.2, 1.1, () => j.abrir('pedidos')); c('granero', 'Mejorar la granja', GRANERO6.x, 1.2, GRANERO6.z + 2.2, 1.5, () => j.abrir('mejoras'));
		for (const e of ['gallinero', 'corral', 'establo'] as const) { const [x, z] = entrada6(e); c(`en:${e}`, g.m[e] || e === 'gallinero' ? 'Traer un animal' : `Mejorar: ${MEJORA.get(e)!.nombre}`, x, 0.7, z, 0.85, () => j.abrir(g.m[e] || e === 'gallinero' ? 'animales' : 'mejoras')); }
	}
	private mira(x: number, z: number) { const y = this.j.yo; y.meta = Math.atan2(x - y.x, z - y.z); y.hacer('riega'); }
	private siembra(k: number) {
		const j = this.j, id = this.semilla, [x, z] = cama6(k); if (!sembrar(j.p, k, id, j.completa)) { j.son('no'); j.decir('No te alcanza para esa semilla'); return; }
		this.mira(x, z); j.son('pon'); j.lluvia(x, 0.15, z, LISA, [0xb98055, 0x8a5233, 0xa8dc62], 8); this.salta.set(k, 0.4); this.esperaba = porRecoger(j.p.granja); j.guardar();
	}
	private riega(k: number) { const j = this.j, l = regar(j.p.granja, k), [x, z] = cama6(k); this.mira(x, z); j.son('agua'); for (const n of l) { const [a, b] = cama6(n); j.lluvia(a, 0.6, b, T.pBrillo, [0x7fd0ff, 0xffffff], l.length > 1 ? 5 : 9); this.salta.set(n, 0.4); } j.guardar(); }
	private cosecha(k: number) {
		const j = this.j, q = cosechar(j.p.granja, k); if (!q) return; const [x, z] = cama6(k), t = PLANTA.get(q[0])!; this.mira(x, z); j.son('llega'); j.lluvia(x, 0.4, z, t.flor ? T.pHoja : T.pBrillo, [t.color, 0xffffff], 12); this.esperaba = porRecoger(j.p.granja); j.decir(`${tantos(...q)[0].toUpperCase()}${tantos(...q).slice(1)} para tu cesta`); j.guardar();
	}
	private recoge(n: number) { const j = this.j, q = recoger(j.p.granja, n), s = j.p.granja.seres.find((e) => e.n === n); if (!q || !s) return; const w = this.pie(s); this.mira(w.x, w.z); j.son('llega'); j.lluvia(w.x, 0.5, w.z, T.pCorazon, [0xff7fa4, 0xffffff], 7); this.esperaba = porRecoger(j.p.granja); j.decir(`${s.nombre} te dio ${tantos(...q)}`); j.guardar(); }
	private mima(n: number) { const j = this.j, s = j.p.granja.seres.find((e) => e.n === n); if (!s) return; s.mimo = j.hoy; const b = BICHO.get(s.id)!; s.c = Math.min(b.horas * 2, s.c + b.horas * 0.25); const w = this.pie(s); this.mira(w.x, w.z); this.salta.set(1000 + n, 0.5); j.son('habla', 1); j.lluvia(w.x, 0.6, w.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 9); j.decir([`A ${s.nombre} le encantó`, `${s.nombre} te siguió un ratito`, `${s.nombre} cerró los ojos`][this.vez++ % 3]); j.guardar(); }
	private llena() { const j = this.j, g = j.p.granja; if (g.comida > 0) { j.son('toque'); j.decir('Todavía tienen comida. Así dan lo suyo el doble de rápido'); return; } const q = darComida(j.p); if (!q) { j.son('no'); j.decir('Necesitas una lechuga, una zanahoria, maíz o 5 monedas'); return; } this.mira(COMEDERO6.x, COMEDERO6.z); j.son('raspa'); j.lluvia(COMEDERO6.x, 0.5, COMEDERO6.z, LISA, [0xf2c14a, 0xffcf3c], 10); j.decir(q === 'compra' ? 'Compraste maíz por 5 monedas. ¡A comer!' : `Les diste ${tantos(q, 1)} de tu cesta. ¡A comer!`); j.cobro(); j.guardar(); }
	private saca() { const j = this.j, n = sacarMiel(j.p.granja); if (!n) { j.son('toque'); j.decir('Están trabajando. Mientras más flores siembres, más rápido hacen miel'); return; } this.mira(COLMENA6.x, COLMENA6.z); j.son('llega'); j.lluvia(COLMENA6.x, 1, COLMENA6.z, T.pBrillo, [0xffb52e, 0xffe08a], 12); this.esperaba = porRecoger(j.p.granja); j.decir(`${tantos('miel', n)} para tu cesta`); j.guardar(); }
	figuras(l: Figura[], q: Quads, t: number, mancha: (x: number, y: number, z: number, w: number, d: number, g: number, a: number) => void) {
		const g = this.j.p.granja, n = camasDe(g);
		for (let k = 0; k < CAMAS; k++) {
			const [x, z] = cama6(k), e = g.camas[k]; if (k >= n) { const f = this.fig(`mo${k}`, 'monte', monte); f.huesos = giroXYZ(x, 0, z, 0, (k % 4) * 1.57, 0); l.push(f); continue; }
			const f = this.fig(`ca${k}`, 'cama', cama, e && e.r > 0 ? this.mojada : this.seca); f.huesos = giroXYZ(x, 0, z, 0, 0, 0); l.push(f); if (!e) continue;
			const p = PLANTA.get(e.id)!, v = e.c / p.horas, listo = lista(e), etapa = v < 0.3 ? 0 : listo ? 2 : 1, h = this.fig(`pl${k}`, etapa ? `${e.id}${etapa}` : 'brote', etapa ? () => siembra(e.id, etapa === 2) : brote), s = this.salta.get(k) ?? 0, tam = (etapa === 0 ? 0.7 + v * 1.6 : etapa === 1 ? 0.5 + v * 0.5 : 1) * (1 + Math.sin(s * 22) * s * 0.35), mece = Math.sin(t * 1.4 + k * 1.3) * 0.03;
			h.huesos = giroXYZ(x, 0, z, 0, 0, mece); for (let a = 0; a < 12; a++) h.huesos[a] *= tam; l.push(h);
			if (listo) { const b = Math.sin(t * 2.1 + k * 2.4); if (b > 0.5) { const r = 0.1, y = 0.85, xx = x + Math.sin(k * 5.1) * 0.4, a = (b - 0.5) * 2; q.pon([[xx - r, y - r, z], [xx + r, y - r, z], [xx + r, y + r, z], [xx - r, y + r, z]], T.pBrillo, 1, 1, 0.8, a); } }
		}
		{ const f = this.fig('aspas', 'aspas', aspas); f.huesos = giroXYZ(MOLINO6.x, 5.1, MOLINO6.z + 0.42, 0, 0, t * 0.7); l.push(f); }
		for (const e of ['corral', 'establo'] as const) { const [x, z] = CASITAS6[e]; if (g.m[e]) { const f = this.fig(e, e, () => casitaGranja(e)); f.huesos = giroXYZ(x, 0, z, 0, e === 'corral' ? Math.PI : 0, 0); l.push(f); } else { const [a, b, c2, d] = CERCOS6[e], f = this.fig(`v${e}`, 'venta', enVenta); f.huesos = giroXYZ((a + c2) / 2, 0, (b + d) / 2 + 0.5, 0, e === 'corral' ? 0.2 : -0.2, 0); l.push(f); } }
		if (g.comida > 0) { const f = this.fig('pienso', 'pienso', pienso); f.huesos = giroXYZ(COMEDERO6.x, -0.06 + 0.06 * Math.min(1, g.comida / 6), COMEDERO6.z, 0, 0, 0); l.push(f); }
		if (g.m.colmena) { const f = this.fig('colmena', 'colmena', colmena); f.huesos = giroXYZ(COLMENA6.x, 0, COLMENA6.z, 0, Math.PI, 0); l.push(f); mancha(COLMENA6.x, 0.012, COLMENA6.z, 0.5, 0.42, 0, 0.3);
			for (let k = 0; k < 5; k++) { const f2 = this.fig(`ab${k}`, 'abeja', abeja), v = t * (0.7 + k * 0.13) + k * 1.9, R = 0.6 + (k % 3) * 0.55, x = COLMENA6.x + Math.cos(v) * R, z = COLMENA6.z + Math.sin(v * 1.3) * R * 0.8; f2.huesos = giroXYZ(x, 0.85 + Math.sin(v * 2.7) * 0.25, z, 0, Math.atan2(-Math.sin(v) * R, Math.cos(v * 1.3) * 1.04 * R), Math.sin(t * 40 + k) * 0.2); l.push(f2); } }
		for (const s of g.seres) {
			const w = this.pie(s), C = COLOR[s.id], [a, b] = C[s.n % C.length], ti = this.tinta(s.id, a, b), k = Math.sin(w.fase), j = this.salta.get(1000 + s.n) ?? 0, y = Math.abs(k) * 0.03 * w.marcha + Math.abs(Math.sin(j * 12)) * 0.16, ave = s.id === 'gallina' || s.id === 'pato', r = giroXYZ(w.x, y, w.z, 0, w.giro, k * (ave ? 0.13 : 0.05) * w.marcha);
			const f = this.fig(`s${s.n}`, `${s.id}c`, () => animal(s.id, 'cuerpo'), ti), h = this.fig(`h${s.n}`, `${s.id}h`, () => animal(s.id, 'cabeza'), ti), [cy, cz] = CUELLO6[s.id], pica = w.come * (ave ? 0.55 + Math.max(0, Math.sin(t * 6 + s.n * 2)) * 0.75 : 0.75 + Math.sin(t * 2.2 + s.n) * 0.12), m = Math.sin(t * 0.9 + s.n * 2) * 0.25 * (1 - w.come); f.huesos = r; h.huesos = por(r, giroXYZ(0, cy, cz, pica, m, 0)); l.push(f, h);
			const T0 = TAM[s.id]; mancha(w.x, 0.013, w.z, T0 * 1.15, T0 * 1.5, w.giro, 0.32); const hay = tiene(s); if (hay) { const da = BICHO.get(s.id)!.da, z = this.fig(`r${s.n}`, `da${da}`, () => regalito(da)), dx = Math.cos(w.giro) * (T0 + 0.2), dz = -Math.sin(w.giro) * (T0 + 0.2); z.huesos = giroXYZ(w.x + dx, 0.02 + Math.abs(Math.sin(t * 3 + s.n)) * 0.05, w.z + dz, 0, t * 0.6, 0); l.push(z); }
		}
	}
	private pinta = new Map<string, Float32Array>(); private tinta(id: string, a: number, b: number) { const k = `${id}${a}${b}`; let q = this.pinta.get(k); if (!q) this.pinta.set(k, (q = tintas([undefined, u(a), u(b)]))); return q; }
	/** Lo que se enseña en las ventanas: una siembra lista, un animal o lo que da. */
	retrato(id: string): Figura[] {
		const f = (m: string, g: () => Forma, t = this.nada, h = giroXYZ(0, 0, 0, 0, 0, 0)): Figura => ({ malla: this.malla(m, g), huesos: h, tintas: t }); if (PLANTA.has(id)) return [f(`${id}u`, () => siembra(id, true, true))]; if (id === 'miel') return [f('colmena', colmena)];
		if (BICHO.has(id)) { const [a, b] = COLOR[id][0], t = this.tinta(id, a, b), [y, z] = CUELLO6[id]; return [f(`${id}c`, () => animal(id, 'cuerpo'), t), f(`${id}h`, () => animal(id, 'cabeza'), t, giroXYZ(0, y, z, 0, 0.25, 0))]; } return [f(`da${id}`, () => regalito(id))];
	}
}
