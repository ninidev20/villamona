// Los vecinos y lo que piden. Un encargo se cumple vistiéndose, decorando, regando o llevando algo.
import { familia, type Familia } from './colores';
import type { Casa } from './casa';
import { MUEBLE, type Clase } from './muebles';
import { PRENDA, poner, type Aspecto } from './ropa';

export interface Vecino { id: string; nombre: string; oficio: string; lugar: 'calle' | 'muebleria' | 'ropa'; x: number; z: number; giro: number; pasea?: [number, number][]; aspecto: Aspecto; saludos: string[] }
const as = (piel: number, ojos: number, mirada: number, pelo: string, tinte: number, puesto: Aspecto['puesto'], mas: Partial<Aspecto> = {}): Aspecto => ({ piel, ojos, mirada, rubor: 1, pecas: false, pelo, tinte, tinte2: tinte, modo: 'uno', labios: 0, sombra: 0, carita: 'nada', puesto, ...mas });
const con = (id: string, a: number, b: number, d = 'liso') => ({ ...poner(id), a, b, d: d as never });
export const VECINOS: Vecino[] = [
	{ id: 'maruja', nombre: 'Maruja', oficio: 'La mueblería', lugar: 'muebleria', x: 1.32, z: -1.45, giro: 0, aspecto: as(0x9c5f3b, 0x3a2530, 2, 'afro', 0x2b2030, { arriba: con('overol', 0xffb52e, 0xfff6e6), zapatos: con('tenis', 0xef3f6b, 0xfff6e6), lentes: con('redondos', 0x4b4360, 0xaddcff) }), saludos: ['¡Todo lo que ves lo lijé yo misma!', 'Una casa sin alfombra es un piso con frío.', 'Toca lo que te guste y te digo cuánto cuesta.'] },
	{ id: 'fito', nombre: 'Fito', oficio: 'La Percha', lugar: 'ropa', x: 1.32, z: -1.45, giro: 0, aspecto: as(0xfbd0ae, 0x3f8a4f, 0, 'puntas', 0x9b6be0, { arriba: con('camisa', 0xff7fa4, 0xfff6e6, 'hojas'), abajo: con('ancho', 0xfff6e6, 0x4b4360), zapatos: con('zapatillas', 0x4b4360, 0xffb52e) }), saludos: ['¡Pruébatelo todo! Probar es gratis.', 'Rayas con flores sí se puede. Lo digo yo.', 'Ese color te está buscando a ti.'] },
	{ id: 'abril', nombre: 'Abril', oficio: 'Pinta en la plaza', lugar: 'calle', x: 7.6, z: 5.6, giro: -0.6, pasea: [[7.6, 5.6], [4.6, 5.2], [2.2, 6.6], [5, 7.8]], aspecto: as(0xc07c4e, 0x7f4fc4, 3, 'dosmonos', 0xc7432f, { arriba: con('bata', 0x35c3b8, 0xffd98a, 'flores'), zapatos: con('chancletas', 0xffb52e, 0xef3f6b), cabeza: con('flores', 0xff7fa4, 0xffd98a) }, { pecas: true }), saludos: ['Hoy el mar está de color turquesa con sueño.', '¿Me dejas pintarte un día?', 'Los colores se escogen con la barriga.'] },
	{ id: 'chelo', nombre: 'Don Chelo', oficio: 'Pesca en el muelle', lugar: 'calle', x: -9.2, z: 8.6, giro: 0.4, pasea: [[-9.2, 8.6], [-7.2, 6.6], [-11.6, 6.2]], aspecto: as(0xdc9a6a, 0x3a2530, 2, 'corto', 0xefe6ee, { arriba: con('marinera', 0xfff6e6, 0x2c62c9, 'rayasH'), abajo: con('corto', 0xb8794a, 0xf2e3c4), zapatos: con('lluvia', 0xffb52e, 0xfff6e6), cabeza: con('paja', 0xf2e3c4, 0x148a94) }), saludos: ['Hoy pican. Lástima que no traje carnada.', 'El que madruga ve pasar los pelícanos.', 'Aquí el apuro llega tarde.'] },
	{ id: 'nube', nombre: 'Nube', oficio: 'Vende raspados', lugar: 'calle', x: 11.6, z: 3.4, giro: -2.2, aspecto: as(0x7a4630, 0x1f9a94, 0, 'trenzas', 0x2b2030, { arriba: con('sueter', 0xfff6e6, 0xff7fa4, 'corazones'), abajo: con('falda', 0x57a8f0, 0xfff6e6, 'cuadros'), zapatos: con('botas', 0xfff6e6, 0xff7fa4), cabeza: con('lazo', 0xef3f6b, 0xfff6e6) }), saludos: ['¡Raspado de maracuyá, el que cura todo!', 'Con este sol hasta la sombra suda.', '¿Ya viste cómo quedó tu casa por fuera?'] }
];
export const VECINO = new Map(VECINOS.map((v) => [v.id, v]));

export type Pide =
	| { t: 'color'; f: Familia; n: number }
	| { t: 'diseno'; d: string }
	| { t: 'parte'; p: 'cabeza' | 'lentes' | 'espalda' }
	| { t: 'vestido' }
	| { t: 'clase'; c: Clase; n: number }
	| { t: 'casaColor'; f: Familia; n: number }
	| { t: 'pared' }
	| { t: 'riega' }
	| { t: 'lleva'; a: string };
export interface Encargo { id: string; de: string; pide: Pide; paga: number; dice: string; gracias: string; tipo: 'ropa' | 'casa' | 'mandado' }
const e = (id: string, de: string, tipo: Encargo['tipo'], pide: Pide, paga: number, dice: string, gracias: string): Encargo => ({ id, de, tipo, pide, paga, dice, gracias });
export const ENCARGOS: Encargo[] = [
	e('azul', 'abril', 'ropa', { t: 'color', f: 'azul', n: 2 }, 70, 'Quiero pintar a alguien vestido de mar. ¿Vienes con dos cosas azules puestas?', '¡No te muevas! Bueno, ya. Quedó el mejor cuadro de la semana.'),
	e('flores', 'abril', 'ropa', { t: 'diseno', d: 'flores' }, 70, 'Me faltan flores en el cuaderno. ¿Te pones algo floreado?', 'Eso es primavera con patas. ¡Gracias!'),
	e('rosado', 'abril', 'ropa', { t: 'color', f: 'rosado', n: 2 }, 70, 'Se me acabó el rosado. ¿Me lo prestas? Digo, ¿te vistes con dos cosas rosadas?', 'Ya copié el tono. Eres un tubo de pintura con pelo.'),
	e('sombrero', 'chelo', 'ropa', { t: 'parte', p: 'cabeza' }, 60, 'Con ese sol y sin nada en la cabeza. Ponte algo en la cabeza y ven.', 'Ahora sí. Mi mamá estaría orgullosa de ti.'),
	e('rayas', 'chelo', 'ropa', { t: 'diseno', d: 'rayasH' }, 60, 'En el muelle se viste de marinero. ¿Tienes algo a rayas?', '¡Capitán! Permiso para darte unas monedas.'),
	e('elegante', 'fito', 'ropa', { t: 'vestido' }, 90, 'Necesito ver un conjunto de una sola pieza caminando: vestido u overol. ¿Me lo modelas?', 'Esa caída, ese vuelo. Me voy a llorar a la trastienda.'),
	e('lentes', 'fito', 'ropa', { t: 'parte', p: 'lentes' }, 70, 'Quiero saber si los lentes vuelven. Ponte unos y lo decidimos.', 'Volvieron. Anunciado por mí, hoy, aquí.'),
	e('plantas', 'nube', 'casa', { t: 'clase', c: 'plantas', n: 3 }, 90, 'Dicen que tu casa no tiene ni una mata. Pon tres plantas y me cuentas.', 'Ya se respira mejor desde aquí. ¡Toma!'),
	e('luces', 'nube', 'casa', { t: 'clase', c: 'luces', n: 3 }, 100, 'De noche tu ventana se ve triste. ¿Pones tres luces?', 'Anoche parecía un barquito. ¡Qué lindo!'),
	e('sillas', 'maruja', 'casa', { t: 'clase', c: 'sentarse', n: 4 }, 110, 'Si te visitamos todos, ¿dónde nos sentamos? Ten cuatro asientos listos.', 'Ya puedo ir de visita sin llevar mi propia silla.'),
	e('verde', 'maruja', 'casa', { t: 'casaColor', f: 'verde', n: 4 }, 110, 'Te reto: cuatro muebles con algo verde. Para eso está el botón de pintar.', 'Quedó como una selva con sofá. Aprobado.'),
	e('galeria', 'abril', 'casa', { t: 'clase', c: 'pared', n: 5 }, 100, '¿Me armas una galería? Cinco cosas colgadas en tus paredes.', 'Le falta el catálogo y la gente seria. Perfecta.'),
	e('papel', 'fito', 'casa', { t: 'pared' }, 80, 'Las paredes también se visten. Ponle a un cuarto un papel con dibujo.', 'Tu pared tiene mejor ropa que mucha gente.'),
	e('riega', 'nube', 'mandado', { t: 'riega' }, 50, 'Las matas de la calle tienen sed. ¿Riegas las cinco?', '¡Te lo agradecen ellas y te lo pago yo!'),
	e('paquete', 'maruja', 'mandado', { t: 'lleva', a: 'chelo' }, 50, 'Llévale este paquete a Don Chelo. Es un banquito, que pesca parado.', '¡Mi banquito! Ahora sí voy a no pescar nada con comodidad.'),
	e('raspado', 'nube', 'mandado', { t: 'lleva', a: 'fito' }, 50, 'Un raspado para Fito, ¡corre que se derrite!', '¡De maracuyá! Llegó mitad raspado, mitad jugo. Me encanta.'),
	e('tela', 'fito', 'mandado', { t: 'lleva', a: 'abril' }, 50, 'Abril me pidió este retazo para pintar. ¿Se lo llevas?', '¡Mi tela! Hoy pinto en flores.')
];
export const ENCARGO = new Map(ENCARGOS.map((q) => [q.id, q]));

export const MATAS: [number, number][] = [[-6.1, 1], [-2.35, 1], [2.35, 1], [6.1, 1], [5.4, 9]];
/** Qué tanto falta: cuánto lleva y cuánto pide. */
export function avance(p: Pide, a: Aspecto, c: Casa, regadas: number): [number, number] {
	const puestas = Object.values(a.puesto).filter((q) => q);
	switch (p.t) {
		case 'color': return [puestas.filter((q) => familia(q.a) === p.f || (q.d !== 'liso' && familia(q.b) === p.f)).length, p.n];
		case 'diseno': return [puestas.some((q) => q.d === p.d) ? 1 : 0, 1];
		case 'parte': return [a.puesto[p.p] ? 1 : 0, 1];
		case 'vestido': return [a.puesto.arriba && PRENDA.get(a.puesto.arriba.id)?.entero ? 1 : 0, 1];
		case 'clase': return [c.objetos.reduce((n, o) => { const m = MUEBLE.get(o.id)!; return n + (m.clase === p.c ? (p.c === 'sentarse' ? (m.asientos?.length ?? 1) : 1) : 0); }, 0), p.n];
		case 'casaColor': return [c.objetos.filter((o) => familia(o.a) === p.f || familia(o.b) === p.f).length, p.n];
		case 'pared': return [c.cuartos.some((q) => q.papel !== 'pared' && q.papel !== 'listones' && q.papel !== 'ladrillo') ? 1 : 0, 1];
		case 'riega': return [regadas, MATAS.length];
		case 'lleva': return [0, 1];
	}
}
/** El siguiente encargo de un vecino: el que lleva más tiempo sin salir. */
export function siguiente(de: string, hechos: string[]): Encargo {
	const l = ENCARGOS.filter((q) => q.de === de);
	return l.reduce((a, b) => (hechos.lastIndexOf(b.id) < hechos.lastIndexOf(a.id) ? b : a));
}
