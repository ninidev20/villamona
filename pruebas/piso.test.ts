import { describe, expect, test } from 'bun:test';
import { aparta, ANCHO, type Bulto } from '../src/juego/apartar';
import { alturaDePuesto, BARRIOS, type Fuera } from '../src/juego/barrios';
import { barrio } from '../src/motor/barrio';
import { centro } from '../src/motor/centro';
import { playa } from '../src/motor/playa';
import { granja } from '../src/motor/granja';
import { cerro } from '../src/motor/cerro';
import { pueblito } from '../src/motor/pueblito';
import { PASO, type Forma } from '../src/motor/forma';
import { TRONCOS } from '../src/motor/plano3';
import { FIESTAS } from '../src/nucleo/calendario';
import { puestoDe } from '../src/nucleo/horarios';
import { VECINOS } from '../src/nucleo/vecinos';
const MOLDE: Record<Fuera, () => Forma> = { calle: barrio, centro, cerro, playa, granja, pueblito };
/** Las alturas de todo lo que se pisa en un punto del molde, de arriba para abajo. */
function rayos(f: Forma) {
	const C = 0.5, q = new Map<string, number[]>(), V = (i: number) => [f.v[i * PASO], f.v[i * PASO + 1], f.v[i * PASO + 2]];
	for (let t = 0; t < f.i.length; t += 3) { const p = [V(f.i[t]), V(f.i[t + 1]), V(f.i[t + 2])], X = p.map((a) => a[0]), Z = p.map((a) => a[2]); for (let a = Math.floor(Math.min(...X) / C); a <= Math.floor(Math.max(...X) / C); a++) for (let b = Math.floor(Math.min(...Z) / C); b <= Math.floor(Math.max(...Z) / C); b++) { const k = `${a},${b}`, l = q.get(k); if (l) l.push(t); else q.set(k, [t]); } }
	return (x: number, z: number) => { const l: number[] = []; for (const t of q.get(`${Math.floor(x / C)},${Math.floor(z / C)}`) ?? []) { const [a, b, c] = [V(f.i[t]), V(f.i[t + 1]), V(f.i[t + 2])], d = (b[2] - c[2]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[2] - c[2]); if (Math.abs(d) < 1e-9) continue; const u = ((b[2] - c[2]) * (x - c[0]) + (c[0] - b[0]) * (z - c[2])) / d, v = ((c[2] - a[2]) * (x - c[0]) + (a[0] - c[0]) * (z - c[2])) / d; if (u >= 0 && v >= 0 && u + v <= 1) l.push(u * a[1] + v * b[1] + (1 - u - v) * c[1]); } return l.sort((m, n) => n - m); };
}
const libre = (l: Fuera, x: number, z: number, r = 0.18) => { const b = BARRIOS[l], L = b.limite; return x > L.x0 + r && x < L.x1 - r && z > L.z0 + r && z < L.z1 - r && !b.cajas.some(([a, c, d, e]) => x > a - r && x < d + r && z > c - r && z < e + r) && !b.redondos.some(([a, c, q]) => Math.hypot(x - a, z - c) < q + r); };
describe('el piso', () => {
	for (const l of ['calle', 'centro', 'cerro', 'playa', 'granja', 'pueblito'] as Fuera[]) test(`${l}: por donde se camina, los pies van sobre lo que se ve`, () => {
		const alto = rayos(MOLDE[l]()), b = BARRIOS[l], L = b.limite, mal: string[] = []; let n = 0;
		for (let x = L.x0 + 0.2; x < L.x1; x += 0.2) for (let z = L.z0 + 0.2; z < L.z1; z += 0.2) {
			if (!libre(l, x, z)) continue; const s = b.suelo(x, z), q = alto(x, z).filter((y) => y < s + 0.9 && y > s - 1.5), h = q[0], piso = Math.min(...q.map((y) => Math.abs(y - s))); n++;
			// El piso, con el escalón a la mitad, y nada más alto que un tobillo: lo demás tiene que estorbar.
			if (h === undefined || h > s + 0.33 || piso > 0.18) mal.push(`${x.toFixed(1)},${z.toFixed(1)} piso ${s.toFixed(2)} se ve ${h?.toFixed(2)}`);
		}
		expect(n).toBeGreaterThan(1000); expect(mal.slice(0, 40)).toEqual([]); expect(mal.length).toBe(0);
	}, 30000);
});
describe('los vecinos', () => {
	const dias = [1, 6, 13, 20, 27, ...FIESTAS.map((f) => f.dia)];
	test('a toda hora y en todos los barrios, nadie queda bajo el piso, en el aire ni dentro de algo', () => {
		const mal = new Set<string>();
		for (const dia of dias) for (let h = 0; h < 24; h += 0.25) for (const v of VECINOS) {
			const p = puestoDe(v.id, dia, h); if (!(p.lugar in BARRIOS)) continue; const l = p.lugar as Fuera, b = BARRIOS[l], alza = alturaDePuesto(p) - b.suelo(p.x, p.z), k = `${v.id} ${p.clave}`;
			if (p.gesto === 'sentado') {
				if (alza < 0.3 || alza > 0.45) mal.add(`${k}: sentado a ${alza.toFixed(2)} del piso`);
				const asientos = [...b.bancas, ...(l === 'cerro' ? TRONCOS : [])]; if (alza < 0.39 && !asientos.some(([x, z]) => Math.hypot(x - p.x, z - p.z) < 0.3 || (Math.abs(x - p.x) < 0.5 && Math.abs(z - p.z) < 0.12))) mal.add(`${k}: no hay asiento ahí`);
			} else { if (alza !== 0) mal.add(`${k}: parado a ${alza.toFixed(2)} del piso`); for (const [x, z] of [[p.x, p.z], ...(p.pasea ?? [])]) if (v.id !== 'nube' && !libre(l, x, z, 0.12)) mal.add(`${k}: metido en algo en ${x},${z}`); }
		}
		expect([...mal]).toEqual([]);
	});
});
describe('nadie se mete dentro de otro', () => {
	const corre = (l: { x: number; z: number }[], r: number[], pasos: number, ok = (_x: number, _z: number) => true, fijo = -1) => { for (let k = 0; k < pasos; k++) l.forEach((c, i) => { if (i !== fijo) aparta(c, r[i], l.map((o, j) => [o.x, o.z, r[j]] as Bulto).filter((_, j) => j !== i), 1 / 60, ok, i + 1); }); };
	const junto = (l: { x: number; z: number }[], r: number[]) => Math.max(...l.flatMap((a, i) => l.slice(i + 1).map((b, j) => r[i] + r[i + 1 + j] - Math.hypot(a.x - b.x, a.z - b.z))));
	test('ocho en el mismo punto se reparten en un par de segundos', () => { const l = Array.from({ length: 8 }, () => ({ x: 0, z: 0 })), r = l.map((_, i) => (i < 6 ? ANCHO.persona : ANCHO.mascota)); corre(l, r, 180); expect(junto(l, r)).toBeLessThan(0.04); });
	test('en un pasillo angosto nadie atraviesa la pared ni queda atrapado', () => {
		const ok = (x: number, z: number) => Math.abs(x) < 0.3 && Math.abs(z) < 5, l = [{ x: 0, z: 0 }, { x: 0.01, z: 0.02 }, { x: 0, z: 0 }], r = l.map(() => ANCHO.persona); corre(l, r, 300, ok); for (const c of l) expect(ok(c.x, c.z)).toBe(true); expect(junto(l, r)).toBeLessThan(0.06);
		// Y quien camina siempre puede pasar por encima de alguien quieto: el empujón es más lento que el paso.
		const yo = { x: 0, z: -2 }, otro: Bulto = [0, 0, ANCHO.persona]; for (let k = 0; k < 240; k++) { if (ok(yo.x, yo.z + 2.75 / 60)) yo.z += 2.75 / 60; aparta(yo, ANCHO.persona, [otro], 1 / 60, ok); } expect(yo.z).toBeGreaterThan(1.5);
	});
});
