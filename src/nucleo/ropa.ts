// Qué ropa hay, cuánto cuesta y cómo se guarda el aspecto de una persona.
import { OJOS, PELOS, PIELES, TELAS } from './colores';
import { DISENOS, type Losa } from '../motor/losas';

export const PARTES = ['arriba', 'abajo', 'zapatos', 'cabeza', 'lentes', 'espalda', 'mano'] as const;
export type Parte = (typeof PARTES)[number];
/** Una prenda puesta: cuál es, sus dos colores y su diseño. */
export interface Puesta { id: string; a: number; b: number; d: Losa }
/** Cómo se reparten los dos colores del pelo. */
export type Modo = 'uno' | 'puntas' | 'mechas' | 'mitades';
export type Carita = 'nada' | 'lunar' | 'estrellitas' | 'corazones' | 'curita' | 'bigotes' | 'flor' | 'conejito' | 'perrito' | 'tigre' | 'payasito' | 'mariposa' | 'arcoiris' | 'brillos' | 'luna' | 'pintura' | 'girasol';
/** Para qué ocasión sirve una prenda: con esto juzga Fito en la pasarela. */
export type Ocasion = 'playa' | 'gala' | 'frio' | 'deporte' | 'campo' | 'dulce' | 'sueno' | 'fantasia' | 'panama';
export interface Aspecto {
	piel: number; ojos: number; mirada: number; rubor: number; pecas: boolean;
	/** El otro ojo, si es de otro color (0 es que son iguales), y las cejas y la boca, por su puesto en la lista. */
	ojo2: number; cejas: number; boca: number;
	pelo: string; tinte: number;
	/** El segundo tinte y cómo va puesto. */
	tinte2: number; modo: Modo;
	/** Maquillaje: labios y sombra llevan color (0 es nada). */
	labios: number; sombra: number; carita: Carita;
	puesto: Partial<Record<Parte, Puesta>>;
}
export interface Prenda { id: string; nombre: string; parte: Parte; precio: number; a: number; b: number; d?: Losa; /** Si admite diseños. */ tela?: boolean; /** Cubre también las piernas. */ entero?: boolean; tipo: string; gratis?: boolean; para?: Ocasion[] }

const p = (parte: Parte, id: string, nombre: string, precio: number, a: number, b: number, tipo: string, mas: Partial<Prenda> = {}): Prenda => ({ id, nombre, parte, precio, a, b, tipo, tela: parte === 'arriba' || parte === 'abajo', ...mas });
export const PRENDAS: Prenda[] = [
	p('arriba', 'camiseta', 'Camiseta', 0, 0xffb52e, 0xfff6e6, 'camiseta', { gratis: true }),
	p('arriba', 'marinera', 'Camiseta marinera', 0, 0xfff6e6, 0x2c62c9, 'camiseta', { d: 'rayasH', gratis: true, para: ['playa'] }),
	p('arriba', 'playera', 'Camiseta sin mangas', 40, 0xff7fa4, 0xfff6e6, 'camiseta', { para: ['playa', 'deporte'] }),
	p('arriba', 'beisbol', 'Camiseta de béisbol', 70, 0xfff6e6, 0xef3f6b, 'camiseta', { para: ['deporte'] }),
	p('arriba', 'polo', 'Camiseta polo', 80, 0x86cf5b, 0xfff6e6, 'camiseta', { para: ['deporte'] }),
	p('arriba', 'blusa', 'Blusa de vuelos', 90, 0xffc2cf, 0xfff6e6, 'blusa', { para: ['dulce'] }),
	p('arriba', 'sueter', 'Suéter tejido', 110, 0x35c3b8, 0xfff6e6, 'sueter', { d: 'zigzag', para: ['frio'] }),
	p('arriba', 'chaleco', 'Chaleco tejido', 110, 0xe08a1e, 0xfff6e6, 'sueter', { d: 'rombos', para: ['frio'] }),
	p('arriba', 'capucha', 'Abrigo con capucha', 140, 0xa57be8, 0xffd98a, 'abrigo', { para: ['frio'] }),
	p('arriba', 'rompeviento', 'Cortavientos', 150, 0x35c3b8, 0xffb52e, 'abrigo', { para: ['deporte', 'frio'] }),
	p('arriba', 'abrigoL', 'Abrigo largo', 220, 0xb8794a, 0x54302a, 'abrigo', { para: ['frio', 'gala'] }),
	p('arriba', 'camisa', 'Camisa de botones', 100, 0xaddcff, 0xfff6e6, 'camisa'),
	p('arriba', 'guayabera', 'Guayabera', 140, 0xfff6e6, 0xcfc4d6, 'camisa', { para: ['panama'] }),
	p('arriba', 'chaqueta', 'Chaqueta corta', 160, 0x2c62c9, 0xffb52e, 'abrigo'),
	p('arriba', 'pescadora', 'Chaleco de pescador', 130, 0xb8794a, 0xfff6e6, 'camisa', { para: ['campo'] }),
	p('arriba', 'saco', 'Saco elegante', 230, 0x283a86, 0xef3f6b, 'saco', { para: ['gala'] }),
	p('arriba', 'kimono', 'Kimono corto', 190, 0xb3224f, 0xffd98a, 'kimono', { d: 'flores' }),
	p('arriba', 'overol', 'Overol', 150, 0x57a8f0, 0xfff6e6, 'overol', { entero: true, para: ['campo'] }),
	p('arriba', 'vestido', 'Vestido de vuelo', 170, 0xef3f6b, 0xfff6e6, 'vestido', { d: 'puntos', entero: true, para: ['dulce'] }),
	p('arriba', 'vestidoL', 'Vestido largo', 210, 0x35c3b8, 0xfff6e6, 'vestido', { d: 'flores', entero: true, para: ['gala'] }),
	p('arriba', 'bata', 'Vestido de tirantes', 130, 0xffd98a, 0xff7fa4, 'vestido', { d: 'frutas', entero: true, para: ['playa'] }),
	p('arriba', 'jardinera', 'Vestido jardinera', 160, 0xe8543a, 0xfff6e6, 'vestido', { entero: true, para: ['campo', 'dulce'] }),
	p('arriba', 'princesa', 'Vestido de gala', 340, 0xaddcff, 0xfff6e6, 'vestido', { entero: true, para: ['gala', 'fantasia'] }),
	p('arriba', 'pollera', 'Pollera', 420, 0xfff6e6, 0xef3f6b, 'vestido', { d: 'flores', entero: true, para: ['panama', 'gala'] }),
	p('arriba', 'pijama', 'Pijama', 120, 0xaddcff, 0xfff6e6, 'pijama', { d: 'estrellas', entero: true, para: ['sueno'] }),
	p('arriba', 'osito', 'Pijama de osito', 240, 0xb8794a, 0xf2e3c4, 'pijama', { entero: true, para: ['sueno', 'fantasia'] }),
	p('arriba', 'banador', 'Traje de baño', 90, 0x35c3b8, 0xffd98a, 'camiseta', { entero: true, para: ['playa'] }),
	p('arriba', 'baloncesto', 'Camiseta de baloncesto', 80, 0xe8543a, 0xfff6e6, 'camiseta', { para: ['deporte'] }),
	p('arriba', 'chalecoS', 'Chaleco salvavidas', 120, 0xff8a3c, 0xfff6e6, 'camiseta', { para: ['playa', 'deporte'] }),
	p('arriba', 'mezclilla', 'Chaqueta de mezclilla', 170, 0x3f6fb5, 0xffcf5a, 'abrigo'),
	p('arriba', 'delantal', 'Camisa con delantal', 130, 0xef3f6b, 0xfff6e6, 'camisa', { d: 'cuadros', para: ['campo'] }),
	p('arriba', 'medico', 'Bata de clínica', 180, 0xfff6e6, 0x57a8f0, 'abrigo'),
	p('arriba', 'montuna', 'Pollera montuna', 280, 0xb3224f, 0xfff6e6, 'vestido', { d: 'flores', entero: true, para: ['panama', 'campo'] }),
	p('arriba', 'petalos', 'Vestido de pétalos', 290, 0xff7fa4, 0xffd98a, 'vestido', { entero: true, para: ['fantasia', 'dulce'] }),
	p('arriba', 'dino', 'Pijama de dinosaurio', 260, 0x6cbb58, 0xffd98a, 'pijama', { entero: true, para: ['sueno', 'fantasia'] }),
	p('arriba', 'astronauta', 'Traje de astronauta', 380, 0xfff6e6, 0xff8a3c, 'overol', { entero: true, para: ['fantasia', 'frio'] }),
	p('abajo', 'corto', 'Pantalón corto', 0, 0x2c62c9, 0xfff6e6, 'pantalon', { gratis: true, para: ['playa'] }),
	p('abajo', 'largo', 'Pantalón', 0, 0x4b4360, 0xfff6e6, 'pantalon', { gratis: true }),
	p('abajo', 'bermuda', 'Bermudas', 60, 0xf2e3c4, 0xb8794a, 'pantalon', { para: ['playa', 'panama'] }),
	p('abajo', 'doblado', 'Pantalón doblado', 90, 0x57a8f0, 0xfff6e6, 'pantalon', { para: ['campo'] }),
	p('abajo', 'ancho', 'Pantalón ancho', 110, 0xf2e3c4, 0xb8794a, 'pantalon'),
	p('abajo', 'deportivo', 'Pantalón deportivo', 90, 0x4b4360, 0xffb52e, 'pantalon', { para: ['deporte'] }),
	p('abajo', 'cargo', 'Pantalón con bolsillos', 120, 0x1f6b52, 0xf2e3c4, 'pantalon', { para: ['campo'] }),
	p('abajo', 'campana', 'Pantalón acampanado', 130, 0x283a86, 0xffd98a, 'pantalon'),
	p('abajo', 'bombacho', 'Bombachos', 110, 0xdcc3ff, 0x6a3fb0, 'pantalon', { para: ['sueno', 'fantasia'] }),
	p('abajo', 'mallas', 'Mallas', 50, 0x2a2440, 0xfff6e6, 'pantalon', { para: ['deporte'] }),
	p('abajo', 'falda', 'Falda plisada', 100, 0xb3224f, 0xffd98a, 'falda', { d: 'cuadros' }),
	p('abajo', 'faldaL', 'Falda larga', 120, 0xa57be8, 0xfff6e6, 'falda', { d: 'flores', para: ['panama'] }),
	p('abajo', 'tul', 'Falda de tul', 180, 0xffc2cf, 0xff7fa4, 'falda', { para: ['dulce', 'fantasia', 'gala'] }),
	p('abajo', 'recta', 'Falda recta', 90, 0x4b4360, 0xffb52e, 'falda', { para: ['gala'] }),
	p('abajo', 'capri', 'Pantalón pescador', 80, 0xff7fa4, 0xfff6e6, 'pantalon', { para: ['playa', 'dulce'] }),
	p('abajo', 'montuno', 'Pantalón montuno', 150, 0xf2e3c4, 0xef3f6b, 'pantalon', { para: ['panama', 'campo'] }),
	p('abajo', 'pareo', 'Pareo', 90, 0xff8a5c, 0xffd98a, 'falda', { d: 'flores', para: ['playa'] }),
	p('abajo', 'globoF', 'Falda globo', 140, 0xffd98a, 0xef3f6b, 'falda', { d: 'puntos', para: ['dulce'] }),
	p('zapatos', 'tenis', 'Tenis', 0, 0xfff6e6, 0xef3f6b, 'tenis', { gratis: true, para: ['deporte'] }),
	p('zapatos', 'chancletas', 'Chancletas', 30, 0x35c3b8, 0xffd98a, 'chancletas', { para: ['playa'] }),
	p('zapatos', 'cutarras', 'Cutarras', 70, 0xb8794a, 0x54302a, 'chancletas', { para: ['panama', 'campo'] }),
	p('zapatos', 'zapatillas', 'Zapatillas con lazo', 80, 0xff7fa4, 0xfff6e6, 'zapatillas', { para: ['dulce'] }),
	p('zapatos', 'pantuflas', 'Pantuflas de conejo', 80, 0xffc2cf, 0xfff6e6, 'zapatillas', { para: ['sueno'] }),
	p('zapatos', 'mocasines', 'Mocasines', 100, 0x7d4c33, 0xffd98a, 'zapatillas', { para: ['gala'] }),
	p('zapatos', 'altos', 'Tenis de bota', 110, 0xef3f6b, 0xfff6e6, 'tenis', { para: ['deporte'] }),
	p('zapatos', 'medias', 'Zapatos con medias', 110, 0x2a2440, 0xfff6e6, 'zapatillas', { para: ['dulce', 'gala'] }),
	p('zapatos', 'plataforma', 'Zapatos de plataforma', 150, 0xa57be8, 0xfff6e6, 'tenis', { para: ['fantasia'] }),
	p('zapatos', 'botas', 'Botas', 120, 0x7d4c33, 0xf2e3c4, 'botas', { para: ['frio'] }),
	p('zapatos', 'lluvia', 'Botas de lluvia', 90, 0xffb52e, 0xfff6e6, 'botas', { para: ['campo'] }),
	p('zapatos', 'vaqueras', 'Botas vaqueras', 170, 0xe08a1e, 0x54302a, 'botas', { para: ['campo'] }),
	p('zapatos', 'romanas', 'Sandalias romanas', 100, 0xb8794a, 0x7d4c33, 'chancletas', { para: ['playa', 'gala'] }),
	p('zapatos', 'botines', 'Botines', 130, 0x4b4360, 0xef3f6b, 'botas', { para: ['frio', 'gala'] }),
	p('zapatos', 'aletas', 'Aletas de nadar', 90, 0xffb52e, 0x2c62c9, 'chancletas', { para: ['playa', 'deporte'] }),
	p('zapatos', 'espaciales', 'Botas de luna', 190, 0xcfc4d6, 0xff8a3c, 'botas', { para: ['fantasia', 'frio'] }),
	p('cabeza', 'gorra', 'Gorra', 60, 0xef3f6b, 0xfff6e6, 'gorra', { para: ['deporte'] }),
	p('cabeza', 'panuelo', 'Pañuelo', 40, 0xef3f6b, 0xfff6e6, 'panuelo', { d: 'puntos', tela: true, para: ['campo'] }),
	p('cabeza', 'pescador', 'Gorro de pescador', 80, 0x86cf5b, 0xfff6e6, 'sombrero', { para: ['playa', 'campo'] }),
	p('cabeza', 'paja', 'Sombrero de paja', 90, 0xf2e3c4, 0xef3f6b, 'sombrero', { para: ['playa', 'campo'] }),
	p('cabeza', 'pintao', 'Sombrero pintao', 200, 0xf2e3c4, 0x2a2440, 'sombrero', { para: ['panama'] }),
	p('cabeza', 'boina', 'Boina', 70, 0x283a86, 0xffb52e, 'boina', { para: ['frio'] }),
	p('cabeza', 'lana', 'Gorro de lana', 80, 0xef3f6b, 0xfff6e6, 'gorro', { para: ['frio'] }),
	p('cabeza', 'dormir', 'Gorro de dormir', 70, 0x57a8f0, 0xfff6e6, 'gorro', { d: 'estrellas', tela: true, para: ['sueno'] }),
	p('cabeza', 'lazo', 'Lazo grande', 50, 0xff7fa4, 0xfff6e6, 'lazo', { para: ['dulce'] }),
	p('cabeza', 'flores', 'Corona de flores', 110, 0xff8a5c, 0xffd98a, 'corona', { para: ['campo', 'playa'] }),
	p('cabeza', 'tembleques', 'Tembleques', 220, 0xfff6e6, 0xffd98a, 'corona', { para: ['panama', 'gala'] }),
	p('cabeza', 'reina', 'Corona de reina', 300, 0xffcf5a, 0xef3f6b, 'reina', { para: ['gala', 'fantasia'] }),
	p('cabeza', 'orejas', 'Orejitas de gato', 80, 0x4b4360, 0xffc2cf, 'orejas', { para: ['fantasia'] }),
	p('cabeza', 'conejo', 'Orejas de conejo', 90, 0xfff6e6, 0xffc2cf, 'orejas', { para: ['fantasia', 'dulce'] }),
	p('cabeza', 'antenas', 'Antenitas', 60, 0x4b4360, 0xffd98a, 'orejas', { para: ['fantasia'] }),
	p('cabeza', 'audifonos', 'Audífonos', 130, 0xfff6e6, 0x35c3b8, 'audifonos', { para: ['deporte'] }),
	p('cabeza', 'marinero', 'Gorro de marinero', 90, 0xfff6e6, 0x2c62c9, 'gorra', { para: ['playa'] }),
	p('cabeza', 'chef', 'Gorro de chef', 100, 0xfff6e6, 0xef3f6b, 'gorro', { para: ['dulce'] }),
	p('cabeza', 'rana', 'Gorro de ranita', 120, 0x6cbb58, 0xffc2cf, 'gorro', { para: ['fantasia', 'campo'] }),
	p('cabeza', 'conchas', 'Diadema de conchas', 130, 0xffc2cf, 0xffd98a, 'corona', { para: ['playa', 'dulce'] }),
	p('cabeza', 'pirata', 'Sombrero de pirata', 180, 0x2a2440, 0xffcf5a, 'sombrero', { para: ['fantasia', 'playa'] }),
	p('cabeza', 'unicornio', 'Cuerno de unicornio', 170, 0xffd98a, 0xffc2cf, 'orejas', { para: ['fantasia', 'dulce'] }),
	p('lentes', 'redondos', 'Lentes redondos', 60, 0x4b4360, 0xaddcff, 'lentes'),
	p('lentes', 'corazon', 'Lentes de corazón', 90, 0xef3f6b, 0xffc2cf, 'lentes', { para: ['dulce'] }),
	p('lentes', 'estrella', 'Lentes de estrella', 100, 0xffb52e, 0xfff6e6, 'lentes', { para: ['fantasia'] }),
	p('lentes', 'gato', 'Lentes de gato', 90, 0xb3224f, 0xffc2cf, 'lentes', { para: ['gala'] }),
	p('lentes', 'sol', 'Lentes de sol', 80, 0x2a2440, 0x4b4360, 'lentes', { para: ['playa'] }),
	p('lentes', 'buceo', 'Careta de buceo', 70, 0xffb52e, 0xaddcff, 'lentes', { para: ['playa', 'deporte'] }),
	p('lentes', 'pixel', 'Lentes de píxel', 110, 0x2a2440, 0xfff6e6, 'lentes', { para: ['fantasia', 'deporte'] }),
	p('lentes', 'parche', 'Parche de pirata', 50, 0x2a2440, 0xef3f6b, 'lentes', { para: ['fantasia'] }),
	p('espalda', 'mochila', 'Mochila', 100, 0xff8a5c, 0xfff6e6, 'mochila', { para: ['deporte', 'campo'] }),
	p('espalda', 'guitarraE', 'Guitarra al hombro', 210, 0xe08a1e, 0x54302a, 'guitarra', { para: ['campo'] }),
	p('espalda', 'concha', 'Caparazón', 190, 0x3f9d57, 0xf2e3c4, 'concha', { para: ['playa', 'fantasia'] }),
	p('espalda', 'alas', 'Alitas', 260, 0xaddcff, 0xfff6e6, 'alas', { para: ['fantasia'] }),
	p('espalda', 'mariposa', 'Alas de mariposa', 320, 0xff8a5c, 0x2a2440, 'alas', { para: ['fantasia', 'dulce'] }),
	p('espalda', 'capa', 'Capa corta', 180, 0x6a3fb0, 0xffd98a, 'capa', { para: ['gala', 'frio'] }),
	p('espalda', 'capaL', 'Capa larga', 260, 0xb3224f, 0xfff6e6, 'capa', { para: ['gala', 'fantasia'] }),
	p('espalda', 'chacara', 'Chácara', 140, 0xe8543a, 0x35c3b8, 'bolso', { para: ['panama', 'campo'] }),
	p('espalda', 'tabla', 'Tabla de surf', 230, 0x35c3b8, 0xfff6e6, 'juguete', { para: ['playa', 'deporte'] }),
	p('espalda', 'cohete', 'Mochila cohete', 340, 0xcfc4d6, 0xef3f6b, 'mochila', { para: ['fantasia'] }),
	p('mano', 'globo', 'Globo', 30, 0xef3f6b, 0xfff6e6, 'juguete', { para: ['dulce'] }),
	p('mano', 'paleta', 'Raspado', 25, 0xff7fa4, 0xfff6e6, 'comida', { para: ['playa', 'dulce'] }),
	p('mano', 'abanico', 'Abanico', 60, 0xef3f6b, 0xffd98a, 'abanico', { para: ['panama', 'gala'] }),
	p('mano', 'ramo', 'Ramo de flores', 70, 0xff7fa4, 0xffd98a, 'flores', { para: ['campo', 'gala'] }),
	p('mano', 'sombrilla', 'Sombrilla', 110, 0x35c3b8, 0xfff6e6, 'sombrilla', { para: ['playa'] }),
	p('mano', 'bolsito', 'Bolsito', 90, 0xe8543a, 0xffcf5a, 'bolso', { para: ['gala'] }),
	p('mano', 'varita', 'Varita mágica', 80, 0xffcf5a, 0xff7fa4, 'juguete', { para: ['fantasia'] }),
	p('mano', 'osoM', 'Osito de peluche', 80, 0xb8794a, 0xfff6e6, 'juguete', { para: ['sueno', 'dulce'] }),
	p('mano', 'pipaM', 'Pipa fría', 40, 0x6cbb58, 0xef3f6b, 'comida', { para: ['playa', 'panama'] }),
	p('mano', 'microfono', 'Micrófono', 90, 0x4b4360, 0xcfc4d6, 'juguete', { para: ['gala'] }),
	// ── «Cuidar y consentir» ──
	p('arriba', 'corazonC', 'Camiseta de corazón', 60, 0xfff6e6, 0xef3f6b, 'camiseta', { para: ['dulce'] }),
	p('arriba', 'lenador', 'Camisa de leñador', 130, 0xb3224f, 0x2a2440, 'camisa', { d: 'cuadros', para: ['campo', 'frio'] }),
	p('arriba', 'gatoS', 'Suéter de gatito', 150, 0xdcc3ff, 0xfff6e6, 'sueter', { para: ['frio', 'dulce'] }),
	p('arriba', 'poncho', 'Poncho', 160, 0xe08a1e, 0xfff6e6, 'abrigo', { d: 'rombos', para: ['campo', 'frio'] }),
	p('arriba', 'lluviaC', 'Impermeable', 170, 0xffb52e, 0xfff6e6, 'abrigo', { para: ['campo'] }),
	p('arriba', 'petoC', 'Overol corto', 140, 0xff7fa4, 0xfff6e6, 'overol', { entero: true, para: ['campo', 'dulce'] }),
	p('arriba', 'marinero2', 'Vestido marinero', 190, 0xfff6e6, 0x283a86, 'vestido', { entero: true, para: ['playa', 'dulce'] }),
	p('arriba', 'muneca', 'Vestido de muñeca', 280, 0xffc2cf, 0xfff6e6, 'vestido', { entero: true, para: ['dulce', 'fantasia'] }),
	p('arriba', 'abeja', 'Traje de abejita', 250, 0xffb52e, 0x2a2440, 'overol', { d: 'rayasH', entero: true, para: ['fantasia', 'campo'] }),
	p('abajo', 'vuelos', 'Falda de vuelos', 150, 0xff8a5c, 0xfff6e6, 'falda', { para: ['dulce', 'gala'] }),
	p('abajo', 'peto', 'Falda con botones', 110, 0x57a8f0, 0xffcf5a, 'falda'),
	p('zapatos', 'ballet', 'Zapatos de ballet', 120, 0xffc2cf, 0xff7fa4, 'zapatillas', { para: ['gala', 'dulce'] }),
	p('zapatos', 'charol', 'Zapatos de charol', 100, 0x2a2440, 0xfff6e6, 'zapatillas', { para: ['dulce'] }),
	p('zapatos', 'patas', 'Botitas de patita', 130, 0xe08a1e, 0xffc2cf, 'botas', { para: ['sueno', 'fantasia'] }),
	p('cabeza', 'fresaG', 'Gorro de fresa', 110, 0xef3f6b, 0x3f9d57, 'gorro', { para: ['dulce', 'campo'] }),
	p('cabeza', 'hongo', 'Sombrero de hongo', 140, 0xe8543a, 0xfff6e6, 'sombrero', { para: ['fantasia', 'campo'] }),
	p('cabeza', 'osoG', 'Gorro de osito', 120, 0xb8794a, 0xf2e3c4, 'gorro', { para: ['frio', 'sueno'] }),
	p('cabeza', 'tiara', 'Tiara', 190, 0xffcf5a, 0xaddcff, 'reina', { para: ['gala'] }),
	p('cabeza', 'girasolC', 'Girasol en el pelo', 60, 0xffb52e, 0x7d4c33, 'lazo', { para: ['campo', 'dulce'] }),
	p('cabeza', 'ganchitos', 'Ganchitos', 45, 0xff7fa4, 0xffcf5a, 'lazo', { para: ['dulce'] }),
	p('lentes', 'cuadrados', 'Lentes cuadrados', 75, 0xef3f6b, 0xfff6e6, 'lentes'),
	p('espalda', 'zumba', 'Alitas de abeja', 170, 0xd6edf7, 0x57a8f0, 'alas', { para: ['fantasia'] }),
	p('espalda', 'mochiG', 'Mochila de gatito', 150, 0x8f86a0, 0xffc2cf, 'mochila', { para: ['dulce'] }),
	p('espalda', 'lazoE', 'Lazo gigante', 120, 0xef3f6b, 0xffcf5a, 'capa', { para: ['dulce', 'gala'] }),
	p('mano', 'canasta', 'Canasta', 70, 0xe0a860, 0xef3f6b, 'bolso', { para: ['campo'] }),
	p('mano', 'gatoP', 'Gatito de peluche', 85, 0xe08a1e, 0xfff6e6, 'juguete', { para: ['sueno', 'dulce'] }),
	p('mano', 'libroM', 'Libro favorito', 50, 0x148a94, 0xffcf5a, 'juguete'),
	p('mano', 'algodonM', 'Algodón de azúcar', 35, 0xffc2cf, 0xaddcff, 'comida', { para: ['dulce'] }),
	p('mano', 'girasolM', 'Girasol', 45, 0xffb52e, 0x7d4c33, 'flores', { para: ['campo'] }),
	// ── «Campo y dulces sueños» ──
	p('arriba', 'granjera', 'Vestido de granjera', 210, 0xef3f6b, 0xfff6e6, 'vestido', { d: 'cuadros', entero: true, para: ['campo', 'dulce'] }),
	p('arriba', 'tirantesC', 'Camisa con tirantes', 120, 0xfff6e6, 0xb97a45, 'camisa', { d: 'cuadros', para: ['campo'] }),
	p('arriba', 'vaquitaO', 'Traje de vaquita', 260, 0xfff6e6, 0x4b3a45, 'pijama', { entero: true, para: ['campo', 'fantasia'] }),
	p('arriba', 'conejoP', 'Pijama de conejito', 250, 0xffc2cf, 0xfff6e6, 'pijama', { entero: true, para: ['sueno', 'fantasia'] }),
	p('arriba', 'mameluco', 'Pijama con botones', 130, 0xdcc3ff, 0xfff6e6, 'pijama', { d: 'corazones', entero: true, para: ['sueno'] }),
	p('arriba', 'nubeS', 'Suéter de nube', 150, 0x8fc4f2, 0xffffff, 'sueter', { para: ['frio', 'sueno'] }),
	p('arriba', 'encaje', 'Blusa de encaje', 130, 0xfff0d6, 0xffffff, 'blusa', { para: ['gala', 'campo'] }),
	p('arriba', 'nocheE', 'Vestido de estrellas', 320, 0x3a3f8f, 0xffe08a, 'vestido', { entero: true, para: ['gala', 'fantasia', 'sueno'] }),
	p('abajo', 'tutuF', 'Tutú', 140, 0xffc2cf, 0xff7fa4, 'falda', { para: ['gala', 'dulce', 'fantasia'] }),
	p('abajo', 'faldaV', 'Falda larga de vuelos', 170, 0xa57be8, 0xfff6e6, 'falda', { d: 'flores', para: ['campo', 'gala'] }),
	p('zapatos', 'vaquitaB', 'Botas de vaquita', 130, 0xfff6e6, 0x4b3a45, 'botas', { para: ['campo'] }),
	p('zapatos', 'florS', 'Sandalias de flor', 80, 0xff7fa4, 0xb97a45, 'zapatillas', { para: ['playa', 'campo'] }),
	p('zapatos', 'nubesZ', 'Pantuflas de nube', 90, 0xffffff, 0xff9db8, 'zapatillas', { para: ['sueno'] }),
	p('cabeza', 'vacaG', 'Gorro de vaquita', 130, 0xfff6e6, 0x4b3a45, 'gorro', { para: ['campo', 'fantasia'] }),
	p('cabeza', 'pollitoG', 'Gorro de pollito', 120, 0xffd957, 0xff9a3c, 'gorro', { para: ['campo', 'dulce'] }),
	p('cabeza', 'pamela', 'Pamela con flores', 150, 0xf2e3c4, 0xef3f6b, 'sombrero', { para: ['campo', 'gala', 'playa'] }),
	p('cabeza', 'lunaD', 'Diadema de luna', 160, 0x3a3f8f, 0xffe08a, 'reina', { para: ['gala', 'fantasia', 'sueno'] }),
	p('cabeza', 'zanahoriaH', 'Ganchos de zanahoria', 50, 0xff8a3c, 0x3f9d57, 'lazo', { para: ['campo', 'dulce'] }),
	p('cabeza', 'antifaz', 'Antifaz de dormir', 60, 0xffc2cf, 0xa57be8, 'lazo', { para: ['sueno'] }),
	p('lentes', 'florL', 'Lentes de flor', 85, 0xffffff, 0xffcf5a, 'lentes', { para: ['campo', 'dulce'] }),
	p('espalda', 'cosecha', 'Cesta de la cosecha', 140, 0xe0b878, 0x8a5233, 'mochila', { para: ['campo'] }),
	p('espalda', 'dragonA', 'Alas de dragón', 240, 0x6cbb58, 0xffd98a, 'alas', { para: ['fantasia'] }),
	p('espalda', 'almohadaE', 'Almohada a la espalda', 110, 0xaddcff, 0xffe08a, 'mochila', { para: ['sueno'] }),
	p('mano', 'regaderaM', 'Regadera', 55, 0x57a8f0, 0xffcf5a, 'juguete', { para: ['campo'] }),
	p('mano', 'pollitoM', 'Pollito', 70, 0xffd957, 0xff9a3c, 'juguete', { para: ['campo', 'dulce'] }),
	p('mano', 'zanahoriaM', 'Zanahoria', 30, 0xff8a3c, 0x3f9d57, 'comida', { para: ['campo'] }),
	p('mano', 'farolM', 'Farolito', 90, 0x4b4360, 0xffe08a, 'juguete', { para: ['sueno', 'fantasia'] }),
	p('mano', 'molinilloM', 'Molinillo', 45, 0xef3f6b, 0x35c3b8, 'juguete', { para: ['dulce', 'playa'] })
];
export const PRENDA = new Map(PRENDAS.map((q) => [q.id, q]));
/** Los peinados. Los que tienen precio se estrenan en la peluquería y desde ahí son tuyos. */
export const PEINADOS: { id: string; nombre: string; precio: number }[] = [
	{ id: 'corto', nombre: 'Corto', precio: 0 }, { id: 'bob', nombre: 'Melena', precio: 0 }, { id: 'largo', nombre: 'Largo', precio: 0 }, { id: 'coletas', nombre: 'Coletas', precio: 0 }, { id: 'cola', nombre: 'Cola alta', precio: 0 }, { id: 'mono', nombre: 'Moño', precio: 0 },
	{ id: 'dosmonos', nombre: 'Dos moños', precio: 0 }, { id: 'afro', nombre: 'Afro', precio: 0 }, { id: 'rizos', nombre: 'Rizos', precio: 0 }, { id: 'trenzas', nombre: 'Trenzas', precio: 0 }, { id: 'puntas', nombre: 'Puntas', precio: 0 }, { id: 'rapado', nombre: 'Rapado', precio: 0 },
	{ id: 'paje', nombre: 'Paje', precio: 60 }, { id: 'pixie', nombre: 'Cortito', precio: 60 }, { id: 'lado', nombre: 'Cola de lado', precio: 80 }, { id: 'copete', nombre: 'Copete', precio: 80 }, { id: 'trenza', nombre: 'Una trenza', precio: 90 },
	{ id: 'semi', nombre: 'Medio moño', precio: 90 }, { id: 'pompones', nombre: 'Pompones', precio: 100 }, { id: 'cresta', nombre: 'Cresta', precio: 110 }, { id: 'ondas', nombre: 'Ondas largas', precio: 120 }, { id: 'rastas', nombre: 'Rastas', precio: 130 },
	{ id: 'colitas', nombre: 'Colitas bajas', precio: 70 }, { id: 'cortina', nombre: 'Flequillo abierto', precio: 110 }, { id: 'delado', nombre: 'Corte de lado', precio: 110 }, { id: 'burbujas', nombre: 'Cola de burbujas', precio: 120 }, { id: 'corona', nombre: 'Trenza corona', precio: 140 }, { id: 'colarizos', nombre: 'Cola de rizos', precio: 140 },
	{ id: 'recto', nombre: 'Largo recto', precio: 120 }, { id: 'colasL', nombre: 'Colas larguísimas', precio: 150 }, { id: 'conlazo', nombre: 'Cola baja con lazo', precio: 110 }, { id: 'nubecita', nombre: 'Corto con ondas', precio: 100 },
	{ id: 'galaxia', nombre: 'Moños de galaxia', precio: 110 }, { id: 'mediascolas', nombre: 'Medias coletas', precio: 130 }, { id: 'trenzasL', nombre: 'Trenzas larguísimas', precio: 150 }, { id: 'cascada', nombre: 'Cascada de lado', precio: 140 },
	{ id: 'volteado', nombre: 'Melena volteada', precio: 90 }, { id: 'capas', nombre: 'Corte en capas', precio: 90 }, { id: 'lazopelo', nombre: 'Lazo de pelo', precio: 150 }, { id: 'pufo', nombre: 'Moño esponjoso', precio: 110 },
	{ id: 'trencitas', nombre: 'Trencitas con cuentas', precio: 160 }, { id: 'princesa', nombre: 'Princesa', precio: 160 }, { id: 'rulos', nombre: 'Corto con rulos', precio: 100 }, { id: 'hongo', nombre: 'Honguito', precio: 80 }
];
export const MODOS: { id: Modo; nombre: string; precio: number }[] = [{ id: 'uno', nombre: 'Un color', precio: 0 }, { id: 'puntas', nombre: 'Puntas', precio: 80 }, { id: 'mechas', nombre: 'Mechas', precio: 100 }, { id: 'mitades', nombre: 'Mitades', precio: 120 }];
export const CARITAS: { id: Carita; nombre: string }[] = [{ id: 'nada', nombre: 'Nada' }, { id: 'lunar', nombre: 'Lunar' }, { id: 'estrellitas', nombre: 'Estrellas' }, { id: 'corazones', nombre: 'Corazones' }, { id: 'curita', nombre: 'Curita' }, { id: 'bigotes', nombre: 'Gato' }, { id: 'flor', nombre: 'Flor' },
	{ id: 'conejito', nombre: 'Conejo' }, { id: 'perrito', nombre: 'Perrito' }, { id: 'tigre', nombre: 'Tigre' }, { id: 'payasito', nombre: 'Payasito' }, { id: 'mariposa', nombre: 'Mariposa' }, { id: 'arcoiris', nombre: 'Arcoíris' }, { id: 'brillos', nombre: 'Brillitos' }, { id: 'luna', nombre: 'Luna' }, { id: 'pintura', nombre: 'Rayas de equipo' }, { id: 'girasol', nombre: 'Girasol' }];
/** Las formas de los ojos, las cejas y la boca. Se guardan por su puesto: lo nuevo va siempre al final. */
export const MIRADAS = ['Redondos', 'Tranquilos', 'Dormilones', 'Vivos', 'Con pestañas', 'Grandotes', 'Gatunos', 'De estrella', 'De corazón'];
export const CEJAS = ['Suaves', 'Rectas', 'Arqueadas', 'Gruesas', 'Cortitas', 'Decididas', 'Sin cejas'];
export const BOCAS = ['Sonrisa', 'Sonrisota', 'Piquito', 'De gatito', 'Con dientes', 'Con frenillos', 'De lado', 'Lengüita'];
export const LABIOS = [0, 0xe0566f, 0xc4283f, 0xff7fa4, 0xb05a4a, 0x8e3f7a, 0xff8a5c, 0x4b2b45, 0xffb3a0, 0x7a1f3a, 0xf05fb0, 0x5f7fd0];
export const SOMBRAS = [0, 0xff9ec4, 0xa57be8, 0x57a8f0, 0x35c3b8, 0xffb52e, 0xb8794a, 0x4b4360, 0xef3f6b, 0x86cf5b, 0xfff6e6, 0x283a86];
/** El estuche de maquillaje se compra una vez y sirve para siempre. */
export const ESTUCHE = 90;
/** Lo que se compra y no es una prenda: `pelo:`, `modo:` y el estuche. */
export const SERVICIOS = new Map<string, { nombre: string; precio: number }>([...PEINADOS.filter((q) => q.precio).map((q) => [`pelo:${q.id}`, q] as const), ...MODOS.filter((q) => q.precio).map((q) => [`modo:${q.id}`, { nombre: `Tinte: ${q.nombre.toLowerCase()}`, precio: q.precio }] as const), ['estuche', { nombre: 'Estuche de maquillaje', precio: ESTUCHE }]]);
/** Todo lo que lleva un aspecto, con el nombre con que se compra. */
export const llevaDe = (a: Aspecto): string[] => [...Object.values(a.puesto).flatMap((q) => (q ? [q.id] : [])), `pelo:${a.pelo}`, `modo:${a.modo}`, ...(a.labios || a.sombra || a.carita !== 'nada' ? ['estuche'] : [])];
/** Cuánto cuesta algo que se pone; 0 es que ya viene con todos. */
/** Lo que llevaba antes, más una cosa de lo que se está probando. */
export function conLoSuyo(antes: Aspecto, prueba: Aspecto, id: string): Aspecto {
	const n = structuredClone(antes), q = PRENDA.get(id);
	if (q) n.puesto[q.parte] = prueba.puesto[q.parte]; else if (id.startsWith('pelo:')) n.pelo = prueba.pelo; else if (id.startsWith('modo:')) { n.modo = prueba.modo; n.tinte = prueba.tinte; n.tinte2 = prueba.tinte2; } else if (id === 'estuche') { n.labios = prueba.labios; n.sombra = prueba.sombra; n.carita = prueba.carita; }
	return n;
}
/** Se quita una cosa de las que se está probando, y vuelve lo que llevaba antes en ese lugar. */
export function sinEso(prueba: Aspecto, antes: Aspecto, id: string): Aspecto {
	const q = PRENDA.get(id), n = conLoSuyo(prueba, antes, id); if (q && !antes.puesto[q.parte]) delete n.puesto[q.parte]; if (id.startsWith('pelo:')) n.pelo = antes.pelo; return n;
}
export const nombreDe = (id: string) => PRENDA.get(id)?.nombre ?? SERVICIOS.get(id)?.nombre ?? '';
export const precioDe = (id: string): number => PRENDA.get(id)?.precio ?? SERVICIOS.get(id)?.precio ?? 0;
export const OPCIONAL: Record<Parte, boolean> = { arriba: false, abajo: false, zapatos: false, cabeza: true, lentes: true, espalda: true, mano: true };
export const poner = (id: string): Puesta => { const q = PRENDA.get(id)!; return { id, a: q.a, b: q.b, d: q.d ?? 'liso' }; };

export const ASPECTO: Aspecto = { piel: PIELES[2], ojos: OJOS[1], mirada: 0, rubor: 1, pecas: false, ojo2: 0, cejas: 0, boca: 0, pelo: 'coletas', tinte: PELOS[1], tinte2: PELOS[9], modo: 'uno', labios: 0, sombra: 0, carita: 'nada', puesto: { arriba: poner('camiseta'), abajo: poner('corto'), zapatos: poner('tenis') } };

/** Un aspecto al azar con lo que se tenga. */
export function alAzar(r: () => number, tiene: (id: string) => boolean): Aspecto {
	const de = <V>(l: readonly V[]) => l[Math.floor(r() * l.length)];
	const puesto: Aspecto['puesto'] = {};
	for (const q of PARTES) {
		if (OPCIONAL[q] && r() < (q === 'mano' ? 0.75 : 0.55)) continue;
		const l = PRENDAS.filter((e) => e.parte === q && (e.gratis || tiene(e.id)));
		if (!l.length) continue;
		const e = de(l);
		puesto[q] = { id: e.id, a: de(TELAS), b: de(TELAS), d: e.tela && r() < 0.6 ? de(DISENOS).id : 'liso' };
	}
	return { piel: de(PIELES), ojos: de(OJOS), mirada: Math.floor(r() * MIRADAS.length), rubor: Math.floor(r() * 3), pecas: r() < 0.25, ojo2: r() < 0.06 ? de(OJOS) : 0, cejas: Math.floor(r() * CEJAS.length), boca: Math.floor(r() * BOCAS.length), pelo: de(PEINADOS.filter((e) => !e.precio || tiene(`pelo:${e.id}`))).id, tinte: r() < 0.7 ? de(PELOS.slice(0, 8)) : de(PELOS), tinte2: de(PELOS), modo: r() < 0.7 ? 'uno' : de(MODOS.filter((e) => !e.precio || tiene(`modo:${e.id}`))).id, labios: tiene('estuche') && r() < 0.4 ? de(LABIOS) : 0, sombra: tiene('estuche') && r() < 0.3 ? de(SOMBRAS) : 0, carita: tiene('estuche') && r() < 0.25 ? de(CARITAS).id : 'nada', puesto };
}

const color = (v: unknown, si: number) => (typeof v === 'number' && v >= 0 && v <= 0xffffff ? Math.floor(v) : si);
const DIS = new Set<string>(DISENOS.map((d) => d.id));
/** Lee un aspecto que viene de un guardado o de otra persona: lo que no entienda lo cambia por algo válido. */
export function leerAspecto(q: unknown): Aspecto {
	const o = (q && typeof q === 'object' ? q : {}) as Record<string, unknown>, r = structuredClone(ASPECTO);
	r.piel = color(o.piel, r.piel); r.ojos = color(o.ojos, r.ojos); r.tinte = color(o.tinte, r.tinte);
	const n = (v: unknown, l: unknown[]) => Math.min(l.length - 1, Math.max(0, Math.floor(Number(v) || 0))); r.mirada = n(o.mirada, MIRADAS); r.cejas = n(o.cejas, CEJAS); r.boca = n(o.boca, BOCAS); r.ojo2 = color(o.ojo2, 0); r.rubor = Math.min(2, Math.max(0, Math.floor(Number(o.rubor) || 0))); r.pecas = o.pecas === true;
	if (PEINADOS.some((e) => e.id === o.pelo)) r.pelo = o.pelo as string;
	r.tinte2 = color(o.tinte2, r.tinte2); r.labios = color(o.labios, 0); r.sombra = color(o.sombra, 0);
	if (MODOS.some((e) => e.id === o.modo)) r.modo = o.modo as Modo;
	if (CARITAS.some((e) => e.id === o.carita)) r.carita = o.carita as Carita;
	const l = o.puesto as Record<string, Puesta> | undefined;
	if (l && typeof l === 'object') for (const k of PARTES) {
		const e = l[k], z = e && PRENDA.get(String(e.id));
		if (z && z.parte === k) r.puesto[k] = { id: z.id, a: color(e.a, z.a), b: color(e.b, z.b), d: DIS.has(e.d) ? e.d : 'liso' };
	}
	return r;
}
