// El segundo piso: la escalera cabe sin mover nada, se llega a pie, y lo de un piso no estorba al otro.
import { describe, expect, test } from 'bun:test';
import { camino } from '../src/juego/caminos';
import { ALTOS, aplicar, ARRIBA, cabe, casaInicial, construir, enEscalera, escaleraDe, estorbosDe, leerCasa, libreEn, llevarCajas, lugaresDeEscalera, nuevoObjeto, plantaDe, sitioDe, subido, VIVIENDAS, type Casa, type Vivienda } from '../src/nucleo/casa';
import { comprarCasa, nuevaPartida } from '../src/nucleo/partida';
const T = Object.keys(ALTOS) as Vivienda[], copia = (c: Casa) => JSON.parse(JSON.stringify(c)) as Casa, dos = (t: Vivienda) => { const c = casaInicial('yo', t); construir(c, lugaresDeEscalera(c)[0]); return c; };
const anda = (c: Casa, piso: 0 | 1, a: [number, number], b: [number, number]) => { const P = plantaDe(c, piso), l = estorbosDe(P), s = sitioDe(P), r = camino(...a, ...b, (x, z) => libreEn(l, s, x, z, 0.18)); return !!r?.length && Math.hypot(r.at(-1)![0] - b[0], r.at(-1)![1] - b[1]) < 0.3; };
describe('segundo piso', () => {
	test('se construye sin mover nada, y se sube y se baja caminando', () => {
		for (const t of T) {
			const antes = casaInicial('yo', t), c = dos(t), e = escaleraDe(c)!, s = VIVIENDAS[t].sitio, a = ALTOS[t]!; for (const o of antes.objetos) expect(c.objetos).toContainEqual(o); expect(c.almacen).toEqual(antes.almacen);
			expect(c.arriba!.length).toBe(a.cuartos.length); expect(a.sitio.cortes!.length + 1).toBe(a.cuartos.length); for (const o of c.objetos.filter((q) => q.p)) expect([t, o.id, cabe(o, plantaDe(c, 1))]).toEqual([t, o.id, true]); expect(cabe(e, plantaDe(c, 0))).toBe(true);
			expect([t, anda(c, 0, [s.puerta, s.z1 - 0.75], enEscalera(e, 0.5))]).toEqual([t, true]); for (const x of [a.sitio.x0 + 0.6, 0, a.sitio.x1 - 0.6]) expect([t, x, anda(c, 1, enEscalera(e, 0.5), [x, a.sitio.z1 - 0.8])]).toEqual([t, x, true]);
			// Por el lado no se entra ni se sale: hay baranda.
			for (const p of [0, 1] as const) { const q = plantaDe(c, p), l = estorbosDe(q); for (const u of [-0.49, 0.49]) expect(libreEn(l, sitioDe(q), ...enEscalera(e, 0.5, u), 0.18)).toBe(false); }
			expect(subido(e, ...enEscalera(e, 0))).toBeCloseTo(0); expect(subido(e, ...enEscalera(e, 0.75))).toBeCloseTo(0.75); expect(subido(e, ...enEscalera(e, 1.2))).toBeNull();
		}
	});
	test('los dos pisos no se estorban, y el hueco queda libre', () => {
		const c = dos('mar'), e = escaleraDe(c)!, sofa = c.objetos.find((o) => o.id === 'sofa')!, otro = { ...sofa, n: c.sigue++, p: 1 as const }; expect(cabe(otro, plantaDe(c, 1))).toBe(true); expect(cabe({ ...otro, p: undefined }, plantaDe(c, 0))).toBe(false);
		const [x, z] = enEscalera(e, 0.4), [px, pz] = enEscalera(e, -0.12), mata = { ...nuevoObjeto(c, 'monstera'), x, z }, tapete = { ...nuevoObjeto(c, 'tapete'), x, z }; expect(cabe({ ...mata, p: 1 }, plantaDe(c, 1))).toBe(false); expect(cabe({ ...tapete, p: 1 }, plantaDe(c, 1))).toBe(false); expect(cabe({ ...mata, x: px, z: pz }, plantaDe(c, 0))).toBe(false);
		// La escalera se mueve, pero no encima de lo de arriba, ni se guarda.
		expect(aplicar(c, { t: 'guarda', n: e.n })).toBeNull(); const q = lugaresDeEscalera({ ...c, arriba: undefined, objetos: c.objetos.filter((o) => o !== e) }).at(-1)!, va = { ...q, n: e.n }; expect(cabe(va, plantaDe(c, 0))).toBe(true); c.objetos.push({ ...nuevoObjeto(c, 'comedor'), x: q.x, z: q.z, p: 1 }); expect(cabe(va, plantaDe(c, 0))).toBe(false);
	});
	test('se guarda entera, y una casa dañada no pierde muebles', () => {
		for (const t of T) { const c = dos(t); c.objetos.push({ ...nuevoObjeto(c, 'silla'), x: 0, z: 2, p: 1 }); expect(leerCasa(copia(c), 'yo')).toEqual(c); const n = c.objetos.length + c.almacen.length;
			for (const rompe of [(q: Casa) => { delete q.arriba; }, (q: Casa) => { q.objetos = q.objetos.filter((o) => o.id !== 'gradas'); }]) { const q = copia(c); rompe(q); const l = leerCasa(q, 'yo'); expect(l.arriba).toBeUndefined(); expect(l.objetos.some((o) => o.p || o.id === 'gradas')).toBe(false); expect(l.objetos.length + l.almacen.length).toBe(n - 1); } }
		const vieja = leerCasa(copia(casaInicial('yo')), 'yo'); expect(vieja.arriba).toBeUndefined(); expect('p' in vieja.objetos[0]).toBe(false);
	});
	test('pintar arriba no toca abajo, y sin segundo piso no se pone nada arriba', () => {
		const c = dos('patio'), abajo = copia(c).cuartos, d = aplicar(c, { t: 'cuarto', k: ARRIBA + 1, c: { ...c.arriba![1], pared: 0x123456 } })!; expect(c.arriba![1].pared).toBe(0x123456); expect(c.cuartos).toEqual(abajo); aplicar(c, d); expect(c.arriba![1].pared).not.toBe(0x123456); expect(aplicar(c, { t: 'cuarto', k: ARRIBA + 7, c: abajo[0] })).toBeNull();
		const s = casaInicial('yo'), o = s.almacen[0]; expect(aplicar(s, { t: 'pon', o: { ...o, p: 1 } })).toBeNull(); c.almacen.push({ ...nuevoObjeto(c, 'silla'), p: 1 }); llevarCajas(c, s); expect(s.almacen.every((q) => !q.p)).toBe(true);
	});
	test('la casa de altos ya viene con sus dos pisos', () => { const p = nuevaPartida('yo'); p.dinero = 9000; expect(comprarCasa(p, 'altos')).toBe(true); expect(p.casa.arriba!.length).toBe(4); expect(p.dinero).toBe(9000 - VIVIENDAS.altos.precio); });
});
