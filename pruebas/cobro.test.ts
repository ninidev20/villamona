import { expect, test } from 'bun:test';
import { OFICIOS, pagaAlSalir, pagaDe, PROPINA } from '../src/nucleo/oficios/comun';
import { cobrarTurno, comprarRopa, leerPartida, nuevaPartida, tieneRopa } from '../src/nucleo/partida';
import { ASPECTO, conLoSuyo, llevaDe, poner, PRENDAS, sinEso, type Aspecto } from '../src/nucleo/ropa';

test('salir a la mitad paga lo hecho, nunca más que quedarse, y sin hacer nada no paga', () => {
	for (const n of [1, 2, 3, 4, 5]) { expect(pagaAlSalir(0, n, true)).toBe(0); for (let q = 0; q <= 1; q += 0.01) { expect(pagaAlSalir(q, n, false)).toBeLessThanOrEqual(pagaDe(q, n, false)); expect(pagaAlSalir(q, n, true) - pagaAlSalir(q, n, false)).toBe(q >= 0.3 ? PROPINA : 0); }
		// Ir y venir: diez salidas con un décimo cada una no ganan más que un turno completo.
		for (const k of [2, 3, 4, 5, 10, 20]) expect(k * pagaAlSalir(1 / k, n, false)).toBeLessThanOrEqual(pagaDe(1, n, false)); }
	expect(pagaAlSalir(0.4, 1, false)).toBe(25);
});
test('los ocho trabajos cobran igual: plata, estrellas y la propina una vez al día', () => {
	for (const o of OFICIOS) { const p = nuevaPartida('abcdefgh'), d = p.dinero; p.dia = 3;
		expect(cobrarTurno(p, o.id, 0, 1, true, false)).toEqual({ paga: 0, estrellas: 0, record: false, subio: false }); expect([p.dinero, p.trabajos[o.id].veces, p.trabajos[o.id].dia]).toEqual([d, 0, -1]);
		expect(cobrarTurno(p, o.id, 0.2, 1, true, false).paga).toBe(10); expect(p.trabajos[o.id].dia).toBe(-1);
		const r = cobrarTurno(p, o.id, 0.4, 1, true, false); expect([r.paga, r.estrellas]).toEqual([25 + PROPINA, 1]); expect(p.trabajos[o.id].dia).toBe(3); expect(p.dinero).toBe(d + 10 + 25 + PROPINA); }
});
test('un turno cortado se guarda, y lo dañado o inflado se descarta', () => {
	const p = nuevaPartida('abcdefgh'); p.turno = { o: 'pesca', q: 0.5, nivel: 1, estreno: true }; expect(leerPartida(JSON.parse(JSON.stringify(p)), 'x').turno).toEqual(p.turno);
	for (const t of [null, 3, {}, { o: 'nada', q: 0.5 }, { o: 'pesca', q: 7 }, { o: 'pesca', q: -1 }]) expect(leerPartida({ ...p, turno: t }, 'x').turno).toBeNull();
	expect(leerPartida({ ...p, turno: { o: 'pesca', q: 0.5, nivel: 5, estreno: true } }, 'x').turno!.nivel).toBe(1);
	p.trabajos.pesca.dia = p.dia; expect(leerPartida(p, 'x').turno!.estreno).toBe(false);
});
test('en la tienda se compra una sola cosa, y lo demás vuelve a su sitio', () => {
	const p = nuevaPartida('abcdefgh'), antes = structuredClone(ASPECTO), prueba: Aspecto = { ...structuredClone(ASPECTO), puesto: { ...structuredClone(ASPECTO).puesto, mano: poner('paleta'), cabeza: poner(PRENDAS.find((q) => q.parte === 'cabeza' && q.precio)!.id), arriba: poner(PRENDAS.find((q) => q.parte === 'arriba' && q.precio)!.id) } };
	const falta = () => llevaDe(prueba).filter((id) => !tieneRopa(p, id)); expect(falta()).toHaveLength(3); const d = p.dinero;
	expect(comprarRopa(p, 'paleta')).toBe(true); expect(d - p.dinero).toBe(25); expect(falta()).toHaveLength(2); expect(falta()).not.toContain('paleta');
	const sale = conLoSuyo(antes, prueba, 'paleta'); expect(sale.puesto.mano!.id).toBe('paleta'); expect(sale.puesto.cabeza).toBeUndefined(); expect(sale.puesto.arriba).toEqual(antes.puesto.arriba);
	const sin = sinEso(prueba, antes, prueba.puesto.cabeza!.id); expect(sin.puesto.cabeza).toBeUndefined(); expect(sin.puesto.arriba).toEqual(prueba.puesto.arriba); expect(sinEso(prueba, antes, prueba.puesto.arriba!.id).puesto.arriba).toEqual(antes.puesto.arriba);
	for (const [id, k, v] of [['pelo:rizos', 'pelo', 'otro'], ['modo:mechas', 'modo', 'mechas'], ['estuche', 'labios', 5]] as const) { const q = { ...structuredClone(ASPECTO), [k]: v } as Aspecto; expect(conLoSuyo(antes, q, id)[k] as unknown).toBe(v); expect(sinEso(q, antes, id)[k]).toEqual(antes[k]); }
});
