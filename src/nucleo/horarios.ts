// El día de cada vecino: dónde está a cada hora. Nadie desaparece: siempre se les puede encontrar y hablar.
import type { Barrio } from './casa';
import { fiestaDe } from './calendario';
import { VECINO, VECINOS } from './vecinos';
import { ENTRADA, type Interior } from './adentro';
export type Sitio = Barrio | 'muebleria' | 'ropa' | 'casa' | 'arriba' | Interior;
export interface Puesto { /** Cambia cuando toca moverse. */ clave: string; lugar: Sitio; x: number; z: number; giro: number; gesto?: 'sentado' | 'baila'; /** Qué tan alto es el asiento, desde el piso de ahí. */ y?: number; /** Ratos en que se pasea por ahí. */ pasea?: [number, number][]; /** Qué está haciendo, para el diario. */ hace: string }
type Rato = [de: number, a: number, lugar: Sitio, x: number, z: number, giro: number, hace: string, gesto?: 'sentado' | 'baila', y?: number];
const S = 0.4, B = 0.33;
export const RATOS: Record<string, Rato[]> = {
	maruja: [[18.5, 22.5, 'calle', -2.2, 6.95, 0, 'Descansando en la plaza', 'sentado', B], [22.5, 6, 'piso:maruja', -2.6, -2.5, 0, 'En su casa, con las matas', 'sentado', 0.42]],
	fito: [[12, 13.5, 'centro', -10.3, 2.03, 0, 'Almorzando en el café', 'sentado', S], [18.5, 22, 'centro', 0.2, 10.05, 0, 'Viendo pasar la moda en el parque', 'sentado', B], [22, 6.5, 'piso:fito', -2.86, -2.55, 0, 'En su casa, planeando mañana', 'sentado', 0.42]],
	abril: [[9, 11, 'playa', -1.8, 9.2, 0, 'Pintando el mar de verdad'], [16.5, 18.8, 'calle', -5.6, 10.6, 0, 'Pintando el atardecer'], [18.8, 22, 'centro', 5.9, 12.5, -1.57, 'Copiando los colores de la laguna'], [22, 6.5, 'piso:abril', -2.6, -1.75, Math.PI, 'En su casa, pintando de noche']],
	chelo: [[9.5, 11.5, 'playa', 8.0, 8.4, 0, 'Dando consejos de marea en la playa'], [4, 8, 'calle', -9.1, 17.4, 0, 'Oyendo el mar en el muelle'], [13.5, 15, 'centro', -8.7, 2.03, 0, 'Tomando café de Berta', 'sentado', S], [21, 4, 'piso:chelo', -2.6, -2.5, 0, 'En su casa, oyendo la concha', 'sentado', 0.38]],
	nube: [[19, 22, 'centro', 0.6, 13.2, 1.2, 'Mirando la laguna'], [22, 6, 'piso:nube', 1.9, -0.3, 0.4, 'En su casa, guardando sabores']],
	berta: [[15, 16.5, 'calle', 5.2, 7.9, -2.4, 'Buscando ideas en la fuente'], [20, 22.5, 'calle', 3.4, 8.25, Math.PI, 'Oyendo la fuente', 'sentado', B], [22.5, 5.5, 'piso:berta', -2.86, -2.55, 0, 'En su casa, leyendo recetas', 'sentado', 0.4], [5.5, 8, 'cafe', 0.2, -2.5, 0, 'Horneando el pan de las seis']],
	gael: [[12, 13.5, 'calle', 10.0, 4.95, 0.9, 'Comiendo raspado'], [18, 21, 'centro', -11.9, 1.48, 0, 'Tomando café con hielo', 'sentado', S], [21, 7, 'taller', -1.6, -1.6, 0, 'En su taller, soñando con ruedas']],
	ofelia: [[6, 8.5, 'calle', 6.1, 1.75, Math.PI, 'Saludando a las matas de la calle'], [17, 18.5, 'centro', -7.1, 1.48, 0, 'Tomando té en el café', 'sentado', S], [20.5, 6, 'vivero', -0.6, 0.5, 0, 'Dándoles las buenas noches a las matas']],
	tono: [[18, 21, 'centro', -2.6, 14.6, 0, 'Ensayando en la glorieta'], [21, 6, 'piso:tono', -2.86, -2.55, 0, 'En su casa, ensayando bajito', 'sentado', 0.4]],
	iris: [[7, 9, 'cerro', 0.2, 11.55, 0, 'Desayunando con un pato', 'sentado', B], [17, 18.8, 'centro', 3.0, 9.6, 0, 'Dándole pan a los patos de la laguna'], [21, 7, 'refugio', -2.8, -0.9, 0, 'Durmiendo a los animales, uno por uno']],
	simon: [[11.5, 13, 'calle', 9.0, 4.3, 1.9, 'Bajó por un raspado'], [19, 23, 'cerro', 7.55, -5.45, -Math.PI / 2 - 0.4, 'Contando ventanas junto al fuego', 'sentado', 0.34], [23, 6, 'carpa', 1.1, 0.2, 0, 'En su carpa, contando grillos']],
	coral: [[10, 12, 'playa', -6.4, 8.6, 0.3, 'Tomándose una pipa en la playa'], [14, 15.5, 'calle', -7.0, 12.4, 0, 'Grabando las olas'], [18, 20, 'centro', -5.6, 13.2, 1.2, 'Oyendo ensayar a Toño'], [22, 6, 'piso:coral', -2.98, -2.5, 0, 'En su casa, escogiendo la canción de mañana', 'sentado', 0.42]]
};
/** Los ratos en que alguien está en su casa o en su local, por dentro. */
export const ESPERA_ADENTRO = Object.entries(RATOS).flatMap(([id, l]) => l.filter((r) => ENTRADA.has(r[2])).map((r) => ({ id, lugar: r[2], x: r[3], z: r[4], gesto: r[7] })));
/** Lo que hacen en su sitio de siempre. */
const OFICIOSO: Record<string, string> = { maruja: 'Lijando una pata de silla', fito: 'Acomodando el perchero por colores', abril: 'Pintando lo que pasa', chelo: 'Pendiente de la marea', nube: 'Raspando hielo', berta: 'Colando café', gael: 'Debajo de algo con ruedas', ofelia: 'Conversando con las matas', tono: 'Cantando los precios', iris: 'Convenciendo a un conejo', simon: 'Barriendo las hojas del sendero', coral: 'Al aire, en Radio Marea' };
const en = (h: number, a: number, b: number) => (a <= b ? h >= a && h < b : h >= a || h < b);
export const enHora = (h: number, q?: [number, number]) => !q || en(h, q[0], q[1]);
/** Dónde se baila en la fiesta de hoy. La primera mitad del año es en la calle, la otra en el centro. */
export const barrioDeFiesta = (id: string): 'calle' | 'centro' => (id === 'carnaval' || id === 'mar' ? 'calle' : 'centro');
export const HORAS_FIESTA: [number, number] = [10, 23.5];
/** Los puestos de la ronda, alrededor de donde se baila. */
export const RONDA: Record<'calle' | 'centro', [number, number][]> = { calle: [[-8.7, 3.0], [-7.7, 2.2], [-6.4, 2.0], [-3.4, 2.4], [-2.6, 3.3], [-3.7, 4.1], [-5.0, 4.15], [-6.6, 4.15], [-7.9, 4.0], [-8.9, 4.9], [-5.3, 5.05], [-2.4, 5.0]], centro: [[-2.9, 5.2], [-2.1, 4.2], [-0.8, 3.7], [1.2, 3.7], [2.5, 4.2], [3.3, 5.2], [2.4, 6.3], [0.9, 6.6], [-1.6, 6.4], [-2.6, 7.2], [0.2, 7.7], [3.0, 7.3]] };
export function puestoDe(id: string, dia: number, hora: number): Puesto {
	const v = VECINO.get(id)!, f = fiestaDe(dia);
	if (f && en(hora, ...HORAS_FIESTA)) { const b = barrioDeFiesta(f.id), k = VECINOS.indexOf(v), [x, z] = RONDA[b][k % RONDA[b].length], cx = b === 'calle' ? -5.6 : 0.2, cz = b === 'calle' ? 3.1 : 5.2; return { clave: `f${f.id}`, lugar: b, x, z, giro: Math.atan2(cx - x, cz - z), gesto: 'baila', hace: `Bailando en ${f.nombre}` }; }
	const k = (RATOS[id] ?? []).findIndex(([a, b]) => en(hora, a, b)); if (k >= 0) { const [, , lugar, x, z, giro, hace, gesto, y] = RATOS[id][k]; return { clave: `r${k}`, lugar, x, z, giro, hace, gesto, y }; }
	return { clave: 'base', lugar: v.lugar, x: v.x, z: v.z, giro: v.giro, pasea: v.pasea, hace: OFICIOSO[id] };
}
/** Lo que cada quien mira primero cuando va a tu casa. */
export const GUSTO: Record<string, { clase: string; poco: string; mucho: string }> = {
	maruja: { clase: 'sentarse', poco: 'Bonita casa. Le falta dónde sentarse a hablar mal del clima.', mucho: '¡Cuánto asiento! Ya me vi aquí un domingo entero.' },
	fito: { clase: 'luces', poco: 'Tiene potencial. Y sombra. Mucha sombra. Ponle una lucecita.', mucho: 'Esta luz me favorece. Me quedo.' },
	abril: { clase: 'pared', poco: 'Esas paredes me están pidiendo algo. ¿No las oyes?', mucho: 'Tus paredes tienen más vida que mi cuaderno.' },
	chelo: { clase: 'adornos', poco: 'Está ordenadita. Muy ordenadita. ¿Aquí vive alguien?', mucho: 'Cada cosa tiene su cuento, ¿verdad? Así me gusta.' },
	nube: { clase: 'dormir', poco: '¿Y dónde se echa uno la siesta aquí?', mucho: 'Esa cama me está mirando con cariño.' },
	berta: { clase: 'cocina', poco: 'Linda la casa. ¿Y la cocina? ¿Se te perdió?', mucho: '¡Con esa cocina yo no saldría nunca!' },
	gael: { clase: 'mesas', poco: 'Me gusta. Pero, ¿dónde pones las herramientas?', mucho: 'Mesas firmes. Se nota que nadie ha arreglado una moto encima. Todavía.' },
	ofelia: { clase: 'plantas', poco: 'Tu casa respira bajito. Una matita más y respira hondo.', mucho: '¡Ay, qué contentas están! Me contaron todo.' },
	tono: { clase: 'alfombras', poco: 'Aquí hay eco. Buen eco. Ponle una alfombra y canto yo.', mucho: 'Con estas alfombras la voz sale calientita.' },
	iris: { clase: 'mascotas', poco: 'Aquí falta una camita. Chiquita. Para alguien con cola.', mucho: '¡Esta casa huele a siesta de perro! Es un elogio.' },
	simon: { clase: 'plantas', poco: 'Está bien. Muchas paredes. ¿Y el monte dónde lo pones?', mucho: 'Aquí adentro también hay monte. Me quedo un rato.' },
	coral: { clase: 'mesas', poco: 'Tiene buen sonido. Falta dónde poner la consola.', mucho: 'Tanta mesa… Desde aquí transmitimos un maratón.' }
};
