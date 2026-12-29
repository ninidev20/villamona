// La pasarela de Fito: cada día un tema con tres gustos. Los de color y diseño salen con cualquier ropa, porque
// toda se puede teñir; el de la ocasión pide tener algo que vaya con el tema.
import { familia, type Familia } from './colores';
import { PRENDA, type Aspecto, type Ocasion, type Parte, type Puesta } from './ropa';

export interface Gusto { dice: string; cumple: (a: Aspecto) => boolean }
export interface Tema { id: string; nombre: string; dice: string; gustos: [Gusto, Gusto, Gusto] }
/** Lo que se ve: con vestido u overol, lo de abajo no cuenta. */
const vistas = (a: Aspecto): [Parte, Puesta][] => { const una = !!PRENDA.get(a.puesto.arriba?.id ?? '')?.entero; return (Object.entries(a.puesto) as [Parte, Puesta][]).filter(([k, q]) => q && !(una && k === 'abajo')); };
const color = (n: number, f: Familia[], dice: string): Gusto => ({ dice, cumple: (a) => vistas(a).filter(([, q]) => f.includes(familia(q.a))).length >= n });
const diseno = (d: string[], dice: string): Gusto => ({ dice, cumple: (a) => vistas(a).some(([, q]) => d.includes(q.d)) });
const para = (o: Ocasion, n: number, dice: string): Gusto => ({ dice, cumple: (a) => vistas(a).filter(([, q]) => PRENDA.get(q.id)?.para?.includes(o)).length >= n });
const lleva = (p: Parte[], dice: string): Gusto => ({ dice, cumple: (a) => p.some((k) => a.puesto[k]) });
const sin = (p: Parte, dice: string): Gusto => ({ dice, cumple: (a) => !a.puesto[p] });
const colores = (n: number, dice: string): Gusto => ({ dice, cumple: (a) => new Set(vistas(a).map(([, q]) => familia(q.a))).size >= n });
const liso = (dice: string): Gusto => ({ dice, cumple: (a) => vistas(a).every(([, q]) => q.d === 'liso') });

export const TEMAS: Tema[] = [
	{ id: 'playa', nombre: 'Domingo de playa', dice: 'Hoy quiero oler a sal desde la primera fila.', gustos: [color(2, ['azul', 'verde', 'amarillo'], 'Dos cosas azules, verdes o amarillas'), diseno(['rayasH', 'olas', 'frutas', 'hojas'], 'Algo marinero, con olas, frutas u hojas'), para('playa', 2, 'Dos prendas de playa')] },
	{ id: 'gala', nombre: 'Noche de gala', dice: 'Alfombra, lentejuelas y mucho drama, por favor.', gustos: [color(2, ['oscuro', 'morado', 'rojo'], 'Dos cosas oscuras, moradas o rojas'), liso('Todo liso, sin dibujos'), para('gala', 2, 'Dos prendas elegantes')] },
	{ id: 'panama', nombre: 'Fiesta de pueblo', dice: '¡Suenen los tambores! Hoy se baila en la plaza.', gustos: [color(1, ['claro'], 'Algo blanco o clarito'), diseno(['flores', 'zigzag', 'cuadros'], 'Algo con flores, zigzag o cuadritos'), para('panama', 1, 'Una prenda típica')] },
	{ id: 'frio', nombre: 'Hace un frío que no existe', dice: 'Aquí nunca hace frío. Justo por eso hay que inventarlo.', gustos: [color(2, ['marron', 'azul', 'claro'], 'Dos cosas café, azules o claras'), lleva(['cabeza', 'espalda'], 'Algo en la cabeza o en la espalda'), para('frio', 2, 'Dos prendas abrigadas')] },
	{ id: 'dulce', nombre: 'Tan dulce que empalaga', dice: 'Si no me duele una muela de verte, faltó azúcar.', gustos: [color(2, ['rosado', 'claro'], 'Dos cosas rosadas o claritas'), diseno(['corazones', 'puntos', 'frutas'], 'Corazones, puntitos o frutas'), para('dulce', 2, 'Dos prendas dulces')] },
	{ id: 'deporte', nombre: 'Campeones del barrio', dice: 'Hoy sudamos, pero con clase.', gustos: [color(2, ['rojo', 'azul', 'verde'], 'Dos cosas rojas, azules o verdes'), sin('lentes', 'Sin lentes, que se caen'), para('deporte', 2, 'Dos prendas deportivas')] },
	{ id: 'campo', nombre: 'Día en el monte', dice: 'Quiero ver ropa que se pueda llenar de tierra.', gustos: [color(2, ['verde', 'marron', 'amarillo'], 'Dos cosas verdes, café o amarillas'), diseno(['cuadros', 'hojas', 'flores'], 'Cuadritos, hojas o flores'), para('campo', 2, 'Dos prendas de campo')] },
	{ id: 'sueno', nombre: 'Me acabo de levantar', dice: 'Despeinado, sí. Sin estilo, jamás.', gustos: [color(2, ['azul', 'morado', 'claro'], 'Dos cosas azules, moradas o claras'), diseno(['estrellas', 'rayas', 'puntos'], 'Estrellas, rayas o puntitos'), para('sueno', 1, 'Una prenda para dormir')] },
	{ id: 'fantasia', nombre: 'Salí de un cuento', dice: 'Sorpréndeme. Soy difícil, pero me dejo.', gustos: [color(1, ['morado', 'rosado'], 'Algo morado o rosado'), lleva(['mano', 'espalda'], 'Algo en la mano o en la espalda'), para('fantasia', 2, 'Dos prendas de fantasía')] },
	{ id: 'fruta', nombre: 'Ensalada de frutas', dice: 'Vístete como se ve el mercado a las ocho.', gustos: [colores(4, 'Cuatro colores distintos'), diseno(['frutas'], 'Algo con frutas'), color(1, ['naranja', 'amarillo'], 'Algo anaranjado o amarillo')] },
	{ id: 'un', nombre: 'Un solo color', dice: 'Escoge un color y cásate con él.', gustos: [{ dice: 'Arriba, abajo y zapatos de la misma familia de color', cumple: (a) => new Set(vistas(a).filter(([k]) => k === 'arriba' || k === 'abajo' || k === 'zapatos').map(([, q]) => familia(q.a))).size === 1 }, liso('Todo liso, sin dibujos'), lleva(['cabeza', 'lentes'], 'Algo en la cabeza o unos lentes')] },
	{ id: 'mezcla', nombre: 'Nada combina', dice: 'Rayas con flores. Te lo ruego.', gustos: [{ dice: 'Dos diseños distintos', cumple: (a) => new Set(vistas(a).map(([, q]) => q.d).filter((d) => d !== 'liso')).size >= 2 }, colores(4, 'Cuatro colores distintos'), lleva(['cabeza', 'lentes', 'mano'], 'Algo en la cabeza, la cara o la mano')] }
];
/** El tema de un día. No se repite hasta que pasan todos. */
export const temaDe = (dia: number): Tema => TEMAS[(((dia * 5 + 2) % TEMAS.length) + TEMAS.length) % TEMAS.length];
export const juzgar = (t: Tema, a: Aspecto): boolean[] => t.gustos.map((g) => g.cumple(a));
/** Lo que paga Fito según cuántos gustos se cumplan. */
export const PREMIO = [10, 35, 70, 110];
