import { describe, expect, test } from 'bun:test';
import { AGUA, alDia, BICHOS, caben, CAMAS, camasDe, cosechar, darComida, entregar, granjaNueva, leerGranja, lista, MEJORAS, mejorar, MS_HORA, PLANTAS, porRecoger, PRODUCTO, PRODUCTOS, recoger, regar, sacarMiel, seSiembra, sembrar, tantos, tiene, traerBicho, vender, viven } from '../src/nucleo/granja';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { VECINO } from '../src/nucleo/vecinos';
const G = ['maruja', 'fito', 'abril', 'chelo', 'nube'], nueva = (dinero = 500) => { const p = { granja: granjaNueva(), dinero }; alDia(p.granja, 9, 0, true, G); return p; };
describe('la granja', () => {
	test('se siembra, crece y se cosecha', () => {
		const p = nueva(), g = p.granja; expect(sembrar(p, 0, 'tomate', true)).toBe(true); expect(p.dinero).toBe(494); expect(sembrar(p, 0, 'tomate', true)).toBe(false); expect(sembrar(p, 6, 'tomate', true)).toBe(false); expect(sembrar(p, 1, 'sandia', true)).toBe(false); expect(cosechar(g, 0)).toBeNull();
		alDia(g, 14.9, 0, true, G); expect(lista(g.camas[0])).toBe(false); alDia(g, 15, 0, true, G); expect(lista(g.camas[0])).toBe(true); alDia(g, 900, 0, true, G); expect(cosechar(g, 0)).toEqual(['tomate', 4]); expect(g.camas[0]).toBeNull(); expect(g.cesta.tomate).toBe(4); expect(vender(p, 'tomate', 99)).toBe(24); expect(g.cesta.tomate).toBeUndefined(); expect(p.dinero).toBe(518);
	});
	test('regada crece el doble, y sin agua nunca se pierde', () => {
		const p = nueva(), g = p.granja; sembrar(p, 0, 'tomate', true); sembrar(p, 1, 'tomate', true); expect(regar(g, 0)).toEqual([0]); expect(regar(g, 0)).toEqual([]); alDia(g, 12, 0, true, G); expect(lista(g.camas[0])).toBe(true); expect(lista(g.camas[1])).toBe(false); expect(g.camas[0]!.r).toBe(AGUA - 3);
		mejorar(p, 'regadera'); expect(p.granja.m.regadera).toBe(1); sembrar(p, 2, 'lechuga', true); expect(regar(g, 1).sort()).toEqual([1, 2]);
	});
	test('también crece con el juego cerrado, por el reloj; atrasarlo no rompe nada', () => {
		const p = nueva(), g = p.granja; g.ms = 1e12; sembrar(p, 0, 'lechuga', true); alDia(g, 9, 1e12 + 3 * MS_HORA, true, G); expect(lista(g.camas[0])).toBe(true); cosechar(g, 0); sembrar(p, 0, 'lechuga', true); alDia(g, 9, 1e12, true, G); expect(g.camas[0]!.c).toBe(0); alDia(g, 2, 1e12, true, G); expect(g.camas[0]!.c).toBe(0);
	});
	test('la lluvia riega, y el riego solo no se acaba', () => {
		const p = nueva(9000), g = p.granja; sembrar(p, 0, 'maiz', true); alDia(g, 9, 0, true, G, true); expect(g.camas[0]!.r).toBe(AGUA); mejorar(p, 'riego'); sembrar(p, 1, 'maiz', true); alDia(g, 13, 0, true, G); expect(lista(g.camas[1])).toBe(true); expect(g.camas[1]!.r).toBe(AGUA);
	});
	test('los animales caben según su casa, dan lo suyo y comer los apura', () => {
		const p = nueva(9000), g = p.granja; expect(traerBicho(p, 'gallina', true)!.nombre).toBe('Clara'); expect(traerBicho(p, 'pato', true)).toBeNull(); expect(traerBicho(p, 'gallina', true)!.nombre).toBe('Yema'); expect(traerBicho(p, 'gallina', true)).toBeNull(); expect(traerBicho(p, 'oveja', true)).toBeNull();
		alDia(g, 12, 0, true, G); expect(g.seres.map(tiene)).toEqual([1, 1]); expect(recoger(g, 1)).toEqual(['huevo', 1]); expect(recoger(g, 1)).toBeNull(); expect(darComida(p)).toBe('compra'); expect(darComida(p)).toBeNull(); alDia(g, 15, 0, true, G); expect(tiene(g.seres[0])).toBe(1); alDia(g, 90, 0, true, G); expect(tiene(g.seres[0])).toBe(2);
		g.cesta.lechuga = 1; expect(darComida(p)).toBe('lechuga'); expect(g.cesta.lechuga).toBeUndefined(); mejorar(p, 'gallinero'); expect(traerBicho(p, 'pato', true)!.id).toBe('pato'); mejorar(p, 'corral'); traerBicho(p, 'oveja', true); expect(viven(g, 'corral').length).toBe(1); expect(caben(g, 'corral')).toBe(2);
	});
	test('las flores apuran la miel', () => { const a = nueva(9000), b = nueva(9000); for (const p of [a, b]) mejorar(p, 'colmena'); for (let k = 0; k < 4; k++) sembrar(b, k, 'girasol', true); for (const p of [a, b]) alDia(p.granja, 9 + 6, 0, true, G); expect(sacarMiel(a.granja)).toBe(0); expect(sacarMiel(b.granja)).toBe(1); expect(b.granja.cesta.miel).toBe(1); });
	test('los pedidos siempre se pueden cumplir y pagan más que el puesto', () => {
		for (const completa of [true, false]) { const p = nueva(9000), g = p.granja; g.pedidos = []; if (completa) while (mejorar(p, 'tierra')); traerBicho(p, 'gallina', completa); for (let h = 10; h < 600; h += 4) { alDia(g, h, 0, completa, G); g.pedidos.forEach((q, k) => { if (q.falta) return; expect(G).toContain(q.de); for (const [id, n] of q.pide) { const t = PLANTAS.find((e) => e.id === id); expect(t ? seSiembra(g, t, completa) : id === 'huevo').toBe(true); g.cesta[id] = (g.cesta[id] ?? 0) + n; } const vale = q.pide.reduce((t, [id, n]) => t + n * PRODUCTO.get(id)!.vale, 0); expect(q.paga).toBeGreaterThan(vale * 1.5); const d = p.dinero; expect(entregar(p, k)).toEqual(q); expect(p.dinero).toBe(d + q.paga); expect(entregar(p, k)).toBeNull(); }); } expect(g.np).toBeGreaterThan(300); }
	});
	test('sembrar siempre deja ganancia, y lo que tarda más deja más', () => { for (const q of PLANTAS) expect(q.da * q.vale - q.semilla).toBeGreaterThan(q.horas * 2); for (const f of [true, undefined]) { const l = PLANTAS.filter((q) => q.flor === f).sort((a, b) => a.horas - b.horas); for (let k = 1; k < l.length; k++) expect(l[k].da * l[k].vale - l[k].semilla).toBeGreaterThanOrEqual(l[k - 1].da * l[k - 1].vale - l[k - 1].semilla); } expect(tantos('tomate', 1)).toBe('1 tomate'); expect(tantos('tomate', 3)).toBe('3 tomates'); });
	test('en la demo hay tres cultivos, una flor y gallinas', () => { const g = granjaNueva(); expect(PLANTAS.filter((q) => seSiembra(g, q, false)).map((q) => q.id)).toEqual(['lechuga', 'zanahoria', 'tomate', 'girasol']); expect(BICHOS.filter((b) => b.demo).map((b) => b.id)).toEqual(['gallina']); expect(camasDe(g)).toBe(6); });
	test('se guarda, y lo dañado no rompe la partida', () => {
		const p = nuevaPartida('abcdefgh'); p.dinero = 20000; alDia(p.granja, 9, 5, true, G); for (const m of MEJORAS) while (mejorar(p, m.id)); expect(camasDe(p.granja)).toBe(CAMAS); sembrar(p, 23, 'rosa', true); traerBicho(p, 'vaca', true); p.granja.cesta.miel = 3; expect(leerPartida(JSON.parse(JSON.stringify(p)), 'x').granja).toEqual(p.granja);
		for (const m of [undefined, null, 5, 'x', { camas: 3, cesta: [], seres: [null, { id: 'dragon' }], m: null, pedidos: [null, { de: 'nadie', pide: [['x', 1]] }] }]) expect(leerGranja(m, (id) => VECINO.has(id))).toEqual(granjaNueva()); expect(porRecoger(p.granja)).toBe(0);
	});
});
test('todo lo de la granja está en inglés, también las palabras sueltas', async () => { const en = await Bun.file('src/idiomas/en.json').json(); for (const t of [...PRODUCTOS.flatMap((q) => [q.nombre, q.varios]), ...BICHOS.map((b) => b.nombre), ...MEJORAS.map((m) => m.nombre)]) expect(en[t] ?? `falta ${t}`).not.toStartWith('falta'); });
