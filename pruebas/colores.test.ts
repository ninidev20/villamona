import '../src/motor/prendasMas';
import { expect, test } from 'bun:test';
import { PASO } from '../src/motor/forma';
import { persona } from '../src/motor/persona';
import { ASPECTO, PRENDAS, type Aspecto, type Parte } from '../src/nucleo/ropa';
/** Los dos números de color que le tocan a cada parte en `tintasDe`. */
const TINTA: Record<Parte, number> = { arriba: 3, abajo: 5, zapatos: 7, cabeza: 9, lentes: 11, espalda: 13, mano: 16 };
/** Cuánta tela lleva cada uno de los dos colores, en centímetros cuadrados. */
function tela(p: (typeof PRENDAS)[number]): [number, number] {
	const f = persona({ ...ASPECTO, puesto: { [p.parte]: { id: p.id, a: 1, b: 2, d: 'liso' } } } as Aspecto), q: [number, number] = [0, 0];
	for (let t = 0; t < f.i.length; t += 3) {
		const [a, b, c] = [0, 1, 2].map((k) => f.i[t + k] * PASO), k = f.v[a + 9] - TINTA[p.parte]; if (k !== 0 && k !== 1) continue;
		const u = [0, 1, 2].map((e) => f.v[b + e] - f.v[a + e]), w = [0, 1, 2].map((e) => f.v[c + e] - f.v[a + e]);
		q[k] += Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) * 5000;
	}
	return q;
}
test('todo lo que se puede poner se pinta con sus dos colores, aunque vaya sin diseño', () => { expect(PRENDAS.map((p) => [p.id, ...tela(p)] as const).filter(([, a, b]) => a < 200 || b < 20).map(([id, a, b]) => `${id}: ${a.toFixed(0)} y ${b.toFixed(0)}`)).toEqual([]); });
test('los lentes tienen un cristal que se ve de verdad', () => { for (const p of PRENDAS.filter((q) => q.parte === 'lentes' && q.id !== 'parche' && q.id !== 'pixel')) expect(tela(p)[1]).toBeGreaterThan(200); });
