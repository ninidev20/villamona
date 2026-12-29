import { describe, expect, test } from 'bun:test';
import { BARRIOS } from '../src/juego/barrios';
import { camino } from '../src/juego/caminos';
import { CASTILLO5, DONA5, HAMACA5, KIOSKO5, mojado, ORILLA, suelo5, TORRE5, TUMBONAS5 } from '../src/motor/plano5';
import { castillo, concha } from '../src/motor/playa';
import { amaneceOrilla, CONCHAS, delDia, leerOrilla, orillaNueva, PALADAS, POR_DIA } from '../src/nucleo/orilla';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
const b = BARRIOS.playa, L = b.limite;
const libre = (x: number, z: number, r = 0.2) => x > L.x0 + r && x < L.x1 - r && z > L.z0 + r && z < L.z1 - r && !b.cajas.some(([p, q, c, d]) => x > p - r && x < c + r && z > q - r && z < d + r) && !b.redondos.some(([p, q, w]) => Math.hypot(x - p, z - q) < w + r);
const pisa = (x: number, z: number) => libre(x, z, 0.3) && suelo5(x, z) < 0.2 && Math.abs(x + 1.6) + Math.abs(z - 7.6) > 1;
describe('la playa', () => {
	test('cada día deja sus ocho cosas, siempre las mismas, y a todas se llega', () => {
		const clases = new Set<string>(), [x0, z0] = b.pasos[0].llega; for (let d = 0; d < 400; d++) { const l = delDia(d, pisa); expect(l.length).toBe(POR_DIA); expect(delDia(d, pisa)).toEqual(l); l.forEach((c) => clases.add(c.id)); }
		expect(clases.size).toBe(CONCHAS.length); expect(CONCHAS.reduce((s, c) => s + c.sale, 0)).toBe(100);
		const mal: string[] = []; for (let d = 0; d < 6; d++) for (const c of delDia(d, pisa)) { const f = camino(x0, z0, c.x, c.z, libre, 60000)?.at(-1); if (!f || Math.hypot(f[0] - c.x, f[1] - c.z) > 0.8) mal.push(`${d} ${c.id}`); } expect(mal).toEqual([]);
	});
	test('a cada cosa se llega caminando o nadando', () => {
		const [x0, z0] = b.pasos[0].llega, mal: string[] = []; for (const [que, x, z, r] of [['castillo', CASTILLO5.x, CASTILLO5.z, 1.15], ['pipas', KIOSKO5.x, KIOSKO5.z + 1.5, 1.35], ['hamaca', HAMACA5.x, HAMACA5.z, 1.1], ['dona', DONA5.x, DONA5.z, 1.2], ['torre', (TORRE5.x0 + TORRE5.x1) / 2 + 0.3, TORRE5.z0 + 0.35, 0.9], ...TUMBONAS5.map(([x, z]) => ['tumbona', x, z, 0.95])] as [string, number, number, number][]) { const f = camino(x0, z0, x, z, libre, 60000)?.at(-1); if (!f || Math.hypot(f[0] - x, f[1] - z) > r) mal.push(`${que}: ${f?.map((n) => n.toFixed(1))}`); }
		expect(mal).toEqual([]);
	});
	test('la arena baja sin escalones hasta donde se nada, y nunca se tapa la cabeza', () => { for (let z = 12; z > ORILLA.fin; z -= 0.2) expect(Math.abs(suelo5(-2, z) - suelo5(-2, z - 0.2))).toBeLessThan(0.05); expect(mojado(suelo5(-2, 6))).toBe(0); expect(mojado(suelo5(-2, -6))).toBeGreaterThan(0.5); expect(mojado(suelo5(-2, -6))).toBeLessThan(0.75); });
	test('hay molde para cada cosa del mar y para cada paso del castillo', () => { for (const c of CONCHAS) expect(concha(c.id).i.length).toBeGreaterThan(30); const n = Array.from({ length: PALADAS + 1 }, (_, k) => castillo(k).i.length); expect([...n].sort((a, c) => a - c)).toEqual(n); expect(new Set(n).size).toBe(n.length); });
	test('se guarda lo encontrado, el mar borra lo de ayer, y no se cree lo inventado', () => {
		const p = nuevaPartida('abcdef'); p.orilla = { dia: 4, cogidas: [0, 3], castillo: 2, conchas: { perla: 1, abanico: 7 } }; const q = leerPartida(JSON.parse(JSON.stringify(p)), 'abcdef'); expect(q.orilla).toEqual(p.orilla);
		amaneceOrilla(q.orilla, 4); expect(q.orilla.castillo).toBe(2); amaneceOrilla(q.orilla, 5); expect(q.orilla).toEqual({ dia: 5, cogidas: [], castillo: 0, conchas: { perla: 1, abanico: 7 } });
		expect(leerOrilla({ dia: 'x', cogidas: [1, 1, 99, -1, 'a'], castillo: 80, conchas: { perla: -3, oro: 9, caracol: 2 } })).toEqual({ dia: -1, cogidas: [1], castillo: PALADAS, conchas: { caracol: 2 } }); const vieja = JSON.parse(JSON.stringify(p)); delete vieja.orilla; expect(leerPartida(vieja, 'abcdef').orilla).toEqual(orillaNueva());
	});
});
