// El calendario de regalos: uno por cada día de verdad que se entra a jugar. Cuenta los días que se vino, no los del
// calendario: faltar no quita nada ni atrasa. No hay sorteo: se ve desde antes qué trae cada día.
import { nuevoObjeto } from './casa';
import { muebleEnDemo, ropaEnDemo } from './demo';
import { MUEBLE, VENTA } from './muebles';
import { tieneRopa, type Partida } from './partida';
import { PRENDA, PRENDAS } from './ropa';
/** Cuántos regalos pasan antes de que alguno se pueda repetir. */
export const PAGINA = 28;
export type Regalo = { t: 'monedas'; n: number } | { t: 'mueble' | 'ropa'; id: string };
/** Cómo es una semana: monedas y cosas chicas, y el séptimo es el grande. Entre paréntesis, de qué precio a qué precio. */
const SEMANA: ({ t: 'monedas' } | { t: 'mueble' | 'ropa'; de: number; a: number })[] = [{ t: 'monedas' }, { t: 'mueble', de: 1, a: 60 }, { t: 'ropa', de: 1, a: 60 }, { t: 'monedas' }, { t: 'mueble', de: 40, a: 130 }, { t: 'ropa', de: 40, a: 200 }, { t: 'mueble', de: 130, a: 500 }];
const MONEDAS = [60, 90, 70, 110, 80, 130, 90, 150];
/** Un número fijo para cada persona, página y cosa: a cada quien le tocan otros regalos, y siempre los mismos. */
const turno = (t: string) => { let n = 0x811c9dc5; for (let k = 0; k < t.length; k++) n = Math.imul(n ^ t.charCodeAt(k), 0x01000193) >>> 0; n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d) >>> 0; return (n ^ (n >>> 13)) >>> 0; };
/** Los 28 regalos de una página. */
export function pagina(yo: string, cual: number, completa: boolean): Regalo[] {
	const van = new Set<string>(), muebles = VENTA.filter((m) => !m.col && (completa || muebleEnDemo(m))), ropa = PRENDAS.filter((q) => q.precio > 0 && !q.gratis && (completa || ropaEnDemo(q.id)));
	return Array.from({ length: PAGINA }, (_, k): Regalo => {
		const q = SEMANA[k % 7]; if (q.t === 'monedas') return { t: 'monedas', n: MONEDAS[Math.floor(k / 7) * 2 + (k % 7 ? 1 : 0)] };
		const l: { id: string; precio: number }[] = (q.t === 'mueble' ? muebles : ropa).filter((e) => !van.has(e.id)), cabe = l.filter((e) => e.precio >= q.de && e.precio <= q.a), id = (cabe.length ? cabe : l).map((e) => ({ id: e.id, v: turno(`${yo}|${cual}|${k}|${e.id}`) })).sort((a, b) => a.v - b.v)[0].id;
		van.add(id); return { t: q.t, id };
	});
}
/** El día de verdad, en la hora de quien juega. */
export const diaDeHoy = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** ¿Hay uno por abrir? Con otro día basta: si el reloj del aparato se atrasa, nadie se queda esperando. */
export const hayRegalo = (p: Partida, hoy: string) => p.regalos.dia !== hoy;
/** Abre el que sigue. Una prenda que ya se tiene se vuelve monedas, lo mismo que cuesta. */
export function abrirRegalo(p: Partida, hoy: string, completa: boolean): { r: Regalo; cambio: number } | null {
	if (!hayRegalo(p, hoy)) return null;
	const r = pagina(p.yo, Math.floor(p.regalos.n / PAGINA), completa)[p.regalos.n % PAGINA]; let cambio = 0; p.regalos = { n: p.regalos.n + 1, dia: hoy };
	if (r.t === 'monedas') p.dinero += r.n; else if (r.t === 'mueble') p.casa.almacen.unshift(nuevoObjeto(p.casa, r.id)); else if (tieneRopa(p, r.id)) p.dinero += cambio = PRENDA.get(r.id)!.precio; else p.ropa.push(r.id);
	return { r, cambio };
}
export const nombreDeRegalo = (r: Regalo) => (r.t === 'monedas' ? `${r.n} monedas` : r.t === 'mueble' ? MUEBLE.get(r.id)!.nombre : PRENDA.get(r.id)!.nombre);
