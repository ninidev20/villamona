// Conjuntos ya armados: se prueban enteros, dicen cuánto cuestan y se compran de una vez.
// No tienen precio propio: valen lo que valen sus prendas, y las que ya son tuyas no se cobran otra vez.
import { tieneRopa, type Partida } from './partida';
import { PARTES, poner, precioDe, PRENDA, type Aspecto, type Puesta } from './ropa';
import type { Losa } from '../motor/losas';

/** Una prenda del conjunto: cuál es y, si cambian, sus colores y su diseño. */
type Pieza = string | [id: string, a: number, b?: number, d?: Losa];
export interface Conjunto { id: string; nombre: string; lleva: Puesta[] }
const c = (id: string, nombre: string, ...l: Pieza[]): Conjunto => ({ id, nombre, lleva: l.map((q) => { if (typeof q === 'string') return poner(q); const b = poner(q[0]); return { id: b.id, a: q[1], b: q[2] ?? b.b, d: q[3] ?? b.d }; }) });
export const CONJUNTOS: Conjunto[] = [
	c('paseo', 'Paseo por el mar', 'marinera', 'doblado', ['tenis', 0xfff6e6, 0x2c62c9], ['gorra', 0x2c62c9], ['mochila', 0xffb52e]),
	c('huerta', 'Día de huerta', 'overol', 'lluvia', ['paja', 0xf2e3c4, 0x57a8f0]),
	c('algodon', 'Algodón de azúcar', 'blusa', ['falda', 0xaddcff, 0xfff6e6], 'zapatillas', 'lazo', 'corazon'),
	c('maulla', 'Miau musical', ['capucha', 0x4b4360, 0xffc2cf], ['largo', 0xffc2cf], ['tenis', 0x4b4360, 0xffc2cf], 'orejas'),
	c('galletas', 'Tarde de galletas', ['sueter', 0xe08a1e, 0xfff6e6], ['ancho', 0x7d4c33], 'botas', ['boina', 0xb3224f]),
	c('patio', 'Flor del patio', ['vestidoL', 0x86cf5b, 0xfff6e6, 'flores'], ['zapatillas', 0xfff6e6, 0x86cf5b], 'flores'),
	c('clase', 'Primer día de clases', 'camisa', ['largo', 0x283a86], ['tenis', 0x2a2440, 0xfff6e6], 'redondos', ['mochila', 0xef3f6b]),
	c('hada', 'Hada del jardín', ['bata', 0xd8ee9a, 0x3f9d57, 'flores'], ['zapatillas', 0x86cf5b, 0xfff6e6], ['flores', 0xffc2cf], ['alas', 0xd8ee9a, 0xfff6e6]),
	c('girasoles', 'Entre girasoles', ['petoC', 0x57a8f0, 0xfff6e6], ['tenis', 0xffb52e, 0xfff6e6], 'girasolC', 'canasta'),
	c('gatitos', 'Club de gatitos', 'gatoS', ['falda', 0x8f86a0, 0xffc2cf], ['charol', 0x4b4360, 0xfff6e6], 'orejas', 'mochiG'),
	c('feriado', 'Algodón en la feria', 'corazonC', 'peto', 'charol', 'ganchitos', 'algodonM'),
	c('playa', 'Domingo de playa', 'playera', 'pareo', 'chancletas', 'paja', 'sol'),
	c('surf', 'Atrapa olas', ['playera', 0x35c3b8, 0xffd98a], ['bermuda', 0xff8a5c, 0xffd98a], 'chancletas', 'sol', 'tabla'),
	c('buceo', 'Buzo de arrecife', ['banador', 0x2c62c9, 0xffb52e], 'aletas', 'buceo'),
	c('pesca', 'Madrugada de pesca', 'pescadora', ['cargo', 0x3f9d57, 0xf2e3c4], ['lluvia', 0x1f6b52], 'pescador'),
	c('sandia', 'Merienda en el campo', ['jardinera', 0xef3f6b, 0xfff6e6, 'cuadros'], ['zapatillas', 0x3f9d57, 0xfff6e6], ['panuelo', 0x3f9d57], 'pipaM'),
	c('beisbol', 'Jonrón', 'beisbol', ['largo', 0xfff6e6, 0xef3f6b], 'tenis', 'gorra'),
	c('cancha', 'Final de baloncesto', 'baloncesto', ['corto', 0xe8543a, 0xfff6e6], ['altos', 0xfff6e6, 0xe8543a], 'audifonos'),
	c('trote', 'Trote en la mañana', 'rompeviento', 'mallas', ['altos', 0x35c3b8, 0xffb52e], ['audifonos', 0x2a2440, 0xffb52e]),
	c('chef', 'Chef de la casa', 'delantal', ['largo', 0x4b4360], 'mocasines', 'chef'),
	c('peluches', 'Clínica de peluches', 'medico', ['ancho', 0xaddcff, 0xfff6e6], ['tenis', 0xfff6e6, 0x57a8f0], ['redondos', 0x2c62c9], 'osoM'),
	c('frio', 'Viento del cerro', 'abrigoL', ['largo', 0x4b4360], 'botas', ['lana', 0xfff6e6, 0xef3f6b]),
	c('mezcla', 'Chispa de ciudad', 'mezclilla', 'recta', 'medias', ['gato', 0x2a2440, 0xffcf5a], 'bolsito'),
	c('kimono', 'Jardín de cerezos', ['kimono', 0xffc2cf, 0xef3f6b, 'flores'], ['ancho', 0xb3224f, 0xfff6e6], 'cutarras', ['sombrilla', 0xef3f6b]),
	c('cantante', 'Noche de canciones', ['saco', 0x6a3fb0, 0xffd98a], ['campana', 0x2a2440, 0xffd98a], ['botines', 0x2a2440, 0xffd98a], 'estrella', 'microfono'),
	c('gala', 'Baile de gala', 'princesa', ['romanas', 0xcfc4d6, 0x57a8f0], 'reina', ['abanico', 0xaddcff, 0xfff6e6]),
	c('pollera', 'Fiesta de la pollera', 'pollera', ['zapatillas', 0xef3f6b, 0xfff6e6], 'tembleques', 'abanico'),
	c('montuno', 'Tamborito', 'guayabera', 'montuno', 'cutarras', 'pintao', 'chacara'),
	c('feria', 'Feria del pueblo', 'montuna', 'cutarras', ['flores', 0xef3f6b, 0xffd98a], ['ramo', 0xffb52e, 0xef3f6b]),
	c('sueno', 'Hasta mañana', 'pijama', ['pantuflas', 0xaddcff], 'dormir', 'osoM'),
	c('osito', 'Osito dormilón', 'osito', ['pantuflas', 0xf2e3c4, 0xb8794a], ['osoM', 0xf2e3c4, 0xb8794a]),
	c('dino', 'Dino explorador', 'dino', ['botas', 0x3f9d57, 0xffd98a], ['mochila', 0xffb52e, 0x3f9d57]),
	c('rana', 'Ranita bajo la lluvia', ['capucha', 0x86cf5b, 0xffd98a], ['corto', 0x3f9d57], 'lluvia', 'rana', ['sombrilla', 0x86cf5b, 0xffd98a]),
	c('pirata', 'Tesoro pirata', ['marinera', 0xfff6e6, 0xb3224f], ['bombacho', 0x2a2440, 0xffcf5a], 'botas', 'pirata', 'parche'),
	c('unicornio', 'Unicornio de nube', ['blusa', 0xfff6e6, 0xdcc3ff], ['tul', 0xdcc3ff, 0xffc2cf], ['plataforma', 0xffc2cf, 0xfff6e6], 'unicornio', 'varita'),
	c('mariposa', 'Mariposa del monte', 'petalos', ['zapatillas', 0xffd98a, 0xff7fa4], 'antenas', 'mariposa'),
	c('luna', 'Viaje a la luna', 'astronauta', 'espaciales', 'cohete'),
	c('fresas', 'Cosecha de fresas', ['petoC', 0xef3f6b, 0xfff6e6], ['lluvia', 0x3f9d57], 'fresaG', 'canasta'),
	c('abejita', 'Abejita trabajadora', 'abeja', 'charol', 'antenas', 'zumba', 'girasolM'),
	c('muneca', 'Muñeca de vitrina', 'muneca', 'ballet', 'tiara', 'lazoE'),
	c('marino', 'Capitana del muelle', 'marinero2', ['charol', 0x283a86], 'marinero'),
	c('lenador', 'Cabaña en la montaña', 'lenador', ['largo', 0x283a86], 'botas', ['lana', 0x2a2440, 0xef3f6b]),
	c('bosque', 'Seta del bosque', ['poncho', 0xe8543a, 0xfff6e6], ['mallas', 0x7d4c33], ['botas', 0x54302a], 'hongo', 'canasta'),
	c('osezno', 'Abrazo de oso', ['gatoS', 0xf2e3c4, 0xb8794a], ['ancho', 0xb8794a], ['patas', 0xb8794a, 0xffc2cf], 'osoG', 'gatoP'),
	c('chaparron', 'Chaparrón de mayo', 'lluviaC', ['mallas', 0xfff6e6], 'lluvia', ['sombrilla', 0xffb52e, 0xfff6e6]),
	c('biblioteca', 'Tarde de lectura', ['sueter', 0x1f6b52, 0xffd98a, 'rombos'], ['falda', 0x54302a, 0xffd98a], ['medias', 0x54302a], 'cuadrados', 'libroM'),
	c('granjera', 'Mañana en la granja', 'granjera', 'botas', 'pamela', 'regaderaM'),
	c('vaquita', 'Vaquita feliz', 'vaquitaO', 'vaquitaB', 'vacaG'),
	c('zanahorias', 'Siembra de zanahorias', 'tirantesC', ['doblado', 0x57a8f0], ['lluvia', 0xffb52e], 'zanahoriaH', 'cosecha', 'zanahoriaM'),
	c('pollitos', 'Ronda de pollitos', ['petoC', 0xffd98a, 0xfff6e6], ['charol', 0xe08a1e, 0xfff6e6], 'pollitoG', 'pollitoM'),
	c('conejito', 'Conejito dormilón', 'conejoP', ['pantuflas', 0xffc2cf, 0xfff6e6], ['conejo', 0xffc2cf, 0xfff6e6]),
	c('nubes', 'Entre nubes', 'nubeS', ['tutuF', 0xfff6e6, 0xaddcff], 'nubesZ', ['lazo', 0xaddcff]),
	c('estrellas', 'Noche de estrellas', 'nocheE', ['zapatillas', 0x283a86, 0xffd98a], 'lunaD', ['varita', 0xffd98a, 0x283a86]),
	c('pijamada', 'Pijamada', 'mameluco', ['nubesZ', 0xdcc3ff], 'antifaz', 'almohadaE'),
	c('campina', 'Tarde de campo', 'encaje', 'faldaV', 'florS', ['girasolC', 0xfff6e6, 0xffcf5a], 'canasta'),
	c('bailarina', 'Bailarina de feria', ['blusa', 0xffc2cf, 0xfff6e6], 'tutuF', 'ballet', 'florL', 'molinilloM'),
	c('dragon', 'Dragón del huerto', ['dino', 0x3f9d57, 0xffd98a], ['patas', 0x3f9d57, 0xffd98a], 'dragonA'),
	c('farol', 'Paseo con farol', ['poncho', 0x283a86, 0xffd98a], ['mallas', 0x2a2440], ['botas', 0x54302a], ['lana', 0x283a86, 0xffd98a], 'farolM')
];
export const CONJUNTO = new Map(CONJUNTOS.map((q) => [q.id, q]));
/** Las prendas del conjunto que todavía no son suyas. */
export const faltaDe = (p: Partida, q: Conjunto) => q.lleva.filter((e) => !tieneRopa(p, e.id)).map((e) => e.id);
/** Lo que cuesta completarlo: solo lo que falta. */
export const cuestaDe = (p: Partida, q: Conjunto) => faltaDe(p, q).reduce((n, id) => n + precioDe(id), 0);
/** Compra de una vez todo lo que falta. Si no alcanza, no compra nada. */
export function comprarConjunto(p: Partida, q: Conjunto): boolean {
	const l = faltaDe(p, q), n = cuestaDe(p, q); if (!l.length || p.dinero < n) return false;
	p.dinero -= n; p.ropa.push(...l); return true;
}
/** La misma persona con el conjunto puesto. Lo de abajo y los zapatos quedan como estaban si el conjunto no los trae. */
export function conConjunto(a: Aspecto, q: Conjunto): Aspecto {
	const n = structuredClone(a); for (const k of PARTES) if (k !== 'arriba' && k !== 'abajo' && k !== 'zapatos') delete n.puesto[k];
	for (const e of q.lleva) n.puesto[PRENDA.get(e.id)!.parte] = { ...e }; return n;
}
/** Si lleva puestas todas las prendas del conjunto, con los colores que quiera. */
export const llevaConjunto = (a: Aspecto, q: Conjunto) => q.lleva.every((e) => a.puesto[PRENDA.get(e.id)!.parte]?.id === e.id);
