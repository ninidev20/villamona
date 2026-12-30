import { describe, expect, test } from 'bun:test';
import { AGUAS, BOYAS, navegable } from '../src/juego/bahia';
import { AL_PUEBLITO, BARRIOS } from '../src/juego/barrios';
import { ALTO3, BANCAS3, ESCALERA, FOGATA, suelo3, TELESCOPIO } from '../src/motor/plano3';
import type { Barrio } from '../src/nucleo/casa';
import { VIVIENDAS, TIPOS } from '../src/nucleo/casa';
import { azarDe } from '../src/nucleo/oficios/comun';
import { CURVA_B, llega, SITIOS_MANCHA, TURNO_B, valeBano } from '../src/nucleo/oficios/bano';
import { acariciar, ADORNO, ADORNOS, CARINO, cuentaMascota, ESPECIES, hallazgo, leerMascotas, nuevaMascota, oyeMascota, TOPE_MASCOTAS } from '../src/nucleo/mascotas';
import { adoptar, comprarAdorno, leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { mascota } from '../src/motor/mascotas';
import '../src/motor/adornos2';
import '../src/motor/adornos3';

describe('mascotas', () => {
	test('se adoptan hasta seis, se guardan y vuelven iguales', () => {
		const p = nuevaPartida('Lola'); p.dinero = 100; expect(adoptar(p, 'perro', 'Trapo')).toBeFalsy(); p.dinero = 9000; for (const e of ESPECIES) expect(adoptar(p, e.id, '')).toBeTruthy(); expect(p.mascotas.length).toBe(TOPE_MASCOTAS); expect(adoptar(p, 'gato', 'Siete')).toBeFalsy();
		expect(p.dinero).toBe(9000 - ESPECIES.reduce((n, e) => n + e.aporte, 0)); expect(comprarAdorno(p, 'lacito')).toBe(true); const d = p.dinero; comprarAdorno(p, 'lacito'); expect(p.dinero).toBe(d);
		const r = leerPartida(JSON.parse(JSON.stringify(p)), 'Lola'); expect(r.mascotas).toEqual(p.mascotas); expect(r.conmigo).toBe(p.conmigo); expect(r.adornos).toEqual(['lacito']);
	});
	test('una partida de la 0.7 abre igual, sin mascotas; y lo inventado no entra', () => {
		const v = JSON.parse(JSON.stringify(nuevaPartida('Lola'))); for (const k of ['mascotas', 'conmigo', 'adornos', 'vuelta']) delete v[k]; v.dinero = 777; const r = leerPartida(v, 'Lola'); expect(r.dinero).toBe(777); expect(r.mascotas).toEqual([]); expect(r.conmigo).toBe(-1);
		expect(leerMascotas([{ especie: 'dragón' }, 4, null, { especie: 'gato', nombre: '<b>Rex</b> y algo larguísimo', a: -4, lleva: { cabeza: { id: 'capita', a: 1, b: 2 } } }])).toEqual([{ ...nuevaMascota(0, 'gato', 'bRexb y algo'), a: 0 }]); expect(leerPartida({ ...v, conmigo: 9, adornos: ['lacito', 'espada', 3] }, 'Lola')).toMatchObject({ conmigo: -1, adornos: ['lacito'] });
	});
	test('por la red viaja cómo es, pero nunca su nombre', () => {
		for (const e of ESPECIES) { const m = nuevaMascota(3, e.id, 'Secreto'); m.lleva.cuello = { id: 'panuelo', a: 1, b: 2 }; const t = cuentaMascota(m); expect(t.includes('Secreto')).toBe(false); expect(t.length).toBeLessThan(260); expect(oyeMascota(t)).toMatchObject({ especie: e.id, a: m.a, b: m.b, d: m.d, lleva: m.lleva }); }
		for (const t of ['', '[]', '{"a":1}', 'x'.repeat(300), '["dragón",1,2,"liso",0,0,0]', 7, null]) expect(oyeMascota(t)).toBeNull();
	});
	test('el cariño sube una vez al día y nunca baja', () => { const m = nuevaMascota(0, 'pato'); let antes = 0; for (let d = 1; d < 40; d++) { expect(acariciar(m, d)).toBe(antes < CARINO.tope || m.mimo === d); expect(acariciar(m, d)).toBe(false); expect(m.carino).toBeGreaterThanOrEqual(antes); antes = m.carino; expect(hallazgo(m, d)).toBeLessThanOrEqual(60); } expect(m.carino).toBe(CARINO.tope); });
	test('cada mascota y cada adorno tiene buena forma', () => { for (const e of ESPECIES) for (const a of [null, ...ADORNOS]) { const f = mascota({ especie: e.id, lleva: a ? { [a.va]: { id: a.id, a: a.a, b: a.b } } : {} }); expect(f.i.length).toBeGreaterThan(0); expect(f.v.every(Number.isFinite)).toBe(true); expect(f.i.every((i: number) => i * 16 < f.v.length)).toBe(true); } });
});
describe('el baño', () => {
	test('cada pedido se puede cumplir, y no llega dos veces seguidas la misma especie', () => { const r = azarDe(5); let antes = ''; for (const n of [1, 2, 3, 4, 5]) for (let k = 0; k < 80; k++) { const c = llega(n, r, antes), q = CURVA_B[n - 1]; expect(c.m.especie).not.toBe(antes as never); antes = c.m.especie; expect(c.elige).toContain(c.quiere); expect(new Set(c.elige).size).toBe(q.elige); expect(c.elige.every((i) => ADORNO.has(i))).toBe(true); expect(new Set(c.manchas).size).toBe(c.manchas.length); expect(c.manchas.length >= q.manchas[0] && c.manchas.length <= q.manchas[1] && c.manchas.every((s) => s < SITIOS_MANCHA)).toBe(true); } });
	test('quien lo hace bien llega a la meta, y quien se equivoca en todo no', () => {
		const turno = (n: number, porMancha: number, bien: boolean, sustos: number) => { const r = azarDe(n * 9); let t = 0, s = 0; while (t < TURNO_B) { const c = llega(n, r), lava = c.manchas.length * porMancha; t += 3.4 + lava + (lava / CURVA_B[n - 1].sacude) * 1.7; if (t < TURNO_B) s += valeBano(bien, sustos, lava, c.manchas.length); } return s / CURVA_B[n - 1].meta; };
		for (const n of [1, 2, 3, 4, 5]) { expect(turno(n, 1.5, true, 0)).toBeGreaterThan(0.9); expect(turno(n, 2.6, false, 2)).toBeLessThan(0.62); }
	});
});
describe('el cerro y la bahía', () => {
	test('la escalera sube sin saltos y arriba hay a dónde ir', () => { let y = suelo3(9.1, ESCALERA.z1); for (let z = ESCALERA.z1; z > -3; z -= 0.05) { const q = suelo3(9.1, z); expect(q).toBeGreaterThanOrEqual(y - 1e-9); expect(q - y).toBeLessThan(0.12); y = q; } expect(y).toBe(ALTO3.y); for (const q of [TELESCOPIO, FOGATA]) expect(suelo3(q.x, q.z)).toBe(ALTO3.y); expect(BANCAS3.length).toBe(4); });
	test('cada paso y cada muelle llevan de ida y de vuelta', () => { for (const [id, b] of Object.entries(BARRIOS)) for (const p of b.pasos) expect([...BARRIOS[p.a].pasos, ...(p.a === 'calle' ? [AL_PUEBLITO] : [])].some((q) => q.a === id)).toBe(true); for (const [id, a] of Object.entries(AGUAS)) { expect(AGUAS[a!.cruza.a]!.cruza.a).toBe(id as Barrio); expect(navegable(id as Barrio, a!.amarra[0], a!.amarra[1])).toBe(true); expect(navegable(id as Barrio, a!.cruza.x, a!.cruza.z)).toBe(true); } });
	test('en lancha se llega a todas las boyas y cerca de la islita', () => {
		const p = 0.5, k = (x: number, z: number) => `${Math.round(x / p)},${Math.round(z / p)}`, [ax, az] = AGUAS.cerro!.amarra, v = new Set([k(ax, az)]), l: [number, number][] = [[Math.round(ax / p) * p, Math.round(az / p) * p]];
		while (l.length) { const [x, z] = l.pop()!; for (const [a, b] of [[p, 0], [-p, 0], [0, p], [0, -p]]) { const q = k(x + a, z + b); if (!v.has(q) && navegable('cerro', x + a, z + b)) { v.add(q); l.push([x + a, z + b]); } } }
		for (const [x, z] of BOYAS) expect(v.has(k(x, z))).toBe(true); expect([...v].some((q) => { const [x, z] = q.split(',').map((n) => +n * p); return Math.hypot(x - 12, z - 31) < 5.5; })).toBe(true);
	});
	test('las seis viviendas tienen dónde estar', () => { const l = Object.values(BARRIOS).flatMap((b) => b.solares.flatMap((s) => s.tipos)); expect([...l].sort()).toEqual([...TIPOS].sort()); for (const t of TIPOS) expect(BARRIOS[VIVIENDAS[t].barrio].solares.some((s) => s.tipos.includes(t))).toBe(true); });
});
