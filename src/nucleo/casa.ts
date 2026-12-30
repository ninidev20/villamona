// Una casa y sus cosas. Aquí están las reglas de dónde cabe cada mueble; no sabe nada de dibujar.
// Cada objeto tiene un número propio y la casa tiene dueño: así la misma casa puede vivir mañana en una
// ciudad con más gente, y hoy la pueden arreglar entre varios sin pisarse.
import { DISENOS, type Losa } from '../motor/losas';
import { MUEBLE, type Mueble } from './muebles';

export interface Objeto { n: number; id: string; x: number; z: number; /** Giro en octavos de vuelta. */ g: number; a: number; b: number; d: Losa; /** Encima de quién está. */ en?: number; /** Altura, para lo de pared. */ y?: number; /** Prendido. */ on?: boolean; /** Qué foto lleva, si es un marco. */ f?: string }
export interface Cuarto { pared: number; pared2: number; papel: Losa; piso: Losa; tono: number }
export interface Casa { dueno: string; /** Qué vivienda es. */ tipo: Vivienda; cuartos: Cuarto[]; fachada: { pared: number; techo: number; puerta: number }; objetos: Objeto[]; /** Lo guardado: muebles comprados que no están puestos. */ almacen: Objeto[]; sigue: number; /** Las fotos de los marcos de esta casa, en JPEG chiquito. */ fotos?: Record<string, string> }

export interface Sitio { x0: number; x1: number; z0: number; z1: number; alto: number; puerta: number; /** Medias paredes: en qué x están y hasta qué z llegan. Cada una separa un cuarto del siguiente. */ cortes?: [number, number][]; /** El último cuarto está al aire libre. */ fuera?: boolean; /** De qué x a qué x la pared de atrás es de vidrio. */ ventanal?: [number, number] }
export type Vivienda = 'mar' | 'patio' | 'altos' | 'apto' | 'cabana' | 'bote';
/** Los barrios al aire libre. */
export type Barrio = 'calle' | 'centro' | 'cerro' | 'playa' | 'granja' | 'pueblito';
/** Las viviendas, en metros, con la puerta en +Z. */
export const VIVIENDAS: Record<Vivienda, { nombre: string; barrio: Barrio; dice: string; precio: number; cuartos: string[]; sitio: Sitio }> = {
	mar: { nombre: 'Casa del mar', barrio: 'calle', dice: 'Donde empezó todo. Una sala y un cuarto.', precio: 0, cuartos: ['Sala', 'Cuarto'], sitio: { x0: -5, x1: 5, z0: -3.5, z1: 3.5, alto: 2.35, puerta: -2.4, cortes: [[1.6, 0.9]] } },
	patio: { nombre: 'Casa con patio', barrio: 'calle', dice: 'Sala, cuarto y un patio con grama para tus matas.', precio: 1800, cuartos: ['Sala', 'Cuarto', 'Patio'], sitio: { x0: -6.5, x1: 7.5, z0: -3.5, z1: 3.5, alto: 2.35, puerta: -3.6, cortes: [[-0.4, 0.9], [3.2, 0.4]], fuera: true } },
	altos: { nombre: 'Casa de altos', barrio: 'calle', dice: 'Dos pisos por fuera. Sala, cocina, cuarto y terraza.', precio: 4500, cuartos: ['Sala', 'Cocina', 'Cuarto', 'Terraza'], sitio: { x0: -8.5, x1: 8.5, z0: -4, z1: 4, alto: 2.5, puerta: -5.6, cortes: [[-2.6, 0.6], [1, 0.9], [4.8, 0.6]], fuera: true } },
	apto: { nombre: 'Apartamento del centro', barrio: 'centro', dice: 'Cuarto piso, con un ventanal que ve toda la ciudad. Sala, cocina, cuarto y balcón.', precio: 7500, cuartos: ['Sala', 'Cocina', 'Cuarto', 'Balcón'], sitio: { x0: -8.5, x1: 8.5, z0: -4, z1: 4, alto: 2.7, puerta: -4.6, cortes: [[-0.6, 0.2], [2.6, 0.9], [6, 0.6]], fuera: true, ventanal: [-7.9, -1.2] } },
	cabana: { nombre: 'Cabaña del cerro', barrio: 'cerro', dice: 'De troncos, con chimenea y olor a pino. Sala grande, cuarto y un patio con vista.', precio: 6000, cuartos: ['Sala', 'Cuarto', 'Patio'], sitio: { x0: -7, x1: 7.5, z0: -4, z1: 4, alto: 2.9, puerta: -3.6, cortes: [[0.8, 0.9], [4.2, 0.6]], fuera: true } },
	bote: { nombre: 'Bote de vivir', barrio: 'cerro', dice: 'Se mece poquito. Camarote, cocina, cuarto y cubierta al sol.', precio: 9500, cuartos: ['Camarote', 'Cocina', 'Cuarto', 'Cubierta'], sitio: { x0: -9, x1: 9, z0: -3.1, z1: 3.1, alto: 2.3, puerta: -5.4, cortes: [[-3, 0.4], [0.8, 0.6], [4.6, 0.2]], fuera: true } }
};
export const TIPOS = Object.keys(VIVIENDAS) as Vivienda[];
export const CASA = VIVIENDAS.mar.sitio;
export const sitioDe = (c: Casa): Sitio => VIVIENDAS[c.tipo].sitio;
/** Hasta dónde hay techo y paredes. */
export const techado = (s: Sitio) => (s.fuera ? s.cortes!.at(-1)![0] : s.x1);
export const PASO_REJA = 0.125;
export const PISOS: { id: Losa; nombre: string }[] = [{ id: 'tablas', nombre: 'Tablas' }, { id: 'espiga', nombre: 'Espiga' }, { id: 'damero', nombre: 'Damero' }, { id: 'baldosa', nombre: 'Baldosa' }, { id: 'peluche', nombre: 'Alfombrado' }, { id: 'adoquin', nombre: 'Piedra' }, { id: 'grama', nombre: 'Grama' }, { id: 'arena', nombre: 'Arena' }];
export const PAPELES: { id: Losa; nombre: string }[] = [{ id: 'pared', nombre: 'Pintura lisa' }, { id: 'listones', nombre: 'Listones' }, ...DISENOS.filter((d) => d.id !== 'liso'), { id: 'ladrillo', nombre: 'Ladrillo' }];
export const cuartoDe = (x: number, s: Sitio) => (s.cortes ?? []).filter(([c]) => x > c).length;

/** Medio ancho y medio fondo ya girados. */
export function huella(m: Mueble, g: number): [number, number] {
	const a = (g * Math.PI) / 4, c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a));
	return [(m.w * c + m.d * s) / 2, (m.w * s + m.d * c) / 2];
}
/** Si dos rectángulos girados se tocan (ejes separadores). */
export function chocan(ax: number, az: number, aw: number, ad: number, ag: number, bx: number, bz: number, bw: number, bd: number, bg: number, aire = 0.03): boolean {
	const e = (g: number) => { const q = (g * Math.PI) / 4; return [[Math.cos(q), -Math.sin(q)], [Math.sin(q), Math.cos(q)]]; }, A = e(ag), B = e(bg), dx = bx - ax, dz = bz - az;
	for (const [x, z] of [...A, ...B]) {
		const p = (E: number[][], w: number, d: number) => (Math.abs(E[0][0] * x + E[0][1] * z) * w) / 2 + (Math.abs(E[1][0] * x + E[1][1] * z) * d) / 2;
		if (Math.abs(dx * x + dz * z) >= p(A, aw, ad) + p(B, bw, bd) - aire) return false;
	}
	return true;
}
export const alturaDe = (o: Objeto, casa: Casa): number => {
	if (o.y !== undefined) return o.y;
	const b = o.en !== undefined ? casa.objetos.find((q) => q.n === o.en) : undefined;
	return b ? (MUEBLE.get(b.id)?.tapa ?? 0) : MUEBLE.get(o.id)?.va === 'plano' ? 0.002 + (o.n % 7) * 0.0012 : 0;
};
const reja = (v: number, paso = PASO_REJA) => Math.round(v / paso) * paso;

/** Acomoda un objeto donde señala el dedo: a la pared, encima de una mesa o en el piso. No lo pone todavía. */
export function acomodar(o: Objeto, x: number, z: number, y: number, casa: Casa, s: Sitio = sitioDe(casa), libre = false): Objeto {
	const m = MUEBLE.get(o.id)!, r: Objeto = { ...o };
	delete r.en;
	if (m.va === 'pared') {
		// La pared más cercana manda; la del frente también vale. Al aire libre no hay donde colgar.
		const x1 = techado(s), d = [z - s.z0, x - s.x0, s.fuera ? 99 : s.x1 - x, s.z1 - z], k = d.indexOf(Math.min(...d)), w = m.w / 2 + 0.03, h = m.h / 2;
		r.g = [0, 2, 6, 4][k];
		if (k === 0 || k === 3) { r.x = Math.min(x1 - w, Math.max(s.x0 + w, libre ? x : reja(x))); r.z = k ? s.z1 : s.z0; } else { r.z = Math.min(s.z1 - w, Math.max(s.z0 + w, libre ? z : reja(z))); r.x = k === 1 ? s.x0 : s.x1; }
		r.y = Math.min(s.alto - h - 0.04, Math.max(h + 0.25, reja(y, 0.05)));
		return r;
	}
	delete r.y;
	if (m.va === 'encima') {
		// Si debajo hay una mesa, se sube.
		const mesa = casa.objetos.filter((q) => q.n !== o.n && MUEBLE.get(q.id)?.tapa !== undefined && q.en === undefined).find((q) => { const t = MUEBLE.get(q.id)!, a = (q.g * Math.PI) / 4, dx = x - q.x, dz = z - q.z, u = dx * Math.cos(a) - dz * Math.sin(a), v = dx * Math.sin(a) + dz * Math.cos(a); return Math.abs(u) < t.w / 2 && Math.abs(v) < t.d / 2; });
		if (mesa) {
			const t = MUEBLE.get(mesa.id)!, a = (mesa.g * Math.PI) / 4, dx = x - mesa.x, dz = z - mesa.z, tw = Math.max(0, t.w / 2 - Math.min(m.w, t.w) * 0.42), td = Math.max(0, t.d / 2 - Math.min(m.d, t.d) * 0.42);
			const u = Math.min(tw, Math.max(-tw, dx * Math.cos(a) - dz * Math.sin(a))), v = Math.min(td, Math.max(-td, dx * Math.sin(a) + dz * Math.cos(a)));
			r.x = mesa.x + u * Math.cos(a) + v * Math.sin(a); r.z = mesa.z - u * Math.sin(a) + v * Math.cos(a); r.en = mesa.n;
			return r;
		}
	}
	const [w, d] = huella(m, r.g);
	r.x = Math.min(s.x1 - w, Math.max(s.x0 + w, libre ? x : reja(x))); r.z = Math.min(s.z1 - d, Math.max(s.z0 + d, libre ? z : reja(z)));
	return r;
}
/** Las medias paredes, como cajas. */
export const mediasParedes = (s: Sitio) => (s.cortes ?? []).map(([x, z]) => ({ x, z: (s.z0 + z) / 2, w: 0.14, d: z - s.z0 }));
/** Si cabe ahí. Las alfombras no estorban; dos cosas pueden compartir mesa si no se pisan. */
export function cabe(o: Objeto, casa: Casa, s: Sitio = sitioDe(casa)): boolean {
	const m = MUEBLE.get(o.id)!;
	if (m.va === 'pared') {
		// Del vidrio no se cuelga nada.
		if (s.ventanal && o.g === 0 && o.x + m.w / 2 > s.ventanal[0] && o.x - m.w / 2 < s.ventanal[1]) return false;
		const eje = o.g === 0 || o.g === 4;
		if (o.g === 4 && Math.abs(o.x - s.puerta) < m.w / 2 + 0.55 && o.y! - m.h / 2 < 1.9) return false;
		return !casa.objetos.some((q) => { const t = MUEBLE.get(q.id)!; return q.n !== o.n && t.va === 'pared' && q.g === o.g && Math.abs(eje ? q.x - o.x : q.z - o.z) < (m.w + t.w) / 2 - 0.02 && Math.abs(q.y! - o.y!) < (m.h + t.h) / 2 - 0.02; });
	}
	if (m.va === 'plano') return true;
	if (o.en === undefined && mediasParedes(s).some((q) => chocan(o.x, o.z, m.w, m.d, o.g, q.x, q.z, q.w, q.d, 0))) return false;
	// La entrada queda libre.
	if (o.en === undefined && chocan(o.x, o.z, m.w, m.d, o.g, s.puerta, s.z1 - 0.3, 0.8, 0.6, 0)) return false;
	return !casa.objetos.some((q) => { const t = MUEBLE.get(q.id)!; return q.n !== o.n && t.va !== 'pared' && t.va !== 'plano' && q.en === o.en && q.n !== o.en && chocan(o.x, o.z, m.w, m.d, o.g, q.x, q.z, t.w, t.d, q.g, o.en === undefined ? 0.03 : 0.08); });
}
/** Lo que va encima se mueve y gira con su mesa. */
export function arrastrar(casa: Casa, antes: Objeto, ahora: Objeto) {
	const g = ((ahora.g - antes.g) * Math.PI) / 4, c = Math.cos(g), s = Math.sin(g);
	for (const q of casa.objetos) if (q.en === ahora.n) { const dx = q.x - antes.x, dz = q.z - antes.z; q.x = ahora.x + dx * c + dz * s; q.z = ahora.z - dx * s + dz * c; q.g = (q.g + ahora.g - antes.g + 8) % 8; }
}

// ── Cambios: lo mismo sirve para deshacer y para mandárselo a un amigo ──
export type Cambio =
	| { t: 'pon'; o: Objeto }
	| { t: 'guarda'; n: number }
	| { t: 'cuarto'; k: number; c: Cuarto }
	| { t: 'fachada'; f: Casa['fachada'] };
/** Aplica un cambio y devuelve el que lo deshace, o null si no se pudo. */
export function aplicar(casa: Casa, c: Cambio): Cambio | null {
	if (c.t === 'pon') {
		if (!MUEBLE.has(c.o.id)) return null;
		const i = casa.objetos.findIndex((q) => q.n === c.o.n);
		if (i >= 0) { const antes = casa.objetos[i]; if (antes.id !== c.o.id) return null; casa.objetos[i] = { ...c.o }; arrastrar(casa, antes, casa.objetos[i]); return { t: 'pon', o: antes }; }
		const j = casa.almacen.findIndex((q) => q.n === c.o.n);
		if (j < 0 || casa.almacen[j].id !== c.o.id) return null;
		casa.almacen.splice(j, 1); casa.objetos.push({ ...c.o });
		return { t: 'guarda', n: c.o.n };
	}
	if (c.t === 'guarda') {
		const i = casa.objetos.findIndex((q) => q.n === c.n);
		if (i < 0) return null;
		const [o] = casa.objetos.splice(i, 1);
		// Lo que tenía encima también se guarda.
		for (const q of casa.objetos.filter((e) => e.en === o.n)) aplicar(casa, { t: 'guarda', n: q.n });
		casa.almacen.unshift({ ...o });
		return { t: 'pon', o };
	}
	if (c.t === 'cuarto') { const antes = casa.cuartos[c.k]; if (!antes) return null; casa.cuartos[c.k] = { ...c.c }; return { t: 'cuarto', k: c.k, c: antes }; }
	const antes = casa.fachada; casa.fachada = { ...c.f }; return { t: 'fachada', f: antes };
}
export function nuevoObjeto(casa: Casa, id: string): Objeto { const m = MUEBLE.get(id)!; return { n: casa.sigue++, id, x: 0, z: 0, g: 0, a: m.a, b: m.b, d: m.disenoA ?? 'liso', ...(m.luz || m.usa === 'tele' ? { on: true } : {}) }; }

const cu = (pared: number, pared2: number, papel: Losa, piso: Losa, tono: number): Cuarto => ({ pared, pared2, papel, piso, tono });
const PINTURA: Record<Vivienda, { cuartos: Cuarto[]; fachada: Casa['fachada'] }> = {
	mar: { cuartos: [cu(0xa6ece0, 0xfff6e6, 'pared', 'tablas', 0xdba869), cu(0xffc2cf, 0xfff6e6, 'rayas', 'espiga', 0xf0d3a4)], fachada: { pared: 0xffd98a, techo: 0xe8543a, puerta: 0x148a94 } },
	apto: { cuartos: [cu(0xf6d5e8, 0xfff6e6, 'pared', 'espiga', 0xc98a5a), cu(0xaddcff, 0xfff6e6, 'cuadros', 'damero', 0xfff6e6), cu(0xdcc3ff, 0xfff6e6, 'estrellas', 'tablas', 0xe8c79a), cu(0xfff6e6, 0xfff6e6, 'pared', 'baldosa', 0xf2c9a8)], fachada: { pared: 0xff9f86, techo: 0x6a3fb0, puerta: 0x35c3b8 } },
	patio: { cuartos: [cu(0xffd98a, 0xfff6e6, 'pared', 'espiga', 0xb97a45), cu(0xaddcff, 0xfff6e6, 'estrellas', 'tablas', 0xf0d3a4), cu(0xfff6e6, 0xfff6e6, 'pared', 'grama', 0x8fd46a)], fachada: { pared: 0xaddcff, techo: 0x2c62c9, puerta: 0xffb52e } },
	altos: { cuartos: [cu(0xffc2cf, 0xfff6e6, 'pared', 'tablas', 0xdba869), cu(0xfff6e6, 0xffb52e, 'cuadros', 'damero', 0x9edccf), cu(0xdcc3ff, 0xfff6e6, 'flores', 'espiga', 0xf0d3a4), cu(0xfff6e6, 0xfff6e6, 'pared', 'baldosa', 0xffc9a8)], fachada: { pared: 0xffc2cf, techo: 0x6a3fb0, puerta: 0xfff6e6 } },
	cabana: { cuartos: [cu(0xe8c79a, 0xfff6e6, 'listones', 'tablas', 0xb97a45), cu(0xd8ee9a, 0xfff6e6, 'hojas', 'espiga', 0xdba869), cu(0xfff6e6, 0xfff6e6, 'pared', 'grama', 0x86cf5b)], fachada: { pared: 0xc98a5a, techo: 0x3f9d57, puerta: 0xef3f6b } },
	bote: { cuartos: [cu(0xfff6e6, 0x57a8f0, 'rayasH', 'tablas', 0xe8c79a), cu(0xaddcff, 0xfff6e6, 'olas', 'damero', 0xfff6e6), cu(0xffc2cf, 0xfff6e6, 'listones', 'tablas', 0xdba869), cu(0xfff6e6, 0xfff6e6, 'pared', 'tablas', 0xe0b377)], fachada: { pared: 0xfff6e6, techo: 0x35c3b8, puerta: 0xffb52e } }
};
/** Una casa recién entregada: pintada, con sus ventanas y lo demás por estrenar. La primera trae unas cositas. */
export function casaInicial(dueno: string, tipo: Vivienda = 'mar'): Casa {
	const s = VIVIENDAS[tipo].sitio, c: Casa = { fotos: {}, dueno, tipo, sigue: 1, ...structuredClone(PINTURA[tipo]), objetos: [], almacen: [] };
	const pon = (id: string, x: number, z: number, g = 0, y?: number, mas: Partial<Objeto> = {}) => { c.objetos.push({ ...nuevoObjeto(c, id), x, z, g, ...(y === undefined ? {} : { y }), ...mas }); };
	if (tipo !== 'mar') { const bordes = [s.x0, ...s.cortes!.map((q) => q[0])]; for (let k = 0; k + 1 < bordes.length; k++) if (!s.ventanal || k) pon('ventana', (bordes[k] + bordes[k + 1]) / 2, s.z0, 0, 1.3); pon('ventana', s.x0, 0.5, 2, 1.3); return c; }
	pon('ventana', -2.4, -3.5, 0, 1.3); pon('ventana', 3.4, -3.5, 0, 1.3); pon('ventana', -5, 0.5, 2, 1.3);
	pon('cama', 3.6, -2.5); pon('ropero', 2.4, -3.2); pon('tapete', -2.4, -1.2); pon('sofa', -2.4, -2.6); pon('lampara', -4.4, -2.9);
	for (const id of ['mesita', 'monstera', 'velador', 'lamparita', 'paisaje', 'osito']) c.almacen.push(nuevoObjeto(c, id));
	return c;
}
/** Pasa lo guardado de una casa a otra: al mudarse, las cajas se van contigo. */
export function llevarCajas(de: Casa, a: Casa) { for (const o of de.almacen.splice(0).reverse()) { if (o.f && de.fotos?.[o.f]) (a.fotos ??= {})[o.f] = de.fotos[o.f]; const q = { ...o, n: a.sigue++ }; delete q.en; a.almacen.unshift(q); } limpiarFotos(de); }
/** Cuántas fotos caben en una casa. */
export const TOPE_FOTOS = 12;
/** Bota las fotos que ya no tienen marco. */
export function limpiarFotos(c: Casa) { if (!c.fotos) return; const usan = new Set([...c.objetos, ...c.almacen].map((o) => o.f)); for (const k of Object.keys(c.fotos)) if (!usan.has(k)) delete c.fotos[k]; }
/** Lo que se le manda a una visita: la casa sin fotos. Pesan mucho, así que las pide de a una cuando las ve. */
export const paraVisita = (c: Casa): Casa => ({ ...c, fotos: {} });
/** Una foto para una visita: solo si está colgada. */
export const fotoColgada = (c: Casa, f: unknown): string | undefined => (typeof f === 'string' && c.objetos.some((o) => o.f === f) ? c.fotos?.[f] : undefined);
export const ES_FOTO = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]{40,16000}$/;
const num = (v: unknown, a: number, b: number, si: number) => (typeof v === 'number' && isFinite(v) ? Math.min(b, Math.max(a, v)) : si);
const LOS = new Set<string>([...DISENOS.map((d) => d.id), ...PAPELES.map((d) => d.id), ...PISOS.map((d) => d.id)]);
export function leerObjeto(q: unknown): Objeto | null {
	const o = q as Objeto, m = o && typeof o === 'object' ? MUEBLE.get(String(o.id)) : undefined;
	if (!m || !Number.isInteger(o.n) || o.n < 0) return null;
	const r: Objeto = { n: o.n, id: m.id, x: num(o.x, -20, 20, 0), z: num(o.z, -20, 20, 0), g: ((Math.round(num(o.g, -80, 80, 0)) % 8) + 8) % 8, a: Math.floor(num(o.a, 0, 0xffffff, m.a)), b: Math.floor(num(o.b, 0, 0xffffff, m.b)), d: LOS.has(o.d) ? o.d : 'liso' };
	if (Number.isInteger(o.en)) r.en = o.en;
	if (typeof o.y === 'number') r.y = num(o.y, 0, 3, 1.4);
	if (typeof o.on === 'boolean') r.on = o.on;
	if (m.foto && typeof o.f === 'string' && /^[a-z0-9]{4,12}$/.test(o.f)) r.f = o.f;
	return r;
}
export function leerCasa(q: unknown, dueno: string): Casa {
	const o = q as Casa, base = casaInicial(dueno, TIPOS.includes(o?.tipo) ? o.tipo : 'mar');
	if (!o || typeof o !== 'object' || !Array.isArray(o.objetos)) return base;
	const vistos = new Set<number>(), lista = (l: unknown) => (Array.isArray(l) ? l : []).slice(0, 600).map(leerObjeto).filter((e): e is Objeto => !!e && !vistos.has(e.n) && !!vistos.add(e.n));
	const co = (v: unknown, si: number) => Math.floor(num(v, 0, 0xffffff, si)), lo = (v: Losa, si: Losa): Losa => (LOS.has(v) ? v : si);
	const objetos = lista(o.objetos), almacen = lista(o.almacen);
	for (const e of objetos) if (e.en !== undefined && !objetos.some((k) => k.n === e.en)) delete e.en;
	const fotos: Record<string, string> = {}, usan = new Set([...objetos, ...almacen].map((e) => e.f));
	if (o.fotos && typeof o.fotos === 'object') for (const [k, u] of Object.entries(o.fotos).slice(0, 40)) if (usan.has(k) && typeof u === 'string' && ES_FOTO.test(u)) fotos[k] = u;
	return {
		fotos, dueno: typeof o.dueno === 'string' ? o.dueno.slice(0, 40) : dueno, tipo: base.tipo, objetos, almacen,
		cuartos: base.cuartos.map((b, k) => { const c = o.cuartos?.[k]; return c ? { pared: co(c.pared, b.pared), pared2: co(c.pared2, b.pared2), papel: lo(c.papel, b.papel), piso: lo(c.piso, b.piso), tono: co(c.tono, b.tono) } : b; }),
		fachada: { pared: co(o.fachada?.pared, base.fachada.pared), techo: co(o.fachada?.techo, base.fachada.techo), puerta: co(o.fachada?.puerta, base.fachada.puerta) },
		sigue: Math.max(num(o.sigue, 1, 1e9, 1), ...[...vistos].map((v) => v + 1))
	};
}
