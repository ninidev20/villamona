// Los vecinos y lo que piden. Un encargo se cumple vistiéndose, decorando, regando o llevando algo.
import { familia, type Familia } from './colores';
import type { Barrio, Casa } from './casa';
import { HISTORIAS } from './historias';
import type { Oficio } from './oficios/comun';
import { MUEBLE, type Clase } from './muebles';
import { PRENDA, poner, type Aspecto } from './ropa';

export interface Vecino { id: string; nombre: string; oficio: string; lugar: Barrio | 'muebleria' | 'ropa'; x: number; z: number; giro: number; pasea?: [number, number][]; aspecto: Aspecto; saludos: string[] }
const as = (piel: number, ojos: number, mirada: number, pelo: string, tinte: number, puesto: Aspecto['puesto'], mas: Partial<Aspecto> = {}): Aspecto => ({ piel, ojos, mirada, rubor: 1, pecas: false, ojo2: 0, cejas: 0, boca: 0, pelo, tinte, tinte2: tinte, modo: 'uno', labios: 0, sombra: 0, carita: 'nada', puesto, ...mas });
const con = (id: string, a: number, b: number, d = 'liso') => ({ ...poner(id), a, b, d: d as never });
export const VECINOS: Vecino[] = [
	{ id: 'maruja', nombre: 'Maruja', oficio: 'La mueblería', lugar: 'muebleria', x: 1.32, z: -1.45, giro: 0, aspecto: as(0x9c5f3b, 0x3a2530, 2, 'afro', 0x2b2030, { arriba: con('overol', 0xffb52e, 0xfff6e6), zapatos: con('tenis', 0xef3f6b, 0xfff6e6), lentes: con('redondos', 0x4b4360, 0xaddcff) }), saludos: ['¡Todo lo que ves lo lijé yo misma!', 'Una casa sin alfombra es un piso con frío.', 'Toca lo que te guste y te digo cuánto cuesta.'] },
	{ id: 'fito', nombre: 'Fito', oficio: 'La Percha', lugar: 'ropa', x: 1.32, z: -1.45, giro: 0, aspecto: as(0xfbd0ae, 0x3f8a4f, 0, 'puntas', 0x9b6be0, { arriba: con('camisa', 0xff7fa4, 0xfff6e6, 'hojas'), abajo: con('ancho', 0xfff6e6, 0x4b4360), zapatos: con('zapatillas', 0x4b4360, 0xffb52e) }), saludos: ['¡Pruébatelo todo! Probar es gratis.', 'Rayas con flores sí se puede. Lo digo yo.', 'Ese color te está buscando a ti.'] },
	{ id: 'abril', nombre: 'Abril', oficio: 'Pinta en la plaza', lugar: 'calle', x: 7.6, z: 5.6, giro: -0.6, pasea: [[7.6, 5.6], [4.6, 5.2], [2.2, 6.6], [5, 7.8]], aspecto: as(0xc07c4e, 0x7f4fc4, 3, 'dosmonos', 0xc7432f, { arriba: con('bata', 0x35c3b8, 0xffd98a, 'flores'), zapatos: con('chancletas', 0xffb52e, 0xef3f6b), cabeza: con('flores', 0xff7fa4, 0xffd98a) }, { pecas: true }), saludos: ['Hoy el mar está de color turquesa con sueño.', '¿Me dejas pintarte un día?', 'Los colores se escogen con la barriga.'] },
	{ id: 'chelo', nombre: 'Don Chelo', oficio: 'Pesca en el muelle', lugar: 'calle', x: -9.2, z: 8.6, giro: 0.4, pasea: [[-9.2, 8.6], [-7.2, 6.6], [-11.6, 6.2]], aspecto: as(0xdc9a6a, 0x3a2530, 2, 'corto', 0xefe6ee, { arriba: con('marinera', 0xfff6e6, 0x2c62c9, 'rayasH'), abajo: con('corto', 0xb8794a, 0xf2e3c4), zapatos: con('lluvia', 0xffb52e, 0xfff6e6), cabeza: con('paja', 0xf2e3c4, 0x148a94) }), saludos: ['Hoy pican. Lástima que no traje carnada.', 'El que madruga ve pasar los pelícanos.', 'Aquí el apuro llega tarde.'] },
	{ id: 'nube', nombre: 'Nube', oficio: 'Vende raspados', lugar: 'calle', x: 11.6, z: 3.4, giro: -2.2, aspecto: as(0x7a4630, 0x1f9a94, 0, 'trenzas', 0x2b2030, { arriba: con('sueter', 0xfff6e6, 0xff7fa4, 'corazones'), abajo: con('falda', 0x57a8f0, 0xfff6e6, 'cuadros'), zapatos: con('botas', 0xfff6e6, 0xff7fa4), cabeza: con('lazo', 0xef3f6b, 0xfff6e6) }), saludos: ['¡Raspado de maracuyá, el que cura todo!', 'Con este sol hasta la sombra suda.', '¿Ya viste cómo quedó tu casa por fuera?'] },
	{ id: 'berta', nombre: 'Berta', oficio: 'El café', lugar: 'centro', x: -9.5, z: 1.15, giro: 0.1, aspecto: as(0xc07c4e, 0x3a2530, 0, 'mono', 0x54302a, { arriba: con('camisa', 0xfff6e6, 0xef3f6b, 'rayas'), abajo: con('faldaL', 0x35c3b8, 0xfff6e6), zapatos: con('mocasines', 0x54302a, 0xffcf5a), cabeza: con('panuelo', 0xef3f6b, 0xfff6e6, 'puntos'), lentes: con('gato', 0xef3f6b, 0xaddcff) }), saludos: ['Tu café ya está. No sé cómo, pero siempre sé.', 'Aquí el pan sale a las seis y se acaba a las seis y diez.', 'Siéntate donde quieras, menos en la silla de Toño.', 'Si te ves triste, te toca pan dulce. Son las reglas.'] },
	{ id: 'gael', nombre: 'Gael', oficio: 'El taller', lugar: 'centro', x: 10.6, z: 1.35, giro: -0.1, pasea: [[10.6, 1.35], [11.9, 1.8], [9.2, 2.0]], aspecto: as(0x9c5f3b, 0x2c62c9, 1, 'pixie', 0x2b2030, { arriba: con('overol', 0x57a8f0, 0xffb52e), zapatos: con('botas', 0x4b4360, 0xef3f6b), cabeza: con('gorra', 0xffb52e, 0xfff6e6) }), saludos: ['Si suena raro, me lo traes. Si suena bien, también.', 'Una rueda es un círculo con ganas.', 'Esa cadena que oyes soy yo, siendo feliz.', '¿Caminando? ¿Tú? ¿Hoy?'] },
	{ id: 'ofelia', nombre: 'Doña Ofelia', oficio: 'El vivero', lugar: 'centro', x: 11.5, z: 12.9, giro: 0.1, pasea: [[11.5, 12.9], [13.6, 13.4], [9.4, 13.3]], aspecto: as(0xdc9a6a, 0x3f8a4f, 2, 'cola', 0xefe6ee, { arriba: con('vestidoL', 0x86cf5b, 0xfff6e6, 'hojas'), zapatos: con('lluvia', 0xffb52e, 0x3f9d57), cabeza: con('paja', 0xf2e3c4, 0xef3f6b) }), saludos: ['Háblale a tus matas. Ellas ya hablan de ti.', 'Esa de allá se llama Eugenio. Es un helecho.', 'La lluvia de hoy es la flor del martes.', 'No pises ahí, que está naciendo algo.'] },
	{ id: 'tono', nombre: 'Toño', oficio: 'El mercado', lugar: 'centro', x: -11.3, z: 11.6, giro: 0, pasea: [[-11.3, 11.6], [-13.9, 11.9], [-8.8, 11.9]], aspecto: as(0x7a4630, 0x3a2530, 3, 'rizos', 0x2b2030, { arriba: con('camisa', 0xffb52e, 0xef3f6b, 'frutas'), abajo: con('corto', 0xfff6e6, 0x3f9d57), zapatos: con('cutarras', 0xb8794a, 0x54302a), cabeza: con('pintao', 0xfff6e6, 0x4b2e22) }), saludos: ['¡Mango, mango, mangooo! Perdón, me emociono.', 'La sandía se escoge a golpecitos, como la gente.', 'Llévate dos y te regalo un chiste.', 'Hoy la piña vino habladora.'] },
	{ id: 'iris', nombre: 'Iris', oficio: 'El refugio', lugar: 'cerro', x: -9.0, z: 1.5, giro: 0.1, pasea: [[-9.0, 1.5], [-7.9, 2.2], [-9.6, 2.3]], aspecto: as(0xf0b88c, 0x3f8a4f, 3, 'pompones', 0xc7432f, { arriba: con('jardinera', 0xa57be8, 0xffd98a, 'flores'), zapatos: con('botas', 0xffb52e, 0xfff6e6), cabeza: con('orejas', 0xfff6e6, 0xff7fa4) }, { pecas: true }), saludos: ['No tengo favorito. Bueno, tengo seis favoritos.', 'Si te sigue uno, ya no hay nada que hacer. Es tuyo.', 'Llevo pelo de tres especies encima. Es la moda.', 'Shhh. Se acaba de dormir. No, tú no, el conejo.'] },
	{ id: 'simon', nombre: 'Simón', oficio: 'Cuida el cerro', lugar: 'cerro', x: 9.6, z: -4.2, giro: -0.4, pasea: [[9.6, -4.2], [9.4, -6.6], [11.2, -5.4]], aspecto: as(0x7a4630, 0x3a2530, 2, 'corto', 0x2b2030, { arriba: con('chaleco', 0x3f9d57, 0xffb52e), abajo: con('cargo', 0xb8794a, 0x7d4c33), zapatos: con('altos', 0xef3f6b, 0xfff6e6), cabeza: con('pescador', 0xf2e3c4, 0x3f9d57), espalda: con('mochila', 0x57a8f0, 0xffb52e) }), saludos: ['Subiste. Ya hiciste lo más difícil del día.', 'Los pinos cuentan chistes. Lentos, pero buenos.', 'Desde aquí se ve tu casa. Y el techo te queda lindo.', 'Si te pierdes, camina para abajo. Si llegas al agua, te pasaste.'] },
	{ id: 'coral', nombre: 'Coral', oficio: 'Radio Marea y las lanchas', lugar: 'cerro', x: -10.6, z: 11.3, giro: 0, pasea: [[-10.6, 11.3], [-8.6, 11.9], [-11.9, 11.6]], aspecto: as(0x573024, 0x1f9a94, 0, 'rastas', 0x3f8fe0, { arriba: con('rompeviento', 0xef3f6b, 0xfff6e6), abajo: con('bombacho', 0x283a86, 0xffd98a), zapatos: con('zapatillas', 0xfff6e6, 0x57a8f0), cabeza: con('audifonos', 0xffb52e, 0x283a86) }), saludos: ['Radio Marea, la que se oye mejor con los pies en el agua.', 'Hoy el mar está en clave de sol. Y de nube.', 'Mando saludos a quien me esté oyendo. O sea, a ti.', 'La lancha arranca al tercer intento. Es parte de la canción.'] }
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
	| { t: 'monta' }
	/** Salir con una mascota; a veces, bien vestida. */
	| { t: 'mascota'; viste?: boolean }
	/** Dar una vuelta en lancha hasta la islita. */
	| { t: 'islita' }
	| { t: 'fotos'; n: number }
	/** Llegar a un sitio, a veces a cierta hora. */
	| { t: 've'; l: Barrio; x: number; z: number; r: number; de?: [number, number]; que: string }
	/** Sacar tantas estrellas en un turno. */
	| { t: 'gana'; o: Oficio; n: number }
	| { t: 'riega' }
	| { t: 'lleva'; a: string };
export interface Encargo { id: string; de: string; pide: Pide; paga: number; dice: string; gracias: string; tipo: 'ropa' | 'casa' | 'mandado' | 'historia' }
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
	e('tela', 'fito', 'mandado', { t: 'lleva', a: 'abril' }, 50, 'Abril me pidió este retazo para pintar. ¿Se lo llevas?', '¡Mi tela! Hoy pinto en flores.'),
	e('postal', 'abril', 'casa', { t: 'fotos', n: 2 }, 90, 'Una casa sin fotos es un hotel. Tómate dos y cuélgalas.', 'Ahora sí parece que ahí vive alguien. Alguien con estilo.'),
	e('mosaico', 'berta', 'ropa', { t: 'diseno', d: 'cuadros' }, 80, 'Quiero ver si los manteles a cuadritos quedan bien. Póntelos tú primero.', 'Me convenciste. Pido doce.'),
	e('cafecito', 'berta', 'mandado', { t: 'lleva', a: 'chelo' }, 80, 'Don Chelo está en su muelle sin café. Eso no se le hace a nadie. ¿Se lo llevas?', '¡Ahh, café de Berta! Hoy los peces me van a oír cantar.'),
	e('mesas', 'berta', 'casa', { t: 'clase', c: 'mesas', n: 3 }, 100, 'Si un día te mando gente a tomar café a tu casa, ¿hay dónde poner tres mesas?', 'Tres mesas. Ya eres mi competencia.'),
	e('marron', 'berta', 'ropa', { t: 'color', f: 'marron', n: 2 }, 80, 'Hoy es el día del café y nadie vino vestido de café. ¿Dos cositas?', 'Eso, un expreso con patas. ¡Salud!'),
	e('rodar', 'gael', 'mandado', { t: 'monta' }, 90, 'Ven a verme montado en algo. Lo que sea, pero que ruede.', '¡Mira cómo rueda! Se me salió una lágrima de aceite.'),
	e('tornillo', 'gael', 'mandado', { t: 'lleva', a: 'maruja' }, 80, 'Maruja me encargó estos tornillos. Dile que son los buenos.', '¡Mis tornillos! Con estos, esa silla deja de bailar.'),
	e('azulTaller', 'gael', 'casa', { t: 'casaColor', f: 'azul', n: 4 }, 110, 'Azul es el color de lo que funciona. ¿Cuatro muebles con algo azul?', 'Tu casa ahora arranca a la primera.'),
	e('cascos', 'gael', 'ropa', { t: 'parte', p: 'cabeza' }, 70, 'Cabeza tapada o no hay rueda. Ponte algo y me lo enseñas.', 'Aprobado. Ya puedes ir a toda velocidad, o sea, despacito.'),
	e('selva', 'ofelia', 'casa', { t: 'clase', c: 'plantas', n: 5 }, 130, 'Tres matas son un adorno. Cinco son una conversación. ¿Las pones?', 'Ya las oí desde aquí. Están contentísimas.'),
	e('hojitas', 'ofelia', 'ropa', { t: 'diseno', d: 'hojas' }, 80, 'Mis helechos desconfían de la gente lisa. Ponte algo con hojas.', 'Eugenio dice que puedes pasar cuando quieras.'),
	e('semillas', 'ofelia', 'mandado', { t: 'lleva', a: 'nube' }, 80, 'Estas semillas son para Nube. De maracuyá. Que no se las coma.', '¡Mi propia mata de maracuyá! Bueno, una me la comí.'),
	e('verdecito', 'ofelia', 'ropa', { t: 'color', f: 'verde', n: 2 }, 80, 'Vístete de verde un ratito, a ver si las matas te adoptan.', 'Una te siguió con la hoja. Eso es amor.'),
	e('canasta', 'tono', 'mandado', { t: 'lleva', a: 'berta' }, 60, 'La fruta de Berta, antes de que se me la coman los pájaros. O yo.', '¡Mango fresco! Hoy hay torta y tú tienes la primera tajada.'),
	e('sandias', 'tono', 'mandado', { t: 'lleva', a: 'fito' }, 80, 'Fito quiere una sandía del color exacto de una falda. No pregunté.', '¡ESE es el rojo! Se queda. No me la voy a comer. Creo.'),
	e('amarillo', 'tono', 'ropa', { t: 'color', f: 'amarillo', n: 2 }, 80, 'Hoy vendo guineo y necesito ambiente. ¿Dos cosas amarillas?', '¡Se vendió todo! Casi te vendo a ti también.'),
	e('luzFeria', 'tono', 'casa', { t: 'clase', c: 'luces', n: 5 }, 120, 'Una feria sin luces es un parqueo. ¿Pones cinco luces en tu casa?', '¡Eso se ve desde mi puesto! Bueno, si me subo.'),
	e('siesta', 'maruja', 'casa', { t: 'clase', c: 'dormir', n: 2 }, 110, 'Si llega visita, ¿dónde duerme? Ten dos camas listas.', '¡Dos camas! Eso ya es un hotel. Resérvame los martes.'),
	e('manosFirmes', 'maruja', 'mandado', { t: 'gana', o: 'mudanza', n: 2 }, 80, 'Tengo un camión con hambre. ¿Me sacas dos estrellas en una mudanza?', 'Ni un rayón. ¿Seguro que no naciste cargando algo?'),
	e('puntitos', 'fito', 'ropa', { t: 'diseno', d: 'puntos' }, 70, 'Hoy me levanté pensando en lunares. ¿Te pones algo con puntos?', 'Un punto es una mancha con educación. Bellísimo.'),
	e('capas', 'fito', 'ropa', { t: 'parte', p: 'espalda' }, 80, 'Nadie se viste para cuando se va. Ponte algo en la espalda y date la vuelta.', 'La mejor salida que he visto. Vuelve a salir.'),
	e('amanecer', 'abril', 'mandado', { t: 've', l: 'calle', x: -9.1, z: 16.6, r: 2.6, de: [5, 9], que: 'Ve al muelle entre las 5 y las 9 de la mañana' }, 80, '¿De qué color amanece en el muelle? Yo a esa hora duermo. Ve y me cuentas.', '¿Rosado con miedo? Me encanta. Ya lo mezclo.'),
	e('pincelada', 'abril', 'mandado', { t: 'gana', o: 'pintura', n: 2 }, 80, 'Necesito vacaciones de mí. ¿Pintas tú un rato y sacas dos estrellas?', 'Está mejor que el mío. No lo repitas.'),
	e('carnada', 'chelo', 'mandado', { t: 'gana', o: 'pesca', n: 2 }, 80, 'Hoy me duele el codo de lanzar. Saca tú dos estrellas y yo te miro.', 'Así mismito lo hacía yo, pero con más pelo.'),
	e('lluviaBotas', 'chelo', 'ropa', { t: 'color', f: 'amarillo', n: 2 }, 70, 'Viene agua. Ponte dos cosas amarillas, para verte desde el bote.', 'Te vería desde el otro país. Bien.'),
	e('filaLarga', 'nube', 'mandado', { t: 'gana', o: 'raspados', n: 2 }, 80, 'Hay fila y tengo dos manos nada más. ¿Me sacas dos estrellas?', '¡Se fueron todos con la lengua de colores!'),
	e('nubeClara', 'nube', 'ropa', { t: 'color', f: 'claro', n: 3 }, 80, 'Quiero ver a alguien vestido de nube. De la nube del cielo, no de mí. Tres cosas claritas.', 'Casi floto. ¡Pareces una siesta!'),
	e('tazas', 'berta', 'mandado', { t: 'gana', o: 'cafe', n: 2 }, 90, 'Me cayó una excursión. ¿Me ayudas a sacar dos estrellas?', 'Se fueron contentos y dejaron las tazas. Con eso me conformo.'),
	e('cocinita', 'berta', 'casa', { t: 'clase', c: 'cocina', n: 3 }, 120, 'No confío en una casa sin cocina. Pon tres cosas de cocinar.', 'Ahora sí huele a casa. Aunque sea a pan quemado.'),
	e('entrega', 'gael', 'mandado', { t: 'gana', o: 'reparto', n: 2 }, 90, 'La moto se aburre. Sácala a repartir y tráeme dos estrellas.', 'Volvió contenta. Se le nota en el ruido.'),
	e('oscurito', 'gael', 'ropa', { t: 'color', f: 'oscuro', n: 2 }, 80, 'En el taller lo claro no dura. Ponte dos cosas oscuras y ven a ayudar.', 'Ni una mancha. Bueno, ni una que se vea.'),
	e('laguna', 'ofelia', 'mandado', { t: 've', l: 'centro', x: 3.2, z: 12.4, r: 3.8, de: [18, 23], que: 'Ve a la laguna del parque entre las 6 y las 11 de la noche' }, 80, 'Los nenúfares cierran de noche, pero uno se hace el dormido. Ve y me dices cuál.', '¿El del medio? ¡Lo sabía! Siempre el del medio.'),
	e('verdear', 'ofelia', 'casa', { t: 'casaColor', f: 'verde', n: 5 }, 120, 'Pon cinco cosas verdes en tu casa, para que las matas no se sientan de visita.', 'Preguntaron si pueden traer a la familia.'),
	e('alfombrita', 'tono', 'casa', { t: 'clase', c: 'alfombras', n: 2 }, 90, 'Con tanto piso pelado hay mucho eco. Pon dos alfombras y canto sin asustarme.', 'Ahora sí. Sueno a radio de las buenas.'),
	e('guineoMaduro', 'tono', 'mandado', { t: 'lleva', a: 'gael' }, 80, 'Estos guineos ya están pidiendo cama. Llévaselos a Gael, que se los come de dos en dos.', '¿Maduros? ¡Mejor! Uno para mí y otro para la moto. Es broma. Los dos para mí.'),
	// ── El cerro ──
	e('paseo', 'iris', 'mandado', { t: 'mascota' }, 90, 'Las mascotas que pasean duermen mejor, y su gente también. Ven a verme con la tuya.', '¡Mira esa colita! O ese piquito. Lo que sea que tenga, lo está moviendo.'),
	e('galaM', 'iris', 'mandado', { t: 'mascota', viste: true }, 100, 'Hoy hay desfile y nadie se ha enterado. Trae a tu mascota con algo puesto.', 'Me puse seria para juzgar y no pude. Diez de diez.'),
	e('banito', 'iris', 'mandado', { t: 'gana', o: 'bano', n: 2 }, 90, 'Se metieron todos en el mismo charco. ¿Me sacas dos estrellas bañándolos?', 'Huelen a mandarina. Les dura como once minutos.'),
	e('camitas', 'iris', 'casa', { t: 'clase', c: 'mascotas', n: 3 }, 110, 'Una casa con mascota se nota. Pon tres cosas para mascotas en la tuya.', 'Ya puedo mandarte visitas de cuatro patas.'),
	e('peluche', 'iris', 'ropa', { t: 'color', f: 'marron', n: 2 }, 80, 'La capibara nueva es tímida. Ponte dos cosas marrones, a ver si te cree de la familia.', 'Te olió, lo pensó y bostezó. Eso es un sí.'),
	e('galletitas', 'iris', 'mandado', { t: 'lleva', a: 'berta' }, 100, 'Berta me guarda el pan de ayer para los patos. Llévale este frasquito de vuelta.', '¡Mi frasco! Le puse unas galletas nuevas. Son para animales, pero yo ya probé.'),
	e('cumbre', 'simon', 'mandado', { t: 've', l: 'cerro', x: 5.2, z: -3.2, r: 1.8, de: [5, 9], que: 'Ve al mirador entre las 5 y las 9 de la mañana' }, 90, 'El cerro bosteza temprano. Ve al mirador entre las cinco y las nueve y lo oyes.', '¿Lo oíste? Suena como una silla vieja contenta.'),
	e('lunaLlena', 'simon', 'mandado', { t: 've', l: 'cerro', x: 5.2, z: -3.2, r: 1.8, de: [19, 4], que: 'Ve al mirador de noche' }, 90, 'De noche se cuentan las ventanas prendidas. Ve al mirador y dime cuántas.', '¿Once? Entonces hay alguien desvelado. Seguro es Toño, componiendo.'),
	e('explora', 'simon', 'ropa', { t: 'parte', p: 'espalda' }, 80, 'Al cerro no se sube sin nada en la espalda. Ponte algo, aunque sean alas.', 'Eso es ir preparado. No sé para qué, pero preparado.'),
	e('maderita', 'simon', 'casa', { t: 'casaColor', f: 'marron', n: 5 }, 120, 'Los pinos preguntan si en tu casa se sienten en casa. Pon cinco cosas con algo marrón.', 'Les conté y soltaron tres piñas de la emoción.'),
	e('carta', 'simon', 'mandado', { t: 'lleva', a: 'ofelia' }, 100, 'Encontré esta semilla rara subiendo. Doña Ofelia va a saber. Ella siempre sabe.', '¡Una de guayacán! Dile que la siembre lejos de la carpa, que luego crece y la hereda.'),
	e('verdeCerro', 'simon', 'ropa', { t: 'color', f: 'verde', n: 2 }, 80, 'Hay un pájaro que solo se asoma si no te ve. Vístete con dos cosas verdes.', 'Se te paró en el hombro. No te diste cuenta, ¿verdad? Así de bien te salió.'),
	e('islaC', 'coral', 'mandado', { t: 'islita' }, 120, 'La palma de la islita pidió una canción y yo no puedo dejar la radio. Pasa cerquita en lancha y la saludas.', 'Dice que le gustó. Movió dos hojas, que en palma es bailar.'),
	e('disco', 'coral', 'mandado', { t: 'lleva', a: 'tono' }, 100, 'Le grabé esto a Toño. Que lo oiga con calma, y sentado.', '¿Ese soy YO? ¡Suena a gente famosa! Me voy a pedir un autógrafo.'),
	e('azulMar', 'coral', 'ropa', { t: 'color', f: 'azul', n: 2 }, 80, 'Voy a describirte en la radio y necesito que hagas juego con el mar. ¿Dos cosas azules?', 'Dije al aire: «va pasando una ola con zapatos». Llamaron a preguntar quién eras.'),
	e('fiestaR', 'coral', 'casa', { t: 'clase', c: 'luces', n: 6 }, 130, 'El sábado transmito desde donde haya más luces. ¿Seis en tu casa?', '¡Se ve desde la lancha! Ya le dije a la gente que eso no era un faro.'),
	e('audifono', 'coral', 'ropa', { t: 'parte', p: 'cabeza' }, 70, 'El viento de la bahía despeina hasta las ideas. Ponte algo en la cabeza y ven.', 'Perfecto. Cara de quien sabe el nombre de la canción.'),
	e('anuncio', 'coral', 'mandado', { t: 'lleva', a: 'gael' }, 100, 'Este motor hace «pum» en vez de «brum». Llévale el ruido a Gael. Lo grabé.', '«Pum, pum, brrr». Ajá. Eso es hambre. Que le eche gasolina.'),
	// ── Más de los de siempre ──
	e('subida', 'gael', 'mandado', { t: 've', l: 'cerro', x: 9.1, z: 3.4, r: 2.0, que: 'Ve a la escalera del cerro' }, 90, 'Quiero saber si la moto sube al cerro. Ve hasta la escalera y me dices cuántos escalones son.', '¿Doce? La moto dice que mejor espera abajo.'),
	e('rojito', 'tono', 'ropa', { t: 'color', f: 'rojo', n: 2 }, 80, 'Se me acabaron los tomates y los echo de menos. ¿Dos cositas rojas?', 'Casi te peso en la balanza. Perdón, costumbre.'),
	e('corazoncito', 'nube', 'ropa', { t: 'diseno', d: 'corazones' }, 70, 'Hoy ando romántica con el hielo. Ponte algo con corazones.', 'Al hielo se le aflojó una gota. Eso es que le gustaste.'),
	e('estrellado', 'fito', 'ropa', { t: 'diseno', d: 'estrellas' }, 80, 'Quiero vestir a alguien de noche clarita. ¿Algo con estrellas?', 'Se me olvidó qué hora era. Eso es un buen diseño.'),
	e('gavetas', 'maruja', 'casa', { t: 'clase', c: 'guardar', n: 3 }, 120, 'Las cosas sin gaveta se ponen tristes y se pierden. Pon tres muebles de guardar.', 'Ahora sí. Ya cada media tiene dirección.'),
	e('patiecito', 'berta', 'casa', { t: 'clase', c: 'patio', n: 2 }, 120, 'El café afuera sabe distinto. Pon dos cosas de patio y te mando la receta.', 'La receta es: el mismo café, pero mirando para afuera.'),
	e('paisajes', 'abril', 'mandado', { t: 've', l: 'cerro', x: 5.2, z: -3.2, r: 1.8, de: [16, 19], que: 'Ve al mirador entre las 4 y las 7 de la tarde' }, 90, 'Desde el mirador se ve el atardecer entero, y yo le tengo respeto a las escaleras. Ve tú, entre las cuatro y las siete.', '¿Anaranjado con una rayita morada? No me digas más, que lloro sobre la acuarela.'),
	e('vecinita', 'ofelia', 'mandado', { t: 'lleva', a: 'iris' }, 90, 'Esta hierbita les cae bien a los conejos. Llévasela a Iris, y que no se la coman las cabras. No hay cabras, pero uno nunca sabe.', '¡La hierbita buena! El conejo ya la oyó llegar. Tiene con qué.'),
	e('buenDia', 'chelo', 'mandado', { t: 'lleva', a: 'coral' }, 90, 'Coral dice que pase mi canción por la radio. Llévale el título, que yo la canto por teléfono.', '«Se me fue la Comadre», por Don Chelo. Es la más pedida, y solo la pide él.'),
	e('fotitos', 'maruja', 'casa', { t: 'fotos', n: 3 }, 110, 'Me encargaron un estante para fotos y no sé de qué tamaño son las tuyas. Cuelga tres.', 'Ya medí con los ojos. Saliste bien en todas, qué coraje.')
];
export const ENCARGO = new Map<string, Encargo>([...ENCARGOS, ...HISTORIAS].map((q) => [q.id, q]));

export const MATAS: [number, number][] = [[-6.1, 1], [-2.35, 1], [2.35, 1], [6.1, 1], [5.4, 9]];
/** Qué tanto falta: cuánto lleva y cuánto pide. */
export function avance(p: Pide, a: Aspecto, c: Casa, regadas: number, montado = false): [number, number] {
	const puestas = Object.values(a.puesto).filter((q) => q);
	switch (p.t) {
		case 'color': return [puestas.filter((q) => familia(q.a) === p.f || (q.d !== 'liso' && familia(q.b) === p.f)).length, p.n];
		case 'diseno': return [puestas.some((q) => q.d === p.d) ? 1 : 0, 1];
		case 'parte': return [a.puesto[p.p] ? 1 : 0, 1];
		case 'vestido': return [a.puesto.arriba && PRENDA.get(a.puesto.arriba.id)?.entero ? 1 : 0, 1];
		case 'clase': return [c.objetos.reduce((n, o) => { const m = MUEBLE.get(o.id)!; return n + (m.clase === p.c ? (p.c === 'sentarse' ? (m.asientos?.length ?? 1) : 1) : 0); }, 0), p.n];
		case 'casaColor': return [c.objetos.filter((o) => familia(o.a) === p.f || familia(o.b) === p.f).length, p.n];
		case 'pared': return [c.cuartos.some((q) => q.papel !== 'pared' && q.papel !== 'listones' && q.papel !== 'ladrillo') ? 1 : 0, 1];
		case 'monta': return [montado || regadas ? 1 : 0, 1];
		case 've': case 'gana': case 'mascota': case 'islita': return [regadas ? 1 : 0, 1];
		case 'fotos': return [c.objetos.filter((o) => o.f).length, p.n];
		case 'riega': return [regadas, MATAS.length];
		case 'lleva': return [0, 1];
	}
}
/** El siguiente encargo de un vecino: el que lleva más tiempo sin salir. */
export function siguiente(de: string, hechos: string[], l = ENCARGOS.filter((q) => q.de === de)): Encargo {
	return l.reduce((a, b) => (hechos.lastIndexOf(b.id) < hechos.lastIndexOf(a.id) ? b : a));
}
