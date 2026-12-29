import '../src/motor/prendasMas';
import { expect, test } from 'bun:test';
import { faltaRopa, MAS } from '../src/motor/prendas';
import { persona } from '../src/motor/persona';
import { ASPECTO, poner, PRENDAS } from '../src/nucleo/ropa';
import { VECINOS } from '../src/nucleo/vecinos';
const con = (id: string) => persona({ ...ASPECTO, puesto: { ...ASPECTO.puesto, [PRENDAS.find((q) => q.id === id)!.parte]: poner(id) } }).v.length;
test('la ropa que llega aparte está bien apuntada: ni una de más ni una de menos', () => {
	const q = MAS.q, antes = PRENDAS.map((e) => { MAS.q = null; const n = con(e.id), f = faltaRopa([e.id]); MAS.q = q; return [n, f] as const; });
	const mal = PRENDAS.filter((e, k) => antes[k][1] !== (con(e.id) !== antes[k][0])).map((e) => e.id); expect(mal).toEqual([]); expect(faltaRopa(['dino'])).toBe(false);
});
test('nadie del barrio tiene que esperar por su ropa para salir a la calle', () => { const q = MAS.q; MAS.q = null; const l = VECINOS.filter((v) => faltaRopa(Object.values(v.aspecto.puesto).map((e) => e?.id))).map((v) => v.id); MAS.q = q; expect(l).toEqual([]); });
