import { describe, expect, test } from 'bun:test';
import { azarDe, estrellasDe, NIVELES, nivelDe, OFICIOS, pagaDe, PROPINA } from '../src/nucleo/oficios/comun';
import { calificar, CURVA, pedir, valor, vasoVacio } from '../src/nucleo/oficios/raspados';
import { CARNADAS, META, Pelea, PECES, sale, valeCaptura } from '../src/nucleo/oficios/pesca';
import { cabeAhi, caja, cargar, girada, normal, valeMudanza } from '../src/nucleo/oficios/mudanza';
import { armar, CURVA_E, pedidoDe, todas, valeEstilo } from '../src/nucleo/oficios/estilo';
import { AL, AN, CUADROS, CURVA_P, encargar, valePintura } from '../src/nucleo/oficios/pintura';
import { ENCARGOS, VECINO } from '../src/nucleo/vecinos';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { MUEBLE } from '../src/nucleo/muebles';

const NV = [1, 2, 3, 4, 5];
describe('paga', () => {
	test('un trabajo bien hecho paga como un encargo, y uno malo no castiga', () => {
		const m = ENCARGOS.map((e) => e.paga).sort((a, b) => a - b), medio = m[Math.floor(m.length / 2)];
		expect(pagaDe(0, 1, true)).toBe(0); expect(pagaDe(1, 1, false)).toBeLessThanOrEqual(medio * 1.15); expect(pagaDe(0.7, 1, false)).toBeGreaterThanOrEqual(m[0]); expect(pagaDe(1, 5, false)).toBeLessThanOrEqual(m.at(-1)!);
		for (const n of NV) for (let p = 0; p < 1; p += 0.05) expect(pagaDe(p + 0.05, n, false)).toBeGreaterThanOrEqual(pagaDe(p, n, false)); expect(pagaDe(0.9, 2, true) - pagaDe(0.9, 2, false)).toBe(PROPINA);
	});
	test('estrellas y niveles', () => { expect([0, 0.3, 0.62, 0.9].map(estrellasDe)).toEqual([0, 1, 2, 3]); expect(NIVELES.map(nivelDe)).toEqual(NV); expect(nivelDe(999)).toBe(5); });
	test('cada trabajo lo da un vecino distinto', () => { expect(new Set(OFICIOS.map((o) => o.de)).size).toBe(5); for (const o of OFICIOS) expect(VECINO.has(o.de)).toBe(true); });
	test('una partida vieja, sin trabajos, se abre igual; y una dañada también', () => { const v = JSON.parse(JSON.stringify(nuevaPartida('Lola'))); delete v.trabajos; delete v.peces; delete v.dia; const a = leerPartida(v, 'Lola'); expect(a.trabajos.pesca).toEqual({ veces: 0, estrellas: 0, mejor: 0, dia: -1 }); expect(a.peces).toEqual({}); const b = leerPartida({ ...v, trabajos: { pesca: { estrellas: 'x', mejor: 1e9 } }, peces: { pargo: 40, tiburon: 9 } }, 'Lola'); expect(b.trabajos.pesca.mejor).toBeLessThanOrEqual(1); expect(Object.keys(b.peces)).toEqual(['pargo']); });
});
test('raspados: el pedido exacto es perfecto y cada error resta', () => {
	const r = azarDe(7); for (const n of NV) for (let k = 0; k < 60; k++) { const p = pedir(n, r), igual = { hielo: p.hielo, capas: [...p.capas], encima: [...p.encima].reverse() }; expect(calificar(p, igual)).toBe(1); expect(calificar(p, vasoVacio())).toBeLessThan(0.35); expect(calificar(p, { ...igual, capas: [...p.capas, 'fresa', 'uva'].slice(0, 3).reverse() })).toBeLessThanOrEqual(1); expect(p.capas.length).toBeLessThanOrEqual(3); expect(p.capas.every((c, i) => c !== p.capas[i - 1])).toBe(true); }
	for (const c of CURVA) expect(c.meta / valor(1, 0.6)).toBeLessThan(9);
});
describe('pesca', () => {
	const jugar = (brio: number, n: number, r: () => number, maña: (p: Pelea) => boolean) => { const p = new Pelea(brio, n, r); let t = 0; while (!p.fin && t < 90) { p.paso(1 / 60, maña(p)); t += 1 / 60; } return { fin: p.fin, t }; };
	test('con maña sale todo, y en un tiempo corto', () => { const r = azarDe(3); for (const q of PECES) for (let k = 0; k < 40; k++) { const { fin, t } = jugar(q.brio, q.nivel, r, (p) => p.tension < 0.6 && !(p.tirando && p.tension > 0.35)); expect(fin).toBe('saco'); expect(t).toBeLessThan(35); } });
	test('jalar sin parar revienta el hilo con los que pelean, y no hacer nada los suelta', () => { const r = azarDe(4); expect(PECES.filter((q) => q.brio > 0.3).every((q) => jugar(q.brio, 3, r, () => true).fin === 'revento')).toBe(true); expect(jugar(0.4, 1, r, () => false).fin).toBe('solto'); });
	test('sacar las seis alcanza para las tres estrellas casi siempre', () => { for (const n of NV) { const r = azarDe(n * 31); let bien = 0; for (let k = 0; k < 400; k++) { let s = 0; for (let c = 0; c < CARNADAS; c++) { const { pez, cm } = sale(n, r); expect(pez.nivel).toBeLessThanOrEqual(n); s += valeCaptura(pez, cm); } if (s / META[n - 1] >= 0.9) bien++; } expect(bien / 400).toBeGreaterThan(0.55); } });
});
describe('mudanza', () => {
	test('todo camión se puede llenar y las piezas dan la medida exacta', () => { for (const n of NV) { const r = azarDe(n * 101); for (let k = 0; k < 120; k++) { const c = cargar(n, r, (id) => MUEBLE.has(id)), oc = new Set(c.solucion.flatMap((s) => s.celdas.map(([x, y]) => x + s.en[0] + (y + s.en[1]) * 32))); expect(oc.size).toBe(c.w * c.h); const q = c.piezas.map((p) => { let m = ''; for (let g = 0; g < 4; g++) { const t = JSON.stringify(girada(p.celdas, g)); if (!m || t < m) m = t; } return m; }).sort(), z = c.solucion.map((p) => { let m = ''; for (let g = 0; g < 4; g++) { const t = JSON.stringify(girada(p.celdas, g)); if (!m || t < m) m = t; } return m; }).sort(); expect(q).toEqual(z); expect(c.piezas.length).toBeLessThanOrEqual(n > 3 ? 9 : 7); for (const p of c.piezas) if (p.mueble) { expect(MUEBLE.has(p.mueble)).toBe(true); const [w, h] = caja(p.celdas); expect(w).toBeGreaterThanOrEqual(h); } } } });
	test('girar cuatro veces deja igual, y no se monta una pieza sobre otra', () => { const l = normal([[0, 0], [1, 0], [2, 0], [2, 1]]); expect(girada(l, 4)).toEqual(l); expect(girada(l, 1)).not.toEqual(l); const a = { n: 0, celdas: l, g: 0, en: [0, 0] as [number, number], mueble: null }, b = { n: 1, celdas: l, g: 0, en: null, mueble: null }; expect(cabeAhi([a, b], b, [0, 0], 4, 4)).toBe(false); expect(cabeAhi([a, b], b, [0, 2], 4, 4)).toBe(true); expect(cabeAhi([a, b], b, [2, 2], 4, 4)).toBe(false); });
	test('sin terminar no hay tres estrellas', () => { expect(estrellasDe(valeMudanza(2, 0.99, 0))).toBe(2); expect(estrellasDe(valeMudanza(3, 0, 0.3))).toBe(3); expect(valeMudanza(3, 0, 1)).toBe(1); });
});
test('estilista: cada pedido tiene respuesta, no viene resuelto y cada deseo pesa', () => {
	for (const n of NV) { const r = azarDe(n * 77); for (let k = 0; k < 40; k++) { const p = pedidoDe(n, r), t = [...todas(p.perchero)], ok = t.filter((a) => p.deseos.every((d) => d.cumple(a))).length; expect(p.deseos.length).toBe(CURVA_E[n - 1].de); expect(ok).toBeGreaterThan(0); expect(ok / t.length).toBeLessThan(0.45); expect(new Set(p.deseos.map((d) => d.dice)).size).toBe(p.deseos.length); const e = armar(p.perchero, p.empieza); expect(p.deseos.every((d) => d.cumple(e))).toBe(false); for (const d of p.deseos) expect(t.some((a) => !d.cumple(a))).toBe(true); } } expect(valeEstilo(3, 3)).toBe(1); expect(valeEstilo(0, 3)).toBe(0);
});
test('pintura: zonas visibles, vecinas de otro color y la paleta trae todo lo que hace falta', () => {
	for (const c of CUADROS) { const f = new Set<number>(); for (let y = 0; y < AL; y++) for (let x = 0; x < AN; x++) { let z = 0; c.zonas.forEach(([, d], n) => { if (d(x, y)) z = n; }); f.add(z); } expect([c.id, f.size]).toEqual([c.id, c.zonas.length]); }
	for (const n of NV) { const r = azarDe(n * 13); for (let k = 0; k < 60; k++) { const e = encargar(n, r), cuenta = e.cuadro.zonas.map(() => 0); e.celdas.forEach((z) => { if (z >= 0) cuenta[z]++; }); for (const z of e.faltan) { expect(cuenta[z]).toBeGreaterThanOrEqual(5); expect(e.paleta).toContain(e.colores[z]); } expect(e.faltan.length).toBe(Math.min(CURVA_P[n - 1].zonas, e.cuadro.zonas.length)); for (let i = 0; i < AN * AL; i++) for (const d of [1, AN]) { if (d === 1 && i % AN === AN - 1) continue; const a = e.celdas[i], b = e.celdas[i + d]; if (a >= 0 && b >= 0 && a !== b) expect([e.cuadro.id, e.colores[a] === e.colores[b]]).toEqual([e.cuadro.id, false]); } } } expect(valePintura(5, 5, false)).toBe(1); expect(valePintura(5, 5, true)).toBeCloseTo(0.9);
});
