import { describe, expect, test } from 'bun:test';
import { loTiene } from '../src/juego/completa';
import { leerQuien, leerVenta } from '../src/juego/cuenta';
import { BARRIOS } from '../src/juego/barrios';
import { DEMO, encargoEnDemo, encargosEnDemo, muebleEnDemo, ropaEnDemo } from '../src/nucleo/demo';
import { HISTORIAS } from '../src/nucleo/historias';
import '../src/nucleo/cuentos';
import { VENTA } from '../src/nucleo/muebles';
import { PEINADOS, PRENDA, PRENDAS } from '../src/nucleo/ropa';
import { ENCARGOS, VECINO, type Pide } from '../src/nucleo/vecinos';
describe('la demo', () => {
	test('trae lo que promete el roadmap', () => {
		expect(PRENDAS.filter((q) => ropaEnDemo(q.id)).length).toBe(57); expect(PEINADOS.filter((q) => ropaEnDemo(`pelo:${q.id}`)).length).toBe(12); expect(PRENDAS.filter((q) => q.gratis).every((q) => ropaEnDemo(q.id))).toBe(true);
		expect(VENTA.filter((m) => muebleEnDemo(m) && !m.col).length).toBe(88); expect(VENTA.filter((m) => muebleEnDemo(m) && m.col).every((m) => m.col === 'mar')).toBe(true); expect(ENCARGOS.filter(encargoEnDemo).length).toBe(17);
		expect(ropaEnDemo('estuche')).toBe(false); expect(ropaEnDemo('modo:puntas')).toBe(false);
	});
	test('cada vecino de la calle tiene encargos y un primer capítulo, y todo se puede cumplir sin salir de la demo', () => {
		const cumple = (p: Pide): boolean => p.t === 'lleva' ? DEMO.vecinos.includes(p.a) : p.t === 've' ? p.l === 'calle' : p.t === 'gana' ? DEMO.trabajos.includes(p.o) : p.t === 'fotos' || p.t === 'monta' || p.t === 'mascota' || p.t === 'islita' ? false : p.t === 'clase' ? VENTA.filter((m) => muebleEnDemo(m) && m.clase === p.c).length > 0 : true;
		for (const id of DEMO.vecinos) { expect(VECINO.has(id)).toBe(true); expect(encargosEnDemo(id).length).toBeGreaterThan(1); expect(HISTORIAS.filter((h) => h.de === id && encargoEnDemo(h)).length).toBe(DEMO.capitulos); }
		const mal = [...ENCARGOS, ...HISTORIAS].filter((e) => encargoEnDemo(e) && !cumple(e.pide)).map((e) => e.id); expect(mal).toEqual([]);
		expect(PRENDA.size).toBe(PRENDAS.length); expect(BARRIOS.calle.pasos.length).toBeGreaterThan(0);
	});
	test('la cuenta dice quién lo tiene, y lo que no se entiende no cambia nada', async () => {
		const dice = async (r: unknown) => loTiene(await leerQuien(r)); expect(await dice({ cuenta: { juegos: ['zadkira', 'villamona'] } })).toBe(true); for (const c of [{ juegos: ['zadkira'] }, null, {}]) expect(await dice({ cuenta: c })).toBe(false);
		for (const q of [null, undefined, 'x', { error: 'x' }, 3]) expect(await dice(q)).toBe(null);
		// En el aparato no queda el correo, solo un código que distingue cuentas.
		const q = (await leerQuien({ cuenta: { correo: 'Ana@Ejemplo.com', nombre: 'Ana', juegos: [] } }))!; expect(q.de).toMatch(/^[0-9a-f]{12}$/); expect(q.de).toBe((await leerQuien({ cuenta: { correo: 'ana@ejemplo.com' } }))!.de);
	});
	test('solo se puede comprar cuando la cuenta lo pone a la venta', () => {
		const con = (v: unknown) => leerVenta({ cuenta: null, ventas: { noctara: { precio: '4.99 USD', pronto: false }, villamona: v } });
		expect(con({ precio: '4.99 USD', cobra: 'Tebex', pronto: false })).toBe('4.99 USD');
		for (const v of [undefined, null, {}, { precio: '4.99 USD' }, { precio: '4.99 USD', pronto: true }, { precio: '', pronto: false }, { precio: 5, pronto: false }]) expect(con(v)).toBe(null);
		for (const r of [undefined, null, 'x', 3, {}, { ventas: null }]) expect(leerVenta(r)).toBe(null);
	});
});
