import { describe, expect, test } from 'bun:test';
import { CIERRE, type Enchufe, type Ficha, Portero, Reparto } from '../servidor/reglas';
import { apodoNuevo, codigoDe, escribeApodo, FRASES, horaDePlaza, leerApodo, limpiarEstado, TOPE_CASA, TOPE_PLAZA } from '../src/nucleo/linea';
import { ASPECTO } from '../src/nucleo/ropa';
type Falso = Enchufe & { oye: Record<string, unknown>[]; cerro: number };
/** Una sala de mentira, con gente que entra y habla. */
class Mesa {
	r: Reparto; l: Falso[] = []; t = 1000;
	constructor(plaza: boolean, readonly codigo = 'abcdefgh') { this.r = new Reparto(plaza); }
	async entra(ip = `ip${this.l.length}`, clave = ''): Promise<Falso | number> { const f = await this.r.entra(this.l, ip, this.codigo, clave, this.t); if (typeof f === 'number') return f; const q: Falso = { ficha: f as Ficha, oye: [], cerro: 0, manda(t) { this.oye.push(JSON.parse(t)); }, cierra(c) { this.cerro = c; } }; this.l.push(q); this.r.saluda(q); return q; }
	dice(q: Falso, s: unknown) { this.r.recibe(q, typeof s === 'string' ? s : JSON.stringify(s), this.l, (this.t += 100)); this.l = this.l.filter((e) => !e.cerro); }
}
const varios = async (m: Mesa, n: number) => { const l: Falso[] = []; for (let k = 0; k < n; k++) l.push((await m.entra()) as Falso); return l; };
describe('la plaza', () => {
	test('de un desconocido solo llega lo permitido: ni nombre, ni texto suelto, ni casa', async () => {
		const m = new Mesa(true), [a, b] = await varios(m, 2);
		m.dice(a, { de: 'mentira', e: { nn: [2, 3], n: 'llámame al 6000-0000', l: 'centro', x: 999, z: 'x', a: 'vuela', f: 'texto libre', fn: 1, mo: 'cohete|1|2', ap: JSON.stringify({ ...ASPECTO, secreto: 'hola' }), casa: 'mía', du: 3 } });
		const s = b.oye.at(-1)!, e = s.e as Record<string, unknown>; expect(s.de).toBe(a.ficha.id); expect(Object.keys(e).sort()).toEqual(['a', 'ap', 'f', 'fn', 'g', 'l', 'm', 'mo', 'nn', 'x', 'y', 'z']); expect([e.x, e.z, e.a, e.f, e.mo]).toEqual([20, 0, '', -1, '']); expect(JSON.stringify(s)).not.toMatch(/6000|libre|secreto|casa/);
		m.dice(a, { e: { nn: [2, 3], l: 'casa', x: 3, z: 4, f: '¡Hola!' } }); expect(b.oye.at(-1)!.e).toEqual({ nn: [2, 3], l: 'fuera' });
		const n = b.oye.length; for (const q of [{ m: { t: 'dame' } }, { m: { t: 'trozo', d: 'x' } }, { m: { t: 'invita', c: 'NO' }, a: b.ficha.id }, { m: { t: 'invita', c: 'abcdefgh' } }, 'no es json', '[]', 'null', { m: 'hola' }]) m.dice(a, q); expect(b.oye.length).toBe(n);
	});
	test('dos personas nunca quedan con el mismo apodo', async () => { const m = new Mesa(true), l = await varios(m, 5); for (const q of l) m.dice(q, { e: { nn: [4, 4], l: 'centro' } }); expect(new Set(l.map((q) => q.ficha.apodo!.join())).size).toBe(5); expect(l[1].oye.at(-1)).toBeDefined(); expect(l[4].oye.some((s) => 'apodo' in s)).toBe(true); });
	test('una invitación solo le llega a la persona invitada', async () => { const m = new Mesa(true), [a, b, c] = await varios(m, 3); m.dice(a, { m: { t: 'invita', c: 'abcdefgh', extra: 'texto' }, a: b.ficha.id }); expect(b.oye.at(-1)).toEqual({ de: a.ficha.id, m: { t: 'invita', c: 'abcdefgh' } }); expect(c.oye.length).toBe(1); m.dice(b, { m: { t: 'responde', si: true }, a: a.ficha.id }); expect(a.oye.at(-1)).toEqual({ de: b.ficha.id, m: { t: 'responde', si: true } }); });
	test('una sola persona no puede sacar a nadie; la mayoría sí, y no vuelve a entrar', async () => {
		const m = new Mesa(true), [a, b, c, d] = await varios(m, 4), ip = d.ficha.ip, saca = { x: 'fuera', a: d.ficha.id }; m.dice(a, saca); m.dice(a, saca); expect(d.cerro).toBe(0); m.dice(b, saca); expect(d.cerro).toBe(CIERRE.fuera); expect(c.oye.at(-1)).toEqual({ de: d.ficha.id, adios: 1 });
		expect(await m.entra(ip)).toBe(CIERRE.fuera); m.t += 700000; expect(typeof (await m.entra(ip))).toBe('object');
	});
	test('entre dos personas nadie saca a nadie', async () => { const m = new Mesa(true), [a, b] = await varios(m, 2); for (let k = 0; k < 5; k++) m.dice(a, { x: 'fuera', a: b.ficha.id }); expect(b.cerro).toBe(0); });
	test('caben diez, cuatro por conexión, y a quien inunda se le corta', async () => {
		const m = new Mesa(true); for (let k = 0; k < 4; k++) await m.entra('casa'); expect(await m.entra('casa')).toBe(CIERRE.llena); await varios(m, TOPE_PLAZA - 4); expect(await m.entra('otra')).toBe(CIERRE.llena);
		const a = m.l[0]; for (let k = 0; k < 200 && !a.cerro; k++) m.r.recibe(a, '{"e":{"nn":[0,0],"l":"centro"}}', m.l, m.t); expect(a.cerro).toBe(CIERRE.mucho);
	});
	test('el portero junta a la gente en la plaza que ya tiene más', () => { const p = new Portero(), a = p.dame(0); p.cuenta(a, 3, 0); p.cuenta('otraplaz', 7, 0); expect(p.dame(1)).toBe('otraplaz'); p.cuenta('otraplaz', TOPE_PLAZA, 2); expect(p.dame(3)).toBe(a); expect(p.dame(3, [a]) === a).toBe(false); p.cuenta(a, 0, 4); p.cuenta('otraplaz', 5, 4); expect(p.dame(200000) === 'otraplaz').toBe(false); });
});
describe('la casa', () => {
	test('solo quien la abrió manda en ella, aunque otro diga que es suya', async () => {
		const clave = 'k'.repeat(24), m = new Mesa(false, await codigoDe(clave)), v = (await m.entra('v', 'x'.repeat(24))) as Falso, d = (await m.entra('d', clave)) as Falso, w = (await m.entra('w')) as Falso; expect([v.ficha.dueno, d.ficha.dueno]).toEqual([false, true]);
		m.dice(v, { e: { d: 1, n: 'Tramposo' } }); expect((d.oye.at(-1)!.e as { d: number }).d).toBe(0); m.dice(d, { e: { d: 0, n: 'Lola' } }); expect((v.oye.at(-1)!.e as { d: number }).d).toBe(1);
		m.dice(v, { x: 'fuera', a: d.ficha.id }); expect(d.cerro).toBe(0); m.dice(d, { x: 'fuera', a: v.ficha.id }); expect(v.cerro).toBe(CIERRE.fuera); expect(w.oye.at(-1)).toEqual({ de: v.ficha.id, adios: 1 }); expect(await m.entra('v')).toBe(CIERRE.fuera);
	});
	test('caben ocho', async () => { const m = new Mesa(false); await varios(m, TOPE_CASA); expect(await m.entra()).toBe(CIERRE.llena); });
});
test('los apodos salen de la lista y nadie puede inventar uno', () => { const l = new Set<string>(); for (let k = 0; k < 4000; k++) l.add(escribeApodo(apodoNuevo())); expect(l.size).toBeGreaterThan(300); expect(leerApodo(['hola', 99])).toEqual([0, 0]); expect(leerApodo(null)).toEqual([0, 0]); expect(limpiarEstado('x')).toBeNull(); expect(new Set(FRASES).size).toBe(FRASES.length); });
test('la hora de la plaza es la misma para todos y da la vuelta en veinte minutos', () => { expect(horaDePlaza(0)).toEqual({ dia: 0, hora: 0 }); expect(horaDePlaza(600000).hora).toBe(12); expect(horaDePlaza(1200000 * 3 + 300000)).toEqual({ dia: 3, hora: 6 }); });
