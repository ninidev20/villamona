import { describe, expect, test } from 'bun:test';
import { cabe, mediasParedes, TIPOS } from '../src/nucleo/casa';
import { ENTRADAS, esInterior, muestraDe, nombreDe } from '../src/nucleo/adentro';
import { adentroDe, CON_MOLDE } from '../src/nucleo/interiores';
import { MUEBLE } from '../src/nucleo/muebles';
import { BARRIOS } from '../src/juego/barrios';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { camino } from '../src/juego/caminos';
import { ESPERA_ADENTRO } from '../src/nucleo/horarios';
/** Por dónde se camina adentro, igual que en el juego. */
const libre = (a: ReturnType<typeof adentroDe>) => (x: number, z: number, r = 0.2) => {
	const s = a.sitio; if (x < s.x0 + r || x > s.x1 - r || z < s.z0 + r || z > s.z1 - r) return false;
	const l = [...a.casa.objetos.filter((o) => { const m = MUEBLE.get(o.id)!; return m.va !== 'pared' && m.va !== 'plano' && o.en === undefined; }).map((o) => { const m = MUEBLE.get(o.id)!, g = (o.g * Math.PI) / 4; return [o.x, o.z, m.w / 2 - 0.03, m.d / 2 - 0.03, Math.cos(g), Math.sin(g)]; }), ...mediasParedes(s).map((q) => [q.x, q.z, q.w / 2, q.d / 2, 1, 0])];
	return !l.some(([p, q, w, d, c, n]) => { const dx = x - p, dz = z - q, u = Math.abs(dx * c - dz * n), v = Math.abs(dx * n + dz * c); return u < w + r && v < d + r && !(u > w && v > d && Math.hypot(u - w, v - d) > r); });
};
describe('adentro de cada puerta', () => {
	test('cada puerta lleva a un sitio hecho, y las casas en venta también', () => {
		expect(CON_MOLDE.length).toBe(ENTRADAS.length); expect(new Set(ENTRADAS.map((e) => e.id)).size).toBe(ENTRADAS.length);
		for (const t of TIPOS) { expect(muestraDe(`muestra:${t}`)).toBe(t); expect(nombreDe(`muestra:${t}`).length > 3).toBe(true); }
		for (const l of ['muestra:castillo', 'piso:nadie', 'casa', '']) expect(esInterior(l)).toBe(false);
	});
	test('la partida recuerda qué sitios conoce, y no se cree los inventados', () => {
		const p = nuevaPartida('abcdef'); p.conoce = { cafe: 3, 'piso:nube': -1 }; expect(leerPartida(JSON.parse(JSON.stringify(p)), 'abcdef').conoce).toEqual({ cafe: 3, 'piso:nube': -1 });
		expect(leerPartida({ ...JSON.parse(JSON.stringify(p)), conoce: { castillo: 1, cafe: 'x', taller: -50 } }, 'abcdef').conoce).toEqual({ taller: -1 }); const vieja = JSON.parse(JSON.stringify(p)); delete vieja.conoce; expect(leerPartida(vieja, 'abcdef').conoce).toEqual({});
	});
	test('desde la entrada de cada barrio se llega caminando a cada puerta', () => {
		const mal: string[] = []; for (const e of ENTRADAS) {
			const b = BARRIOS[e.barrio], L = b.limite, ok = (x: number, z: number, r = 0.2) => x > L.x0 + r && x < L.x1 - r && z > L.z0 + r && z < L.z1 - r && !b.cajas.some(([p, q, c, d]) => x > p - r && x < c + r && z > q - r && z < d + r) && !b.redondos.some(([p, q, d]) => Math.hypot(x - p, z - q) < d + r);
			const c = camino(b.pasos[0].llega[0], b.pasos[0].llega[1], e.x, e.z - 0.1, ok, 60000), f = c?.at(-1); if (!f || Math.hypot(f[0] - e.x, f[1] - (e.z - 0.45)) > 1.25) mal.push(`${e.id}: ${f?.map((n) => n.toFixed(1))}`);
		}
		expect(mal).toEqual([]);
	});
	for (const e of ENTRADAS) test(`${e.id}: todo cabe, nada se encima y se llega a todo`, () => {
		const a = adentroDe(e.id), s = a.sitio, mal: string[] = [], ok = libre(a);
		for (const o of a.casa.objetos) { const m = MUEBLE.get(o.id)!; if (m.va !== 'plano' && !cabe(o, a.casa, s)) mal.push(`${o.id} no cabe en ${o.x}, ${o.z}`); if (m.va === 'encima' && o.en === undefined) mal.push(`${o.id} quedó en el piso`); }
		expect(a.cosas.length).toBeGreaterThan(2);
		const P: [string, number, number, number][] = a.cosas.map((c) => { const o = a.casa.objetos.find((q) => q.id === c.en); if (!o) { mal.push(`falta ${c.en}`); return [c.en, 0, 0, 9]; } const m = MUEBLE.get(o.id)!, t = o.en === undefined ? m : MUEBLE.get(a.casa.objetos.find((q) => q.n === o.en)!.id)!; return [c.texto, o.x, o.z, 0.5 + Math.max(m.w, m.d, t.w, t.d) / 2]; });
		for (const h of ESPERA_ADENTRO.filter((q) => q.lugar === e.id)) { P.push([`${h.id} en su casa`, h.x, h.z, 1.4]); }
		for (const [que, x, z, r] of P) { const c = camino(s.puerta, s.z1 - 0.95, x, z, ok), f = c?.at(-1) ?? [s.puerta, s.z1 - 0.95]; if (Math.hypot(f[0] - x, f[1] - z) > r) mal.push(`no se llega: ${que} (${f.map((n) => n.toFixed(1))} de ${x}, ${z})`); }
		expect(mal).toEqual([]);
	});
});
