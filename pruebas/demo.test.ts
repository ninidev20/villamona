import { describe, expect, test } from 'bun:test';
import { huellaDeLlave, llaveDe } from '../src/juego/completa';
import { BARRIOS } from '../src/juego/barrios';
import { DEMO, encargoEnDemo, encargosEnDemo, muebleEnDemo, ropaEnDemo } from '../src/nucleo/demo';
import { HISTORIAS } from '../src/nucleo/historias';
import { VENTA } from '../src/nucleo/muebles';
import { PEINADOS, PRENDA, PRENDAS } from '../src/nucleo/ropa';
import { ENCARGOS, VECINO, type Pide } from '../src/nucleo/vecinos';
describe('la demo', () => {
	test('trae lo que promete el roadmap', () => {
		expect(PRENDAS.filter((q) => ropaEnDemo(q.id)).length).toBe(35); expect(PEINADOS.filter((q) => ropaEnDemo(`pelo:${q.id}`)).length).toBe(12); expect(PRENDAS.filter((q) => q.gratis).every((q) => ropaEnDemo(q.id))).toBe(true);
		expect(VENTA.filter((m) => muebleEnDemo(m) && !m.col).length).toBe(55); expect(VENTA.filter((m) => muebleEnDemo(m) && m.col).every((m) => m.col === 'mar')).toBe(true); expect(ENCARGOS.filter(encargoEnDemo).length).toBe(17);
		expect(ropaEnDemo('estuche')).toBe(false); expect(ropaEnDemo('modo:puntas')).toBe(false);
	});
	test('cada vecino de la calle tiene encargos y un primer capítulo, y todo se puede cumplir sin salir de la demo', () => {
		const cumple = (p: Pide): boolean => p.t === 'lleva' ? DEMO.vecinos.includes(p.a) : p.t === 've' ? p.l === 'calle' : p.t === 'gana' ? DEMO.trabajos.includes(p.o) : p.t === 'fotos' || p.t === 'monta' || p.t === 'mascota' || p.t === 'islita' ? false : p.t === 'clase' ? VENTA.filter((m) => muebleEnDemo(m) && m.clase === p.c).length > 0 : true;
		for (const id of DEMO.vecinos) { expect(VECINO.has(id)).toBe(true); expect(encargosEnDemo(id).length).toBeGreaterThan(1); expect(HISTORIAS.filter((h) => h.de === id && encargoEnDemo(h)).length).toBe(DEMO.capitulos); }
		const mal = [...ENCARGOS, ...HISTORIAS].filter((e) => encargoEnDemo(e) && !cumple(e.pide)).map((e) => e.id); expect(mal).toEqual([]);
		expect(PRENDA.size).toBe(PRENDAS.length); expect(BARRIOS.calle.pasos.length).toBeGreaterThan(0);
	});
	test('la llave se lee del enlace y otra cualquiera no abre', async () => {
		expect(llaveDe('#llave-abcdefghjkmnpqrstuvwxyz2')).toBe('abcdefghjkmnpqrstuvwxyz2'); expect(llaveDe('#llave-corta')).toBe(''); expect(llaveDe('#casa-abcdefgh')).toBe('');
		const h = await huellaDeLlave('no-es-la-llave'), fuente = await Bun.file('src/juego/completa.ts').text(); expect(h).toHaveLength(64); expect(fuente.includes(h)).toBe(false);
	});
});
