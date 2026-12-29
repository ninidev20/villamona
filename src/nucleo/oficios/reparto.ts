// El reparto: un vecindario en cuadrícula, una moto que resbala un poco y paquetes que no se deben golpear.
import { uno } from './comun';
/** Manzanas: cuántas, qué tan grandes y qué tan ancha es la calle. */
export const COL = 4, FIL = 3, AN = 7.4, FO = 6.2, VIA = 3.8;
export const LARGO = COL * AN + (COL + 1) * VIA, HONDO = FIL * FO + (FIL + 1) * VIA;
export interface Caja { x0: number; z0: number; x1: number; z1: number }
export const MANZANAS: Caja[] = Array.from({ length: COL * FIL }, (_, k) => { const a = k % COL, b = Math.floor(k / COL), x0 = -LARGO / 2 + VIA + a * (AN + VIA), z0 = -HONDO / 2 + VIA + b * (FO + VIA); return { x0, z0, x1: x0 + AN, z1: z0 + FO }; });
export interface Casita { n: number; x: number; z: number; /** Hacia dónde da la puerta: 1 a +Z, −1 a −Z. */ s: 1 | -1; /** Dónde se entrega. */ px: number; pz: number }
/** Dos casas por lado de cada manzana. La manzana del medio es un parque. */
export const PARQUE = 5;
export const CASITAS: Casita[] = MANZANAS.flatMap((m, k) => (k === PARQUE ? [] : ([1, -1] as const).flatMap((s) => [0.27, 0.73].map((q) => ({ n: 0, x: m.x0 + AN * q, z: s > 0 ? m.z1 - 1.55 : m.z0 + 1.55, s, px: m.x0 + AN * q, pz: s > 0 ? m.z1 + 1.25 : m.z0 - 1.25 }))))).map((c, n) => ({ ...c, n }));
export const CURVA = [{ meta: 8, carros: 0, charcos: 0, lejos: [15, 30] }, { meta: 8, carros: 2, charcos: 0, lejos: [16, 34] }, { meta: 8, carros: 3, charcos: 5, lejos: [18, 38] }, { meta: 7.6, carros: 5, charcos: 7, lejos: [18, 42] }, { meta: 7.6, carros: 6, charcos: 9, lejos: [20, 48] }] as const;
export const TURNO = 80, RADIO = 0.42, CIRCULO = 1.45, VMAX = 9;
export interface Carro { x: number; z: number; giro: number; ruta: [number, number][]; k: number; v: number; c: number; pita: number; espera: number }
export type Pasa = { t: 'golpe' | 'entrega' | 'charco'; fuerza: number };
export class Vuelta {
	x: number; z: number; giro = 0; vx = 0; vz = 0; queda = TURNO; suma = 0; entregas = 0; perfectas = 0; golpes = 0; cuidado = 1; meta: Casita; desde = 0; private aturde = 0; resbala = 0;
	carros: Carro[] = []; charcos: { x: number; z: number; r: number }[] = []; readonly c: (typeof CURVA)[number];
	constructor(readonly nivel: number, private r: () => number, private oye: (p: Pasa) => void = () => {}) {
		this.c = CURVA[nivel - 1]; this.x = 0; this.z = HONDO / 2 - VIA / 2; this.giro = Math.PI; this.meta = this.otra();
		for (let k = 0; k < this.c.carros; k++) { const m = MANZANAS[(k * 5 + 1) % MANZANAS.length], e = VIA * 0.27, ruta: [number, number][] = [[m.x0 - e, m.z0 - e], [m.x1 + e, m.z0 - e], [m.x1 + e, m.z1 + e], [m.x0 - e, m.z1 + e]]; if (k % 2) ruta.reverse(); this.carros.push({ x: ruta[0][0], z: ruta[0][1], giro: 0, ruta, k: 1, v: 2.4 + this.r() * 0.9, c: k, pita: 0, espera: 0 }); }
		for (let k = 0; k < this.c.charcos; k++) { const m = uno(MANZANAS, this.r), l = this.r() < 0.5; this.charcos.push({ x: l ? m.x0 - VIA / 2 : m.x0 + this.r() * AN, z: l ? m.z0 + this.r() * FO : m.z0 - VIA / 2, r: 0.7 + this.r() * 0.35 }); }
	}
	private otra(): Casita { const [a, b] = this.c.lejos, d = (c: Casita) => Math.abs(c.px - this.x) + Math.abs(c.pz - this.z), l = CASITAS.filter((c) => d(c) >= a && d(c) <= b); return uno(l.length ? l : CASITAS, this.r); }
	get puntaje() { return Math.min(1, this.suma / this.c.meta); }
	get v() { return Math.hypot(this.vx, this.vz); }
	/** `mx`, `mz`: hacia dónde se quiere ir, de −1 a 1 cada uno. */
	paso(dt: number, mx: number, mz: number) {
		this.queda = Math.max(0, this.queda - dt); this.desde += dt; this.aturde = Math.max(0, this.aturde - dt); this.resbala = Math.max(0, this.resbala - dt);
		const l = Math.min(1, Math.hypot(mx, mz)), pide = l > 0.12 && this.aturde <= 0; let v = this.v;
		if (pide) { const q = Math.atan2(mx, mz); let d = ((q - this.giro + Math.PI * 3) % (Math.PI * 2)) - Math.PI; const vira = Math.min(Math.abs(d), (v < 1.5 ? 9 : 5.4) * dt); this.giro += Math.sign(d) * vira; d = Math.abs(d) - vira; const tope = VMAX * l * (d > 1.9 ? 0.18 : d > 0.7 ? 0.55 : 1); v += Math.max(-15 * dt, Math.min(8.5 * dt, tope - v)); } else v = Math.max(0, v - (this.aturde > 0 ? 9 : 10) * dt);
		// La velocidad se acomoda hacia donde apunta la moto; en un charco, casi nada.
		const ag = 1 - Math.exp(-(this.resbala > 0 ? 1.1 : 9) * dt), sx = Math.sin(this.giro) * v, sz = Math.cos(this.giro) * v; this.vx += (sx - this.vx) * ag; this.vz += (sz - this.vz) * ag;
		this.x += this.vx * dt; this.z += this.vz * dt;
		const R = RADIO; let golpe = 0;
		const choca = (nx: number, nz: number, hondo: number) => { this.x += nx * hondo; this.z += nz * hondo; const h = this.vx * nx + this.vz * nz; if (h < 0) { golpe = Math.max(golpe, -h); this.vx -= nx * h * 1.35; this.vz -= nz * h * 1.35; } };
		if (this.x < -LARGO / 2 + R) choca(1, 0, -LARGO / 2 + R - this.x); if (this.x > LARGO / 2 - R) choca(-1, 0, this.x - LARGO / 2 + R); if (this.z < -HONDO / 2 + R) choca(0, 1, -HONDO / 2 + R - this.z); if (this.z > HONDO / 2 - R) choca(0, -1, this.z - HONDO / 2 + R);
		for (const m of MANZANAS) { const cx = Math.max(m.x0, Math.min(m.x1, this.x)), cz = Math.max(m.z0, Math.min(m.z1, this.z)), dx = this.x - cx, dz = this.z - cz, d = Math.hypot(dx, dz); if (d >= R) continue; if (d > 1e-5) choca(dx / d, dz / d, R - d); else { const l = [this.x - m.x0, m.x1 - this.x, this.z - m.z0, m.z1 - this.z], k = l.indexOf(Math.min(...l)); choca([-1, 1, 0, 0][k], [0, 0, -1, 1][k], l[k] + R); } }
		for (const c of this.carros) {
			const cerca = Math.hypot(this.x - c.x, this.z - c.z), al = (this.x - c.x) * Math.sin(c.giro) + (this.z - c.z) * Math.cos(c.giro); c.pita = Math.max(0, c.pita - dt);
			// Si uno se le atraviesa, frena.
			const freno = cerca < 2.6 && al > 0.4 ? Math.max(0, (cerca - 1.25) / 1.35) : 1, [tx, tz] = c.ruta[c.k], ax = tx - c.x, az = tz - c.z, d = Math.hypot(ax, az), p = c.v * freno * dt;
			// Si le tapan el paso un rato, da la vuelta: nadie se queda trabado.
			c.espera = freno < 0.3 ? c.espera + dt : 0; if (c.espera > 0.8) { c.espera = 0; c.pita = 0.6; c.ruta.reverse(); c.k = (4 - c.k) % 4; }
			if (d < p + 0.02) { c.x = tx; c.z = tz; c.k = (c.k + 1) % 4; } else { c.x += (ax / d) * p; c.z += (az / d) * p; const q = Math.atan2(ax, az), e = ((q - c.giro + Math.PI * 3) % (Math.PI * 2)) - Math.PI; c.giro += e * (1 - Math.exp(-9 * dt)); }
			const dx = this.x - c.x, dz = this.z - c.z, q = Math.hypot(dx, dz), J = R + 0.62; if (q < J && q > 1e-4) choca(dx / q, dz / q, J - q);
		}
		if (golpe > 2.6) { this.golpes++; this.cuidado = Math.max(0, this.cuidado - 0.34); this.aturde = 0.22; this.oye({ t: 'golpe', fuerza: golpe }); }
		for (const c of this.charcos) if (Math.hypot(this.x - c.x, this.z - c.z) < c.r && this.v > 3) { if (this.resbala <= 0) this.oye({ t: 'charco', fuerza: this.v }); this.resbala = 0.55; }
		if (Math.hypot(this.x - this.meta.px, this.z - this.meta.pz) < CIRCULO && this.v < 2.4 && this.queda > 0) { this.entregas++; if (this.cuidado > 0.99) this.perfectas++; this.suma += 0.62 + 0.38 * this.cuidado; this.cuidado = 1; this.desde = 0; this.meta = this.otra(); this.oye({ t: 'entrega', fuerza: 0 }); }
	}
}
/** Por dónde seguir para llegar a la casa por las calles: el próximo punto. Lo usa la flecha, y el robot de las pruebas. */
export function guia(x: number, z: number, m: Casita): [number, number] {
	const libre = (ax: number, az: number, bx: number, bz: number) => { const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.3); for (let k = 1; k <= n; k++) { const px = ax + ((bx - ax) * k) / n, pz = az + ((bz - az) * k) / n; for (const q of MANZANAS) if (px > q.x0 - 0.5 && px < q.x1 + 0.5 && pz > q.z0 - 0.5 && pz < q.z1 + 0.5) return false; } return true; };
	if (libre(x, z, m.px, m.pz)) return [m.px, m.pz];
	// Las esquinas son los cruces de calles: el camino más corto por ellas.
	const nx = Array.from({ length: COL + 1 }, (_, k) => -LARGO / 2 + VIA / 2 + k * (AN + VIA)), nz = Array.from({ length: FIL + 1 }, (_, k) => -HONDO / 2 + VIA / 2 + k * (FO + VIA)); let mejor = 1e9, r: [number, number] = [m.px, m.pz];
	for (const a of nx) for (const b of nz) if (libre(x, z, a, b)) { const d = Math.hypot(a - x, b - z) + Math.abs(a - m.px) + Math.abs(b - m.pz) + (Math.hypot(a - x, b - z) < 0.9 ? 6 : 0); if (d < mejor) { mejor = d; r = [a, b]; } }
	return r;
}
