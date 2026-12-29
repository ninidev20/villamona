// Que nadie se meta dentro de otro: quien se encima se aparta de a poquito, sin empujar a nadie contra una pared.
export type Bulto = readonly [x: number, z: number, r: number];
/** Lo que ocupa una persona, montada o no, y una mascota. */
export const ANCHO = { persona: 0.27, montado: 0.42, mascota: 0.15 };
/** Hacia dónde tiene que irse: la suma de los que tiene encima. `semilla` decide el lado si están en el mismo punto. */
export function empuje(x: number, z: number, r: number, otros: Iterable<Bulto>, semilla = 0): [number, number, number] {
	let a = 0, b = 0, m = 0;
	for (const [u, v, q] of otros) { const dx = x - u, dz = z - v, d = Math.hypot(dx, dz), l = r + q; if (d >= l) continue; const k = (l - d) / l; m = Math.max(m, l - d); if (d > 0.01) { a += (dx / d) * k; b += (dz / d) * k; } else { a += Math.sin(semilla * 2.4 + 0.7) * k; b += Math.cos(semilla * 2.4 + 0.7) * k; } }
	return [a, b, m];
}
/** Lo corre un poquito y devuelve si se movió. Prueba de frente, por un lado, por el otro y se queda si no cabe. */
export function aparta(c: { x: number; z: number }, r: number, otros: Iterable<Bulto>, dt: number, libre: (x: number, z: number) => boolean, semilla = 0, fuerza = 1.5): boolean {
	const [a, b, m] = empuje(c.x, c.z, r, otros, semilla), l = Math.hypot(a, b); if (m < 0.01) return false;
	// Entre dos que empujan parejo se sale de lado.
	const x = l > 0.02 ? a / l : Math.sin(semilla + 1), z = l > 0.02 ? b / l : Math.cos(semilla + 1), p = Math.min(m, fuerza * dt * (0.35 + Math.min(1, m * 3))), estoy = libre(c.x, c.z);
	for (const g of [0, 0.7, -0.7, 1.4, -1.4]) { const u = x * Math.cos(g) + z * Math.sin(g), v = z * Math.cos(g) - x * Math.sin(g); if (!estoy || libre(c.x + u * p, c.z + v * p)) { c.x += u * p; c.z += v * p; return true; } }
	return false;
}
