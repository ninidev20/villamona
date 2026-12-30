// La granja: qué se siembra, qué dan los animales, cuánto vale y cómo se mejora.
// Nada se marchita ni se enferma. Regar y dar de comer solo hacen que todo llegue antes.
import { azarDe } from './oficios/comun';
export interface Planta { id: string; nombre: string; /** Más de uno: «3 tomates». */ varios: string; flor?: true; /** Horas del juego que tarda sin regar. */ horas: number; semilla: number; da: number; vale: number; /** Cuánta tierra hay que tener para sembrarla. */ tierra: number; demo?: true; color: number }
const s = (id: string, nombre: string, varios: string, horas: number, semilla: number, da: number, vale: number, tierra: number, color: number, mas: Partial<Planta> = {}): Planta => ({ id, nombre, varios, horas, semilla, da, vale, tierra, color, ...mas });
export const PLANTAS: Planta[] = [
	s('lechuga', 'Lechuga', 'lechugas', 3, 3, 3, 4, 0, 0x86cf5b, { demo: true }), s('zanahoria', 'Zanahoria', 'zanahorias', 4, 4, 3, 6, 0, 0xff8a3c, { demo: true }), s('tomate', 'Tomate', 'tomates', 6, 6, 4, 6, 0, 0xef3f3f, { demo: true }), s('maiz', 'Maíz', 'mazorcas de maíz', 8, 7, 4, 8, 0, 0xffcf3c),
	s('aji', 'Ají', 'ajíes', 7, 8, 5, 6, 1, 0xff5a3c), s('fresa', 'Fresa', 'fresas', 10, 9, 6, 6, 1, 0xef3f6b), s('yuca', 'Yuca', 'yucas', 12, 10, 3, 13, 2, 0x9c6a43), s('pina', 'Piña', 'piñas', 16, 14, 2, 25, 2, 0xffc23c), s('sandia', 'Sandía', 'sandías', 18, 18, 2, 32, 3, 0x3f9d57), s('zapallo', 'Zapallo', 'zapallos', 24, 20, 1, 82, 3, 0xff9a2e),
	s('girasol', 'Girasol', 'girasoles', 6, 6, 2, 13, 0, 0xffc933, { flor: true, demo: true }), s('margarita', 'Margarita', 'margaritas', 4, 4, 3, 7, 0, 0xfff6e6, { flor: true }), s('tulipan', 'Tulipán', 'tulipanes', 8, 8, 3, 11, 1, 0xff7fa4, { flor: true }), s('lavanda', 'Lavanda', 'ramitas de lavanda', 10, 9, 4, 10, 2, 0xa57be8, { flor: true }), s('rosa', 'Rosa', 'rosas', 12, 12, 3, 17, 3, 0xef3f6b, { flor: true }), s('orquidea', 'Orquídea', 'orquídeas', 20, 18, 1, 78, 3, 0xe9d3ff, { flor: true })
];
export const PLANTA = new Map(PLANTAS.map((q) => [q.id, q]));
export type Corral = 'gallinero' | 'corral' | 'establo';
export interface Bicho { id: string; nombre: string; en: Corral; precio: number; /** Lo que da y cada cuánto. */ da: string; horas: number; nombres: string[]; demo?: true }
export const BICHOS: Bicho[] = [
	{ id: 'gallina', nombre: 'Gallina', en: 'gallinero', precio: 60, da: 'huevo', horas: 6, nombres: ['Clara', 'Yema', 'Pluma', 'Coco', 'Maicena', 'Galleta'], demo: true }, { id: 'pato', nombre: 'Pato', en: 'gallinero', precio: 120, da: 'huevoA', horas: 8, nombres: ['Charco', 'Pico', 'Laguna', 'Botas'] },
	{ id: 'oveja', nombre: 'Oveja', en: 'corral', precio: 260, da: 'lana', horas: 14, nombres: ['Nubarrón', 'Motita', 'Suéter', 'Algodón'] }, { id: 'cabra', nombre: 'Cabra', en: 'corral', precio: 320, da: 'queso', horas: 12, nombres: ['Brinca', 'Canela', 'Traviesa', 'Pinta'] },
	{ id: 'vaca', nombre: 'Vaca', en: 'establo', precio: 650, da: 'leche', horas: 10, nombres: ['Manchas', 'Margarita', 'Lola', 'Cremita'] }
];
export const BICHO = new Map(BICHOS.map((b) => [b.id, b]));
export interface Producto { id: string; nombre: string; varios: string; vale: number }
export const PRODUCTOS: Producto[] = [
	...PLANTAS.map(({ id, nombre, varios, vale }) => ({ id, nombre, varios, vale })),
	{ id: 'huevo', nombre: 'Huevo', varios: 'huevos', vale: 9 }, { id: 'huevoA', nombre: 'Huevo azul', varios: 'huevos azules', vale: 14 }, { id: 'lana', nombre: 'Lana', varios: 'madejas de lana', vale: 34 }, { id: 'queso', nombre: 'Queso de cabra', varios: 'quesos de cabra', vale: 32 }, { id: 'leche', nombre: 'Leche', varios: 'botellas de leche', vale: 40 }, { id: 'miel', nombre: 'Miel', varios: 'frascos de miel', vale: 28 }
];
export const PRODUCTO = new Map(PRODUCTOS.map((q) => [q.id, q]));
/** «3 tomates», «1 zapallo». */
export const tantos = (id: string, n: number) => { const q = PRODUCTO.get(id)!; return `${n} ${n === 1 ? q.nombre.toLowerCase() : q.varios}`; };
export type Mejora = 'tierra' | 'regadera' | 'riego' | Corral | 'colmena';
/** Lo que se puede mejorar: el precio de cada paso y lo que trae. */
export const MEJORAS: { id: Mejora; nombre: string; precios: number[]; dice: string[] }[] = [
	{ id: 'tierra', nombre: 'Más tierra', precios: [350, 900, 1800], dice: ['Seis camas más, y semillas de ají, fresa y tulipán', 'Seis camas más, y semillas de yuca, piña y lavanda', 'Las últimas seis, y semillas de sandía, zapallo, rosa y orquídea'] },
	{ id: 'regadera', nombre: 'Regadera grande', precios: [180], dice: ['Riega también las camas que están al lado'] },
	{ id: 'riego', nombre: 'Riego solo', precios: [1500], dice: ['Las camas siempre están regadas, aunque no estés'] },
	{ id: 'gallinero', nombre: 'Gallinero', precios: [300, 800], dice: ['Caben cuatro, y ya puedes traer patos', 'Caben seis'] },
	{ id: 'corral', nombre: 'Corral', precios: [600, 1200], dice: ['Para dos ovejas o cabras', 'Caben cuatro'] },
	{ id: 'establo', nombre: 'Establo', precios: [1400, 2400], dice: ['Para tu primera vaca', 'Caben tres'] },
	{ id: 'colmena', nombre: 'Colmena', precios: [500], dice: ['Da miel, y más rápido mientras más flores tengas'] }
];
export const MEJORA = new Map(MEJORAS.map((m) => [m.id, m]));
const CABEN: Record<Corral, number[]> = { gallinero: [2, 4, 6], corral: [0, 2, 4], establo: [0, 1, 3] };
export const POR_TIERRA = 6, CAMAS = 24, AGUA = 8, COMIDA = 12, MIEL = 8, GUARDA = 2, PEDIDOS = 3;
/** Una hora del juego dura 50 segundos de verdad. */
export const MS_HORA = 50_000;
export interface Cama { id: string; /** Horas que lleva creciendo. */ c: number; /** Horas de agua que le quedan. */ r: number }
export interface Ser { n: number; id: string; nombre: string; /** Horas que lleva juntando lo suyo. */ c: number; /** Último día que se le hizo cariño. */ mimo: number }
export interface Pedido { de: string; pide: [string, number][]; paga: number; /** Si está vacío, horas que faltan para que llegue otro. */ falta: number }
export interface Granja {
	/** Hasta qué hora del juego y del reloj está al día. */
	h: number; ms: number; camas: (Cama | null)[]; cesta: Record<string, number>; seres: Ser[]; m: Record<Mejora, number>; comida: number; miel: number; semilla: string; pedidos: Pedido[]; /** Cuántos pedidos han llegado. */ np: number; vendido: number; /** Ya la conoce. */ vino: boolean;
}
export const granjaNueva = (): Granja => ({ h: -1, ms: 0, camas: Array(CAMAS).fill(null), cesta: {}, seres: [], m: { tierra: 0, regadera: 0, riego: 0, gallinero: 0, corral: 0, establo: 0, colmena: 0 }, comida: 0, miel: 0, semilla: 'lechuga', pedidos: [], np: 0, vendido: 0, vino: false });
export const camasDe = (g: Granja) => (g.m.tierra + 1) * POR_TIERRA;
export const caben = (g: Granja, en: Corral) => CABEN[en][g.m[en]];
export const viven = (g: Granja, en: Corral) => g.seres.filter((q) => BICHO.get(q.id)!.en === en);
export const lista = (c: Cama | null) => !!c && c.c >= PLANTA.get(c.id)!.horas;
/** Cuántas cosas tiene un animal para recoger. */
export const tiene = (q: Ser) => Math.floor(q.c / BICHO.get(q.id)!.horas + 1e-6);
export const mielLista = (g: Granja) => Math.floor(g.miel / MIEL + 1e-6);
export const mejoraEnDemo = (_m: Mejora) => false;
/** Todo lo que está esperando que lo recojan. */
export const porRecoger = (g: Granja) => g.camas.filter(lista).length + g.seres.reduce((n, q) => n + tiene(q), 0) + mielLista(g);
export const seSiembra = (g: Granja, q: Planta, completa: boolean) => q.tierra <= g.m.tierra && (completa || !!q.demo);
/** Lo que un vecino puede pedir: lo que ya se sabe producir. */
const posibles = (g: Granja, completa: boolean) => [...PLANTAS.filter((q) => seSiembra(g, q, completa)).map((q) => q.id), ...new Set(g.seres.map((q) => BICHO.get(q.id)!.da)), ...(g.m.colmena ? ['miel'] : [])];
function pedir(g: Granja, completa: boolean, gente: string[]): Pedido {
	const r = azarDe(g.np * 6151 + 77), l = posibles(g, completa), otros = gente.filter((q) => !g.pedidos.some((p) => p.de === q)), de = (otros.length ? otros : gente)[Math.floor(r() * (otros.length || gente.length))], pide: [string, number][] = []; g.np++;
	for (let k = 0, n = l.length > 2 && r() > 0.45 ? 2 : 1; k < n; k++) { const quedan = l.filter((id) => !pide.some((q) => q[0] === id)), id = quedan[Math.floor(r() * quedan.length)], v = PRODUCTO.get(id)!.vale; pide.push([id, v > 40 ? 1 : v > 20 ? 1 + Math.floor(r() * 2) : 2 + Math.floor(r() * 4)]); }
	return { de, pide, paga: Math.round(pide.reduce((t, [id, n]) => t + PRODUCTO.get(id)!.vale * n, 0) * 1.6) + 6, falta: 0 };
}
/** Pasa el tiempo que haya corrido, en el juego o en el reloj, lo que sea más. Con lluvia todo queda regado. */
export function alDia(g: Granja, hora: number, ms: number, completa: boolean, gente: string[], llueve = false) {
	const antes = g.h < 0, d = antes ? 0 : Math.max(0, Math.min(72, hora - g.h), Math.min(72, (ms - g.ms) / MS_HORA)); g.h = hora; g.ms = ms;
	for (const c of g.camas) if (c) { const agua = g.m.riego ? d : Math.min(c.r, d); c.c = Math.min(PLANTA.get(c.id)!.horas, c.c + d + agua); c.r = llueve || g.m.riego ? AGUA : Math.max(0, c.r - d); }
	const come = Math.min(g.comida, d); g.comida = Math.max(0, g.comida - d); for (const q of g.seres) q.c = Math.min(BICHO.get(q.id)!.horas * GUARDA, q.c + d + come);
	if (g.m.colmena) g.miel = Math.min(MIEL * GUARDA, g.miel + d * (0.5 + Math.min(1.5, g.camas.filter((c) => c && PLANTA.get(c.id)!.flor).length * 0.25)));
	while (g.pedidos.length < PEDIDOS) g.pedidos.push(pedir(g, completa, gente)); g.pedidos.forEach((p, k) => { if (p.falta > 0) { p.falta = Math.max(0, p.falta - d); if (!p.falta) g.pedidos[k] = pedir(g, completa, gente); } });
}
const suma = (g: Granja, id: string, n: number) => { g.cesta[id] = Math.min(9999, (g.cesta[id] ?? 0) + n); };
type Caja = { granja: Granja; dinero: number };
export function sembrar(p: Caja, k: number, id: string, completa: boolean): boolean {
	const g = p.granja, q = PLANTA.get(id); if (!q || k < 0 || k >= camasDe(g) || g.camas[k] || !seSiembra(g, q, completa) || p.dinero < q.semilla) return false;
	p.dinero -= q.semilla; g.semilla = id; g.camas[k] = { id, c: 0, r: g.m.riego ? AGUA : 0 }; return true;
}
/** Las camas que toca el agua: con la regadera grande, también las de al lado. Van de seis en seis por fila. */
export function regar(g: Granja, k: number): number[] {
	const al = g.m.regadera ? [k, ...(k % 6 ? [k - 1] : []), ...(k % 6 < 5 ? [k + 1] : []), k - 6, k + 6] : [k], l = al.filter((n) => { const c = g.camas[n]; return !!c && !lista(c) && c.r < AGUA; }); for (const n of l) g.camas[n]!.r = AGUA; return l;
}
export function cosechar(g: Granja, k: number): [string, number] | null { const c = g.camas[k]; if (!c || !lista(c)) return null; const q = PLANTA.get(c.id)!; g.camas[k] = null; suma(g, q.id, q.da); return [q.id, q.da]; }
export function recoger(g: Granja, n: number): [string, number] | null { const q = g.seres.find((e) => e.n === n); if (!q) return null; const c = tiene(q), b = BICHO.get(q.id)!; if (!c) return null; q.c -= c * b.horas; suma(g, b.da, c); return [b.da, c]; }
export function sacarMiel(g: Granja): number { const n = mielLista(g); if (n) { g.miel -= n * MIEL; suma(g, 'miel', n); } return n; }
export const COMEDERO = 5, COMEN = ['lechuga', 'zanahoria', 'maiz'];
/** Llena el comedero con algo de la cesta, o con maíz comprado si no hay. Dice qué se usó. */
export function darComida(p: Caja): string | null { const g = p.granja; if (g.comida > COMIDA - 1 || !g.seres.length) return null; const id = COMEN.find((q) => (g.cesta[q] ?? 0) > 0); if (id) quita(g, id, 1); else if (p.dinero >= COMEDERO) p.dinero -= COMEDERO; else return null; g.comida = COMIDA; return id ?? 'compra'; }
const quita = (g: Granja, id: string, n: number) => { const q = (g.cesta[id] ?? 0) - n; if (q > 0) g.cesta[id] = q; else delete g.cesta[id]; };
export function traerBicho(p: Caja, id: string, completa: boolean): Ser | null {
	const g = p.granja, b = BICHO.get(id); if (!b || (!completa && !b.demo) || (id === 'pato' && !g.m.gallinero) || p.dinero < b.precio || viven(g, b.en).length >= caben(g, b.en)) return null;
	p.dinero -= b.precio; const n = Math.max(0, ...g.seres.map((q) => q.n)) + 1, usados = new Set(g.seres.map((q) => q.nombre)), q: Ser = { n, id, nombre: b.nombres.find((e) => !usados.has(e)) ?? b.nombre, c: b.horas / 2, mimo: -1 }; g.seres.push(q); return g.seres.at(-1)!;
}
export const precioMejora = (g: Granja, m: Mejora): number | null => MEJORA.get(m)!.precios[g.m[m]] ?? null;
export function mejorar(p: Caja, m: Mejora): boolean { const v = precioMejora(p.granja, m); if (v === null || p.dinero < v) return false; p.dinero -= v; p.granja.m[m]++; return true; }
export function vender(p: Caja, id: string, n: number): number { const g = p.granja, hay = Math.min(n, g.cesta[id] ?? 0); if (hay <= 0) return 0; const v = hay * PRODUCTO.get(id)!.vale; quita(g, id, hay); p.dinero += v; g.vendido += v; return v; }
export const valeTodo = (g: Granja) => Object.entries(g.cesta).reduce((t, [id, n]) => t + n * PRODUCTO.get(id)!.vale, 0);
export const alcanza = (g: Granja, q: Pedido) => !q.falta && q.pide.every(([id, n]) => (g.cesta[id] ?? 0) >= n);
/** Entrega un pedido: paga mejor que el puesto y otro vecino llega un rato después. */
export function entregar(p: Caja, k: number): Pedido | null { const g = p.granja, q = g.pedidos[k]; if (!q || !alcanza(g, q)) return null; for (const [id, n] of q.pide) quita(g, id, n); p.dinero += q.paga; g.vendido += q.paga; g.pedidos[k] = { de: '', pide: [], paga: 0, falta: 3 }; return q; }
/** Pasa de este pedido: llega otro en un rato. */
export function pasar(g: Granja, k: number) { if (g.pedidos[k] && !g.pedidos[k].falta) g.pedidos[k] = { de: '', pide: [], paga: 0, falta: 1 }; }
export function leerGranja(q: unknown, esVecino: (id: string) => boolean): Granja {
	const g = granjaNueva(), o = q as Partial<Granja> | null; if (!o || typeof o !== 'object') return g;
	const num = (v: unknown, tope: number, si = 0) => (typeof v === 'number' && isFinite(v) ? Math.max(0, Math.min(tope, v)) : si), ent = (v: unknown, tope: number) => Math.floor(num(v, tope));
	g.h = typeof o.h === 'number' && isFinite(o.h) && o.h >= 0 ? o.h : -1; g.ms = num(o.ms, 9e15); if (g.h < 0) g.ms = 0; for (const m of MEJORAS) g.m[m.id] = ent(o.m?.[m.id], m.precios.length);
	if (Array.isArray(o.camas)) g.camas = g.camas.map((_, k) => { const c = o.camas![k], t = c && PLANTA.get(c.id); return t && k < camasDe(g) ? { id: t.id, c: num(c.c, t.horas), r: num(c.r, AGUA) } : null; });
	if (o.cesta && typeof o.cesta === 'object') for (const t of PRODUCTOS) { const n = ent(o.cesta[t.id], 9999); if (n) g.cesta[t.id] = n; }
	if (Array.isArray(o.seres)) for (const e of o.seres.slice(0, 40)) { const b = e && BICHO.get(e.id); if (!b || viven(g, b.en).length >= caben(g, b.en) || g.seres.some((w) => w.n === e.n) || !Number.isInteger(e.n)) continue; g.seres.push({ n: e.n, id: b.id, nombre: typeof e.nombre === 'string' && e.nombre.trim() ? e.nombre.trim().slice(0, 12) : b.nombre, c: num(e.c, b.horas * GUARDA), mimo: Number.isInteger(e.mimo) ? e.mimo : -1 }); }
	g.comida = num(o.comida, COMIDA); g.miel = num(o.miel, MIEL * GUARDA); if (PLANTA.has(o.semilla!)) g.semilla = o.semilla!; g.np = ent(o.np, 1e7); g.vendido = ent(o.vendido, 1e9); g.vino = o.vino === true;
	if (Array.isArray(o.pedidos)) g.pedidos = o.pedidos.slice(0, PEDIDOS).filter((e) => e && typeof e === 'object').flatMap((e) => { const falta = num(e.falta, 12); if (falta) return [{ de: '', pide: [], paga: 0, falta }]; const pide = Array.isArray(e.pide) ? e.pide.filter((w) => Array.isArray(w) && PRODUCTO.has(w[0]) && Number.isInteger(w[1]) && w[1] > 0 && w[1] < 20).slice(0, 3) : []; return pide.length && esVecino(e.de) ? [{ de: e.de, pide: pide.map(([a, b]) => [a, b] as [string, number]), paga: ent(e.paga, 2000), falta: 0 }] : []; });
	return g;
}
