// Pone el cuerpo en pose cada cuadro, sin animaciones grabadas. El frente es +Z.
import { doblez, giroXYZ, hueso, por, topar } from './mates';
import { K } from './pelo';
import { H, M } from './persona';
import { HUESOS } from './pintor';
import type { Vehiculo } from '../nucleo/vehiculos';

export type Gesto = '' | 'saluda' | 'baila' | 'feliz' | 'corazon' | 'risa' | 'sentado' | 'acostado' | 'modela' | 'riega' | 'pesca' | 'muestra' | 'cintura' | 'paz' | 'brazos' | 'penosa' | 'heroe' | 'piso' | 'sirve';
/** Poses quietas: se quedan hasta que uno se mueve. */
export const POSES = ['cintura', 'paz', 'brazos', 'penosa', 'heroe', 'piso'] as const;
export interface Pose { x: number; y: number; z: number; giro: number; /** 0 quieto, 1 a toda marcha. */ marcha: number; fase: number; gesto: Gesto; /** Segundos en ese gesto. */ tg: number; t: number; /** Pescando: cuánto jala, de −1 (lanza) a 1. */ tenso?: number; /** Lleva algo en la mano derecha. */ lleva?: boolean; /** En qué va montado. */ monta?: Vehiculo | ''; /** Vuelta de los pedales. */ pedal?: number }
type V = [number, number, number];
/** Lo que se puede hacer sin bajarse. */
export const MONTADO = new Set<Gesto>(['', 'saluda', 'corazon', 'risa', 'paz', 'brazos', 'riega']);
/** Dónde quedaron los pies la última vez, medidos desde la persona: ahí van los patines. */
export const PIES: { i: V; d: V } = { i: [0, 0, 0], d: [0, 0, 0] };
/** Cuánto queda la cabeza por encima del colchón. */
const ALMOHADA = 0.29;
const raiz = new Float32Array(16);
const pt = (m: Float32Array, x: number, y: number, z: number): V => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const s = Math.sin, c = Math.cos;
export const huesosNuevos = () => new Float32Array(HUESOS * 16);

export function posar(p: Pose, r: Float32Array) {
	const k = p.marcha, f = p.fase, g = p.gesto, resp = s(p.t * 2.2);
	let cy = M.cadera + Math.abs(s(f)) * 0.022 * k + resp * 0.002, cx = 0, incX = 0.1 * k, incZ = s(f) * 0.035 * k, tor = s(f) * 0.1 * k, cabX = -0.04 * k + resp * 0.01, cabY = s(p.t * 0.6) * 0.06 * (1 - k), cabZ = -s(f) * 0.03 * k, salto = 0, vuelta = 0, atras = 0;
	const pie = (l: number): V => { const q = f + (l > 0 ? Math.PI : 0); return [l * 0.062, M.pie + Math.max(0, c(q)) * 0.075 * k, s(q) * 0.13 * k]; };
	let pI = pie(-1), pD = pie(1), rod: V = [0, 0, 1];
	// Manos, medidas desde el pecho.
	let mI: V = [-0.185, 0.02 + Math.abs(s(f)) * 0.03 * k, 0.03 - s(f) * 0.13 * k], mD: V = [0.185, 0.02 + Math.abs(s(f)) * 0.03 * k, 0.03 + s(f) * 0.13 * k], cI: V = [-0.6, -0.4, -0.6], cD: V = [0.6, -0.4, -0.6];
	if (g === 'saluda') { mD = [0.24 + s(p.tg * 11) * 0.05, 0.42, 0.06]; cD = [1, -0.4, 0]; cabZ = 0.12; }
	if (g === 'riega') { mD = [0.12, 0.14, 0.2]; mI = [-0.1, 0.1, 0.18]; incX = 0.12 + s(p.tg * 5) * 0.03; }
	if (g === 'feliz' || g === 'modela') {
		const q = Math.min(1, p.tg / 0.55); salto = p.tg < 0.55 ? s(q * Math.PI) * 0.17 : 0;
		if (g === 'modela') vuelta = p.tg < 0.75 ? (1 - Math.pow(1 - p.tg / 0.75, 3)) * Math.PI * 2 : 0;
		if (p.tg < 1.1) { mI = [-0.24, 0.38, 0.05]; mD = [0.24, 0.38, 0.05]; cI = [-1, -0.2, 0]; cD = [1, -0.2, 0]; }
	}
	if (g === 'risa') { incX = 0.1 + Math.abs(s(p.tg * 9)) * 0.08; mI = [-0.07, 0.08, 0.16]; mD = [0.07, 0.07, 0.17]; cabX = -0.18; }
	if (g === 'corazon') { mI = [-0.045, 0.36, 0.17]; mD = [0.045, 0.36, 0.17]; cI = [-1, -0.1, 0.1]; cD = [1, -0.1, 0.1]; cabZ = s(p.tg * 3) * 0.12; }
	if (g === 'baila') {
		const b = p.tg * 2.05, o = s(b * Math.PI), re = Math.abs(o), n = Math.floor(b / 4) % 3;
		cx = o * 0.05; incZ = -o * 0.13; tor = o * 0.32; cy -= 0.025 + re * 0.018; cabZ = o * 0.14;
		if (n === 0) { mI = [-0.2, 0.3 + o * 0.14, 0.09]; mD = [0.2, 0.3 - o * 0.14, 0.09]; }
		else if (n === 1) { mI = [-0.14 - re * 0.08, 0.42, 0.04]; mD = [0.14 + re * 0.08, 0.42, 0.04]; cI = [-1, 0, 0]; cD = [1, 0, 0]; vuelta = (b % 4) * Math.PI * 0.5; }
		else { mI = [-0.12 + o * 0.12, 0.12, 0.18]; mD = [0.12 + o * 0.12, 0.12, 0.18]; }
		pI = [-0.085, M.pie + Math.max(0, o) * 0.05, 0.02]; pD = [0.085, M.pie + Math.max(0, -o) * 0.05, 0.02];
	}
	if (g === 'pesca') { const q = p.tenso ?? 0, a = Math.max(0, q), l = Math.max(0, -q); mD = [0.07, 0.15 + a * 0.05 + l * 0.2, 0.22 - a * 0.05 - l * 0.12]; mI = [-0.05, 0.08 + a * 0.04 + l * 0.18, 0.21 - a * 0.05 - l * 0.08]; incX = -a * 0.24 + l * 0.05 + s(p.t * 31) * 0.012 * a; pI = [-0.085, M.pie, -0.05]; pD = [0.085, M.pie, 0.05]; }
	if (g === 'muestra') { salto = p.tg > 0.75 && p.tg < 1.25 ? s((p.tg - 0.75) * 2 * Math.PI) * 0.12 : 0; mI = [-0.13, 0.42, 0.02]; mD = [0.13, 0.42, 0.02]; cI = [-1, -0.2, 0]; cD = [1, -0.2, 0]; cabX = -0.12; }
	if (g === 'sirve') { mI = [-0.15, 0.1, 0.2]; mD = [0.15, 0.1, 0.2]; cI = [-1, -0.6, -0.1]; cD = [1, -0.6, -0.1]; incX *= 0.3; tor *= 0.3; incZ *= 0.4; }
	if (g === 'sentado') { cy = 0.07; pI = [-0.07, -0.03 - 0.12, 0.215]; pD = [0.07, -0.15, 0.215]; pI[1] += Math.max(0, s(p.t * 1.6)) * 0.03; mI = [-0.1, -0.02, 0.15]; mD = [0.1, -0.02, 0.15]; incX = -0.03; rod = [0, 1, 0.3]; }
	// Acostado: el sitio es el centro de la cabeza, sobre la almohada. El cuerpo va bajo la cobija, que se dibuja aparte.
	if (g === 'acostado') { r.fill(0); giroXYZ(p.x, p.y, p.z, 0, p.giro, 0, raiz); por(raiz, giroXYZ(0, ALMOHADA + s(p.t * 1.9) * 0.004, 0, 0.42 - Math.PI / 2, 0, s(p.t * 0.23) * 0.05), raiz); por(raiz, giroXYZ(0, -K.y, 0, 0, 0, 0), r.subarray(H.cabeza * 16, H.cabeza * 16 + 16) as Float32Array); return; }
	// Poses para la foto.
	if (g === 'cintura') { mI = [-0.13, 0.0, 0.05]; mD = [0.13, 0.0, 0.05]; cI = [-1, 0.1, -0.35]; cD = [1, 0.1, -0.35]; cx = 0.02; incZ = -0.07; cabZ = 0.1; pD = [0.11, M.pie, 0.05]; }
	if (g === 'paz') { mD = [0.2, 0.36, 0.14]; cD = [1, -0.5, 0.1]; mI = [-0.13, 0.0, 0.05]; cI = [-1, 0.1, -0.35]; cabZ = 0.13; incZ = -0.05; }
	if (g === 'brazos') { mI = [-0.25, 0.4, 0.03]; mD = [0.25, 0.4, 0.03]; cI = [-1, -0.2, 0]; cD = [1, -0.2, 0]; pI = [-0.1, M.pie, 0]; pD = [0.1, M.pie, 0]; cabX = -0.1; }
	if (g === 'penosa') { mI = [-0.035, -0.01, 0.15]; mD = [0.035, -0.01, 0.15]; pI = [-0.045, M.pie, 0.03]; pD = [0.045, M.pie, 0.03]; incX = 0.06; cabX = 0.12; cabZ = 0.14; }
	if (g === 'heroe') { mI = [-0.13, 0.0, 0.03]; cI = [-1, 0.1, -0.35]; mD = [0.2, 0.46, 0.1]; cD = [1, -0.2, 0]; pI = [-0.1, M.pie, -0.03]; pD = [0.1, M.pie, 0.06]; cabX = -0.16; tor = -0.15; }
	if (g === 'piso') { cy = 0.085; pI = [-0.09, 0.05, 0.27]; pD = [0.09, 0.05, 0.27]; rod = [0, 1, 0.2]; mI = [-0.17, -0.06, -0.09]; mD = [0.17, -0.06, -0.09]; incX = -0.12; cabX = 0.06; cabZ = 0.08; }
	// Con el agua al pecho se nada: brazadas y patadas.
	if (p.y < -1.1 && !g && !p.monta) { const q = p.t * 2.4 + f * 0.5, w = 0.4 + k * 0.6; mI = [-0.2 - Math.max(0, s(q)) * 0.07, 0.12 + c(q) * 0.05, 0.12 + s(q) * 0.13 * w]; mD = [0.2 + Math.max(0, s(q + 1.6)) * 0.07, 0.12 + c(q + 1.6) * 0.05, 0.12 + s(q + 1.6) * 0.13 * w]; incX = 0.16 * k; cy += s(p.t * 1.9) * 0.03; cabX = -0.14 * k; }
	// Montado: la cadera en el asiento, los pies en su sitio y las manos al manubrio.
	if (p.monta) {
		salto = 0; vuelta = 0; const libre = g === '';
		if (p.monta === 'patines') {
			const o = s(f * 0.5), q = Math.max(0, o), w = Math.max(0, -o); cy = M.cadera + 0.045; cx = o * 0.035 * k; incX = 0.05 + 0.2 * k; incZ = -o * 0.12 * k; tor = o * 0.2 * k; cabX = -0.16 * k; cabZ = 0;
			pI = [-0.075 - w * 0.09 * k, 0.115 + w * 0.05 * k, -w * 0.17 * k + q * 0.04 * k]; pD = [0.075 + q * 0.09 * k, 0.115 + q * 0.05 * k, -q * 0.17 * k + w * 0.04 * k];
			if (libre) { mI = [-0.2, 0.04, -o * 0.14 * k]; mD = [0.2, 0.04, o * 0.14 * k]; }
		} else {
			const b = p.monta === 'bici', ca = p.monta === 'carro' || p.monta === 'lancha', la = p.monta === 'lancha'; cx = 0; cabX = -0.1; cabY = s(p.t * 0.6) * 0.06; incZ = 0; tor = 0; rod = [0, 0.4, 1]; cy = b ? 0.425 : ca ? (la ? 0.37 : 0.5) : 0.485; incX = b ? 0.17 : ca ? -0.03 : 0.06; const at = b ? -0.16 : ca ? -0.2 : -0.17;
			if (b) { const q = p.pedal ?? 0; pI = [-0.075, 0.17 + 0.055 - c(q) * -0.065, -0.03 - s(q) * -0.065 - at]; pD = [0.075, 0.17 + 0.055 - c(q) * 0.065, -0.03 - s(q) * 0.065 - at]; } else if (ca) { pI = [-0.09, cy - 0.21, 0.13 - at]; pD = [0.09, cy - 0.21, 0.13 - at]; } else { pI = [-0.085, 0.24, 0.01 - at]; pD = [0.085, 0.24, 0.01 - at]; }
			// Las manos se miden desde el pecho, que está inclinado: se deshace esa vuelta.
			const ma = (l: number): V => { const y = (b ? 0.565 : la ? 0.46 : 0.6) - (cy + 0.04), z = (b ? 0.085 : ca ? 0.12 : 0.1) - at, e = c(incX), n = s(incX); return [l * (b ? 0.17 : ca ? 0.095 : 0.165), y * e + z * n, z * e - y * n]; };
			if (libre) { mI = ma(-1); mD = ma(1); cI = [-0.7, -0.6, -0.2]; cD = [0.7, -0.6, -0.2]; } else if (g !== 'corazon' && g !== 'risa' && g !== 'brazos') { mI = ma(-1); cI = [-0.7, -0.6, -0.2]; }
			atras = at;
		}
		PIES.i = pI; PIES.d = pD;
	}
	// Con algo en la mano, el brazo derecho se queda doblado al frente.
	if (p.lleva && !p.monta && (g === '' || g === 'sentado' || g === 'cintura' || g === 'penosa' || g === 'piso')) { mD = [0.235, 0.1 + Math.abs(s(f)) * 0.012 * k, 0.165 + s(f) * 0.02 * k]; cD = [0.8, -0.7, -0.2]; }
	giroXYZ(p.x, p.y + salto, p.z, 0, p.giro + vuelta, 0, raiz);
	if (atras) por(raiz, giroXYZ(0, 0, atras, 0, 0, 0), raiz);
	const b = (i: number) => r.subarray(i * 16, i * 16 + 16) as Float32Array;
	const cad = giroXYZ(cx, cy, 0, incX * 0.4, tor * -0.3, incZ);
	por(raiz, cad, b(H.cadera));
	for (const [l, m, q, o] of [[-1, H.musloI, H.pieI, pI], [1, H.musloD, H.pieD, pD]] as const) {
		const a = pt(cad, l * 0.058, -0.015, 0), [u, e] = doblez(a, o, M.muslo, M.pierna, rod);
		por(raiz, hueso(a[0], a[1], a[2], u[0], u[1], u[2], l * 0.12, 0, 1), b(m));
		por(raiz, hueso(u[0], u[1], u[2], e[0], e[1], e[2], l * 0.12, g === 'sentado' ? 0.4 : 0, 1), b(q));
	}
	const to = giroXYZ(cx, cy + 0.04, 0, incX, tor, incZ);
	por(raiz, to, b(H.torso));
	const cu = pt(to, 0, M.cuello - 0.03, 0);
	por(raiz, giroXYZ(cu[0], cu[1], cu[2], cabX + incX * 0.3, cabY + tor * 0.3, incZ * 0.4 + cabZ), b(H.cabeza));
	for (const [l, m, q, o, d] of [[-1, H.brazoI, H.manoI, mI, cI], [1, H.brazoD, H.manoD, mD, cD]] as const) {
		const a = pt(to, l * M.hx, M.hombro, 0), t = pt(to, ...o), [u, e] = doblez(a, t, M.brazo, M.antebrazo, d);
		por(raiz, hueso(a[0], a[1], a[2], u[0], u[1], u[2], 0, 0, 1), b(m));
		por(raiz, hueso(u[0], u[1], u[2], e[0], e[1], e[2], 0, 0.2, 1), b(q));
		if (l > 0) { const c = b(H.cosa); if (p.lleva && !(p.monta && p.monta !== 'patines')) { const n = Math.hypot(e[0] - u[0], e[1] - u[1], e[2] - u[2]) || 1, h = (i: number) => e[i] + ((e[i] - u[i]) / n) * 0.016; por(raiz, giroXYZ(h(0), h(1), h(2), 0, 0, s(p.t * 1.7) * 0.03 + incZ * 0.5), c); } else c.fill(0); }
	}
}
/** Qué cara toca ahora: 0 normal, 1 parpadeo, 2 alegre, 3 boca abierta. */
export const caraDe = (g: Gesto, t: number, habla = false) => {
	if (g === 'acostado') return 1;
	if (g === 'feliz' || g === 'modela' || g === 'baila' || g === 'corazon' || g === 'risa' || g === 'saluda' || g === 'muestra' || g === 'paz' || g === 'brazos' || g === 'heroe') return 2;
	if (habla) return Math.floor(t * 7) % 2 ? 3 : 0;
	return topar((t * 0.31) % 1, 0, 1) < 0.035 ? 1 : 0;
};
