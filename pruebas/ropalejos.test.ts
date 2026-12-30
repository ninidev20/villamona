import '../src/motor/prendasMas';
import { expect, test } from 'bun:test';
import { faltaRopa, MAS } from '../src/motor/prendas';
import { Forma } from '../src/motor/forma';
import { LEJOS, PELO_MAS, peinado } from '../src/motor/pelo';
import { caras, persona } from '../src/motor/persona';
import { ASPECTO, BOCAS, CARITAS, CEJAS, leerAspecto, MIRADAS, PEINADOS, poner, PRENDAS } from '../src/nucleo/ropa';
import { VECINOS } from '../src/nucleo/vecinos';
const con = (id: string) => persona({ ...ASPECTO, puesto: { ...ASPECTO.puesto, [PRENDAS.find((q) => q.id === id)!.parte]: poner(id) } }).v.length;
test('la ropa que llega aparte está bien apuntada: ni una de más ni una de menos', () => {
	const q = MAS.q, antes = PRENDAS.map((e) => { MAS.q = null; const n = con(e.id), f = faltaRopa([e.id]); MAS.q = q; return [n, f] as const; });
	const mal = PRENDAS.filter((e, k) => antes[k][1] !== (con(e.id) !== antes[k][0])).map((e) => e.id); expect(mal).toEqual([]); expect(faltaRopa(['dino'])).toBe(false);
});
test('nadie del barrio tiene que esperar por su ropa para salir a la calle', () => { const q = MAS.q; MAS.q = null; const l = VECINOS.filter((v) => faltaRopa(Object.values(v.aspecto.puesto).map((e) => e?.id))).map((v) => v.id); MAS.q = q; expect(l).toEqual([]); });
test('los peinados que llegan aparte están bien apuntados', () => {
	const q = PELO_MAS.q, v = (id: string) => { const f = new Forma(); peinado(f, id, false, false); return f.v.length; }, antes = PEINADOS.map((e) => { PELO_MAS.q = null; const n = v(e.id); PELO_MAS.q = q; return n; });
	expect(PEINADOS.filter((e, k) => LEJOS.has(e.id) !== (v(e.id) !== antes[k])).map((e) => e.id)).toEqual([]); expect(VECINOS.filter((e) => LEJOS.has(e.aspecto.pelo)).length).toBe(0);
});
test('una cara guardada antes de las opciones nuevas se lee igual, y lo que no existe se corrige', () => {
	const { ojo2, cejas, boca, ...vieja } = ASPECTO; expect(leerAspecto(vieja)).toEqual(ASPECTO); const r = leerAspecto({ ...ASPECTO, mirada: 99, cejas: -3, boca: 'x', ojo2: 0x3f8a4f, carita: 'tigre' }); expect([r.mirada, r.cejas, r.boca, r.ojo2, r.carita]).toEqual([MIRADAS.length - 1, 0, 0, 0x3f8a4f, 'tigre']);
	const l = [...MIRADAS.map((_, k) => ({ mirada: k })), ...CEJAS.map((_, k) => ({ cejas: k })), ...BOCAS.map((_, k) => ({ boca: k })), ...CARITAS.map((e) => ({ carita: e.id }))].map((q) => caras({ ...ASPECTO, ...q }).join()); expect(new Set(l).size).toBe(l.length - 3);
});
