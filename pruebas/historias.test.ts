import { describe, expect, test } from 'bun:test';
import { camino } from '../src/juego/caminos';
import { BARRIOS } from '../src/juego/barrios';
import type { Forma } from '../src/motor/forma';
import { BAILE, decorado } from '../src/motor/fiestas';
import { mueble } from '../src/motor/muebles';
import '../src/motor/mundo';
import { ANO, climaDe, fiestaDe, FIESTAS, hayEstrellas, hayMercado, horasDeLluvia, lluvia, proximos } from '../src/nucleo/calendario';
import type { Barrio } from '../src/nucleo/casa';
import { capituloDe, capitulosDe, HISTORIAS, PIDE_CAP } from '../src/nucleo/historias';
import '../src/nucleo/cuentos';
import { barrioDeFiesta, enHora, GUSTO, HORAS_FIESTA, puestoDe, RATOS, RONDA } from '../src/nucleo/horarios';
import { logros, total } from '../src/nucleo/logros';
import { MUEBLE, MUEBLES, RECUERDO, VENTA } from '../src/nucleo/muebles';
import { OFICIOS } from '../src/nucleo/oficios/comun';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { familia, TELAS } from '../src/nucleo/colores';
import { PRENDAS } from '../src/nucleo/ropa';
import { ENCARGO, ENCARGOS, VECINO, VECINOS, type Pide } from '../src/nucleo/vecinos';
const barrio = (l: Barrio) => { const b = BARRIOS[l], L = b.limite, r = 0.2; return { b, libre: (x: number, z: number) => x > L.x0 && x < L.x1 && z > L.z0 && z < L.z1 && !b.cajas.some(([a, c, d, e]) => x > a - r && x < d + r && z > c - r && z < e + r) && !b.redondos.some(([a, c, q]) => Math.hypot(x - a, z - c) < q + r) }; };
/** ¿Se puede llegar a pie a menos de `a` de ahí? */
const llega = (l: Barrio, x: number, z: number, a: number, estorbo?: readonly number[]) => { const { b, libre } = barrio(l), va = (p: number, q: number) => libre(p, q) && (!estorbo || Math.hypot(p - estorbo[0], q - estorbo[1]) > estorbo[2] + 0.2), [x0, z0] = b.pasos[0].llega; for (const d of [0, a * 0.5, a]) for (let k = 0; k < 16; k++) { const X = x + Math.cos(k * 0.3927) * d, Z = z + Math.sin(k * 0.3927) * d; if (va(X, Z) && camino(x0, z0, X, Z, va)?.length) return true; } return false; };
function posible(p: Pide): boolean {
	switch (p.t) {
		case 'color': return TELAS.some((c) => familia(c) === p.f) && p.n <= 5;
		case 'casaColor': return TELAS.some((c) => familia(c) === p.f) && p.n <= 10;
		case 'parte': return PRENDAS.some((q) => q.parte === p.p);
		case 'clase': return VENTA.filter((m) => m.clase === p.c && !m.col).length > 0 && p.n <= 12;
		case 'lleva': return VECINO.has(p.a);
		case 've': return llega(p.l, p.x, p.z, p.r * 0.9);
		case 'gana': return OFICIOS.some((o) => o.id === p.o) && p.n >= 1 && p.n <= 3;
		default: return true;
	}
}
const buena = (f: Forma) => f.i.length > 0 && f.v.every(Number.isFinite) && f.i.every((i) => i * 16 < f.v.length);
describe('historias', () => {
	test('cinco capítulos por vecino, en orden, y todos se pueden terminar', () => {
		expect(HISTORIAS.length).toBe(VECINOS.length * 5); expect(new Set([...HISTORIAS, ...ENCARGOS].map((q) => q.id)).size).toBe(HISTORIAS.length + ENCARGOS.length);
		for (const v of VECINOS) expect(capitulosDe(v.id).map((c) => c.cap)).toEqual([1, 2, 3, 4, 5]);
		for (const q of [...HISTORIAS, ...ENCARGOS]) { expect([q.id, posible(q.pide)]).toEqual([q.id, true]); expect(ENCARGO.get(q.id)).toBe(q); expect(q.dice.length > 12 && q.dice.length < 190 && q.gracias.length > 8).toBe(true); }
		for (const c of HISTORIAS) { expect(c.antes.length).toBeGreaterThan(0); for (const [a, b] of c.antes) expect([c.id, a.length < 190 && b.length > 1 && b.length < 34]).toEqual([c.id, true]); expect(c.queda.length > 12).toBe(true); }
	});
	test('un capítulo espera la amistad y el capítulo de antes', () => {
		expect(capituloDe('abril', [], PIDE_CAP[0] - 1)).toBeFalsy(); const v: string[] = [];
		for (let k = 0; k < 5; k++) { const c = capituloDe('abril', v, 100)!; expect(c.cap).toBe(k + 1); v.push(c.id); } expect(capituloDe('abril', v, 100)).toBeFalsy(); expect(capituloDe('abril', ['h-abril-1'], PIDE_CAP[1] - 1)).toBeFalsy();
	});
	test('cada mueble tiene su propio nombre de pila', () => { expect(new Set(MUEBLES.map((m) => m.id)).size).toBe(MUEBLES.length); });
	test('cada historia deja un recuerdo que no se vende, con buena forma', () => {
		for (const v of VECINOS) expect(MUEBLE.has(RECUERDO[v.id])).toBe(true); for (const f of FIESTAS) expect(MUEBLE.has(f.regalo)).toBe(true);
		for (const id of [...Object.values(RECUERDO), ...FIESTAS.map((f) => f.regalo)]) { expect([id, VENTA.some((m) => m.id === id)]).toEqual([id, false]); const m = MUEBLES.find((q) => q.id === id)!; expect(buena(mueble(m.id))).toBe(true); }
	});
});
describe('el día de los vecinos', () => {
	test('a toda hora, todos están en alguna parte a la que se puede llegar', () => {
		const vistos = new Set<string>(), mal: string[] = [];
		for (const dia of [1, 6, 13, 20, 27]) for (let h = 0; h < 24; h += 0.5) for (const v of VECINOS) {
			const q = puestoDe(v.id, dia, h), k = `${v.id} ${q.clave}`; if (vistos.has(k)) continue; vistos.add(k); expect(q.hace.length > 4).toBe(true); if (q.lugar !== 'calle' && q.lugar !== 'centro') continue;
			const f = fiestaDe(dia), g = f && barrioDeFiesta(f.id) === q.lugar ? BAILE[q.lugar]!.grande : undefined; if (!llega(q.lugar, q.x, q.z, 1.2, g)) mal.push(k);
			// Nube atiende desde adentro de su puesto.
			if (!q.gesto && k !== 'nube base' && !barrio(q.lugar).libre(q.x, q.z)) mal.push(`${k} estorba`);
		}
		expect(mal).toEqual([]); for (const id of Object.keys(RATOS)) expect(VECINO.has(id)).toBe(true); for (const v of VECINOS) expect(GUSTO[v.id]).toBeDefined();
	}, 20000);
	test('nadie se sienta encima de nadie', () => { for (const dia of [1, 6, 20]) for (let h = 0; h < 24; h += 0.25) { const l = VECINOS.map((v) => ({ id: v.id, ...puestoDe(v.id, dia, h) })); for (const a of l) for (const b of l) if (a.id < b.id && a.lugar === b.lugar) expect([h, a.id, b.id, Math.hypot(a.x - b.x, a.z - b.z) > 0.55]).toEqual([h, a.id, b.id, true]); } });
	test('en las fiestas bailan todos juntos y hay espacio para cada uno', () => { for (const f of FIESTAS) { const b = barrioDeFiesta(f.id); expect(RONDA[b].length).toBeGreaterThanOrEqual(VECINOS.length); for (const v of VECINOS) expect(puestoDe(v.id, f.dia, HORAS_FIESTA[0] + 1).lugar).toBe(b); expect(buena(decorado(f.id, 'calle', f.colores)) && buena(decorado(f.id, 'centro', f.colores))).toBe(true); } });
	test('las horas que pasan por la medianoche cuentan', () => { expect(enHora(23, [19, 5])).toBe(true); expect(enHora(2, [19, 5])).toBe(true); expect(enHora(12, [19, 5])).toBe(false); expect(enHora(12)).toBe(true); });
});
describe('el calendario', () => {
	test('cuatro fiestas al año, con sol, y el primer día sin lluvia', () => { let n = 0, agua = 0, estrellas = 0; for (let d = 0; d < ANO * 10; d++) { const c = climaDe(d); if (fiestaDe(d)) { n++; expect(c).toBe('sol'); } if (c === 'lluvia') agua++; if (c === 'estrellas') estrellas++; expect(climaDe(d)).toBe(c); } expect(n).toBe(40); expect(climaDe(0)).toBe('sol'); expect(agua > 40 && agua < 100 && estrellas > 25 && estrellas < 80).toBe(true); });
	test('la lluvia entra y sale poco a poco, y las estrellas duran hasta la madrugada', () => {
		const d = [...Array(99).keys()].find((k) => climaDe(k) === 'lluvia')!, [a, b] = horasDeLluvia(d); expect(lluvia(d, a)).toBe(0); expect(lluvia(d, (a + b) / 2)).toBe(1); expect(lluvia(d, b)).toBe(0); expect(a >= 8 && b < 23).toBe(true);
		const e = [...Array(99).keys()].find((k) => climaDe(k) === 'estrellas')!; expect(hayEstrellas(e, 21)).toBe(true); expect(hayEstrellas(e + 1, 3)).toBe(true); expect(hayEstrellas(e, 12)).toBe(false);
		expect(proximos(0).length).toBe(3); expect([...Array(28).keys()].filter(hayMercado).length).toBe(4);
	});
});
test('una partida de la 0.5 abre igual, y lo inventado no entra', () => {
	const q = JSON.parse(JSON.stringify(nuevaPartida('yo'))) as Record<string, unknown>; for (const k of ['historias', 'fiestas', 'deseos', 'visitas', 'ganga']) delete q[k]; q.dinero = 640;
	const r = leerPartida(q, 'yo'); expect(r.dinero).toBe(640); expect(r.historias).toEqual([]); expect(total(logros(r))).toBeLessThan(15);
	const s = leerPartida({ ...q, historias: ['h-abril-1', 'h-nadie-9', 4], fiestas: { carnaval: { veces: 2, dia: 6 }, cohete: { veces: 1, dia: 1 } } }, 'yo'); expect(s.historias).toEqual(['h-abril-1']); expect(Object.keys(s.fiestas)).toEqual(['carnaval']);
	for (const l of logros(s)) expect([l.nombre, l.lleva >= 0 && l.lleva <= l.de]).toEqual([l.nombre, true]);
});
