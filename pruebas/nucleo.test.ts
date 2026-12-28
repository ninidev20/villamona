import { describe, expect, test } from 'bun:test';
import { Forma } from '../src/motor/forma';
import { peinado } from '../src/motor/pelo';
import { acomodar, aplicar, cabe, CASA, casaInicial, leerCasa, nuevoObjeto, type Casa } from '../src/nucleo/casa';
import { MUEBLE, MUEBLES } from '../src/nucleo/muebles';
import { codigoNuevo, comprarMueble, comprarRopa, desempacar, empacar, leerPartida, nombreLimpio, nuevaPartida, valeUsado, vender } from '../src/nucleo/partida';
import { alAzar, ASPECTO, leerAspecto, PEINADOS, poner, PRENDA, PRENDAS } from '../src/nucleo/ropa';
import { avance, ENCARGOS, siguiente, VECINO, VECINOS } from '../src/nucleo/vecinos';
import { TIENDAS } from '../src/nucleo/tiendas';
import { camino } from '../src/juego/caminos';
import { huellaDe, Juntador, trozos } from '../src/juego/red';
import { barrio, CAJAS, miCasa } from '../src/motor/barrio';
import { mueble } from '../src/motor/muebles';
import { persona } from '../src/motor/persona';
const p = () => { const q = nuevaPartida('yo'); q.casa = casaInicial('yo'); return q; }, copia = <T>(q: T): T => JSON.parse(JSON.stringify(q)), de = (c: Casa, id: string) => c.objetos.find((o) => o.id === id)!;

test('lo que viene puesto en la casa cabe, y nada empieza encimado', () => { const c = casaInicial('yo'); for (const o of c.objetos) expect([o.id, cabe(o, c)]).toEqual([o.id, true]); });
test('un mueble nunca queda fuera de la casa, se arrastre a donde se arrastre', () => {
	const c = casaInicial('yo');
	for (const m of MUEBLES.filter((q) => !q.fijo)) for (const [x, z] of [[-90, -90], [90, 90], [0, 0], [1.6, -2], [4.9, 3.4]]) for (const libre of [false, true]) { const o = acomodar(nuevoObjeto(c, m.id), x, z, 1.2, c, CASA, libre); expect(o.x >= CASA.x0 && o.x <= CASA.x1 && o.z >= CASA.z0 && o.z <= CASA.z1).toBe(true); }
});
test('todo cambio se puede deshacer y deja la casa igual', () => {
	const c = casaInicial('yo'), antes = huellaDe([...c.objetos].sort((a, b) => a.n - b.n)), s = de(c, 'sofa');
	const pila = [aplicar(c, { t: 'pon', o: { ...s, x: 0, g: 3, a: 0x123456 } }), aplicar(c, { t: 'guarda', n: s.n }), aplicar(c, { t: 'cuarto', k: 0, c: { ...c.cuartos[0], pared: 1 } })];
	expect(pila.every(Boolean)).toBe(true); while (pila.length) aplicar(c, pila.pop()!);
	expect(huellaDe([...c.objetos].sort((a, b) => a.n - b.n))).toBe(antes);
});
test('guardar una mesa guarda también lo que tiene encima', () => {
	const c = casaInicial('yo'), m = nuevoObjeto(c, 'mesita'), l = nuevoObjeto(c, 'lamparita'); c.almacen.push(m, l);
	aplicar(c, { t: 'pon', o: { ...m, x: 0, z: 1 } }); aplicar(c, { t: 'pon', o: { ...l, x: 0, z: 1, en: m.n } }); aplicar(c, { t: 'guarda', n: m.n });
	expect(c.objetos.some((o) => o.n === l.n || o.n === m.n)).toBe(false); expect(c.almacen.filter((o) => o.n === l.n || o.n === m.n).length).toBe(2);
});
test('no se puede poner un mueble que no se tiene ni cambiar uno por otro', () => { const c = casaInicial('yo'), n = c.objetos.length; expect(aplicar(c, { t: 'pon', o: { ...de(c, 'sofa'), n: 777 } })).toBeNull(); expect(aplicar(c, { t: 'pon', o: { ...de(c, 'sofa'), id: 'camaDoble' } })).toBeNull(); expect(c.objetos.length).toBe(n); });
test('comprar descuenta, no se compra sin plata y la reventa nunca da ganancia', () => {
	const q = p(); q.dinero = 100; const a = q.casa.almacen.length; expect(comprarMueble(q, 'silla')).toBe(true); expect(q.dinero).toBe(55); expect(q.casa.almacen.length).toBe(a + 1);
	expect(comprarMueble(q, 'sofa')).toBe(false); expect(q.dinero).toBe(55);
	const s = q.casa.almacen.find((o) => o.id === 'silla')!; vender(q, s.n); expect(q.dinero).toBe(55 + valeUsado('silla')); for (const m of MUEBLES) expect(valeUsado(m.id) <= m.precio / 2).toBe(true);
	expect(comprarMueble(q, 'mostrador')).toBe(false); q.dinero = 1000; expect(comprarRopa(q, 'paja')).toBe(true); const d = q.dinero; comprarRopa(q, 'paja'); expect(q.dinero).toBe(d);
});
test('la partida se guarda, se copia y se lee igual', () => { const q = p(); q.nombre = 'Lola'; q.dinero = 321; comprarMueble(q, 'silla'); const r = desempacar(empacar(q), 'otro')!; expect(r.dinero).toBe(q.dinero); expect(r.casa.objetos).toEqual(q.casa.objetos); expect(r.nombre).toBe('Lola'); });
test('una partida dañada o ajena no rompe nada', () => {
	for (const malo of [null, 7, 'x', [], {}, { casa: 3, aspecto: 'a', dinero: NaN }, { casa: { objetos: [{ id: '__proto__' }, null, { id: 'sofa', x: 1e99, z: 'a', n: -1 }] }, dinero: -50, ropa: [1, 'paja', 'nada'] }]) { const q = leerPartida(malo, 'yo'); expect(Number.isFinite(q.dinero) && q.dinero >= 0).toBe(true); expect(q.casa.cuartos.length).toBe(2); expect(q.casa.objetos.every((o) => MUEBLE.has(o.id) && Number.isFinite(o.x) && Math.abs(o.x) <= 5)).toBe(true); expect(PRENDA.has(q.aspecto.puesto.arriba!.id)).toBe(true); }
	expect(desempacar('esto no es', 'yo')).toBeNull(); expect(leerAspecto({ pelo: 'x', piel: 'rojo', puesto: { arriba: { id: 'botas' } } }).pelo).toBe(ASPECTO.pelo); expect(nombreLimpio('<b>Ana</b> ')).not.toContain('<');
	const c = casaInicial('yo'); expect(leerCasa(copia(c), 'yo')).toEqual(copia(c));
});
test('sorpresa solo usa ropa que se tiene', () => { for (let k = 0; k < 200; k++) { const a = alAzar(Math.random, (id) => !!PRENDA.get(id)!.gratis); for (const q of Object.values(a.puesto)) if (q) expect(PRENDA.get(q.id)!.gratis).toBe(true); } });
test('cada encargo es de alguien que existe, se puede cumplir y rota', () => {
	for (const e of ENCARGOS) { expect(VECINO.has(e.de)).toBe(true); if (e.pide.t === 'lleva') expect(VECINO.has(e.pide.a)).toBe(true); }
	for (const v of VECINOS) { const n = ENCARGOS.filter((e) => e.de === v.id).length; expect(n >= 2).toBe(true); const h: string[] = []; for (let k = 0; k < n; k++) h.push(siguiente(v.id, h).id); expect(new Set(h).size).toBe(n); }
	const a = copia(ASPECTO); a.puesto.arriba = { ...poner('camiseta'), a: 0x2c62c9 }; a.puesto.abajo = { ...poner('corto'), a: 0x2c62c9 }; const [v, t] = avance({ t: 'color', f: 'azul', n: 2 }, a, casaInicial('yo'), 0); expect(v >= t).toBe(true);
	const c = casaInicial('yo'); expect(avance({ t: 'pared' }, a, { ...c, cuartos: c.cuartos.map((q) => ({ ...q, papel: 'olas' as const })) }, 0)[0]).toBe(1);
});
test('se puede llegar caminando a las tres puertas, a los vecinos y al muelle', () => {
	const libre = (x: number, z: number) => Math.abs(x) < 14 && z > 0.2 && z < 19 && !CAJAS.some(([a, b, c, d]) => x > a - 0.2 && x < c + 0.2 && z > b - 0.2 && z < d + 0.2);
	for (const [x, z] of [[-8.5, 1.4], [8.5, 1.4], [0, 1.4], [7.6, 5.6], [-9.2, 8.6], [-9.1, 17]]) { const r = camino(0, 3, x, z, libre); expect([x, r !== null && r.length > 0]).toEqual([x, true]); }
});
test('una casa entera viaja en trozos, aunque lleguen revueltos o falte uno', () => {
	const c = { casa: casaInicial('yo'), x: 'ñandú '.repeat(900) }, t = trozos(c) as { id: string; k: number; n: number; d: string }[], j = new Juntador(); expect(t.length > 1).toBe(true); expect(t.every((q) => JSON.stringify(q).length < 6000)).toBe(true);
	let r: unknown = null; for (const q of [...t].reverse()) r = j.poner('a', q) ?? r; expect(r).toEqual(copia(c)); const k = new Juntador(); expect(t.slice(1).map((q) => k.poner('a', q)).every((q) => q === null)).toBe(true); expect(k.poner('a', { id: 'x', k: 5, n: 2, d: '' })).toBeNull();
	expect(codigoNuevo()).toMatch(/^[a-z0-9]{8}$/);
});
test('todas las piezas tienen forma buena: sin huecos numéricos ni índices sueltos', () => {
	const bien = (n: string, f: { v: number[]; i: number[] }) => { expect([n, f.v.every(Number.isFinite), f.i.every((i) => i * 16 < f.v.length), f.i.length > 0]).toEqual([n, true, true, true]); };
	bien('barrio', barrio()); bien('miCasa', miCasa()); for (const m of MUEBLES) bien(m.id, mueble(m.id));
	for (const h of PEINADOS) bien(h.id, persona({ ...ASPECTO, pelo: h.id })); for (const q of PRENDAS) bien(q.id, persona({ ...ASPECTO, puesto: { ...ASPECTO.puesto, [q.parte]: poner(q.id) } }));
	for (const t of Object.values(TIENDAS)) for (const o of t.objetos) expect(MUEBLE.has(o.id)).toBe(true);
});

describe('peinados', () => {
	for (const h of PEINADOS) for (const tapado of [false, true]) test(`${h.nombre}${tapado ? ' con sombrero' : ''} deja libres la cara y la barbilla`, () => {
		const f = new Forma(); peinado(f, h.id, tapado, false); const mal: number[][] = [];
		for (let k = 0; k < f.v.length; k += 16) { const [x, y, z] = f.v.slice(k, k + 3); if (z > 0.05 && Math.abs(x) < 0.19 && y < 0.24) mal.push([x, y, z]); }
		expect(mal).toEqual([]); expect(f.v.length / 16).toBeLessThan(6000);
	});
});
