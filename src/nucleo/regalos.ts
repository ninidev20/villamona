// El calendario de regalos: uno por cada día de verdad que se entra a jugar. Cuenta los días que se vino, no los del
// calendario: faltar no quita nada ni atrasa. No hay sorteo: los treinta se ven desde el primer día, y quedan escritos en la
// partida para que lo que se vio sea lo que toca, aunque después lleguen muebles nuevos. Al terminarlos aparece otro.
import { nuevoObjeto } from './casa';
import { muebleEnDemo, ropaEnDemo } from './demo';
import { MUEBLE, VENTA } from './muebles';
import { tieneRopa, type Partida } from './partida';
import { PRENDA, PRENDAS } from './ropa';
/** Los días de un calendario. */
export const PAGINA = 30;
export type Regalo = { t: 'monedas'; n: number } | { t: 'mueble' | 'ropa'; id: string };
/** Cómo es una semana: monedas y cosas chicas, y el séptimo es el grande. Entre paréntesis, de qué precio a qué precio. */
const SEMANA: ({ t: 'monedas' } | { t: 'mueble' | 'ropa'; de: number; a: number })[] = [{ t: 'monedas' }, { t: 'mueble', de: 1, a: 60 }, { t: 'ropa', de: 1, a: 60 }, { t: 'monedas' }, { t: 'mueble', de: 40, a: 130 }, { t: 'ropa', de: 40, a: 200 }, { t: 'mueble', de: 130, a: 500 }], ULTIMO = { t: 'mueble', de: 240, a: 900 } as const;
const MONEDAS = [60, 90, 70, 110, 80, 130, 90, 150, 200];
/** Los que se celebran más: uno por semana y el último. */
export const esGrande = (k: number) => k % 7 === 6 || k === PAGINA - 1;
/** Un número fijo para cada persona, página y cosa: a cada quien le tocan otros regalos, y siempre los mismos. */
const turno = (t: string) => { let n = 0x811c9dc5; for (let k = 0; k < t.length; k++) n = Math.imul(n ^ t.charCodeAt(k), 0x01000193) >>> 0; n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d) >>> 0; return (n ^ (n >>> 13)) >>> 0; };
/** Los 30 regalos de un calendario. Lo que se quiere evitar (lo que ya se tiene) solo sale si no queda otra cosa. */
export function pagina(yo: string, cual: number, completa: boolean, evita: ReadonlySet<string> = new Set()): Regalo[] {
	const van = new Set<string>(), muebles = VENTA.filter((m) => !m.col && (completa || muebleEnDemo(m))), ropa = PRENDAS.filter((q) => q.precio > 0 && !q.gratis && (completa || ropaEnDemo(q.id)));
	return Array.from({ length: PAGINA }, (_, k): Regalo => {
		const q = k === PAGINA - 1 ? ULTIMO : SEMANA[k % 7]; if (q.t === 'monedas') return { t: 'monedas', n: MONEDAS[Math.floor(k / 7) * 2 + (k % 7 ? 1 : 0)] };
		const l: { id: string; precio: number }[] = (q.t === 'mueble' ? muebles : ropa).filter((e) => !van.has(e.id)), cabe = l.filter((e) => e.precio >= q.de && e.precio <= q.a), libre = (e: { id: string }) => !evita.has(e.id), id = [cabe.filter(libre), l.filter(libre), cabe, l].find((e) => e.length)!.map((e) => ({ id: e.id, v: turno(`${yo}|${cual}|${k}|${e.id}`) })).sort((a, b) => a.v - b.v)[0].id;
		van.add(id); return { t: q.t, id };
	});
}
const enTexto = (r: Regalo) => (r.t === 'monedas' ? `${r.n}` : `${r.t === 'mueble' ? 'm' : 'r'}:${r.id}`), deTexto = (t: string): Regalo => (t[1] === ':' ? { t: t[0] === 'm' ? 'mueble' : 'ropa', id: t.slice(2) } : { t: 'monedas', n: Number(t) });
/** Los regalos del calendario que va, como quedaron escritos. */
export const calendario = (p: Partida): Regalo[] => p.regalos.l.map(deTexto);
/** Escribe en la partida el calendario que toca, si todavía no está. El primero no evita nada: así salen los mismos 28 a quien ya lo había empezado. */
export function prepararRegalos(p: Partida, completa: boolean) {
	const q = p.regalos, cual = Math.floor(q.n / PAGINA); if (q.cual === cual && q.l.length === PAGINA) return;
	const evita = cual ? new Set([...calendario(p).flatMap((r) => (r.t === 'monedas' ? [] : [r.id])), ...p.ropa, ...[p.casa, ...p.otras].flatMap((c) => [...c.objetos, ...c.almacen].map((o) => o.id))]) : undefined;
	p.regalos = { ...q, cual, l: pagina(p.yo, cual, completa, evita).map(enTexto) };
}
/** El día de verdad, en la hora de quien juega. */
export const diaDeHoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** ¿Hay uno por abrir? Con otro día basta: si el reloj del aparato se atrasa, nadie se queda esperando. */
export const hayRegalo = (p: Partida, hoy: string) => p.regalos.dia !== hoy;
/** Abre el que sigue. Una prenda que ya se tiene se vuelve monedas, lo mismo que cuesta. */
export function abrirRegalo(p: Partida, hoy: string, completa: boolean): { r: Regalo; cambio: number; ultimo: boolean } | null {
	if (!hayRegalo(p, hoy)) return null;
	prepararRegalos(p, completa); const r = calendario(p)[p.regalos.n % PAGINA]; let cambio = 0; p.regalos = { ...p.regalos, n: p.regalos.n + 1, dia: hoy };
	if (r.t === 'monedas') p.dinero += r.n; else if (r.t === 'mueble') p.casa.almacen.unshift(nuevoObjeto(p.casa, r.id)); else if (tieneRopa(p, r.id)) p.dinero += cambio = PRENDA.get(r.id)!.precio; else p.ropa.push(r.id);
	const ultimo = p.regalos.n % PAGINA === 0; if (ultimo) prepararRegalos(p, completa); return { r, cambio, ultimo };
}
export const nombreDeRegalo = (r: Regalo) => (r.t === 'monedas' ? `${r.n} monedas` : r.t === 'mueble' ? MUEBLE.get(r.id)!.nombre : PRENDA.get(r.id)!.nombre);
