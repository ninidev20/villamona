import { describe, expect, test } from 'bun:test';
import type { Nube, Quien } from '../src/juego/cuenta';
import { Guardado, paraSubir, queHacer, type EstadoNube } from '../src/juego/guardado';
import { LLAVE } from '../src/nombre';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
const cajon = () => { const m = new Map<string, string>(); return { m, lleno: false, getItem: (k: string) => m.get(k) ?? null, setItem(k: string, v: string) { if (this.lleno) throw new Error('lleno'); m.set(k, v); }, removeItem: (k: string) => void m.delete(k) }; };
type P = { nombre: string; dinero: number; casa: object };
/** La cuenta de mentira: guarda por versión, como la de verdad. */
const servidor = () => { const s = { datos: null as unknown, version: 0, caida: false, veces: 0, nube: null as unknown as Nube }; s.nube = { lee: async () => (s.caida ? null : { datos: structuredClone(s.datos), version: s.version }), guarda: async (d, v) => { if (s.caida) return null; if (v !== s.version) return 0; s.datos = structuredClone(d); s.veces++; return ++s.version; } }; return s; };
const aparato = (s: ReturnType<typeof servidor>, c = cajon(), espera = 0) => {
	const a = { p: { nombre: '', dinero: 500, casa: {} } as P, estado: '' as EstadoNube, pregunta: null as null | [unknown, unknown], fallo: 0, c, g: null as unknown as Guardado };
	a.g = new Guardado({ saca: () => structuredClone(a.p), pone: (q) => { a.p = (q as P) ?? { nombre: '', dinero: 500, casa: {} }; }, estado: (e) => { a.estado = e; }, pregunta: (x, y) => { a.pregunta = [x, y]; }, falla: () => { a.fallo++; } }, c, s.nube, espera); const q = a.g.leer(); if (q) a.p = q as P; return a;
};
const ana: Quien = { de: 'ana', nombre: 'Ana', escogido: true, juegos: [] }, beto: Quien = { de: 'beto', nombre: 'Beto', escogido: true, juegos: [] }, juega = (a: ReturnType<typeof aparato>, nombre: string, dinero: number) => { a.p.nombre = nombre; a.p.dinero = dinero; a.g.guardar(); };
describe('la partida no se pierde', () => {
	test('se decide sola solo cuando una partida sale de la otra', () => {
		const m = (version: number, sucia: boolean) => ({ de: 'ana', version, sucia }), hay = (version: number) => ({ hay: true, version }), no = { hay: false, version: 0 };
		expect(queHacer(null, 'ana', no, false)).toBe('nada'); expect(queHacer(null, 'ana', no, true)).toBe('subir'); expect(queHacer(null, 'ana', hay(3), false)).toBe('bajar'); expect(queHacer(null, 'ana', hay(3), true)).toBe('preguntar');
		expect(queHacer(m(3, false), 'ana', hay(3), true)).toBe('nada'); expect(queHacer(m(3, true), 'ana', hay(3), true)).toBe('subir'); expect(queHacer(m(3, false), 'ana', hay(5), true)).toBe('bajar'); expect(queHacer(m(3, true), 'ana', hay(5), true)).toBe('preguntar');
		expect(queHacer(m(3, false), 'beto', no, true)).toBe('preguntar'); expect(queHacer(m(3, false), 'beto', hay(1), true)).toBe('preguntar');
	});
	test('lo que ya se jugó en este navegador sube a la cuenta al entrar, y sigue en otro aparato', async () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 730); await a.g.conectar(ana); expect(a.pregunta).toBeNull(); expect(a.estado).toBe('lista'); expect((s.datos as P).dinero).toBe(730);
		const b = aparato(s); await b.g.conectar(ana); expect(b.p.nombre).toBe('Lola'); expect(b.p.dinero).toBe(730); juega(b, 'Lola', 900); b.g.ya(); await Bun.sleep(5);
		const a2 = aparato(s, a.c); expect(a2.p.dinero).toBe(730); await a2.g.conectar(ana); expect(a2.pregunta).toBeNull(); expect(a2.p.dinero).toBe(900);
	});
	test('con dos partidas distintas se pregunta, y la que no se escoge queda apartada', async () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 730); await a.g.conectar(ana); const b = aparato(s); juega(b, 'Rosa', 80); await b.g.conectar(ana); expect(b.pregunta).not.toBeNull(); expect((s.datos as P).nombre).toBe('Lola');
		juega(b, 'Rosa', 95); b.g.ya(); await Bun.sleep(5); expect((s.datos as P).nombre).toBe('Lola');
		await b.g.escoger('alla'); expect(b.p.nombre).toBe('Lola'); expect((b.g.apartada as P).nombre).toBe('Rosa'); b.g.volver(); expect(b.p.nombre).toBe('Rosa'); expect((b.g.apartada as P).nombre).toBe('Lola');
		const c = aparato(s); juega(c, 'Sol', 10); await c.g.conectar(ana); await c.g.escoger('aqui'); expect((s.datos as P).nombre).toBe('Sol'); expect((c.g.apartada as P).nombre).toBe('Lola');
	});
	test('si otro aparato guardó en el medio, no se pisa: se pregunta', async () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 100); await a.g.conectar(ana); const b = aparato(s); await b.g.conectar(ana); juega(b, 'Lola', 200); b.g.ya(); await Bun.sleep(5); juega(a, 'Lola', 300); a.g.ya(); await Bun.sleep(5);
		expect(a.pregunta).not.toBeNull(); expect((s.datos as P).dinero).toBe(200); expect(a.p.dinero).toBe(300);
	});
	test('en la misma computadora, cada cuenta con la suya', async () => {
		const s = servidor(), t = servidor(), c = cajon(), a = aparato(s, c); juega(a, 'Lola', 100); await a.g.conectar(ana); const b = aparato(t, c); await b.g.conectar(beto); expect(b.pregunta?.[1]).toBeNull(); expect(t.veces).toBe(0); await b.g.escoger('nueva'); expect(b.p.nombre).toBe(''); juega(b, 'Beto', 5);
		b.g.ya(); await Bun.sleep(5); expect((t.datos as P).nombre).toBe('Beto'); expect((s.datos as P).nombre).toBe('Lola'); const a2 = aparato(s, c); await a2.g.conectar(ana); expect(a2.pregunta).not.toBeNull(); await a2.g.escoger('alla'); expect(a2.p.nombre).toBe('Lola');
	});
	test('sin conexión se guarda aquí y se sube después', async () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 100); await a.g.conectar(ana); s.caida = true; juega(a, 'Lola', 150); a.g.ya(); await Bun.sleep(5); expect(a.estado).toBe('falla'); s.caida = false; const a2 = aparato(s, a.c); expect(a2.p.dinero).toBe(150); await a2.g.conectar(ana); expect((s.datos as P).dinero).toBe(150); expect(a2.pregunta).toBeNull();
	});
	test('un guardado dañado abre con el respaldo, y uno lleno avisa una vez', () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 640); aparato(s, a.c); a.c.m.set(LLAVE, '{"nombre":"Lo'); const b = aparato(s, a.c); expect(b.p.nombre).toBe('Lola'); expect(b.p.dinero).toBe(640); b.c.lleno = true; b.g.guardar(); b.g.guardar(); expect(b.fallo).toBe(1);
		const z = new Guardado({ saca: () => ({}), pone: () => {}, estado: () => {}, pregunta: () => {}, falla: () => {} }, null, s.nube); expect(z.leer()).toBeNull(); expect(z.guardar()).toBe(false);
	});
	test('una partida incompleta, pero con nombre, también se abre', () => { const s = servidor(), a = aparato(s); a.c.m.set(LLAVE, '{"nombre":"Lola","guia":4}'); expect(aparato(s, a.c).p.nombre).toBe('Lola'); });
	test('con dos pestañas, la vieja no pisa a la que se está usando', () => {
		const s = servidor(), a = aparato(s); juega(a, 'Lola', 100); const b = aparato(s, a.c); juega(b, 'Lola', 900); a.g.otra(); juega(a, 'Lola', 100); expect(JSON.parse(a.c.m.get(LLAVE)!).dinero).toBe(900); expect(a.g.alDia()).toBe(true); expect(a.p.dinero).toBe(900); expect(a.g.alDia()).toBe(false);
	});
	test('lo que se sube cabe, aunque las fotos no', () => {
		const p = nuevaPartida('abcdef'); p.nombre = 'Lola'; p.casa.fotos = Object.fromEntries(Array.from({ length: 12 }, (_, k) => [`f${k}`, `data:image/webp;base64,${'A'.repeat(60_000)}`])); const q = paraSubir(p) as typeof p & { fecha: number }; expect(JSON.stringify(q).length).toBeLessThan(400_000); expect(q.nombre).toBe('Lola'); expect(q.fecha).toBeGreaterThan(0); expect(leerPartida(JSON.parse(JSON.stringify(q)), 'x').casa.objetos.length).toBe(p.casa.objetos.length); expect(Object.keys(p.casa.fotos).length).toBe(12);
	});
});
