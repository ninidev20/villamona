// Las mascotas vivas: la que va contigo te sigue, y las demás hacen su vida en la casa y usan tus muebles.
import { giroCorto, hacia } from '../motor/mates';
import { huesosNuevos } from '../motor/animar';
import { mascota, posarMascota, tintasDeMascota, type GestoMascota } from '../motor/mascotas';
import { faltaAdorno } from '../motor/percha';
import type { Figura, Malla, Pintor } from '../motor/pintor';
import type { Casa } from '../nucleo/casa';
import { ESPECIE, ESPECIES, nuevaMascota, VAS, type Mascota } from '../nucleo/mascotas';
import { MUEBLE } from '../nucleo/muebles';
import { ANCHO, aparta, type Bulto } from './apartar';
import { camino, type Libre } from './caminos';
export class Bicho {
	x = 0; y = 0; z = 0; giro = 0; meta = 0; marcha = 0; fase = Math.random() * 6; gesto: GestoMascota = ''; tg = 0; ruta: [number, number][] = [];
	espera = 1 + Math.random() * 3; figura: Figura; /** En qué piso de la casa anda, y si va camino a cambiar. */ piso: 0 | 1 = 0; cambia = false; private forma = ''; private tinte = ''; private revisa = 0; rapidez = 0;
	/** Encima de qué mueble está, a qué altura y dónde se baja. */
	arriba: { n: number; y: number; baja: [number, number] } | null = null;
	/** A qué mueble va. */
	quiere: { n: number; x: number; z: number; y: number; g: number } | null = null;
	constructor(private mallas: Mallas, public m: Mascota) { this.figura = { malla: mallas.de(m), huesos: huesosNuevos(), tintas: tintasDeMascota(m) }; this.vestir(m); }
	vestir(m: Mascota) { this.m = m; const f = firmaForma(m), t = `${m.a}|${m.b}|${m.d}|${VAS.map((v) => { const p = m.lleva[v.id]; return p ? `${p.a},${p.b}` : ''; })}`; if (f !== this.forma) { this.forma = f; this.figura.malla = this.mallas.de(m); this.tinte = ''; } if (t !== this.tinte) { this.tinte = t; this.figura.tintas = tintasDeMascota(m); } }
	hacer(g: GestoMascota) { if (g !== this.gesto) { this.gesto = g; this.tg = 0; } }
	poner(x: number, z: number, giro: number, y = 0) { this.x = x; this.z = z; this.y = y; this.giro = this.meta = giro; this.ruta = []; this.arriba = null; this.quiere = null; this.cambia = false; this.marcha = 0; this.hacer(''); }
	irA(x: number, z: number, v: number, dt: number) { return this.andar(x, z, v, dt); }
	private andar(x: number, z: number, v: number, dt: number) { const dx = x - this.x, dz = z - this.z, d = Math.hypot(dx, dz); if (d < 0.02) return d; this.meta = Math.atan2(dx, dz); const p = Math.min(d, v * dt); this.x += (dx / d) * p; this.z += (dz / d) * p; this.rapidez = v; return d - p; }
	/** Detrás de alguien. `gx` es hacia dónde mira. */
	seguir(quien: { x: number; y: number; z: number; giro: number; marcha: number; rapidez: number }, dt: number, libre: Libre, suelo: (x: number, z: number) => number) {
		const d = Math.hypot(quien.x - this.x, quien.z - this.z), V = ESPECIE.get(this.m.especie)!.v; this.rapidez = 0;
		if (d > 9) { const [x, z] = detras(quien, libre); this.poner(x, z, quien.giro, suelo(x, z)); }
		else if (d > (this.marcha > 0.1 ? 0.75 : 1.15)) {
			this.espera = 1.5 + Math.random() * 3; if (this.gesto) this.hacer(''); const v = Math.min(8, (quien.rapidez > 3 ? quien.rapidez * 1.05 : V * 0.86) * Math.min(1.5, 0.35 + d * 0.45));
			this.revisa -= dt; const recto = this.despejado(quien.x, quien.z, libre);
			if (recto) { this.ruta = []; this.andar(quien.x, quien.z, v, dt); } else { if (this.revisa <= 0 || !this.ruta.length) { this.revisa = 0.7; this.ruta = camino(this.x, this.z, quien.x, quien.z, libre, 2500) ?? []; } if (this.ruta.length) { if (this.andar(this.ruta[0][0], this.ruta[0][1], v, dt) < 0.1) this.ruta.shift(); } else this.andar(quien.x, quien.z, v, dt); }
		} else { this.ruta = []; this.espera -= dt; if (this.espera < 0) { const r = Math.random(); this.hacer(this.gesto === '' ? (r < 0.65 ? 'sentada' : 'huele') : this.gesto === 'huele' ? '' : Math.random() < 0.35 && this.tg > 14 ? 'dormida' : this.gesto); this.espera = 3 + Math.random() * 5; } if (!this.gesto && d > 0.2) this.meta = Math.atan2(quien.x - this.x, quien.z - this.z); }
		this.y = hacia(this.y, suelo(this.x, this.z), 14, dt);
	}
	private despejado(x: number, z: number, libre: Libre) { const d = Math.hypot(x - this.x, z - this.z), n = Math.ceil(d / 0.2); for (let k = 1; k < n - 1; k++) if (!libre(this.x + ((x - this.x) * k) / n, this.z + ((z - this.z) * k) / n)) return false; return true; }
	/** En casa: pasea, huele, duerme y se sube a lo que le guste. `ocupado` son los muebles que ya tienen a alguien. */
	vivir(casa: Casa, dt: number, libre: Libre, alAzar: () => [number, number] | null, ocupado: Set<number>, escalera: () => [number, number] | null, suelo: (x: number, z: number) => number) {
		const V = ESPECIE.get(this.m.especie)!.v * 0.34; this.rapidez = 0;
		if (this.arriba && !casa.objetos.some((o) => o.n === this.arriba!.n)) this.bajar();
		if (this.cambia && !this.ruta.length) { this.cambia = false; this.piso = this.piso ? 0 : 1; return; }
		if (this.ruta.length) { if (this.gesto) this.hacer(''); if (this.andar(this.ruta[0][0], this.ruta[0][1], V, dt) < 0.06) this.ruta.shift(); if (!this.ruta.length && this.quiere) { const q = this.quiere; this.quiere = null; if (casa.objetos.some((o) => o.n === q.n) && !ocupado.has(q.n)) { this.arriba = { n: q.n, y: q.y, baja: [this.x, this.z] }; this.x = q.x; this.z = q.z; this.meta = q.g; this.hacer(Math.random() < 0.7 ? 'dormida' : 'sentada'); this.espera = 14 + Math.random() * 20; } } }
		else {
			this.espera -= dt; if (this.espera < 0) {
				if (this.arriba) this.bajar(); const r = Math.random(), e = Math.random() < 0.14 ? escalera() : null; this.espera = 3 + Math.random() * 6;
				if (e) { this.ruta = camino(this.x, this.z, e[0], e[1], libre, 2500) ?? []; this.cambia = this.ruta.length > 0; return; }
				if (r < 0.42) { const q = this.mueble(casa, ocupado); if (q) { const c = camino(this.x, this.z, q.x, q.z, libre, 2500); if (c?.length && Math.hypot(c.at(-1)![0] - q.x, c.at(-1)![1] - q.z) < 1.5) { this.ruta = c; this.quiere = q; } } }
				else if (r < 0.75) { const q = alAzar(); if (q) this.ruta = camino(this.x, this.z, q[0], q[1], libre, 2500) ?? []; } else this.hacer(r < 0.88 ? 'sentada' : r < 0.95 ? 'huele' : '');
			}
		}
		this.y = hacia(this.y, this.arriba?.y ?? suelo(this.x, this.z), 10, dt);
	}
	bajar() { if (!this.arriba) return; [this.x, this.z] = this.arriba.baja; this.arriba = null; this.hacer(''); }
	/** Algo donde echarse: primero lo suyo, luego sofás, camas y alfombras. */
	private mueble(casa: Casa, ocupado: Set<number>): Bicho['quiere'] {
		const l: { q: NonNullable<Bicho['quiere']>; p: number }[] = []; for (const o of casa.objetos) { const m = MUEBLE.get(o.id)!; if (o.en !== undefined || ocupado.has(o.n) || m.va === 'pared' || m.va === 'encima') continue; const g = (o.g * Math.PI) / 4, en = (x: number, z: number, y: number, p: number) => l.push({ q: { n: o.n, x: o.x + x * Math.cos(g) + z * Math.sin(g), z: o.z - x * Math.sin(g) + z * Math.cos(g), y, g }, p }); if (m.nido !== undefined) en(0, 0, m.nido, 6); else if (m.cama) en(0, m.d * 0.18, m.cama, 1.4); else if (m.asientos && m.w > 0.7 && this.m.especie !== 'tortuga') { const [x, z, y] = m.asientos[0]; en(x, z, y, 1.6); } else if (m.va === 'plano') en(0, 0, 0.02, 0.8); }
		let t = l.reduce((n, e) => n + e.p, 0) * Math.random(); for (const e of l) { t -= e.p; if (t <= 0) return e.q; } return null;
	}
	paso(dt: number, t: number) {
		if (this.figura.malla.muerta) this.figura.malla = this.mallas.de(this.m);
		this.tg += dt; const v = this.rapidez; this.marcha = hacia(this.marcha, v > 0.05 ? Math.min(1, 0.45 + v / 5) : 0, 12, dt); this.fase += dt * (4 + v * 5.2) * (this.marcha > 0.03 ? 1 : 0); if (this.gesto === 'feliz' && this.tg > 1.9) this.hacer('');
		this.giro += giroCorto(this.meta - this.giro) * (1 - Math.exp(-11 * dt)); posarMascota(this.m.especie, { x: this.x, y: this.y, z: this.z, giro: this.giro, marcha: this.marcha, fase: this.fase, gesto: this.gesto, tg: this.tg, t: t + this.m.n * 1.7 }, this.figura.huesos);
	}
}
export function detras(q: { x: number; z: number; giro: number }, libre: Libre): [number, number] { for (const [a, r] of [[Math.PI * 0.8, 0.8], [-Math.PI * 0.8, 0.8], [Math.PI, 0.7], [Math.PI / 2, 0.6], [-Math.PI / 2, 0.6], [0.4, 0.7]]) { const x = q.x + Math.sin(q.giro + a) * r, z = q.z + Math.cos(q.giro + a) * r; if (libre(x, z)) return [x, z]; } return [q.x, q.z]; }
const firmaForma = (m: Mascota) => `${m.especie}|${VAS.map((v) => m.lleva[v.id]?.id ?? '')}`;
/** Las mallas dependen de la especie y de lo que lleva puesto. */
export class Mallas {
	private l = new Map<string, Malla>(); private espera: [Malla, Mascota][] = [];
	constructor(private pintor: Pintor) {}
	/** Llegaron los moldes que faltaban: a quien salió sin su adorno, se le pone. */
	llegaron() { for (const [q, m] of this.espera) if (!q.muerta) Object.assign(q, this.pintor.malla(mascota(m))); this.espera = []; }
	de(m: Mascota): Malla { const k = firmaForma(m); let q = this.l.get(k); if (!q) { q = this.pintor.malla(mascota(m)); if (faltaAdorno(VAS.map((v) => m.lleva[v.id]?.id))) this.espera.push([q, JSON.parse(JSON.stringify(m)) as Mascota]); this.l.set(k, q); if (this.l.size > 40) { const [v, w] = this.l.entries().next().value!; this.l.delete(v); this.pintor.soltar(w); } } return q; }
}

/** Lo que la manada necesita saber del juego. */
export interface Mundo { lugar: string; /** Si estoy en la casa, en qué piso, y por dónde se cambia de piso: la mitad de la escalera y su descanso. */ enCasa: boolean; piso: 0 | 1; escalera: { medio: [number, number]; llega: [number, number] } | null; ajena: unknown; hogar: Casa; p: { mascotas: Mascota[]; conmigo: number; dia: number }; yo: { x: number; y: number; z: number; giro: number; marcha: number; rapidez: number; monta: string }; dentro: { x0: number; x1: number; z0: number; z1: number }; pisable: (x: number, z: number, r?: number) => boolean; alto: (x: number, z: number) => number; /** Quiénes están aquí, para no meterse entre sus pies. */ gente: Bulto[] }
/** El corral del refugio, en el cerro: x0, x1, z0, z1. */
const CORRAL = [-6.9, -3.3, -2.0, 1.2];
export class Manada {
	mias = new Map<number, Bicho>();
	/** Las que acompañan a otra gente, y las que viven en la casa que se visita. */
	ajenas = new Map<string, Bicho>(); viven: Bicho[] = [];
	corral: Bicho[] = [];
	private mallas: Mallas; private antes = ''; private dia = -1;
	constructor(pintor: Pintor, private j: Mundo) { this.mallas = new Mallas(pintor); }
	llegaron() { this.mallas.llegaron(); }
	private donde = '';
	get conmigo(): Bicho | undefined { return this.mias.get(this.j.p.conmigo); }
	private libre = (x: number, z: number) => this.j.pisable(x, z, 0.16);
	private azar = (): [number, number] | null => { const s = this.j.dentro; for (let k = 0; k < 12; k++) { const x = s.x0 + 0.4 + Math.random() * (s.x1 - s.x0 - 0.8), z = s.z0 + 0.4 + Math.random() * (s.z1 - s.z0 - 0.8); if (this.libre(x, z)) return [x, z]; } return null; };
	/** Las mascotas de quien vive en la casa que se visita. */
	recibir(l: Mascota[]) { this.viven = l.map((m, k) => { m.n = k; const b = new Bicho(this.mallas, m); b.piso = 0; const q = this.azar(); if (q) b.poner(q[0], q[1], Math.random() * 6); return b; }); }
	/** Qué trae cada quien; nada si no trae. */
	trae(id: string, m: Mascota | null, x: number, z: number) { const b = this.ajenas.get(id); if (!m) { this.ajenas.delete(id); return; } if (b) { b.vestir(m); return; } const q = new Bicho(this.mallas, m); q.poner(x, z, 0); this.ajenas.set(id, q); }
	/** Las que están aquí: la que va contigo, y en tu casa todas. */
	get aqui(): Bicho[] { const j = this.j, l = [...this.mias.values()].filter((b) => b.m.n === j.p.conmigo || (j.enCasa && !j.ajena && b.piso === j.piso)); return j.enCasa && j.ajena ? [...l, ...this.viven.filter((b) => b.piso === j.piso)] : j.lugar === 'cerro' ? [...l, ...this.corral] : l; }
	paso(dt: number, t: number, otros: Map<string, { lugar: string; actor: { x: number; y: number; z: number; giro: number; marcha: number; rapidez: number; monta: string } }>, ocupado: Set<number>, montan: (monta: string, a: { x: number; y: number; z: number; giro: number }) => [number, number, number] | null) {
		const j = this.j;
		for (const m of j.p.mascotas) { const b = this.mias.get(m.n); if (b) b.vestir(m); else { const q = new Bicho(this.mallas, m); this.mias.set(m.n, q); this.antes = ''; } }
		for (const n of this.mias.keys()) if (!j.p.mascotas.some((m) => m.n === n)) this.mias.delete(n);
		const llave = `${j.lugar}|${!!j.ajena}|${j.p.conmigo}`;
		if (llave !== this.antes) { const mudo = this.donde !== j.lugar, piso = j.enCasa && (this.donde === 'casa' || this.donde === 'arriba'); this.antes = llave; this.donde = j.lugar; for (const b of this.mias.values()) { if (b.m.n === j.p.conmigo) { if (mudo || Math.hypot(b.x - j.yo.x, b.z - j.yo.z) > 6) { const [x, z] = detras(j.yo, this.libre); b.poner(x, z, j.yo.giro, j.alto(x, z)); } else b.bajar(); } else if (mudo && !piso) { b.piso = j.escalera && Math.random() < 0.4 ? 1 : 0; const q = this.azar(); if (q && j.lugar === 'casa') { b.poner(q[0], q[1], Math.random() * 6); b.espera = Math.random() * 2; } } } }
		if (j.lugar === 'cerro' && this.dia !== j.p.dia) { this.dia = j.p.dia; this.poblar(); }
		if (j.enCasa) for (const b of this.aqui) if (b.arriba) ocupado.add(b.arriba.n);
		// Las del otro piso a veces vienen por la escalera.
		if (j.enCasa && j.escalera) for (const b of j.ajena ? this.viven : this.mias.values()) if (b.piso !== j.piso && b.m.n !== (j.ajena ? -2 : j.p.conmigo) && Math.random() < dt / 30) { b.piso = j.piso; const [x, z] = j.escalera.medio; b.poner(x, z, 0, j.alto(x, z)); b.ruta = [j.escalera.llega]; }
		for (const b of this.aqui) {
			if (b.m.n === j.p.conmigo && this.mias.get(b.m.n) === b) { b.piso = j.piso; this.acompana(b, j.yo, dt, montan); }
			else if (this.corral.includes(b)) this.pastar(b, dt); else { if (b.arriba) ocupado.delete(b.arriba.n); b.vivir(j.hogar, dt, this.libre, this.azar, ocupado, () => j.escalera?.medio ?? null, j.alto); if (b.arriba) ocupado.add(b.arriba.n); }
			b.paso(dt, t);
		}
		const gente = j.gente, l = this.todas(otros), estorba = new Map(l.map((b) => [b, [b.x, b.z, ANCHO.mascota] as Bulto]));
		l.forEach((b, k) => { if (b.arriba || b.y > j.alto(b.x, b.z) + 0.12 || b.gesto === 'feliz') return; const cerco = this.corral.includes(b); if (aparta(b, ANCHO.mascota, [...(cerco ? [] : gente), ...[...estorba].filter(([o]) => o !== b && !o.arriba).map(([, q]) => q)], dt, cerco ? (x, z) => x > CORRAL[0] && x < CORRAL[1] && z > CORRAL[2] + 0.6 && z < CORRAL[3] : this.libre, k * 3 + 1, 1.1) && (b.gesto === 'sentada' || b.gesto === 'dormida') && b.marcha < 0.1 && Math.random() < dt * 2) b.hacer(''); });
		for (const [id, b] of this.ajenas) { const v = otros.get(id); if (!v) { this.ajenas.delete(id); continue; } if (v.lugar !== j.lugar) continue; this.acompana(b, v.actor, dt, montan); b.paso(dt, t); }
	}
	private acompana(b: Bicho, a: { x: number; y: number; z: number; giro: number; marcha: number; rapidez: number; monta: string }, dt: number, montan: (monta: string, a: { x: number; y: number; z: number; giro: number }) => [number, number, number] | null) { const q = montan(a.monta, a); if (q) { [b.x, b.y, b.z] = q; b.giro = b.meta = a.giro; b.marcha = 0; b.rapidez = 0; b.ruta = []; b.hacer('sentada'); return; } b.seguir(a, dt, this.libre, this.j.alto); }
	/** En el corral hay cuatro distintas cada día. */
	private poblar() { const l = ESPECIES, d = this.j.p.dia; this.corral = [0, 1, 2, 3].map((k) => { const e = l[(d + k + (k > 1 ? 1 : 0)) % l.length], m = nuevaMascota(k, e.id), v = VARIOS[(d * 3 + k * 5) % VARIOS.length]; if (e.id !== 'pato' && e.id !== 'tortuga' && (d + k) % 2) m.a = v; const b = new Bicho(this.mallas, m); b.poner(CORRAL[0] + 0.6 + k * 0.8, -0.9 + (k % 2) * 1.2, k * 1.7); return b; }); }
	private pastar(b: Bicho, dt: number) { b.rapidez = 0; if (b.ruta.length) { if (b.gesto) b.hacer(''); const [x, z] = b.ruta[0]; if (b.irA(x, z, 0.8, dt) < 0.05) b.ruta = []; return; } b.espera -= dt; if (b.espera < 0) { b.espera = 2 + Math.random() * 5; const r = Math.random(); if (r < 0.55) b.ruta = [[CORRAL[0] + Math.random() * (CORRAL[1] - CORRAL[0]), CORRAL[2] + 0.7 + Math.random() * (CORRAL[3] - CORRAL[2] - 0.7)]]; else b.hacer(r < 0.75 ? 'sentada' : r < 0.88 ? 'huele' : 'dormida'); } }
	/** Las que se ven ahora, para dibujarlas. */
	todas(otros: Map<string, { lugar: string }>): Bicho[] { return [...this.aqui, ...[...this.ajenas].filter(([id]) => otros.get(id)?.lugar === this.j.lugar).map(([, b]) => b)]; }
}
const VARIOS = [0x8a5233, 0x4b4360, 0xfff6e6, 0xc98a5a, 0x9a93a8, 0xf2c98a];
