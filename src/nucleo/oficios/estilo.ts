// Estilista: qué piden, qué hay en el perchero y si lo que se armó cumple. Cada pedido tiene al menos una respuesta.
import { PRENDA, PRENDAS, type Parte, type Puesta } from '../ropa';
import type { Losa } from '../../motor/losas';
import { barajar, uno } from './comun';
export type Tono = 'rojo' | 'rosado' | 'anaranjado' | 'amarillo' | 'verde' | 'azul' | 'morado' | 'café' | 'blanco' | 'negro';
export const TONOS: Record<Tono, number> = { rojo: 0xdf2f3c, rosado: 0xff9ec4, anaranjado: 0xff8427, amarillo: 0xffd534, verde: 0x48a94c, azul: 0x2f6fd6, morado: 0x8b4fd0, café: 0x85502f, blanco: 0xfff6e6, negro: 0x2a2440 };
const dicho = (t: Tono) => ({ rojo: 'Rojo', rosado: 'Rosado', anaranjado: 'Anaranjado', amarillo: 'Amarillo', verde: 'Verde', azul: 'Azul', morado: 'Morado', café: 'Marrón', blanco: 'Blanco', negro: 'Negro' })[t].toLowerCase();
const DIBUJO: Partial<Record<Losa, string>> = { rayasH: 'Rayas', puntos: 'Puntos', cuadros: 'Cuadros', flores: 'Flores', estrellas: 'Estrellas', corazones: 'Corazones', frutas: 'Frutas' };
export interface Opcion { p: Puesta | null; tono: Tono | null }
export type Perchero = Partial<Record<Parte, Opcion[]>>;
export type Armado = Partial<Record<Parte, Opcion>>;
export interface Deseo { dice: string; /** Pide que algo no esté. */ sin?: boolean; cumple: (a: Armado) => boolean }
export interface Pedido { saluda: string; deseos: Deseo[]; perchero: Perchero; empieza: Partial<Record<Parte, number>> }
export const HUECOS: Parte[][] = [['cabeza', 'arriba', 'abajo'], ['cabeza', 'arriba', 'abajo', 'zapatos'], ['cabeza', 'arriba', 'abajo', 'zapatos'], ['cabeza', 'lentes', 'arriba', 'abajo', 'zapatos'], ['cabeza', 'lentes', 'arriba', 'abajo', 'zapatos']];
export const CURVA_E = [{ op: 3, de: 2, meta: 5.4 }, { op: 4, de: 2, meta: 5.8 }, { op: 4, de: 3, meta: 5.6 }, { op: 4, de: 3, meta: 5.6 }, { op: 5, de: 4, meta: 5.2 }] as const;
export const TURNO_E = 90;
const SALUDOS = ['Voy para la playa.', 'Hoy hay baile.', 'Me quieren tomar una foto.', 'Voy a visitar a mi abuela.', 'Es mi primer día de trabajo.', 'Me toca cantar en la plaza.', 'Quiero un cambio.', 'Tengo cumpleaños a las tres.', 'Voy a pescar con Don Chelo.', 'Solo quiero sentirme bien.', 'Hoy conozco a mis suegros.', 'Voy a comprar pan, pero con estilo.'];
const TIPO: Record<string, string> = { vestido: 'Un vestido', overol: 'Un overol', abrigo: 'Algo abrigado', falda: 'Una falda', pantalon: 'Pantalón, no falda', botas: 'Botas', chancletas: 'Chancletas', gorra: 'Una gorra', sombrero: 'Un sombrero de ala ancha', lazo: 'Un lazo', corona: 'Flores en la cabeza', orejas: 'Orejitas' };
/** Lo que de verdad se ve: con vestido u overol, lo de abajo no cuenta. */
export function seVe(a: Armado): [Parte, Opcion][] { const tapa = !!(a.arriba?.p && PRENDA.get(a.arriba.p.id)?.entero); return (Object.entries(a) as [Parte, Opcion][]).filter(([k, o]) => o.p && !(tapa && k === 'abajo')); }
const EN: Partial<Record<Parte, string>> = { cabeza: 'En la cabeza, algo', arriba: 'Arriba, algo', abajo: 'Abajo, algo', zapatos: 'En los pies, algo' };
function candidatos(s: Armado, hay: Perchero): Deseo[] {
	const l: Deseo[] = [], v = seVe(s), tonos = v.map(([, o]) => o.tono!), con = (t: Tono) => (a: Armado) => seVe(a).filter(([, o]) => o.tono === t).length, enPerchero = new Set(Object.values(hay).flat().map((o) => o!.tono));
	for (const t of new Set(tonos)) { const n = tonos.filter((q) => q === t).length; l.push({ dice: `Algo ${dicho(t)}`, cumple: (a) => con(t)(a) >= 1 }); if (n >= 2) l.push({ dice: `Dos cosas de color ${dicho(t)}`, cumple: (a) => con(t)(a) >= 2 }); }
	for (const t of Object.keys(TONOS) as Tono[]) if (!tonos.includes(t) && enPerchero.has(t)) l.push({ sin: true, dice: `Nada ${dicho(t)}`, cumple: (a) => con(t)(a) === 0 });
	for (const [k, o] of v) {
		if (EN[k]) l.push({ dice: `${EN[k]} ${dicho(o.tono!)}`, cumple: (a) => seVe(a).some(([q, e]) => q === k && e.tono === o.tono) });
		const d = DIBUJO[o.p!.d]; if (d) l.push({ dice: `Algo con ${d.toLowerCase()}`, cumple: (a) => seVe(a).some(([, e]) => e.p!.d === o.p!.d) });
		const t = PRENDA.get(o.p!.id)!.tipo; if (TIPO[t]) l.push({ dice: TIPO[t], cumple: (a) => seVe(a).some(([, e]) => PRENDA.get(e.p!.id)!.tipo === t) });
	}
	if (s.cabeza) l.push(s.cabeza.p ? { dice: 'Algo en la cabeza', cumple: (a) => !!a.cabeza?.p } : { sin: true, dice: 'La cabeza descubierta', cumple: (a) => !a.cabeza?.p });
	if (s.lentes) l.push(s.lentes.p ? { dice: 'Lentes', cumple: (a) => !!a.lentes?.p } : { sin: true, dice: 'Sin lentes', cumple: (a) => !a.lentes?.p });
	return l;
}
/** Recorre todas las combinaciones del perchero. */
export function* todas(h: Perchero): Generator<Armado> { const k = Object.keys(h) as Parte[]; const ir = function* (n: number, a: Armado): Generator<Armado> { if (n === k.length) { yield a; return; } for (const o of h[k[n]]!) yield* ir(n + 1, { ...a, [k[n]]: o }); }; yield* ir(0, {}); }
const quita = (d: Deseo) => !!d.sin;
export function pedidoDe(nivel: number, r: () => number, antes = ''): Pedido {
	const c = CURVA_E[nivel - 1], huecos = HUECOS[nivel - 1], paleta = barajar(Object.keys(TONOS) as Tono[], r).slice(0, 4 + Math.ceil(nivel / 2));
	for (let intento = 0; ; intento++) {
		const perchero: Perchero = {}, sol: Armado = {};
		for (const k of huecos) {
			const l = barajar(PRENDAS.filter((q) => q.parte === k), r), vacio = k === 'cabeza' || k === 'lentes', ops: Opcion[] = l.slice(0, c.op - (vacio ? 1 : 0)).map((q) => { const tono = uno(paleta, r), d = q.tela && r() < 0.6 ? uno(Object.keys(DIBUJO) as Losa[], r) : 'liso'; return { tono, p: { id: q.id, a: TONOS[tono], b: tono === 'blanco' ? 0xb9adc8 : 0xfff6e6, d } }; });
			if (vacio) ops.push({ p: null, tono: null }); perchero[k] = barajar(ops, r); sol[k] = uno(perchero[k]!, r);
		}
		const cand = barajar(candidatos(sol, perchero), r), deseos: Deseo[] = [], combos = [...todas(perchero)]; let quedan = combos;
		// Cada deseo tiene que cambiar algo: si no descarta nada, sobra.
		for (const d of cand) { if (deseos.length >= c.de) break; if (quita(d) && deseos.some(quita)) continue; const q = quedan.filter(d.cumple); if (q.length && q.length < quedan.length * 0.72) { deseos.push(d); quedan = q; } }
		if ((deseos.length < c.de || quedan.length / combos.length > 0.24) && intento < 200) continue;
		let e: Partial<Record<Parte, number>> = {}; for (let k = 0; k < 40; k++) { e = Object.fromEntries(huecos.map((h) => [h, Math.floor(r() * perchero[h]!.length)])); if (deseos.filter((d) => d.cumple(armar(perchero, e))).length <= Math.floor(c.de / 2)) break; }
		return { saluda: uno(SALUDOS.filter((s) => s !== antes), r), deseos: barajar(deseos, r), perchero, empieza: e };
	}
}
export const armar = (p: Perchero, e: Partial<Record<Parte, number>>): Armado => Object.fromEntries((Object.keys(p) as Parte[]).map((k) => [k, p[k]![e[k] ?? 0]]));
export const valeEstilo = (bien: number, de: number) => Math.pow(bien / de, 1.6);
