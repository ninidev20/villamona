// El calendario: qué día es, qué tiempo hace y qué se celebra. Todo sale del número del día, así que siempre da lo mismo.
export const SEMANA = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
/** El año de Villamona: cuatro temporadas de una semana. */
export const ANO = 28;
export type FiestaId = 'carnaval' | 'mar' | 'patria' | 'luces';
export interface DiaDeFiesta { id: FiestaId; nombre: string; /** Día del año, de 0 a 27. */ dia: number; dice: string; /** Quién la organiza. */ de: string; /** Lo que se gana la primera vez. */ regalo: string; colores: number[] }
export const FIESTAS: DiaDeFiesta[] = [
	{ id: 'carnaval', nombre: 'Carnaval', dia: 6, dice: 'Confeti, comparsas y colores por todas partes.', de: 'fito', regalo: 'reinado', colores: [0xef3f6b, 0xffb52e, 0x35c3b8, 0xa57be8, 0x57a8f0] },
	{ id: 'mar', nombre: 'Fiesta del mar', dia: 13, dice: 'El barrio le da las gracias al mar, con barquitos y banderines.', de: 'chelo', regalo: 'barquitoM', colores: [0x57a8f0, 0xfff6e6, 0x35c3b8, 0xffcf5a] },
	{ id: 'patria', nombre: 'Noche de faroles', dia: 20, dice: 'Salen los faroles, los tambores y las polleras.', de: 'berta', regalo: 'guirnalda', colores: [0xef3f6b, 0xfff6e6, 0x2c62c9] },
	{ id: 'luces', nombre: 'Noche de luces', dia: 27, dice: 'Un arbolito en cada barrio y chocolate para todos.', de: 'ofelia', regalo: 'arbolito', colores: [0xef3f6b, 0x3f9d57, 0xffcf5a, 0xfff6e6] }
];
export const FIESTA = new Map(FIESTAS.map((f) => [f.id, f]));
/** Un número de 0 a 1 que siempre es el mismo para ese día. */
export const suerte = (dia: number, k = 0) => { let n = (Math.imul(dia + 1, 0x9e3779b1) ^ Math.imul(k + 7, 0x85ebca6b)) >>> 0; n = Math.imul(n ^ (n >>> 15), 0x2c1b3c6d) >>> 0; n = Math.imul(n ^ (n >>> 12), 0x297a2d39) >>> 0; return ((n ^ (n >>> 15)) >>> 0) / 4294967296; };
export type Clima = 'sol' | 'lluvia' | 'estrellas';
export const fiestaDe = (dia: number): DiaDeFiesta | null => FIESTAS.find((f) => f.dia === ((dia % ANO) + ANO) % ANO) ?? null;
/** El primer día siempre hace sol, y en las fiestas nunca llueve. */
export function climaDe(dia: number): Clima { if (dia < 1 || fiestaDe(dia)) return 'sol'; const q = suerte(dia); return q < 0.26 ? 'lluvia' : q > 0.8 ? 'estrellas' : 'sol'; }
/** A qué horas llueve ese día. */
export const horasDeLluvia = (dia: number): [number, number] => { const de = 8 + suerte(dia, 1) * 8; return [de, de + 3 + suerte(dia, 2) * 2.5]; };
/** Cuánto llueve ahora, de 0 a 1: entra y sale poco a poco. */
export function lluvia(dia: number, hora: number): number { if (climaDe(dia) !== 'lluvia') return 0; const [a, b] = horasDeLluvia(dia); return hora <= a || hora >= b ? 0 : Math.min(1, (hora - a) / 0.35, (b - hora) / 0.35); }
/** Noche de estrellas: de las siete de ese día a las cinco del otro. */
export const hayEstrellas = (dia: number, hora: number) => (climaDe(dia) === 'estrellas' && hora >= 19) || (dia > 0 && climaDe(dia - 1) === 'estrellas' && hora < 5);
/** La noche que se cuenta para pedir un deseo. */
export const nocheDe = (dia: number, hora: number) => (hora < 12 ? dia - 1 : dia);
/** Los miércoles hay mercado (los sábados son de fiesta): Toño trae algo a mitad de precio. */
export const hayMercado = (dia: number) => ((dia % 7) + 7) % 7 === 3;
export const semana = (dia: number) => SEMANA[((dia % 7) + 7) % 7];
/** Lo que viene en los próximos días. */
export function proximos(dia: number, n = 3): { faltan: number; que: string }[] { const l: { faltan: number; que: string }[] = []; for (let k = 1; k <= ANO && l.length < n; k++) { const f = fiestaDe(dia + k); if (f) l.push({ faltan: k, que: f.nombre }); else if (hayMercado(dia + k)) l.push({ faltan: k, que: 'Día de mercado' }); } return l; }
