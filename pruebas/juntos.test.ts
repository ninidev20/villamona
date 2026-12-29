import { beforeAll, describe, expect, test } from 'bun:test';
import { nuevaPartida, type Partida } from '../src/nucleo/partida';
import { nuevoObjeto } from '../src/nucleo/casa';
import { MUEBLES } from '../src/nucleo/muebles';
import { muebleEnDemo } from '../src/nucleo/demo';
import type { Con, Juntos } from '../src/juego/juntos.svelte';
let M: typeof import('../src/juego/juntos.svelte');
beforeAll(async () => { (globalThis as { $state?: unknown }).$state = (v: unknown) => v; M = await import('../src/juego/juntos.svelte'); });
interface Uno { id: string; p: Partida; j: Juntos; casa: string; completa: boolean; dijo: string[]; llego: string[]; roto: number }
/** Unas cuantas personas unidas por un hilo que entrega al instante, o no entrega. */
function mundo(...ids: string[]) {
	const w = { t: 0, corta: false, l: new Map<string, Uno>(), abre: [] as string[], cola: [] as (() => void)[], corre() { while (w.cola.length) w.cola.shift()!(); } };
	for (const id of ids) {
		const u: Uno = { id, p: nuevaPartida(id), casa: '', completa: true, dijo: [], llego: [], roto: 0, j: null as never }; u.p.nombre = id;
		const con: Con = { get p() { return u.p; }, get completa() { return u.completa; }, get t() { return w.t; }, yo: id, get casaDe() { return u.casa; }, nombre: (q) => q, enMiCasa: () => [...w.l.values()].filter((q) => q.casa === id).length, dice: (t) => u.dijo.push(t), suena: () => {}, llego: (a) => u.llego.push(a), revienta: () => u.roto++, guarda: () => {}, envia: (m, para) => { if (w.corta) return; const q = JSON.parse(JSON.stringify(m)); w.cola.push(() => { for (const v of w.l.values()) if (v.id !== id && (!para || para === v.id)) { const o = v.j.oye(id, q, false); if (o) w.abre.push(`${v.id}:${o}`); } }); } };
		u.j = new M.Juntos(con); w.l.set(id, u);
	}
	return w;
}
describe('entre amigos', () => {
	test('un regalo pasa de una casa a la otra, una sola vez', () => {
		const w = mundo('lola', 'beto'), a = w.l.get('lola')!, b = w.l.get('beto')!, o = a.p.casa.almacen[0], n = a.p.casa.almacen.length, k = b.p.casa.almacen.length; o.a = 0x123456;
		expect(a.j.regalar('beto', o.n)).toBe(true); expect(a.j.regalar('beto', o.n)).toBe(false); expect(a.p.casa.almacen.length).toBe(n); w.corre();
		expect(a.p.casa.almacen.length).toBe(n - 1); expect(b.p.casa.almacen.length).toBe(k + 1); expect(b.p.casa.almacen[0].id).toBe(o.id); expect(b.p.casa.almacen[0].a).toBe(0x123456); expect(b.llego[0]).toContain('lola'); expect(new Set(b.p.casa.almacen.map((q) => q.n)).size).toBe(k + 1);
	});
	test('si el recado no llega, el regalo sigue siendo mío', () => { const w = mundo('lola', 'beto'), a = w.l.get('lola')!, o = a.p.casa.almacen[0]; w.corta = true; a.j.regalar('beto', o.n); w.t = 30; a.j.paso(); expect(a.j.enCamino).toEqual([]); expect(a.p.casa.almacen.includes(o)).toBe(true); expect(a.dijo.at(-1)).toContain('Sigue contigo'); });
	test('quien juega la demo no recibe algo del completo, y nadie pierde nada', () => { const w = mundo('lola', 'beto'), a = w.l.get('lola')!, b = w.l.get('beto')!; b.completa = false; const id = MUEBLES.find((m) => !m.fijo && !m.foto && !m.regalo && !muebleEnDemo(m))!.id, o = nuevoObjeto(a.p.casa, id), k = b.p.casa.almacen.length; a.p.casa.almacen.push(o); a.j.regalar('beto', o.n); w.corre(); expect(b.p.casa.almacen.length).toBe(k); expect(a.p.casa.almacen.includes(o)).toBe(true); expect(a.dijo.at(-1)).toContain('demo'); });
	test('no se cree cualquier cosa que llegue', () => { const w = mundo('lola', 'beto'), b = w.l.get('beto')!, k = b.p.casa.almacen.length; for (const m of [null, 3, { t: 'regalo' }, { t: 'regalo', r: 'abcdefgh', o: { id: 'nada' } }, { t: 'regalo', r: 'abcdefgh', o: { id: 'mostrador' } }, { t: 'recibido', r: 'x', si: true }, { t: 'fiesta', s: 'mucho' }, { t: 'palo' }, { t: 'pareja', o: 'robar' }, { t: 'voy', q: 9e9 }]) expect(b.j.oye('lola', m, false)).toBeNull(); expect(b.p.casa.almacen.length).toBe(k); expect(b.j.fiesta).toBeNull(); expect(b.j.invita).toBeNull(); for (let n = 0; n < 40; n++) b.j.oye('lola', { t: 'regalo', r: `regalo${String(n).padStart(2, '0')}`, o: { id: 'osito' } }, false); expect(b.p.casa.almacen.length).toBe(k + M.TOPE_REGALOS); });
	test('la piñata se rompe entre todos y paga una vez al día', () => {
		const w = mundo('lola', 'beto', 'ana'), [a, b, c] = [...w.l.values()]; for (const u of [a, b]) u.casa = 'lola'; a.j.empezar(); w.corre(); expect(b.j.aqui?.meta).toBe(22); expect(c.j.aqui).toBeNull(); expect(c.j.fiesta?.v).toBe('lola');
		const [x, y, z] = [a.p.dinero, b.p.dinero, c.p.dinero]; for (let n = 0; n < 40; n++) { w.t += 0.4; a.j.pegar(); b.j.pegar(); w.corre(); } expect(a.roto).toBe(1); expect(b.roto).toBe(1); expect(c.roto).toBe(0); expect([a.p.dinero - x, b.p.dinero - y, c.p.dinero - z]).toEqual([M.PREMIO, M.PREMIO, 0]);
		a.j.acabar(); w.corre(); expect(b.j.fiesta).toBeNull(); a.j.empezar(); w.corre(); for (let n = 0; n < 40; n++) { w.t += 0.4; a.j.pegar(); w.corre(); } expect(a.p.dinero - x).toBe(M.PREMIO); expect(a.roto).toBe(2);
	});
	test('la fiesta se acaba sola, y también si se va quien la hizo', () => { const w = mundo('lola', 'beto'), [a, b] = [...w.l.values()]; a.casa = b.casa = 'lola'; a.j.empezar(); w.corre(); w.t = M.DURA + 1; a.j.paso(); w.corre(); expect(a.j.fiesta).toBeNull(); expect(b.j.fiesta).toBeNull(); a.j.empezar(); w.corre(); b.j.seFue('lola'); expect(b.j.fiesta).toBeNull(); });
	test('en pareja: los dos abren el mismo trabajo y se llevan algo más si a los dos les va bien', () => {
		const w = mundo('lola', 'beto'), [a, b] = [...w.l.values()]; a.j.proponer('beto', 'pesca'); w.corre(); expect(b.j.invita?.o).toBe('pesca'); expect(b.j.responder(true)).toBe('pesca'); w.corre(); expect(w.abre).toEqual(['lola:pesca']);
		a.j.voy(0.5); w.corre(); expect(b.j.pareja?.va).toBe(0.5); const [x, y] = [a.p.dinero, b.p.dinero]; a.j.acabe(80, 2); w.corre(); expect(a.p.dinero).toBe(x); b.j.acabe(40, 1); w.corre(); expect(a.p.dinero - x).toBe(24); expect(b.p.dinero - y).toBe(12); a.j.acabe(80, 2); w.corre(); expect(a.p.dinero - x).toBe(24);
	});
	test('sin una estrella, o si el otro se va, no hay extra', () => { const w = mundo('lola', 'beto'), [a, b] = [...w.l.values()]; a.j.proponer('beto', 'pesca'); w.corre(); b.j.responder(true); w.corre(); const x = a.p.dinero; a.j.acabe(80, 2); b.j.acabe(5, 0); w.corre(); expect(a.p.dinero).toBe(x); a.j.soltar(); a.j.proponer('beto', 'pesca'); w.corre(); expect(b.j.responder(false)).toBeNull(); w.corre(); expect(a.j.pareja).toBeNull(); expect(a.dijo.at(-1)).toContain('no puede'); });
});
