import '../src/motor/prendasMas';
import { describe, expect, test } from 'bun:test';
import { Forma } from '../src/motor/forma';
import { peinado } from '../src/motor/pelo';
import { acomodar, aplicar, cabe, CASA, casaInicial, cuartoDe, fotoColgada, leerCasa, nuevoObjeto, paraVisita, techado, TIPOS, TOPE_FOTOS, VIVIENDAS, type Casa } from '../src/nucleo/casa';
import { COLECCIONES, MUEBLE, MUEBLES, VENTA } from '../src/nucleo/muebles';
import { abierto, acercarse, apuntar, corazones, CORAZONES, hacia, piezasDe } from '../src/nucleo/amistad';
import { interior } from '../src/motor/interior';
import { botarFoto, codigoNuevo, comprarCasa, comprarMueble, comprarRopa, desempacar, empacar, enmarcar, leerPartida, mudarse, nombreLimpio, nuevaPartida, tieneRopa, valeUsado, vender } from '../src/nucleo/partida';
import { alAzar, ASPECTO, leerAspecto, llevaDe, PEINADOS, poner, PRENDA, PRENDAS } from '../src/nucleo/ropa';
import { avance, ENCARGOS, siguiente, VECINO, VECINOS } from '../src/nucleo/vecinos';
import { juzgar, TEMAS, temaDe } from '../src/nucleo/pasarela';
import { TIENDAS } from '../src/nucleo/tiendas';
import { camino } from '../src/juego/caminos';
import { huellaDe, Juntador, trozos } from '../src/juego/red';
import { barrio, CAJAS, miCasa } from '../src/motor/barrio';
import { mueble } from '../src/motor/muebles';
import '../src/motor/mundo';
import { centro, torre } from '../src/motor/centro';
import * as piezas from '../src/motor/oficios2';
import { entero } from '../src/motor/vehiculos';
import { BARRIOS } from '../src/juego/barrios';
import { comprarVehiculo } from '../src/nucleo/partida';
import { leerGaraje, VEHICULOS } from '../src/nucleo/vehiculos';
import { PLATOS } from '../src/nucleo/oficios/cafe';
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
test('sorpresa solo usa ropa que se tiene', () => { for (let k = 0; k < 200; k++) { const a = alAzar(Math.random, (id) => !!PRENDA.get(id)?.gratis); for (const q of Object.values(a.puesto)) if (q) expect(PRENDA.get(q.id)!.gratis).toBe(true); } });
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
	bien('barrio', barrio()); for (const t of TIPOS) { bien(t, miCasa(t)); for (const p of interior(VIVIENDAS[t].sitio)) bien(`${t} por dentro`, p.forma); } for (const m of MUEBLES) bien(m.id, mueble(m.id));
	for (const h of PEINADOS) bien(h.id, persona({ ...ASPECTO, pelo: h.id })); for (const q of PRENDAS) bien(q.id, persona({ ...ASPECTO, puesto: { ...ASPECTO.puesto, [q.parte]: poner(q.id) } }));
	bien('centro', centro()); bien('torre', torre()); for (const v of VEHICULOS) bien(v.id, entero(v.id)); for (const q of PLATOS) { bien(q.id, piezas.plato(q.id)); bien(`máquina de ${q.id}`, piezas.maquina(q.id)); } for (const [n, f] of Object.entries({ bandeja: piezas.bandeja(), humo: piezas.humo(), vecindario: piezas.vecindario(), casa: piezas.casita(0), casa2: piezas.casita(1), carrito: piezas.carrito(), paquete: piezas.paquete(), rombo: piezas.rombo(), flecha: piezas.flecha() })) bien(n, f);
	for (const t of Object.values(TIENDAS)) for (const o of t.objetos) expect(MUEBLE.has(o.id)).toBe(true);
});

describe('viviendas', () => {
	for (const t of TIPOS) test(`${VIVIENDAS[t].nombre}: todo cabe adentro, y al aire libre no se cuelga nada`, () => {
		const c = casaInicial('yo', t), s = VIVIENDAS[t].sitio; expect(c.cuartos.length).toBe(VIVIENDAS[t].cuartos.length); expect(cuartoDe(s.x1 - 0.1, s)).toBe(c.cuartos.length - 1);
		for (const o of c.objetos) expect([o.id, cabe(o, c)]).toEqual([o.id, true]);
		for (const m of MUEBLES.filter((q) => !q.fijo)) for (const [x, z] of [[-90, -90], [90, 90], [s.x1, 0], [s.x1 - 1, s.z0], [0, 0]]) { const o = acomodar(nuevoObjeto(c, m.id), x, z, 1.2, c); expect(o.x >= s.x0 && o.x <= (m.va === 'pared' ? techado(s) : s.x1) && o.z >= s.z0 && o.z <= s.z1).toBe(true); }
		expect(leerCasa(copia(c), 'yo')).toEqual(copia(c));
	});
	test('mudarse deja cada casa como estaba y se lleva las cajas', () => {
		const q = p(); q.dinero = 2000; const antes = copia(q.casa.objetos), cajas = q.casa.almacen.map((o) => o.id); expect(comprarCasa(q, 'altos')).toBe(false); expect(comprarCasa(q, 'patio')).toBe(true); expect(q.dinero).toBe(200);
		expect(q.casa.tipo).toBe('patio'); expect(q.casa.almacen.map((o) => o.id)).toEqual(cajas); expect(new Set([...q.casa.objetos, ...q.casa.almacen].map((o) => o.n)).size).toBe(q.casa.objetos.length + cajas.length);
		const r = leerPartida(copia(q), 'yo'); expect(r.otras.length).toBe(1); expect(r.casa).toEqual(copia(q.casa)); expect(mudarse(r, 'mar')).toBe(true); expect(r.casa.objetos).toEqual(antes); expect(r.casa.almacen.map((o) => o.id)).toEqual(cajas); expect(comprarCasa(r, 'patio')).toBe(false); expect(mudarse(r, 'altos')).toBe(false);
	});
	test('una partida de antes de las viviendas abre igual, con la amistad que ya se ganó', () => { const q = copia(p()) as unknown as Record<string, unknown>; for (const k of ['otras', 'amistad', 'saludo', 'tuvo', 'trofeos']) delete q[k]; delete (q.casa as Record<string, unknown>).tipo; q.hechos = ['azul', 'flores', 'riega']; const r = leerPartida(q, 'yo'); expect(r.casa.tipo).toBe('mar'); expect(r.casa.objetos.length).toBe(p().casa.objetos.length); expect(r.amistad.abril).toBe(20); expect(r.amistad.nube).toBe(10); });
});
describe('amistad y colecciones', () => {
	test('hay una colección de ocho por vecino, y cada corazón abre algo', () => { expect(COLECCIONES.map((c) => c.de).sort()).toEqual(VECINOS.map((v) => v.id).sort()); for (const c of COLECCIONES) { expect(piezasDe(c.id).length).toBe(8); for (const k of [1, 2, 3]) expect(piezasDe(c.id).some((m) => m.pide === k)).toBe(true); } });
	test('los corazones salen en su momento y nunca se pierden', () => { const q = p(); expect(acercarse(q, 'nube', 19)).toBe(0); expect(acercarse(q, 'nube', 1)).toBe(1); expect(acercarse(q, 'nube', 2)).toBe(0); expect(corazones(CORAZONES[2])).toBe(3); for (let k = 0; k < 130; k++) { expect(hacia(k) >= 0 && hacia(k) <= 1).toBe(true); expect(corazones(k + 1) >= corazones(k)).toBe(true); } });
	test('lo de colección no se compra sin amistad, y lo básico siempre', () => { const q = p(); q.dinero = 9999; expect(comprarMueble(q, 'faro')).toBe(false); q.amistad.chelo = 100; expect(comprarMueble(q, 'faro')).toBe(true); expect(comprarMueble(q, 'trofeo')).toBe(false); for (const m of VENTA) if (!m.col) expect(abierto(p(), m)).toBe(true); });
	test('completar una colección da un solo trofeo, que no se vende', () => { const q = p(); let n = 0; for (const m of [...piezasDe('dulce'), ...piezasDe('dulce')]) if (apuntar(q, m)) n++; expect(n).toBe(1); const t = q.casa.almacen.filter((o) => o.id === 'trofeo'); expect(t.length).toBe(1); expect(vender(q, t[0].n)).toBe(false); });
});
describe('peinados', () => {
	for (const h of PEINADOS) for (const tapado of [false, true]) test(`${h.nombre}${tapado ? ' con sombrero' : ''} deja libres la cara y la barbilla`, () => {
		const f = new Forma(); peinado(f, h.id, tapado, false); const mal: number[][] = [];
		for (let k = 0; k < f.v.length; k += 16) { const [x, y, z] = f.v.slice(k, k + 3); if (z > 0.05 && Math.abs(x) < 0.19 && y < 0.24) mal.push([x, y, z]); }
		expect(mal).toEqual([]); expect(f.v.length / 16).toBeLessThan(6000);
	});
});

describe('ropa a lo grande', () => {
	test('hay 149 prendas, 32 peinados y 252 muebles, y todo se puede ganar', () => { expect(PRENDAS.length).toBe(149); expect(PEINADOS.length).toBe(32); expect(MUEBLES.filter((m) => !m.fijo).length).toBe(252); expect(new Set(PRENDAS.map((q) => q.id)).size).toBe(PRENDAS.length); for (const q of PRENDAS) expect(q.gratis ? q.precio === 0 : q.precio > 0).toBe(true); });
	test('los dos tintes reparten el pelo y no lo dejan de un solo color', () => {
		for (const h of PEINADOS) for (const m of ['puntas', 'mechas', 'mitades'] as const) for (const cabeza of [undefined, poner('gorra')]) {
			const v = persona({ ...ASPECTO, pelo: h.id, modo: m, puesto: { ...ASPECTO.puesto, ...(cabeza ? { cabeza } : {}) } }).v; let a = 0, b = 0; for (let i = 9; i < v.length; i += 16) { if (v[i] === 2) a++; if (v[i] === 15) b++; }
			expect([h.id, m, a > 20, b > 20]).toEqual([h.id, m, true, true]);
		}
	});
	test('debajo de un abrigo largo ninguna falda se sale', () => {
		// En cada altura, lo más ancho de la falda queda por dentro de la tela del abrigo.
		const mal: string[] = [];
		for (const ar of ['abrigoL', 'kimono']) for (const ab of ['falda', 'faldaL', 'tul', 'recta']) {
			const f = persona({ ...ASPECTO, puesto: { arriba: poner(ar), abajo: poner(ab), zapatos: poner('tenis') } }), v = f.v;
			const r = (t: number[], y: number) => { let m = 0; for (let k = 0; k < f.i.length; k++) { const p = f.i[k] * 16, q = f.i[k % 3 === 2 ? k - 2 : k + 1] * 16; if (v[p + 10] !== 0 || !t.includes(v[p + 9]) || (v[p + 1] - y) * (v[q + 1] - y) > 0) continue; const u = v[q + 1] === v[p + 1] ? 0 : (y - v[p + 1]) / (v[q + 1] - v[p + 1]), en = (e: number) => v[p + e] + (v[q + e] - v[p + e]) * u; m = Math.max(m, Math.hypot(en(0), en(2) / 0.9)); } return m; };
			for (const y of [0.05, 0.02, -0.02, -0.05, -0.08]) { const [d, a] = [r([5, 6], y), r([3, 4], y)]; if (d > a) mal.push(`${ar}+${ab} a ${y}: ${d.toFixed(3)} > ${a.toFixed(3)}`); }
		}
		expect(mal).toEqual([]);
	});
	test('lo de la peluquería se compra una vez', () => { const p = nuevaPartida('a'); p.dinero = 200; expect(tieneRopa(p, 'pelo:largo')).toBe(true); expect(tieneRopa(p, 'pelo:ondas')).toBe(false); expect(comprarRopa(p, 'pelo:ondas')).toBe(true); expect(p.dinero).toBe(80); expect(comprarRopa(p, 'pelo:ondas')).toBe(false); const q = leerPartida(JSON.parse(JSON.stringify(p)), 'b'); expect(tieneRopa(q, 'pelo:ondas')).toBe(true); expect(llevaDe({ ...ASPECTO, pelo: 'ondas', modo: 'mechas', labios: 1 }).filter((i) => !tieneRopa(q, i))).toEqual(['modo:mechas', 'estuche']); });
	test('un aspecto de antes se lee sin perder nada', () => { const { tinte2, modo, labios, sombra, carita, ...viejo } = ASPECTO; void [tinte2, modo, labios, sombra, carita]; expect(leerAspecto(viejo)).toEqual(ASPECTO); expect(leerAspecto({ ...ASPECTO, modo: 'x', carita: 7, labios: -3 })).toEqual(ASPECTO); });
});
describe('fotos', () => {
	const U = `data:image/jpeg;base64,${'A'.repeat(200)}`;
	test('una foto se enmarca, se cuelga, se muda contigo y se bota', () => {
		const p = nuevaPartida('a'); p.dinero = 9999; expect(enmarcar(p, 'fotoM', 'abc123', U)).toBe(true); expect(enmarcar(p, 'sofa', 'abc124', U)).toBe(false);
		const o = p.casa.almacen[0]; expect(o.f).toBe('abc123'); expect(aplicar(p.casa, { t: 'pon', o: acomodar(o, -3.8, -3.5, 1.45, p.casa) })).toBeTruthy();
		expect(paraVisita(p.casa).fotos).toEqual({}); expect(fotoColgada(p.casa, 'abc123')).toBe(U); const q = leerPartida(JSON.parse(JSON.stringify(p)), 'b'); expect(q.casa).toEqual(p.casa);
		enmarcar(q, 'fotoP', 'def456', U); expect(fotoColgada(q.casa, 'def456')).toBeUndefined(); expect(comprarCasa(q, 'patio')).toBe(true); expect(q.casa.fotos).toEqual({ def456: U }); expect(q.otras[0].fotos).toEqual({ abc123: U });
		expect(botarFoto(q, q.casa.almacen.find((e) => e.f)!.n)).toBe(true); expect(q.casa.fotos).toEqual({});
	});
	test('caben doce por casa y lo que no es foto no entra', () => { const p = nuevaPartida('a'); for (let k = 0; k < TOPE_FOTOS; k++) expect(enmarcar(p, 'fotoP', `foto${k}`, U)).toBe(true); expect(enmarcar(p, 'fotoP', 'otra', U)).toBe(false); const c = JSON.parse(JSON.stringify(p.casa)); c.fotos.foto0 = 'javascript:alert(1)'; c.fotos.foto1 = 'data:text/html;base64,AAAA'; expect(Object.keys(leerCasa(c, 'a').fotos!).length).toBe(TOPE_FOTOS - 2); });
});
describe('pasarela', () => {
	test('los doce temas salen sin repetirse y cada uno se puede cumplir entero', () => {
		expect(new Set(Array.from({ length: 12 }, (_, d) => temaDe(d).id)).size).toBe(12); let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
		for (const t of TEMAS) { let bien = 0; for (let k = 0; k < 60000 && bien < 3; k++) bien = Math.max(bien, juzgar(t, alAzar(r, () => true)).filter(Boolean).length); expect([t.id, bien]).toEqual([t.id, 3]); }
	});
	test('con la ropa del principio siempre se saca algo', () => { let s = 5; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (const t of TEMAS) { let bien = 0; for (let k = 0; k < 20000 && bien < 1; k++) bien = Math.max(bien, juzgar(t, alAzar(r, (id) => !!PRENDA.get(id)?.gratis)).filter(Boolean).length); expect([t.id, bien > 0]).toEqual([t.id, true]); } });
});
describe('el centro y los vehículos', () => {
	for (const [id, b] of Object.entries(BARRIOS)) test(`${b.nombre}: se llega a cada puerta, a cada vecino y al otro barrio sin quedarse trabado`, () => {
		const L = b.limite, r = 0.2, libre = (x: number, z: number) => x > L.x0 && x < L.x1 && z > L.z0 && z < L.z1 && !b.cajas.some(([a, c, d, e]) => x > a - r && x < d + r && z > c - r && z < e + r) && !b.redondos.some(([a, c, q]) => Math.hypot(x - a, z - c) < q + r);
		const [x0, z0] = b.pasos[0].llega; expect(id in BARRIOS).toBe(true); expect(libre(x0, z0)).toBe(true);
		const cerca = (x: number, z: number, a: number) => { for (let k = 0; k < 24; k++) for (const d of [0, a * 0.5, a]) { const X = x + Math.cos((k / 24) * 6.283) * d, Z = z + Math.sin((k / 24) * 6.283) * d; if (libre(X, Z) && camino(x0, z0, X, Z, libre)?.length) return true; } return false; };
		for (const q of b.puertas) expect([q.texto, cerca(q.x, q.z, 0.9)]).toEqual([q.texto, true]); for (const q of b.pasos) expect([q.texto, cerca(q.x, q.z, q.r)]).toEqual([q.texto, true]); for (const v of VECINOS) if (v.lugar === id) expect([v.nombre, cerca(v.x, v.z, 1.1)]).toEqual([v.nombre, true]);
	});
	test('un vehículo se compra una vez, se guarda y uno inventado no entra', () => { const q = p(); q.dinero = 800; expect(comprarVehiculo(q, 'moto')).toBe(false); expect(comprarVehiculo(q, 'bici')).toBe(true); expect(comprarVehiculo(q, 'bici')).toBe(false); expect(q.dinero).toBe(50); expect(leerPartida(copia(q), 'yo').garaje).toEqual(copia(q).garaje); expect(leerGaraje({ cohete: { a: 1, b: 2 }, moto: { a: -5, b: 'x' } })).toEqual({ moto: { a: 0, b: VEHICULOS[2].b } }); for (let k = 1; k < VEHICULOS.length; k++) expect(VEHICULOS[k].precio > VEHICULOS[k - 1].precio).toBe(true); const t = VEHICULOS.filter((v) => !v.de); for (let k = 1; k < t.length; k++) expect(t[k].v).toBeGreaterThan(t[k - 1].v); });
	test('una partida de la 0.4 abre igual, sin garaje', () => { const q = copia(p()) as unknown as Record<string, unknown>; delete q.garaje; delete q.monta; q.trabajos = { raspados: { veces: 3, estrellas: 7, mejor: 0.9, dia: 1 } }; const r = leerPartida(q, 'yo'); expect(r.garaje).toEqual({}); expect(r.monta).toBe(''); expect(r.trabajos.raspados.estrellas).toBe(7); expect(r.trabajos.reparto.veces).toBe(0); });
	test('en el apartamento nada tapa el ventanal', () => { const c = casaInicial('yo', 'apto'), s = VIVIENDAS.apto.sitio; expect(s.ventanal).toBeDefined(); for (const o of c.objetos) if (MUEBLE.get(o.id)!.va === 'pared' && o.g === 0) expect(o.x < s.ventanal![0] || o.x > s.ventanal![1]).toBe(true); });
});
