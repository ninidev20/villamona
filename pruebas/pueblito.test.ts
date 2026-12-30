import { describe, expect, test } from 'bun:test';
import { AL_PUEBLITO, BARRIOS, poblar } from '../src/juego/barrios';
import { enLote, HUELLA, LOTES4 } from '../src/motor/plano4';
import { casaInicial, TIPOS } from '../src/nucleo/casa';
import { anuncio, leerPorFuera, LOTES, Vecindario } from '../src/nucleo/pueblito';
import { leerInvitacion } from '../src/juego/grupo';
import { TOPE_CASA } from '../src/nucleo/linea';
const cuenta = (l: number, t = TIPOS[0], q = {}) => ({ ...anuncio(l, casaInicial('', t), false, true, 7), ...q });
describe('el pueblito', () => {
	test('hay un lote por persona, y cada tipo de casa se lee igual del otro lado', () => {
		expect(LOTES).toBe(TOPE_CASA); expect(LOTES4.length).toBe(LOTES);
		for (const t of TIPOS) { const c = casaInicial('', t); expect(leerPorFuera(anuncio(0, c, false, true, 1).fa)).toEqual({ tipo: t, fachada: c.fachada }); }
		for (const mal of ['', 'mar', 'castillo|1|2|3', 'mar|x|2|3', { a: 1 }, null]) expect(leerPorFuera(mal)).toBeNull();
	});
	test('quien llega toma un lote libre, y dos que escogen el mismo se separan', () => {
		const a = new Vecindario(0), b = new Vecindario(), c = new Vecindario(); b.llega('a', 'Ana', cuenta(0)); c.llega('a', 'Ana', cuenta(0)); b.elige(); c.elige(); expect([b.mio, c.mio]).toEqual([1, 1]);
		b.llega('c', 'Caro', cuenta(1)); c.llega('b', 'Beto', cuenta(1)); expect(b.acomoda('b')).toBe(false); expect(c.acomoda('c')).toBe(true); expect([a.mio, b.mio, c.mio]).toEqual([0, 1, 2]);
	});
	test('el reloj es de quien vive en el lote más bajo, y pasa a otro si se va', () => {
		const c = new Vecindario(2); c.llega('a', 'Ana', cuenta(0)); c.llega('b', 'Beto', cuenta(1)); expect(c.reloj).toBe('a'); c.seFue('a'); expect(c.reloj).toBe('b'); c.seFue('b'); expect(c.reloj).toBe('');
	});
	test('no caben más de ocho, y sin lote nadie aparece', () => {
		const a = new Vecindario(0); for (let k = 1; k < 12; k++) a.llega(`p${k}`, 'X', cuenta(k % 8)); expect(a.otros.size).toBe(LOTES - 1); const b = new Vecindario(0); expect(b.llega('z', 'Z', cuenta(-1))).toBe(false); expect(b.llega('z', 'Z', cuenta(99))).toBe(false); expect(b.otros.size).toBe(0);
	});
	test('con cualquier casa en cualquier lote, la puerta queda libre y nadie nace dentro de una pared', () => {
		const P = BARRIOS.pueblito, libre = (x: number, z: number, r = 0.2) => { const L = P.limite; return x > L.x0 + r && x < L.x1 - r && z > L.z0 + r && z < L.z1 - r && !P.cajas.some(([a, b, c, d]) => x > a - r && x < c + r && z > b - r && z < d + r) && !P.redondos.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + r); };
		for (const t of TIPOS) { poblar(LOTES4.map(() => ({ tipo: t }))); for (let k = 0; k < LOTES; k++) for (const f of [Math.max(0.6, HUELLA[t][2] * 0.6), 1.95, 2.6]) expect(`${t} ${k} ${f} ${libre(...enLote(k, 0, f))}`).toBe(`${t} ${k} ${f} true`); }
		poblar(LOTES4.map(() => null)); expect(libre(P.pasos[0].llega[0], P.pasos[0].llega[1])).toBe(true); const c = BARRIOS.calle, [x, z] = AL_PUEBLITO.llega; expect(c.cajas.some(([a, b, d, e]) => x > a - 0.2 && x < d + 0.2 && z > b - 0.2 && z < e + 0.2) || c.redondos.some(([a, b, q]) => Math.hypot(x - a, z - b) < q + 0.2)).toBe(false);
	});
	test('una invitación se lee del código o del enlace', () => { expect(leerInvitacion(' ABCD2345 ')).toBe('abcd2345'); expect(leerInvitacion('https://ninidev20.dev/villamona/#casa-abcd2345')).toBe('abcd2345'); expect(leerInvitacion('hola')).toBeNull(); });
});
