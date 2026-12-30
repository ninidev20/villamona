// La partida guardada: quién eres, qué tienes y tu casa. Se guarda en este aparato, sin cuenta.
import { leerMusica, type Musica } from './musica';
import { ALTOS, construir, lugaresDeEscalera, casaInicial, leerCasa, limpiarFotos, llevarCajas, nuevoObjeto, TOPE_FOTOS, VIVIENDAS, type Casa, type Vivienda } from './casa';
import { COLECCIONES, MUEBLE, type Coleccion } from './muebles';
import { abierto } from './amistad';
import { ASPECTO, leerAspecto, precioDe, PRENDA, SERVICIOS, type Aspecto } from './ropa';
import { ENCARGO, VECINO, VECINOS } from './vecinos';
import { ENTRADAS } from './adentro';
import { leerOrilla, orillaNueva, type Orilla } from './orilla';
import { HISTORIAS } from './historias';
import { granjaNueva, leerGranja, type Granja } from './granja';
import { leerTeclas, type Cambios } from './teclas';
import { FIESTAS } from './calendario';
import { ADORNO, ESPECIE, leerMascotas, nombreDeMascota, nuevaMascota, TOPE_MASCOTAS, type Especie, type Mascota } from './mascotas';
import { PEZ } from './oficios/pesca';
import { leerGaraje, VEHICULO, type Garaje, type Vehiculo } from './vehiculos';
import { estrellasDe, marcaVacia, nivelDe, OFICIOS, pagaAlSalir, pagaDe, type Marca, type Oficio } from './oficios/comun';

export interface Partida {
	v: 1;
	/** Número propio de esta persona: firma lo suyo sin saber quién es. */
	yo: string;
	nombre: string;
	/** Lo escribió la persona aquí: ya no lo cambia el de su cuenta. */
	nombrePropio: boolean;
	/** El calendario de regalos: cuántos abrió, qué día de verdad fue el último, qué calendario va y sus 30 regalos. */
	regalos: { n: number; dia: string; cual: number; l: string[] };
	dinero: number;
	aspecto: Aspecto;
	/** Ropa comprada. */
	ropa: string[];
	/** Conjuntos guardados. */
	conjuntos: (Aspecto | null)[];
	/** Donde vive ahora. Sus cajas guardadas siempre están aquí. */
	casa: Casa;
	/** Las otras viviendas compradas, como las dejó. */
	otras: Casa[];
	granja: Granja;
	/** Puntos de amistad con cada vecino. */
	amistad: Record<string, number>;
	/** Último día en que saludó a cada vecino. */
	saludo: Record<string, number>;
	/** Piezas de colección que ha tenido, y colecciones completas. */
	tuvo: string[]; trofeos: Coleccion[];
	encargo: { id: string; regadas: number[] } | null;
	hechos: string[];
	/** Capítulos de las historias ya terminados. */
	historias: string[];
	/** Fiestas en las que ya bailó: cuántas veces y el último día. */
	fiestas: Record<string, { veces: number; dia: number }>;
	/** Deseos pedidos, y la última noche en que pidió uno. */
	deseos: { n: number; noche: number };
	/** Último día en que cada vecino fue a su casa, y el último en que compró la ganga del mercado. */
	visitas: Record<string, number>; ganga: number;
	/** La playa: lo que recogió hoy, el castillo y las clases de conchas que ha encontrado. */
	orilla: Orilla;
	/** Los sitios que ya conoce por dentro, y el último día en que hizo algo ahí (−1 si nada). */
	conoce: Record<string, number>;
	/** Pasos del principio ya vistos. */
	/** Último día en que le tocó algo de una piñata. */
	pinata: number;
	guia: number;
	/** Hora del barrio, de 0 a 24. */
	hora: number;
	/** Días que han pasado en el barrio. */
	dia: number;
	/** La pasarela de Fito: el último día que desfiló, su mejor marca de ese día y cuántas veces ha ido. */
	pasarela: { dia: number; mejor: number; veces: number };
	trabajos: Record<Oficio, Marca>;
	/** Un turno a medio hacer: si la página se cierra, al volver se paga lo que ya estaba hecho. */
	turno: { o: Oficio; q: number; nivel: number; estreno: boolean } | null;
	/** Los vehículos comprados, con sus colores, y en cuál anda. */
	garaje: Garaje; monta: Vehiculo | '';
	/** Las mascotas adoptadas, cuál va contigo (−1 si ninguna) y los adornos comprados para ellas. */
	mascotas: Mascota[]; conmigo: number; adornos: string[];
	/** Último día en que dio la vuelta a las boyas en lancha. */
	vuelta: number;
	/** Peces sacados: el más grande de cada clase, en centímetros. */
	peces: Record<string, number>;
	ajustes: { sonido: number; musica: number; /** Qué canción escogió. */ disco: Musica; calidad: 'auto' | 'alta' | 'baja'; decoran: boolean; /** Tamaño de la letra. */ letra: Letra; /** Menos movimiento; nulo es lo que diga el aparato. */ quieto: boolean | null; /** La palanca a la derecha. */ zurdo: boolean; /** Cada color lleva escrito cuál es. */ nombres: boolean; teclas: Cambios };
}
export const TAMANOS = [1, 1.15, 1.3] as const;
export type Letra = (typeof TAMANOS)[number];
export const DINERO_INICIAL = 500;
const trabajosVacios = () => Object.fromEntries(OFICIOS.map((o) => [o.id, marcaVacia()])) as Record<Oficio, Marca>;
export const nuevaPartida = (yo: string): Partida => ({ v: 1, yo, nombre: '', nombrePropio: false, regalos: { n: 0, dia: '', cual: -1, l: [] }, dinero: DINERO_INICIAL, aspecto: structuredClone(ASPECTO), ropa: [], conjuntos: [null, null, null, null], casa: casaInicial(yo), otras: [], conoce: {}, orilla: orillaNueva(), granja: granjaNueva(), amistad: Object.fromEntries(VECINOS.map((v) => [v.id, 0])), saludo: {}, tuvo: [], trofeos: [], encargo: null, hechos: [], historias: [], fiestas: {}, deseos: { n: 0, noche: -1 }, visitas: {}, ganga: -1, pinata: -1, guia: 0, hora: 9, dia: 0, pasarela: { dia: -1, mejor: 0, veces: 0 }, trabajos: trabajosVacios(), turno: null, garaje: {}, monta: '', mascotas: [], conmigo: -1, adornos: [], vuelta: -1, peces: {}, ajustes: { sonido: 0.7, musica: 0.5, disco: 'auto', calidad: 'auto', decoran: true, letra: 1, quieto: null, zurdo: false, nombres: false, teclas: {} } });

/** Lee lo guardado. Lo que falte o esté dañado se cambia por lo de siempre: nunca se pierde todo por un dato malo. */
/** Un regalo escrito del calendario: «90» son monedas, «m:sofa» un mueble y «r:gorra» una prenda. */
const esRegalo = (t: unknown) => typeof t === 'string' && (/^\d{1,3}$/.test(t) || (t.startsWith('m:') && MUEBLE.has(t.slice(2))) || (t.startsWith('r:') && PRENDA.has(t.slice(2))));
export function leerPartida(q: unknown, yo: string): Partida {
	const p = nuevaPartida(yo), o = q as Partida;
	if (!o || typeof o !== 'object') return p;
	if (typeof o.yo === 'string' && /^[a-z0-9]{6,24}$/.test(o.yo)) p.yo = o.yo;
	p.nombre = nombreLimpio(o.nombre); p.nombrePropio = o.nombrePropio === true;
	p.dinero = typeof o.dinero === 'number' && isFinite(o.dinero) ? Math.max(0, Math.min(9_999_999, Math.floor(o.dinero))) : p.dinero;
	p.aspecto = leerAspecto(o.aspecto);
	p.ropa = Array.isArray(o.ropa) ? [...new Set(o.ropa.filter((e) => PRENDA.has(e) || SERVICIOS.has(e)))] : [];
	p.conjuntos = [0, 1, 2, 3].map((k) => (o.conjuntos?.[k] ? leerAspecto(o.conjuntos[k]) : null));
	p.casa = leerCasa(o.casa, p.yo);
	if (o.encargo && ENCARGO.has(o.encargo.id)) p.encargo = { id: o.encargo.id, regadas: Array.isArray(o.encargo.regadas) ? o.encargo.regadas.filter((n) => Number.isInteger(n)) : [] };
	p.hechos = Array.isArray(o.hechos) ? o.hechos.filter((e) => ENCARGO.has(e) && !e.startsWith('h-')).slice(-200) : [];
	p.historias = Array.isArray(o.historias) ? HISTORIAS.map((c) => c.id).filter((c) => o.historias.includes(c)) : [];
	p.orilla = leerOrilla(o.orilla); p.granja = leerGranja(o.granja, (id) => VECINO.has(id));
	if (o.conoce && typeof o.conoce === 'object') for (const e of ENTRADAS) if (Number.isInteger(o.conoce[e.id])) p.conoce[e.id] = Math.max(-1, Math.min(1e6, o.conoce[e.id]));
	p.guia = Math.max(0, Math.floor(Number(o.guia) || 0));
	p.hora = ((Number(o.hora) || 9) % 24 + 24) % 24;
	const ent = (v: unknown, tope: number) => (typeof v === 'number' && isFinite(v) ? Math.max(0, Math.min(tope, Math.floor(v))) : 0);
	p.dia = ent(o.dia, 1e6);
	if (o.regalos && typeof o.regalos === 'object') p.regalos = { n: ent(o.regalos.n, 1e6), dia: typeof o.regalos.dia === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.regalos.dia) ? o.regalos.dia : '', cual: -1, l: [] }; if (Array.isArray(o.regalos?.l) && o.regalos.l.length === 30 && o.regalos.l.every(esRegalo)) p.regalos = { ...p.regalos, cual: ent(o.regalos.cual, 1e5), l: [...o.regalos.l] };
	const dia = (v: unknown) => (Number.isInteger(v) && (v as number) >= -1 && (v as number) <= 1e6 ? (v as number) : -1);
	if (o.fiestas && typeof o.fiestas === 'object') for (const f of FIESTAS) { const q = o.fiestas[f.id]; if (q && typeof q === 'object' && ent(q.veces, 1e6)) p.fiestas[f.id] = { veces: ent(q.veces, 1e6), dia: dia(q.dia) }; }
	if (o.deseos && typeof o.deseos === 'object') p.deseos = { n: ent(o.deseos.n, 1e6), noche: dia(o.deseos.noche) }; p.ganga = dia(o.ganga); p.pinata = dia(o.pinata);
	if (o.visitas && typeof o.visitas === 'object') for (const v of VECINOS) if (dia(o.visitas[v.id]) >= 0) p.visitas[v.id] = o.visitas[v.id];
	if (o.pasarela && typeof o.pasarela === 'object') p.pasarela = { dia: Number.isInteger(o.pasarela.dia) ? o.pasarela.dia : -1, mejor: ent(o.pasarela.mejor, 3), veces: ent(o.pasarela.veces, 1e6) };
	for (const q of OFICIOS) { const m = o.trabajos?.[q.id]; if (m && typeof m === 'object') p.trabajos[q.id] = { veces: ent(m.veces, 1e6), estrellas: ent(m.estrellas, 1e6), mejor: typeof m.mejor === 'number' && m.mejor >= 0 && m.mejor <= 1 ? m.mejor : 0, dia: typeof m.dia === 'number' && isFinite(m.dia) ? Math.floor(m.dia) : -1 }; }
	const w = o.turno; if (w && typeof w === 'object' && w.o in p.trabajos && typeof w.q === 'number' && w.q > 0 && w.q <= 1) p.turno = { o: w.o, q: w.q, nivel: Math.max(1, Math.min(nivelDe(p.trabajos[w.o].estrellas), ent(w.nivel, 5))), estreno: w.estreno === true && p.trabajos[w.o].dia !== p.dia };
	p.garaje = leerGaraje(o.garaje); if (typeof o.monta === 'string' && o.monta in p.garaje) p.monta = o.monta;
	p.mascotas = leerMascotas(o.mascotas); if (p.mascotas.some((m) => m.n === o.conmigo)) p.conmigo = o.conmigo; p.adornos = Array.isArray(o.adornos) ? [...new Set(o.adornos.filter((e) => ADORNO.has(e)))] : []; p.vuelta = dia(o.vuelta);
	if (o.peces && typeof o.peces === 'object') for (const [k, v] of Object.entries(o.peces)) if (PEZ.has(k) && typeof v === 'number' && v > 0 && v < 1000) p.peces[k] = Math.round(v);
	if (Array.isArray(o.otras)) for (const c of o.otras.slice(0, 8)) { if (!c || typeof c !== 'object' || !(c.tipo in VIVIENDAS)) continue; const q = leerCasa(c, p.yo); if (q.tipo === p.casa.tipo || p.otras.some((e) => e.tipo === q.tipo)) continue; llevarCajas(q, p.casa); p.otras.push(q); }
	// Quien viene de antes de la amistad la empieza con lo que ya hizo por cada vecino.
	for (const v of VECINOS) p.amistad[v.id] = o.amistad && typeof o.amistad === 'object' ? ent(o.amistad[v.id], 999) : p.hechos.filter((e) => ENCARGO.get(e)!.de === v.id).length * 10;
	if (o.saludo && typeof o.saludo === 'object') for (const v of VECINOS) if (Number.isInteger(o.saludo[v.id])) p.saludo[v.id] = o.saludo[v.id];
	p.tuvo = Array.isArray(o.tuvo) ? [...new Set(o.tuvo.filter((e) => MUEBLE.get(e)?.col))] : [];
	p.trofeos = Array.isArray(o.trofeos) ? COLECCIONES.map((c) => c.id).filter((c) => o.trofeos.includes(c)) : [];
	const a = o.ajustes ?? p.ajustes, u = (v: unknown, si: number) => (typeof v === 'number' && v >= 0 && v <= 1 ? v : si);
	p.ajustes = { sonido: u(a.sonido, 0.7), musica: u(a.musica, 0.5), disco: leerMusica(a.disco), calidad: ['auto', 'alta', 'baja'].includes(a.calidad) ? a.calidad : 'auto', decoran: a.decoran !== false, letra: TAMANOS.find((q) => q === a.letra) ?? 1, quieto: typeof a.quieto === 'boolean' ? a.quieto : null, zurdo: a.zurdo === true, nombres: a.nombres === true, teclas: leerTeclas(a.teclas) };
	return p;
}
export const nombreLimpio = (n: unknown) => (typeof n === 'string' ? n.replace(/[^\p{L}\p{N} .'-]/gu, '').trim().slice(0, TOPE_NOMBRE).trim() : '');
export const TOPE_NOMBRE = 14;
/** El nombre de la cuenta puede ser largo: se queda con las palabras enteras que quepan. */
export function nombreCorto(n: string): string { let s = ''; for (const t of n.trim().split(/\s+/)) { const q = nombreLimpio(s ? `${s} ${t}` : t); if (s && `${s} ${t}`.length > TOPE_NOMBRE) break; s = q; } return s; }

/** Cobra un turno, entero o a medias: plata, estrellas y marcas. */
export function cobrarTurno(p: Partida, o: Oficio, puntaje: number, nivel: number, estreno: boolean, entero: boolean) {
	const m = p.trabajos[o], q = Math.max(0, Math.min(1, puntaje)), antes = nivelDe(m.estrellas), paga = (entero ? pagaDe : pagaAlSalir)(q, nivel, estreno), estrellas = estrellasDe(q), record = m.veces > 0 && q > m.mejor + 0.001;
	p.turno = null; if (entero || q > 0) m.veces++; m.estrellas += estrellas; m.mejor = Math.max(m.mejor, q); if (estrellas) m.dia = p.dia; p.dinero += paga;
	return { paga, estrellas, record, subio: nivelDe(m.estrellas) > antes };
}
/** Si ya es suyo: una prenda, un peinado, un tinte o el estuche. */
export const tieneRopa = (p: Partida, id: string) => !precioDe(id) || p.ropa.includes(id);
/** Compra una prenda o algo de la peluquería. Devuelve si alcanzó. */
export function comprarRopa(p: Partida, id: string): boolean {
	const n = precioDe(id);
	if (!n || tieneRopa(p, id) || p.dinero < n) return false;
	p.dinero -= n; p.ropa.push(id);
	return true;
}
/** Compra un mueble: queda guardado en la casa, listo para ponerlo. */
export function comprarMueble(p: Partida, id: string): boolean {
	const q = MUEBLE.get(id);
	if (!q || q.fijo || q.regalo || !abierto(p, q) || p.dinero < q.precio) return false;
	p.dinero -= q.precio; p.casa.almacen.unshift(nuevoObjeto(p.casa, id));
	return true;
}
/** Guarda una foto en su marco, lista para colgar. Devuelve si cupo. */
export function enmarcar(p: Partida, marco: string, f: string, u: string): boolean {
	if (!MUEBLE.get(marco)?.foto || Object.keys(p.casa.fotos ?? {}).length >= TOPE_FOTOS) return false;
	(p.casa.fotos ??= {})[f] = u; p.casa.almacen.unshift({ ...nuevoObjeto(p.casa, marco), f });
	return true;
}
/** Bota una foto guardada. */
export function botarFoto(p: Partida, n: number): boolean { const i = p.casa.almacen.findIndex((o) => o.n === n && o.f); if (i < 0) return false; p.casa.almacen.splice(i, 1); limpiarFotos(p.casa); return true; }
/** Lo que devuelven por un mueble guardado: la mitad. */
export const valeUsado = (id: string) => Math.floor((MUEBLE.get(id)?.precio ?? 0) / 2);
export function vender(p: Partida, n: number): boolean {
	const i = p.casa.almacen.findIndex((o) => o.n === n);
	if (i < 0 || MUEBLE.get(p.casa.almacen[i].id)!.regalo) return false;
	p.dinero += valeUsado(p.casa.almacen[i].id); p.casa.almacen.splice(i, 1);
	return true;
}
/** Compra un vehículo y se monta. */
export function comprarVehiculo(p: Partida, v: Vehiculo): boolean {
	const q = VEHICULO.get(v); if (!q || p.garaje[v] || p.dinero < q.precio) return false;
	p.dinero -= q.precio; p.garaje[v] = { a: q.a, b: q.b }; p.monta = v;
	return true;
}
/** Adopta una mascota: el aporte es para la comida de las demás. Devuelve la mascota, o nada si no se pudo. */
export function adoptar(p: Partida, e: Especie, nombre: string): Mascota | null {
	const f = ESPECIE.get(e); if (!f || p.mascotas.length >= TOPE_MASCOTAS || p.dinero < f.aporte) return null;
	const m = nuevaMascota(Math.max(-1, ...p.mascotas.map((q) => q.n)) + 1, e, nombreDeMascota(nombre)); p.dinero -= f.aporte; p.mascotas.push(m); p.conmigo = m.n; return p.mascotas.at(-1)!;
}
export function comprarAdorno(p: Partida, id: string): boolean { const a = ADORNO.get(id); if (!a || p.adornos.includes(id) || p.dinero < a.precio) return false; p.dinero -= a.precio; p.adornos.push(id); return true; }
// ── Viviendas ──
export const tieneCasa = (p: Partida, t: Vivienda) => p.casa.tipo === t || p.otras.some((c) => c.tipo === t);
/** Compra una vivienda y se muda. Devuelve si alcanzó. */
export function comprarCasa(p: Partida, t: Vivienda): boolean {
	if (tieneCasa(p, t) || p.dinero < VIVIENDAS[t].precio) return false;
	p.dinero -= VIVIENDAS[t].precio; const nueva = casaInicial(p.yo, t); if (ALTOS[t]?.precio === 0) construir(nueva, lugaresDeEscalera(nueva)[0]); p.otras.push(nueva);
	return mudarse(p, t);
}
/** Cambia de vivienda. La que deja queda tal cual y lo guardado se va con quien juega. */
export function mudarse(p: Partida, t: Vivienda): boolean {
	const i = p.otras.findIndex((c) => c.tipo === t);
	if (i < 0) return false;
	const nueva = p.otras[i], vieja = p.casa;
	llevarCajas(vieja, nueva); p.otras[i] = vieja; p.casa = nueva;
	return true;
}
// ── Llevarse la partida: un texto que se copia y se pega en otro aparato ──
export const empacar = (p: Partida) => btoa(Array.from(new TextEncoder().encode(JSON.stringify(p)), (b) => String.fromCharCode(b)).join(''));
export function desempacar(t: string, yo: string): Partida | null {
	try { const q = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.trim()), (c) => c.charCodeAt(0)))); return q?.v === 1 && q.casa ? leerPartida(q, yo) : null; } catch { return null; }
}
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789';
export const codigoNuevo = (n = 8) => [...crypto.getRandomValues(new Uint8Array(n))].map((v) => LETRAS[v % LETRAS.length]).join('');
