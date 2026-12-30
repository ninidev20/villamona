// Qué muebles hay, cuánto cuestan y cómo se comportan. Las medidas van en metros.
import type { Losa } from '../motor/losas';
export type Clase = 'sentarse' | 'dormir' | 'mesas' | 'guardar' | 'luces' | 'plantas' | 'alfombras' | 'pared' | 'cocina' | 'adornos' | 'patio' | 'mascotas';
export const CLASES: { id: Clase; nombre: string }[] = [
	{ id: 'sentarse', nombre: 'Sentarse' }, { id: 'dormir', nombre: 'Dormir' }, { id: 'mesas', nombre: 'Mesas' }, { id: 'guardar', nombre: 'Guardar' }, { id: 'cocina', nombre: 'Cocina' }, { id: 'luces', nombre: 'Luces' }, { id: 'plantas', nombre: 'Plantas' }, { id: 'alfombras', nombre: 'Alfombras' }, { id: 'pared', nombre: 'Pared' }, { id: 'adornos', nombre: 'Adornos' }, { id: 'patio', nombre: 'Patio' }, { id: 'mascotas', nombre: 'Mascotas' }
];
/** Colecciones: ocho piezas cada una. Las abre la amistad con un vecino y completarlas da un trofeo. */
export type Coleccion = 'mar' | 'monte' | 'dulce' | 'noche' | 'taller' | 'cafe' | 'feria' | 'ruedas' | 'vivero' | 'patitas' | 'campamento' | 'radio';
export const COLECCIONES: { id: Coleccion; nombre: string; de: string; trofeo: number }[] = [
	{ id: 'mar', nombre: 'Colección del mar', de: 'chelo', trofeo: 0x57a8f0 }, { id: 'dulce', nombre: 'Colección dulce', de: 'nube', trofeo: 0xff7fa4 }, { id: 'taller', nombre: 'Colección del taller', de: 'abril', trofeo: 0xffb52e },
	{ id: 'monte', nombre: 'Colección del monte', de: 'maruja', trofeo: 0x86cf5b }, { id: 'noche', nombre: 'Colección de la noche', de: 'fito', trofeo: 0xa57be8 },
	{ id: 'cafe', nombre: 'Colección del café', de: 'berta', trofeo: 0xb97a45 }, { id: 'feria', nombre: 'Colección de frutas', de: 'tono', trofeo: 0xef3f6b }, { id: 'ruedas', nombre: 'Colección de ruedas', de: 'gael', trofeo: 0x57a8f0 }, { id: 'vivero', nombre: 'Colección del vivero', de: 'ofelia', trofeo: 0x3f9d57 },
	{ id: 'patitas', nombre: 'Colección de patitas', de: 'iris', trofeo: 0xffb9c6 }, { id: 'campamento', nombre: 'Colección del campamento', de: 'simon', trofeo: 0x3f9d57 }, { id: 'radio', nombre: 'Colección de la radio', de: 'coral', trofeo: 0x57a8f0 }
];
export interface Mueble {
	id: string; nombre: string; clase: Clase; precio: number;
	/** Ancho, fondo y alto. */
	w: number; d: number; h: number;
	/** Va en el piso (lo normal), plano en el piso, en la pared, o encima de otro mueble si cabe. */
	va?: 'plano' | 'pared' | 'encima';
	/** A qué altura aguanta cosas encima. */
	tapa?: number;
	/** Dónde se sienta la gente: x, z, altura y hacia dónde mira. */
	asientos?: [number, number, number, number][];
	/** A qué altura se acuesta uno. */
	cama?: number;
	/** Dónde va la cabeza, si la almohada no está donde siempre. */
	almohada?: number;
	/** Donde se echa una mascota: a qué altura. */
	nido?: number;
	/** Luz: color, alcance y altura. */
	luz?: [number, number, number];
	/** Qué hace al tocarlo. */
	usa?: 'ropero' | 'musica' | 'tele' | 'espejo';
	/** Altura del centro al colgarlo. */
	alto?: number;
	a: number; b: number; disenoA?: Losa; /** Si su primer color es tela y admite diseños. */ tela?: boolean;
	/** Nombres de sus dos colores. */
	partes: [string, string];
	/** Solo sale en las tiendas: no se vende. */
	fijo?: boolean;
	/** De qué colección es, y cuántos corazones con su vecino hacen falta. */
	col?: Coleccion; pide?: number;
	/** Se gana: no se compra ni se vende. */
	regalo?: boolean;
	/** Marco para una foto tomada en el juego. */
	foto?: boolean;
}
const m = (id: string, nombre: string, clase: Clase, precio: number, w: number, d: number, h: number, a: number, b: number, partes: [string, string], mas: Partial<Mueble> = {}): Mueble => ({ id, nombre, clase, precio, w, d, h, a, b, partes, ...mas });
const c = (col: Coleccion, pide: number, ...q: Parameters<typeof m>): Mueble => ({ ...m(...q), col, pide });
export const MUEBLES: Mueble[] = [
	m('sofa', 'Sofá nube', 'sentarse', 240, 1.7, 0.8, 0.72, 0xff8a5c, 0xffd98a, ['Tela', 'Cojines'], { tela: true, asientos: [[-0.36, 0.08, 0.32, 0], [0.36, 0.08, 0.32, 0]] }),
	m('sillon', 'Sillón redondo', 'sentarse', 150, 0.9, 0.8, 0.72, 0x35c3b8, 0xfff6e6, ['Tela', 'Cojín'], { tela: true, asientos: [[0, 0.06, 0.32, 0]] }),
	m('silla', 'Silla', 'sentarse', 45, 0.46, 0.46, 0.8, 0xdba869, 0xef3f6b, ['Madera', 'Cojín'], { asientos: [[0, 0.02, 0.36, 0]] }),
	m('banqueta', 'Banquito', 'sentarse', 35, 0.4, 0.4, 0.34, 0xffb52e, 0xb97a45, ['Asiento', 'Patas'], { tela: true, tapa: 0.35, asientos: [[0, 0, 0.35, 0]] }),
	m('mecedora', 'Mecedora', 'sentarse', 130, 0.6, 0.8, 0.95, 0xb97a45, 0xffc2cf, ['Madera', 'Cojín'], { asientos: [[0, 0.04, 0.36, 0]] }),
	m('puff', 'Puf gigante', 'sentarse', 90, 0.8, 0.8, 0.45, 0xa57be8, 0xfff6e6, ['Tela', 'Botón'], { tela: true, asientos: [[0, 0, 0.36, 0]] }),
	m('hamaca', 'Hamaca', 'sentarse', 200, 2, 0.8, 1, 0x35c3b8, 0xffd98a, ['Tela', 'Flecos'], { tela: true, disenoA: 'rayas', asientos: [[0, 0.02, 0.4, 0]] }),
	m('cama', 'Cama sencilla', 'dormir', 220, 1.05, 1.75, 0.8, 0x57a8f0, 0xdba869, ['Cobija', 'Madera'], { tela: true, cama: 0.42 }),
	m('camaDoble', 'Cama con dosel', 'dormir', 420, 1.6, 1.8, 1.75, 0xff7fa4, 0xfff3df, ['Cobija', 'Madera'], { tela: true, disenoA: 'flores', cama: 0.42 }),
	m('mesita', 'Mesa de centro', 'mesas', 80, 0.95, 0.6, 0.32, 0xdba869, 0xfff3df, ['Madera', 'Patas'], { tapa: 0.33 }),
	m('comedor', 'Mesa de comedor', 'mesas', 150, 1.4, 0.8, 0.62, 0xfff3df, 0xb97a45, ['Tapa', 'Patas'], { tapa: 0.63 }),
	m('redonda', 'Mesa redonda', 'mesas', 110, 0.9, 0.9, 0.6, 0xffc2cf, 0xfff3df, ['Mantel', 'Pata'], { tela: true, disenoA: 'cuadros', tapa: 0.61 }),
	m('velador', 'Mesa de noche', 'mesas', 60, 0.5, 0.42, 0.46, 0xdba869, 0xffd278, ['Madera', 'Tirador'], { tapa: 0.47 }),
	m('escritorio', 'Escritorio', 'mesas', 140, 1.2, 0.6, 0.62, 0xb97a45, 0xfff3df, ['Madera', 'Gavetas'], { tapa: 0.63 }),
	m('ropero', 'Ropero', 'guardar', 180, 1.1, 0.56, 1.6, 0xfff3df, 0xff8a5c, ['Madera', 'Puertas'], { usa: 'ropero' }),
	m('estante', 'Librero', 'guardar', 130, 1, 0.36, 1.5, 0xb97a45, 0xfff3df, ['Madera', 'Fondo'], { tapa: 1.51 }),
	m('comoda', 'Cómoda', 'guardar', 120, 0.95, 0.46, 0.7, 0x9edccf, 0xfff3df, ['Madera', 'Tiradores'], { tapa: 0.71 }),
	m('tocador', 'Tocador con espejo', 'guardar', 190, 0.95, 0.46, 1.4, 0xffb9c6, 0xfff3df, ['Madera', 'Marco'], { usa: 'espejo', tapa: 0.61 }),
	m('nevera', 'Nevera', 'cocina', 260, 0.7, 0.66, 1.45, 0x9edccf, 0xfff3df, ['Puerta', 'Manija'], { tapa: 1.46 }),
	m('estufa', 'Estufa', 'cocina', 210, 0.75, 0.6, 0.72, 0xfff3df, 0xef3f6b, ['Cuerpo', 'Perillas'], { tapa: 0.73 }),
	m('fregador', 'Fregador', 'cocina', 180, 1.1, 0.6, 0.72, 0xffd278, 0xfff3df, ['Mueble', 'Tapa'], {}),
	m('gabinete', 'Gabinete', 'cocina', 90, 0.75, 0.6, 0.72, 0xffd278, 0xfff3df, ['Mueble', 'Tapa'], { tapa: 0.73 }),
	m('lampara', 'Lámpara de pie', 'luces', 90, 0.44, 0.44, 1.45, 0xffd98a, 0xb97a45, ['Pantalla', 'Palo'], { tela: true, luz: [0xffc37a, 3.6, 1.2] }),
	m('lamparita', 'Lamparita', 'luces', 50, 0.3, 0.3, 0.42, 0xff7fa4, 0xfff3df, ['Pantalla', 'Base'], { va: 'encima', tela: true, luz: [0xffb98a, 2.4, 0.35] }),
	m('luna', 'Lámpara de luna', 'luces', 120, 0.4, 0.4, 0.46, 0xfff6e6, 0x283a86, ['Luna', 'Base'], { va: 'encima', luz: [0xbfd0ff, 2.8, 0.3] }),
	m('monstera', 'Planta de hojas grandes', 'plantas', 60, 0.6, 0.6, 1, 0xe8543a, 0x3f9d57, ['Maceta', 'Hojas']),
	m('palmita', 'Palmita', 'plantas', 80, 0.6, 0.6, 1.4, 0xf2e3c4, 0x86cf5b, ['Maceta', 'Hojas']),
	m('cactus', 'Cactus', 'plantas', 30, 0.26, 0.26, 0.4, 0xffb52e, 0x3f9d57, ['Maceta', 'Cactus'], { va: 'encima' }),
	m('florero', 'Florero', 'plantas', 35, 0.26, 0.26, 0.5, 0x57a8f0, 0xff7fa4, ['Florero', 'Flores'], { va: 'encima' }),
	m('tapete', 'Alfombra', 'alfombras', 70, 1.9, 1.3, 0.02, 0xffd98a, 0xff8a5c, ['Fondo', 'Dibujo'], { va: 'plano', tela: true, disenoA: 'zigzag' }),
	m('tapeteR', 'Alfombra redonda', 'alfombras', 70, 1.6, 1.6, 0.02, 0xffc2cf, 0xfff6e6, ['Fondo', 'Dibujo'], { va: 'plano', tela: true, disenoA: 'flores' }),
	m('tapeteL', 'Tapete largo', 'alfombras', 50, 1.8, 0.65, 0.02, 0x35c3b8, 0xfff6e6, ['Fondo', 'Dibujo'], { va: 'plano', tela: true, disenoA: 'rombos' }),
	m('paisaje', 'Cuadro de la bahía', 'pared', 60, 0.8, 0.06, 0.62, 0x57a8f0, 0xffb52e, ['Cielo', 'Sol'], { va: 'pared', alto: 1.4 }),
	m('flor', 'Cuadro de flor', 'pared', 50, 0.52, 0.06, 0.62, 0xfff6e6, 0xef3f6b, ['Fondo', 'Flor'], { va: 'pared', alto: 1.4 }),
	m('gato', 'Cuadro de gato', 'pared', 50, 0.52, 0.06, 0.52, 0xffd98a, 0x4b4360, ['Fondo', 'Gato'], { va: 'pared', alto: 1.4 }),
	m('reloj', 'Reloj', 'pared', 40, 0.44, 0.07, 0.44, 0xfff6e6, 0x35c3b8, ['Cara', 'Marco'], { va: 'pared', alto: 1.6 }),
	m('ventana', 'Ventana', 'pared', 90, 1.1, 0.1, 1.1, 0xfff3df, 0xffd98a, ['Marco', 'Cortinas'], { va: 'pared', alto: 1.3, tela: false }),
	m('repisa', 'Repisa con cositas', 'pared', 60, 0.9, 0.22, 0.4, 0xdba869, 0xff7fa4, ['Madera', 'Cositas'], { va: 'pared', alto: 1.45 }),
	m('banderines', 'Banderines', 'pared', 45, 1.7, 0.06, 0.4, 0xff7fa4, 0xffd98a, ['Unos', 'Otros'], { va: 'pared', alto: 1.85 }),
	m('lucecitas', 'Lucecitas', 'pared', 80, 1.7, 0.06, 0.36, 0xffd98a, 0x4b4360, ['Focos', 'Cable'], { va: 'pared', alto: 1.85, luz: [0xffcf8a, 2.6, 1.8] }),
	m('tele', 'Tele vieja', 'adornos', 200, 0.8, 0.5, 0.95, 0xff8a5c, 0xb97a45, ['Tele', 'Mesa'], { usa: 'tele', luz: [0x9fd4ff, 2.2, 0.7] }),
	m('radio', 'Radio', 'adornos', 90, 0.5, 0.24, 0.36, 0xef3f6b, 0xfff6e6, ['Caja', 'Parlantes'], { va: 'encima', usa: 'musica' }),
	m('osito', 'Osito', 'adornos', 60, 0.36, 0.34, 0.46, 0xb8794a, 0xfff6e6, ['Peluche', 'Barriga'], { va: 'encima' }),
	m('librosP', 'Pila de libros', 'adornos', 20, 0.34, 0.28, 0.24, 0x57a8f0, 0xef3f6b, ['Unos', 'Otros'], { va: 'encima' }),
	m('tetera', 'Tetera y tazas', 'adornos', 40, 0.46, 0.34, 0.26, 0xaddcff, 0xfff6e6, ['Loza', 'Bandeja'], { va: 'encima' }),
	m('torta', 'Torta', 'adornos', 45, 0.36, 0.36, 0.36, 0xffc2cf, 0xef3f6b, ['Crema', 'Cerezas'], { va: 'encima' }),
	m('pecera', 'Pecera', 'adornos', 110, 0.44, 0.44, 0.42, 0xff8a5c, 0x86cf5b, ['Pez', 'Algas'], { va: 'encima' }),
	m('perchero', 'Perchero', 'adornos', 0, 1.5, 0.5, 1.25, 0xc9d3dc, 0xfff6e6, ['', ''], { fijo: true }),
	m('mostrador', 'Mostrador', 'adornos', 0, 1.9, 0.6, 0.8, 0xdba869, 0xfff6e6, ['', ''], { fijo: true, tapa: 0.81 }),
	m('gradas', 'Escalera', 'adornos', 0, 0.98, 2.95, 2.6, 0xdba869, 0xfff6e6, ['Madera', 'Baranda'], { fijo: true }),
	m('tarima', 'Tarima', 'adornos', 0, 0.9, 0.9, 0.16, 0xfff6e6, 0xffb52e, ['', ''], { fijo: true }),
	m('guitarra', 'Guitarra', 'adornos', 120, 0.46, 0.36, 1.05, 0xe08a1e, 0x54302a, ['Caja', 'Mástil']),
	// ── Patio ──
	m('sombrilla', 'Mesa con sombrilla', 'patio', 190, 1.05, 1.05, 1.9, 0xef3f6b, 0xfff6e6, ['Unos gajos', 'Otros gajos'], { tela: true }),
	m('parrilla', 'Parrilla', 'patio', 170, 1.0, 0.65, 0.95, 0xe8543a, 0xb97a45, ['Tapa', 'Repisa']),
	m('tumbona', 'Silla de playa', 'patio', 130, 0.68, 1.5, 0.8, 0x35c3b8, 0xfff3df, ['Tela', 'Madera'], { tela: true, disenoA: 'rayas', asientos: [[0, -0.02, 0.29, 0]] }),
	m('columpio', 'Columpio con techo', 'patio', 280, 1.72, 0.9, 1.75, 0xffd98a, 0xfff3df, ['Tela', 'Madera'], { tela: true, disenoA: 'flores', asientos: [[-0.25, 0.05, 0.43, 0], [0.25, 0.05, 0.43, 0]] }),
	m('farolito', 'Farol de jardín', 'patio', 80, 0.28, 0.28, 1.06, 0x283a86, 0xffe9b0, ['Metal', 'Luz'], { luz: [0xffd08a, 3, 0.85] }),
	m('huerto', 'Huerto', 'patio', 120, 1.22, 0.7, 0.65, 0xb97a45, 0xef3f6b, ['Madera', 'Tomates']),
	m('piscinita', 'Piscina inflable', 'patio', 160, 1.5, 1.5, 0.34, 0xff7fa4, 0xfff6e6, ['Unos aros', 'Otros aros'], { asientos: [[0, 0.05, 0.13, 0]] }),
	// ── Para las mascotas ──
	m('cojinM', 'Cojín para mascota', 'mascotas', 35, 0.72, 0.56, 0.12, 0x57a8f0, 0xfff6e6, ['Tela', 'Borde'], { tela: true, disenoA: 'puntos', nido: 0.11 }),
	m('platoM', 'Plato', 'mascotas', 15, 0.3, 0.3, 0.1, 0xffb52e, 0x9a5a34, ['Plato', 'Comida']),
	m('bolaM', 'Bola de playa', 'mascotas', 20, 0.4, 0.4, 0.38, 0xef3f6b, 0xfff6e6, ['Unos gajos', 'Otros gajos']),
	// ── El baño, la cocina y lo grande de la sala ──
	m('banera', 'Bañera de patitas', 'sentarse', 320, 1.75, 0.82, 0.62, 0xfff6e6, 0xffcf5a, ['Bañera', 'Patitas'], { asientos: [[-0.2, 0, 0.3, Math.PI / 2]] }),
	m('lavamanos', 'Lavamanos con espejo', 'guardar', 190, 0.86, 0.52, 1.52, 0xfff6e6, 0x9edccf, ['Loza', 'Mueble'], { usa: 'espejo' }),
	m('inodoro', 'Inodoro', 'sentarse', 110, 0.8, 0.7, 0.82, 0xfff6e6, 0xffc2cf, ['Loza', 'Tapa'], { asientos: [[0, 0.03, 0.38, 0]] }),
	m('toallero', 'Toallero', 'pared', 45, 0.86, 0.16, 0.5, 0x57a8f0, 0xdba869, ['Toalla', 'Madera'], { va: 'pared', alto: 1.25, tela: true }),
	m('microondas', 'Microondas', 'cocina', 120, 0.58, 0.4, 0.33, 0xfff3df, 0xef3f6b, ['Cuerpo', 'Botones'], { va: 'encima' }),
	m('licuadora', 'Licuadora', 'cocina', 70, 0.28, 0.24, 0.43, 0xef3f6b, 0x4b4360, ['Base', 'Tapa'], { va: 'encima' }),
	m('isla', 'Isla de cocina', 'cocina', 230, 1.6, 0.78, 0.66, 0xdba869, 0x9edccf, ['Tapa', 'Mueble'], { tapa: 0.665 }),
	m('litera', 'Litera', 'dormir', 360, 1.2, 1.78, 1.7, 0x35c3b8, 0xdba869, ['Cobija', 'Madera'], { tela: true, cama: 0.44 }),
	m('futon', 'Futón', 'dormir', 200, 1.3, 1.95, 0.34, 0xb3224f, 0xe8c79a, ['Cobija', 'Estera'], { tela: true, disenoA: 'flores', cama: 0.28 }),
	m('divan', 'Diván', 'sentarse', 260, 1.95, 0.74, 0.85, 0xa57be8, 0xffd98a, ['Tela', 'Botones'], { tela: true, asientos: [[0.35, 0.08, 0.38, 0], [-0.25, 0.08, 0.38, 0]] }),
	m('huevo', 'Silla huevo', 'sentarse', 290, 0.95, 0.95, 1.8, 0xffc2cf, 0xfff3df, ['Cojín', 'Tejido'], { tela: true, asientos: [[0, 0.06, 0.52, 0]] }),
	m('futbolito', 'Futbolito', 'mesas', 270, 1.35, 1.08, 0.75, 0xef3f6b, 0xb97a45, ['Equipo', 'Madera']),
	m('compu', 'Escritorio con computadora', 'mesas', 340, 1.3, 0.62, 1.15, 0x57a8f0, 0xfff3df, ['Luces', 'Tapa'], { usa: 'tele', luz: [0x9fd4ff, 2.2, 0.9] }),
	m('zapatera', 'Zapatera', 'guardar', 110, 0.94, 0.42, 0.88, 0xdba869, 0xff7fa4, ['Madera', 'Zapatos'], { tapa: 0.88 }),
	m('arco', 'Lámpara de arco', 'luces', 170, 1.1, 0.44, 1.7, 0xffb52e, 0x4b4360, ['Pantalla', 'Arco'], { luz: [0xffcf8a, 3.8, 1.3] }),
	m('lava', 'Lámpara de lava', 'luces', 90, 0.2, 0.2, 0.52, 0xff7fa4, 0x4b4360, ['Lava', 'Metal'], { va: 'encima', luz: [0xff9ec4, 2.4, 0.3] }),
	m('neon', 'Letrero de neón', 'pared', 160, 0.88, 0.08, 0.62, 0xff7fa4, 0xffcf5a, ['Corazón', 'Rayo'], { va: 'pared', alto: 1.6, luz: [0xff9ec4, 2.8, 1.6] }),
	m('bambu', 'Bambú', 'plantas', 110, 0.7, 0.7, 1.95, 0x57a8f0, 0x6cbb58, ['Maceta', 'Bambú']),
	m('helecho', 'Helecho colgante', 'plantas', 70, 0.7, 0.5, 0.75, 0xffb52e, 0x3f9d57, ['Maceta', 'Hojas'], { va: 'pared', alto: 1.55 }),
	m('girasol', 'Girasoles', 'plantas', 75, 0.55, 0.5, 1.4, 0xffcf3d, 0xe8543a, ['Pétalos', 'Maceta']),
	m('nubeA', 'Alfombra nube', 'alfombras', 100, 1.84, 1.3, 0.02, 0xfff6e6, 0xaddcff, ['Nubecita', 'Borde'], { va: 'plano', tela: true }),
	m('corazonA', 'Alfombra corazón', 'alfombras', 95, 1.6, 1.4, 0.02, 0xff7fa4, 0xfff6e6, ['Corazón', 'Borde'], { va: 'plano', tela: true }),
	m('piano', 'Piano', 'adornos', 390, 1.5, 0.64, 1.25, 0x7d4c33, 0xffcf5a, ['Madera', 'Detalles'], { usa: 'musica', tapa: 1.25 }),
	m('arcade', 'Maquinita', 'adornos', 420, 0.76, 0.72, 1.7, 0x6a3fb0, 0xff7fa4, ['Caja', 'Lados'], { usa: 'tele', luz: [0x9fb4ff, 2.4, 1.2] }),
	m('chimenea', 'Chimenea', 'adornos', 380, 1.46, 0.6, 0.98, 0xc98a72, 0xfff3df, ['Ladrillo', 'Repisa'], { tapa: 0.985, luz: [0xffa35a, 4, 0.5] }),
	// ── Colección del mar ──
	c('mar', 1, 'salvavidas', 'Salvavidas', 'pared', 90, 0.6, 0.14, 0.6, 0xef3f6b, 0xfff6e6, ['Franjas', 'Fondo'], { va: 'pared', alto: 1.5 }),
	c('mar', 1, 'ola', 'Alfombra de orilla', 'alfombras', 110, 1.95, 1.22, 0.02, 0x35c3b8, 0xfff6e6, ['Agua', 'Espuma'], { va: 'plano', tela: true, disenoA: 'olas' }),
	c('mar', 1, 'barquito', 'Barco en botella', 'adornos', 100, 0.5, 0.2, 0.26, 0xef3f6b, 0xb97a45, ['Barco', 'Base'], { va: 'encima' }),
	c('mar', 2, 'cofre', 'Cofre del tesoro', 'guardar', 210, 0.82, 0.54, 0.56, 0xb97a45, 0xffcf5a, ['Madera', 'Metal']),
	c('mar', 2, 'timon', 'Mesa de timón', 'mesas', 180, 0.95, 0.95, 0.5, 0xb97a45, 0x7d4c33, ['Timón', 'Pie'], { tapa: 0.51 }),
	c('mar', 2, 'concha', 'Sillón concha', 'sentarse', 230, 0.96, 0.82, 0.98, 0xffc2cf, 0xfff6e6, ['Concha', 'Cojín'], { tela: true, asientos: [[0, 0.08, 0.38, 0]] }),
	c('mar', 3, 'faro', 'Lámpara de faro', 'luces', 260, 0.48, 0.48, 1.46, 0xef3f6b, 0xfff6e6, ['Franjas', 'Fondo'], { luz: [0xffe3a0, 4, 1.2] }),
	c('mar', 3, 'camaBote', 'Cama bote', 'dormir', 480, 1.25, 2.05, 1.45, 0x2c62c9, 0xfff3df, ['Casco', 'Borde'], { tela: true, cama: 0.46 }),
	// ── Colección dulce ──
	c('dulce', 1, 'chispitas', 'Alfombra de dona', 'alfombras', 110, 1.64, 1.64, 0.02, 0xff7fa4, 0xfff6e6, ['Glaseado', 'Medio'], { va: 'plano', tela: true }),
	c('dulce', 1, 'frascos', 'Frascos de dulces', 'adornos', 90, 0.6, 0.24, 0.42, 0xef3f6b, 0xfff3df, ['Tapas', 'Bandeja'], { va: 'encima' }),
	c('dulce', 1, 'dona', 'Puf dona', 'sentarse', 140, 0.84, 0.84, 0.38, 0xff86ad, 0xfff6e6, ['Glaseado', 'Chispitas'], { asientos: [[0, 0.02, 0.32, 0]] }),
	c('dulce', 2, 'galleta', 'Mesa galleta', 'mesas', 170, 0.92, 0.92, 0.44, 0xe0a860, 0xef3f6b, ['Galleta', 'Patas'], { tapa: 0.45 }),
	c('dulce', 2, 'paleta', 'Lámpara paleta', 'luces', 180, 0.48, 0.4, 1.4, 0xff7fa4, 0x35c3b8, ['Dulce', 'Lazo'], { luz: [0xffb0c8, 3.2, 1.15] }),
	c('dulce', 2, 'granRaspado', 'Raspado gigante', 'adornos', 190, 0.6, 0.6, 1.35, 0xffb52e, 0x57a8f0, ['Sirope', 'Rayas']),
	c('dulce', 3, 'heladera', 'Nevera de helados', 'cocina', 320, 1.1, 0.68, 1.02, 0xaddcff, 0xfff6e6, ['Cuerpo', 'Tapa']),
	c('dulce', 3, 'camaPonque', 'Cama de ponqué', 'dormir', 500, 1.36, 2.0, 1.28, 0xffc2cf, 0xef3f6b, ['Crema', 'Relleno'], { tela: true, cama: 0.45 }),
	// ── Colección del taller ──
	c('taller', 1, 'botes', 'Botes de pintura', 'adornos', 70, 0.52, 0.34, 0.36, 0xef3f6b, 0xffb52e, ['Una', 'Otra'], { va: 'encima' }),
	c('taller', 1, 'mural', 'Mural de manchas', 'pared', 140, 1.65, 0.06, 0.96, 0xff7fa4, 0xb97a45, ['Mancha', 'Marco'], { va: 'pared', alto: 1.45 }),
	c('taller', 1, 'caballete', 'Caballete', 'adornos', 130, 0.7, 0.6, 1.4, 0xfff6e6, 0xb97a45, ['Fondo', 'Madera']),
	c('taller', 2, 'mesaPaleta', 'Mesa paleta', 'mesas', 180, 1.16, 0.88, 0.47, 0xdba869, 0xfff3df, ['Paleta', 'Patas'], { tapa: 0.48 }),
	c('taller', 2, 'nubeLuz', 'Lámpara de nube', 'luces', 200, 0.72, 0.4, 1.42, 0xfff6e6, 0xfff3df, ['Nubecita', 'Palo'], { luz: [0xffe9d0, 3.6, 1.1] }),
	c('taller', 2, 'mano', 'Silla de mano', 'sentarse', 240, 0.9, 0.8, 1.05, 0xffb52e, 0xef3f6b, ['Mano', 'Uñas'], { tela: true, asientos: [[0, 0.08, 0.41, 0]] }),
	c('taller', 3, 'arcoiris', 'Librero arcoíris', 'guardar', 270, 1.24, 0.4, 0.92, 0xef3f6b, 0xa57be8, ['Arco de afuera', 'Arco de adentro']),
	c('taller', 3, 'camaLapices', 'Cama de lápices', 'dormir', 470, 1.2, 2.0, 1.36, 0xffd98a, 0x35c3b8, ['Cobija', 'Manta'], { tela: true, cama: 0.42 }),
	// ── Colección del monte ──
	c('monte', 1, 'grama', 'Alfombra de grama', 'alfombras', 100, 1.8, 1.28, 0.03, 0x86cf5b, 0xffd98a, ['Grama', 'Flores'], { va: 'plano' }),
	c('monte', 1, 'enredadera', 'Enredadera', 'pared', 110, 1.4, 0.2, 0.75, 0x3f9d57, 0xb97a45, ['Hojas', 'Palo'], { va: 'pared', alto: 1.55 }),
	c('monte', 1, 'tronco', 'Mesa de tronco', 'mesas', 150, 0.9, 0.9, 0.4, 0xf0d3a4, 0x8a5233, ['Madera', 'Corteza'], { tapa: 0.41 }),
	c('monte', 2, 'hongo', 'Lámpara hongo', 'luces', 180, 0.56, 0.56, 0.7, 0xef3f6b, 0xfff6e6, ['Sombrero', 'Lunares'], { luz: [0xffb090, 3, 0.55] }),
	c('monte', 2, 'escalera', 'Escalera de matas', 'plantas', 200, 0.88, 0.42, 1.3, 0xdba869, 0xe8543a, ['Madera', 'Macetas']),
	c('monte', 2, 'trono', 'Sillón de hojas', 'sentarse', 230, 0.95, 0.85, 1.3, 0xffd98a, 0x3f9d57, ['Cojín', 'Hojas'], { tela: true, asientos: [[0, 0.06, 0.37, 0]] }),
	c('monte', 3, 'tucan', 'Tucán en su palo', 'adornos', 240, 0.42, 0.42, 1.25, 0xffb52e, 0xb97a45, ['Pico', 'Palo']),
	c('monte', 3, 'camaHojas', 'Cama de hojas', 'dormir', 480, 1.3, 1.95, 1.4, 0xa6ece0, 0x3f9d57, ['Cobija', 'Hojas'], { tela: true, cama: 0.43 }),
	// ── Colección de la noche ──
	c('noche', 1, 'estrellitas', 'Móvil de estrellas', 'pared', 110, 1.15, 0.12, 0.72, 0xffd98a, 0xfff6e6, ['Unas', 'Otras'], { va: 'pared', alto: 1.75, luz: [0xffe6b0, 2.4, 1.6] }),
	c('noche', 1, 'biombo', 'Biombo', 'guardar', 170, 1.42, 0.36, 1.55, 0xa57be8, 0xffcf5a, ['Tela', 'Marco'], { tela: true, disenoA: 'estrellas' }),
	c('noche', 1, 'mesaEspejo', 'Mesa de espejo', 'mesas', 180, 0.92, 0.92, 0.45, 0xdcc3ff, 0xffcf5a, ['Espejo', 'Metal'], { tapa: 0.46 }),
	c('noche', 2, 'camerino', 'Espejo de camerino', 'guardar', 230, 0.86, 0.42, 1.85, 0xff7fa4, 0xffcf5a, ['Marco', 'Estrella'], { usa: 'espejo' }),
	c('noche', 2, 'pista', 'Pista de baile', 'alfombras', 240, 1.8, 1.8, 0.03, 0xff7fa4, 0x57a8f0, ['Unos cuadros', 'Otros cuadros'], { va: 'plano' }),
	c('noche', 2, 'terciopelo', 'Sofá de terciopelo', 'sentarse', 330, 1.85, 0.84, 0.92, 0x6a3fb0, 0xffcf5a, ['Terciopelo', 'Dorado'], { tela: true, asientos: [[-0.38, 0.08, 0.41, 0], [0.38, 0.08, 0.41, 0]] }),
	c('noche', 3, 'bolaDisco', 'Bola de disco', 'luces', 280, 0.46, 0.46, 1.42, 0xdcc3ff, 0xffcf5a, ['Cristales', 'Metal'], { luz: [0xd8b0ff, 4.2, 1.1] }),
	c('noche', 3, 'camaLuna', 'Cama de luna', 'dormir', 520, 1.36, 1.95, 1.44, 0xffe08a, 0x283a86, ['Luna', 'Cobija'], { tela: false, cama: 0.45 }),
	// ── Colección del café ──
	c('cafe', 1, 'pizarra', 'Pizarra de menú', 'pared', 90, 0.8, 0.08, 1.05, 0x3a4a44, 0xb97a45, ['Pizarra', 'Marco'], { va: 'pared', alto: 1.4 }),
	c('cafe', 1, 'cafetera', 'Máquina de café', 'cocina', 120, 0.56, 0.4, 0.5, 0xef3f6b, 0xfff6e6, ['Cuerpo', 'Detalles'], { va: 'encima' }),
	c('cafe', 1, 'taburete', 'Taburete alto', 'sentarse', 100, 0.44, 0.44, 0.62, 0xef3f6b, 0xc9d3dc, ['Asiento', 'Pata'], { asientos: [[0, 0, 0.6, 0]] }),
	c('cafe', 2, 'mesaTaza', 'Mesa de taza', 'mesas', 190, 1.1, 0.9, 0.52, 0xfff6e6, 0x8a4a34, ['Taza', 'Café'], { tapa: 0.51 }),
	c('cafe', 2, 'postres', 'Vitrina de postres', 'cocina', 250, 1.0, 0.56, 1.25, 0x35c3b8, 0xfff6e6, ['Cuerpo', 'Repisas'], { luz: [0xffe3b0, 2, 0.9] }),
	c('cafe', 2, 'vapor', 'Lámpara de vapor', 'luces', 190, 0.5, 0.5, 1.4, 0xfff6e6, 0x35c3b8, ['Vapor', 'Taza'], { luz: [0xffe6c8, 3.6, 1.1] }),
	c('cafe', 3, 'cruasan', 'Sofá cruasán', 'sentarse', 340, 1.9, 0.9, 0.9, 0xe0a050, 0xfff3df, ['Masa', 'Cojines'], { asientos: [[-0.36, 0.1, 0.4, 0], [0.36, 0.1, 0.4, 0]] }),
	c('cafe', 3, 'camaTostada', 'Cama de tostada', 'dormir', 500, 1.35, 2.0, 1.3, 0xffe08a, 0xc9803c, ['Mantequilla', 'Corteza'], { tela: true, cama: 0.45 }),
	// ── Colección de frutas ──
	c('feria', 1, 'sandiaT', 'Alfombra de sandía', 'alfombras', 110, 1.9, 0.98, 0.02, 0xf0445c, 0x3f9d57, ['Pulpa', 'Cáscara'], { va: 'plano' }),
	c('feria', 1, 'cajonF', 'Cajón de frutas', 'adornos', 90, 0.72, 0.5, 0.5, 0xffa03c, 0xdba869, ['Fruta', 'Madera']),
	c('feria', 1, 'naranjaP', 'Puf de naranja', 'sentarse', 130, 0.82, 0.82, 0.42, 0xffa03c, 0xfff3df, ['Cáscara', 'Gajos'], { asientos: [[0, 0.02, 0.39, 0]] }),
	c('feria', 2, 'mesaLimon', 'Mesa de limón', 'mesas', 170, 0.94, 0.94, 0.47, 0x9ad62e, 0xfff6e6, ['Cáscara', 'Gajos'], { tapa: 0.48 }),
	c('feria', 2, 'pinaL', 'Lámpara de piña', 'luces', 190, 0.46, 0.46, 1.2, 0xffb91f, 0x3f9d57, ['Piña', 'Hojas'], { luz: [0xffdc80, 3.4, 0.7] }),
	c('feria', 2, 'fresaS', 'Silla de fresa', 'sentarse', 220, 0.86, 0.8, 1.05, 0xf0344f, 0xffd98a, ['Fresa', 'Semillas'], { asientos: [[0, 0.08, 0.38, 0]] }),
	c('feria', 3, 'sandiaS', 'Sofá de sandía', 'sentarse', 340, 1.9, 0.86, 0.95, 0xf0445c, 0x3f9d57, ['Pulpa', 'Cáscara'], { asientos: [[-0.38, 0.08, 0.38, 0], [0.38, 0.08, 0.38, 0]] }),
	c('feria', 3, 'camaGuineo', 'Cama de guineo', 'dormir', 490, 1.4, 2.05, 1.3, 0xfff3c4, 0xffd03c, ['Cobija', 'Cáscara'], { tela: true, cama: 0.43 }),
	// ── Colección de ruedas ──
	c('ruedas', 1, 'llantaP', 'Puf de llanta', 'sentarse', 110, 0.8, 0.8, 0.36, 0xffb52e, 0x3a2c48, ['Cojín', 'Llanta'], { tela: true, asientos: [[0, 0.02, 0.35, 0]] }),
	c('ruedas', 1, 'biciPared', 'Bici colgada', 'pared', 150, 1.2, 0.2, 0.75, 0x35c3b8, 0xffb52e, ['Marco', 'Asiento'], { va: 'pared', alto: 1.5 }),
	c('ruedas', 1, 'herramientas', 'Tablero de herramientas', 'pared', 120, 1.2, 0.1, 0.8, 0x57a8f0, 0xef3f6b, ['Tablero', 'Mangos'], { va: 'pared', alto: 1.45 }),
	c('ruedas', 2, 'semaforo', 'Semáforo', 'luces', 190, 0.42, 0.42, 1.65, 0xffb52e, 0x3a2c48, ['Caja', 'Poste'], { luz: [0xb8ffb0, 3, 1.3] }),
	c('ruedas', 2, 'mesaRueda', 'Mesa de rueda', 'mesas', 180, 1.0, 1.0, 0.44, 0xc9d3dc, 0x3a2c48, ['Rines', 'Llanta'], { tapa: 0.45 }),
	c('ruedas', 2, 'surtidor', 'Surtidor antiguo', 'adornos', 230, 0.52, 0.46, 1.6, 0xef3f6b, 0xfff6e6, ['Cuerpo', 'Globo']),
	c('ruedas', 3, 'sofaCarro', 'Sofá de carro', 'sentarse', 360, 1.9, 0.95, 0.85, 0x35c3b8, 0xfff6e6, ['Carro', 'Asiento'], { asientos: [[-0.38, 0.14, 0.42, 0], [0.38, 0.14, 0.42, 0]] }),
	c('ruedas', 3, 'camaCarro', 'Cama de carro', 'dormir', 520, 1.4, 2.15, 0.95, 0xef3f6b, 0x57a8f0, ['Carro', 'Cobija'], { cama: 0.45 }),
	// ── Colección del vivero ──
	c('vivero', 1, 'regaderas', 'Regaderas', 'adornos', 80, 0.62, 0.36, 0.4, 0x57a8f0, 0xffb52e, ['Grande', 'Chiquita'], { va: 'encima' }),
	c('vivero', 1, 'colgantes', 'Matas colgadas', 'pared', 120, 1.3, 0.24, 0.85, 0xe8543a, 0x3f9d57, ['Macetas', 'Hojas'], { va: 'pared', alto: 1.65 }),
	c('vivero', 1, 'carretilla', 'Carretilla florida', 'plantas', 150, 0.72, 1.15, 0.72, 0xff7fa4, 0xb97a45, ['Tina', 'Madera']),
	c('vivero', 2, 'terrario', 'Terrario', 'plantas', 160, 0.5, 0.36, 0.42, 0x3f9d57, 0xffcf5a, ['Matas', 'Marco'], { va: 'encima' }),
	c('vivero', 2, 'mesaMaceta', 'Mesa de maceta', 'mesas', 170, 0.88, 0.88, 0.48, 0xe8543a, 0x86cf5b, ['Maceta', 'Vidrio'], { tapa: 0.49 }),
	c('vivero', 2, 'mariposa', 'Silla de mariposa', 'sentarse', 230, 1.1, 0.7, 1.15, 0xa57be8, 0xffb52e, ['Alas', 'Manchas'], { asientos: [[0, 0.06, 0.38, 0]] }),
	c('vivero', 3, 'invernadero', 'Invernadero chiquito', 'plantas', 320, 1.1, 0.7, 1.7, 0xfff6e6, 0xff7fa4, ['Marco', 'Flores'], { luz: [0xe8ffd0, 2.6, 1.1] }),
	c('vivero', 3, 'camaFlor', 'Cama de flor', 'dormir', 510, 1.45, 2.0, 1.45, 0xff9db8, 0xffcf5a, ['Pétalos', 'Medio'], { tela: true, cama: 0.44 }),
	// ── Colección de patitas ──
	c('patitas', 1, 'nidito', 'Cama redonda', 'mascotas', 90, 0.8, 0.8, 0.26, 0xffb9c6, 0xfff6e6, ['Borde', 'Cojín'], { tela: true, nido: 0.13 }),
	c('patitas', 1, 'platitos', 'Platos de comida', 'mascotas', 60, 0.62, 0.34, 0.16, 0xef3f6b, 0xdba869, ['Platos', 'Base']),
	c('patitas', 1, 'juguetes', 'Canasta de juguetes', 'mascotas', 80, 0.56, 0.56, 0.44, 0xef3f6b, 0xdba869, ['Bola', 'Canasta']),
	c('patitas', 2, 'tunel', 'Túnel de rayas', 'mascotas', 150, 1.28, 0.6, 0.56, 0x57a8f0, 0xffd98a, ['Tela', 'Aros'], { nido: 0.03 }),
	c('patitas', 2, 'rascador', 'Torre para trepar', 'mascotas', 220, 0.9, 0.66, 1.24, 0xa57be8, 0xfff6e6, ['Peluche', 'Cojines'], { tela: true, nido: 0.66 }),
	c('patitas', 2, 'casitaP', 'Casita de mascota', 'mascotas', 210, 1.0, 1.04, 1.0, 0xffd98a, 0xef3f6b, ['Paredes', 'Techo'], { nido: 0.12 }),
	c('patitas', 3, 'fuenteP', 'Fuente con patito', 'mascotas', 260, 0.64, 0.64, 0.56, 0x35c3b8, 0xffd957, ['Fuente', 'Patito'], { luz: [0xbff2fa, 1.8, 0.4] }),
	c('patitas', 3, 'camaPatita', 'Cama de patita', 'dormir', 510, 1.4, 2.1, 1.5, 0xffc2cf, 0xb97a45, ['Cobija', 'Pata'], { tela: true, cama: 0.45 }),
	// ── Colección del campamento ──
	c('campamento', 1, 'farolC', 'Farol de campamento', 'luces', 90, 0.28, 0.28, 0.42, 0x3f9d57, 0x4b4360, ['Metal', 'Varillas'], { va: 'encima', luz: [0xffe0a0, 3.2, 0.2] }),
	c('campamento', 1, 'saco', 'Saco de dormir', 'dormir', 160, 0.9, 1.95, 0.24, 0xef7b45, 0x57a8f0, ['Tela', 'Forro'], { tela: true, cama: 0.14, almohada: -0.66 }),
	c('campamento', 1, 'troncoA', 'Banco de tronco', 'sentarse', 140, 1.44, 0.46, 0.46, 0xef3f6b, 0x8a5233, ['Cojines', 'Corteza'], { tela: true, asientos: [[-0.33, 0, 0.42, 0], [0.33, 0, 0.42, 0]] }),
	c('campamento', 2, 'fogataC', 'Fogata', 'luces', 190, 0.92, 0.92, 0.62, 0xff8a3c, 0x8a5233, ['Llamas', 'Leña'], { luz: [0xff9a4a, 4, 0.4] }),
	c('campamento', 2, 'mapa', 'Mapa del cerro', 'pared', 130, 1.16, 0.08, 0.84, 0xf2e3c4, 0xb97a45, ['Papel', 'Palos'], { va: 'pared', alto: 1.5 }),
	c('campamento', 2, 'hamacaM', 'Silla colgante', 'sentarse', 260, 1.0, 0.95, 1.86, 0xffd98a, 0xdba869, ['Cojín', 'Mimbre'], { tela: true, asientos: [[0, 0.04, 0.5, 0]] }),
	c('campamento', 3, 'telescopioC', 'Telescopio', 'adornos', 290, 0.8, 0.8, 1.42, 0x57a8f0, 0xb97a45, ['Tubo', 'Patas']),
	c('campamento', 3, 'carpa', 'Cama carpa', 'dormir', 530, 1.44, 2.14, 1.56, 0x86cf5b, 0xb97a45, ['Tela', 'Madera'], { tela: true, disenoA: 'rayas', cama: 0.44, almohada: -0.24 }),
	// ── Colección de la radio ──
	c('radio', 1, 'discos', 'Cajón de discos', 'adornos', 80, 0.44, 0.38, 0.44, 0xef3f6b, 0xdba869, ['Portada', 'Madera'], { va: 'encima' }),
	c('radio', 1, 'notas', 'Notas en la pared', 'pared', 110, 1.4, 0.1, 0.62, 0xef3f6b, 0x57a8f0, ['Unas', 'Otras'], { va: 'pared', alto: 1.5, luz: [0xffd0dc, 2, 1.5] }),
	c('radio', 1, 'parlante', 'Parlante', 'adornos', 150, 0.62, 0.5, 1.14, 0x283a86, 0xffb52e, ['Caja', 'Frente'], { usa: 'musica' }),
	c('radio', 2, 'tocadiscos', 'Tocadiscos', 'adornos', 230, 1.02, 0.5, 1.0, 0xef3f6b, 0xb97a45, ['Tocadiscos', 'Mueble'], { usa: 'musica' }),
	c('radio', 2, 'microfono', 'Micrófono antiguo', 'adornos', 160, 0.36, 0.36, 1.32, 0xc9d3dc, 0x4b4360, ['Micrófono', 'Pie']),
	c('radio', 2, 'teclado', 'Piano de colores', 'adornos', 270, 1.44, 0.66, 1.2, 0xffd98a, 0xef3f6b, ['Piano', 'Atril'], { usa: 'musica' }),
	c('radio', 3, 'antenaL', 'Lámpara de antena', 'luces', 280, 0.56, 0.44, 1.66, 0xef3f6b, 0xfff6e6, ['Antena', 'Cruces'], { luz: [0xffa0a0, 3.8, 1.3] }),
	c('radio', 3, 'sofaRadio', 'Sofá de radio', 'sentarse', 360, 1.98, 0.92, 0.95, 0xffd98a, 0xb97a45, ['Cojines', 'Madera'], { tela: true, asientos: [[-0.38, 0.1, 0.42, 0], [0.38, 0.1, 0.42, 0]] }),
	// ── «Cuidar y consentir»: la primera tanda que pidió quien ya lo juega ──
	m('esquinero', 'Sofá de esquina', 'sentarse', 420, 2.2, 1.0, 0.78, 0xa6ece0, 0xffb52e, ['Tela', 'Cojines'], { tela: true, asientos: [[-0.72, 0.36, 0.42, 0], [0, 0.1, 0.42, 0], [0.68, 0.1, 0.42, 0]] }),
	m('sofaC', 'Sofá corazón', 'sentarse', 310, 1.42, 0.78, 1.12, 0xff7fa4, 0xffc2cf, ['Tela', 'Asiento'], { tela: true, asientos: [[-0.3, 0.1, 0.42, 0], [0.3, 0.1, 0.42, 0]] }),
	m('bancoP', 'Banco de parque', 'sentarse', 140, 1.34, 0.62, 0.84, 0x86cf5b, 0x3a2c48, ['Madera', 'Hierro'], { asientos: [[-0.34, 0, 0.4, 0], [0.34, 0, 0.4, 0]] }),
	m('camaNube', 'Cama entre nubes', 'dormir', 480, 1.7, 1.95, 1.3, 0xaddcff, 0xfff6e6, ['Cobija', 'Nubes'], { tela: true, disenoA: 'estrellas', cama: 0.46 }),
	m('camaCora', 'Cama corazón', 'dormir', 450, 1.52, 1.95, 1.2, 0xff7fa4, 0xfff6e6, ['Cobija y corazón', 'Madera'], { tela: true, disenoA: 'corazones', cama: 0.46 }),
	m('mesaNoche', 'Mesita de noche', 'mesas', 85, 0.5, 0.42, 0.53, 0xdba869, 0xfff3df, ['Madera', 'Gavetas'], { tapa: 0.525 }),
	m('picnic', 'Mesa de merendar', 'mesas', 230, 1.5, 1.44, 0.66, 0xb97a45, 0xef3f6b, ['Madera', 'Mantel'], { tapa: 0.656, asientos: [[-0.4, 0.62, 0.38, Math.PI], [0.4, 0.62, 0.38, Math.PI], [-0.4, -0.62, 0.38, 0], [0.4, -0.62, 0.38, 0]] }),
	m('muebleTele', 'Mueble de la tele', 'guardar', 190, 1.5, 0.42, 0.45, 0xdba869, 0xfff3df, ['Madera', 'Puertas'], { tapa: 0.445 }),
	m('cubos', 'Estante de cubos', 'guardar', 170, 1.04, 0.36, 1.05, 0xfff3df, 0xffb52e, ['Madera', 'Cesta y maceta'], { tapa: 1.05 }),
	m('castillo', 'Ropero castillo', 'guardar', 460, 1.12, 0.44, 1.4, 0xffc2cf, 0xa57be8, ['Muros', 'Techos'], { usa: 'ropero' }),
	m('cesto', 'Cesto de la ropa', 'guardar', 60, 0.58, 0.5, 0.64, 0xe0b878, 0xff7fa4, ['Mimbre', 'Ropa'], {}),
	m('lavadora', 'Lavadora', 'guardar', 260, 0.68, 0.64, 0.98, 0xfff6e6, 0x57a8f0, ['Lata', 'Puerta'], {}),
	m('ducha', 'Ducha', 'guardar', 340, 0.94, 0.94, 1.95, 0xaddcff, 0xff7fa4, ['Baldosas', 'Cortina'], {}),
	m('alacena', 'Alacena con vajilla', 'cocina', 330, 1.08, 0.48, 1.8, 0xfff3df, 0x35c3b8, ['Madera', 'Puertas'], {}),
	m('tostadora', 'Tostadora contenta', 'cocina', 70, 0.4, 0.24, 0.35, 0xffc2cf, 0xef3f6b, ['Lata', 'Botones'], { va: 'encima' }),
	m('frutero', 'Frutero', 'cocina', 55, 0.44, 0.44, 0.3, 0x57a8f0, 0xfff6e6, ['Plato', 'Borde'], { va: 'encima' }),
	m('desayuno', 'Desayuno en bandeja', 'cocina', 65, 0.56, 0.38, 0.2, 0xb97a45, 0x35c3b8, ['Bandeja', 'Taza'], { va: 'encima' }),
	m('pizza', 'Pizza recién hecha', 'cocina', 45, 0.54, 0.54, 0.07, 0xd99a4e, 0xef3f6b, ['Masa', 'Salsa'], { va: 'encima' }),
	m('medusa', 'Lámpara medusa', 'luces', 120, 0.38, 0.38, 0.54, 0xff9ec4, 0xfff6e6, ['Medusa', 'Base'], { va: 'encima', luz: [0xffb8dc, 3.2, 0.42] }),
	m('velas', 'Velitas', 'luces', 40, 0.4, 0.2, 0.36, 0xffc2cf, 0xb97a45, ['Cera', 'Bandeja'], { va: 'encima', luz: [0xffc45a, 2.6, 0.32] }),
	m('globoL', 'Lámpara de papel', 'luces', 130, 0.56, 0.56, 1.36, 0xfff0d6, 0xb97a45, ['Papel', 'Patas'], { luz: [0xffe2a0, 4, 1.08] }),
	m('bonsai', 'Bonsái', 'plantas', 95, 0.44, 0.3, 0.52, 0x283a86, 0x3f9d57, ['Maceta', 'Copa'], { va: 'encima' }),
	m('orquidea', 'Orquídea', 'plantas', 80, 0.44, 0.36, 0.78, 0xdc8fe0, 0xfff6e6, ['Flores', 'Maceta'], { va: 'encima' }),
	m('suculentas', 'Suculentas', 'plantas', 55, 0.62, 0.22, 0.2, 0xb5e08a, 0xe8a070, ['Hojas', 'Maceta'], { va: 'encima' }),
	m('limonero', 'Limonero', 'plantas', 160, 0.8, 0.8, 1.54, 0xe8a070, 0xffe05a, ['Maceta', 'Limones'], {}),
	m('rosal', 'Rosal', 'plantas', 110, 0.56, 0.56, 0.72, 0xef3f6b, 0xfff6e6, ['Rosas', 'Maceta'], {}),
	m('margarita', 'Alfombra margarita', 'alfombras', 110, 1.6, 1.6, 0.02, 0xfff6e6, 0xffcf5a, ['Pétalos', 'Centro'], { va: 'plano', tela: true }),
	m('gatoA', 'Alfombra de gato', 'alfombras', 130, 1.4, 1.4, 0.02, 0xffb52e, 0xff7fa4, ['Cara', 'Orejas'], { va: 'plano', tela: true }),
	m('ajedrezA', 'Alfombra de cuadros', 'alfombras', 100, 1.6, 1.6, 0.02, 0xa6ece0, 0xfff6e6, ['Cuadros', 'Fondo'], { va: 'plano', tela: true }),
	m('macrame', 'Tejido de pared', 'pared', 90, 0.7, 0.06, 0.92, 0xfff0d6, 0xff8a5c, ['Hilo', 'Detalles'], { va: 'pared', alto: 1.55 }),
	m('espejoSol', 'Espejo sol', 'pared', 130, 0.92, 0.07, 0.92, 0xffcf5a, 0xfff6e6, ['Rayos', 'Puntas'], { va: 'pared', alto: 1.55, usa: 'espejo' }),
	m('relojGato', 'Reloj de gato', 'pared', 95, 0.36, 0.1, 0.9, 0x4b4360, 0xef3f6b, ['Gato', 'Horas'], { va: 'pared', alto: 1.6 }),
	m('retratoG', 'Retrato de un gato', 'pared', 105, 0.62, 0.06, 0.78, 0xffcf5a, 0xaddcff, ['Marco', 'Fondo'], { va: 'pared', alto: 1.5 }),
	m('repisaP', 'Repisa con matas', 'pared', 100, 0.9, 0.24, 0.5, 0xb97a45, 0xe8a070, ['Madera', 'Macetas'], { va: 'pared', alto: 1.55 }),
	m('capiP', 'Capibara de peluche', 'adornos', 110, 0.36, 0.5, 0.58, 0xb8794a, 0x7d4c33, ['Peluche', 'Hocico'], { va: 'encima' }),
	m('ranaP', 'Ranita de peluche', 'adornos', 75, 0.44, 0.4, 0.52, 0x86cf5b, 0xf0f7c8, ['Peluche', 'Barriga'], { va: 'encima' }),
	m('patoB', 'Patito gigante', 'adornos', 90, 0.44, 0.56, 0.52, 0xffd957, 0xff9a3c, ['Patito', 'Pico'], { va: 'encima' }),
	m('cojines', 'Montón de cojines', 'adornos', 80, 1.0, 0.8, 0.34, 0xa57be8, 0xffd98a, ['Grandes', 'Pequeños'], { tela: true, disenoA: 'puntos' }),
	m('nieve', 'Bola de nieve', 'adornos', 70, 0.28, 0.28, 0.27, 0xb97a45, 0xef3f6b, ['Base', 'Casita'], { va: 'encima' }),
	m('mundo', 'Globo del mundo', 'adornos', 95, 0.38, 0.3, 0.46, 0x57a8f0, 0xb97a45, ['Mar', 'Base'], { va: 'encima' }),
	m('casitaM', 'Casa de muñecas', 'adornos', 220, 0.72, 0.42, 0.86, 0xffc2cf, 0xa57be8, ['Paredes', 'Techo'], { va: 'encima' }),
	m('camaraF', 'Cámara antigua', 'adornos', 150, 0.54, 0.54, 1.18, 0xb97a45, 0x54302a, ['Caja', 'Patas'], {}),
	m('trampolin', 'Trampolín', 'patio', 380, 1.9, 1.9, 0.44, 0x57a8f0, 0xffcf5a, ['Borde', 'Costura'], {}),
	m('fuente', 'Fuente', 'patio', 420, 1.4, 1.4, 1.12, 0xe6dfea, 0xffcf5a, ['Piedra', 'Bola'], {}),
	m('buzon', 'Buzón', 'patio', 75, 0.4, 0.5, 1.18, 0x57a8f0, 0xfff6e6, ['Lata', 'Poste'], {}),
	m('enanito', 'Enanito de jardín', 'patio', 60, 0.34, 0.34, 0.66, 0xef3f6b, 0x57a8f0, ['Gorro', 'Ropa'], {}),
	m('estanque', 'Estanque con nenúfares', 'patio', 290, 1.7, 1.32, 0.75, 0x7fd4ec, 0xff9ec4, ['Agua', 'Flor'], {}),
	m('perrera', 'Casita con hueso', 'mascotas', 180, 0.96, 0.94, 0.96, 0xffd98a, 0xef3f6b, ['Tablas', 'Techo'], { nido: 0.13 }),
	m('torreG', 'Torre de gatos', 'mascotas', 210, 0.9, 0.64, 1.22, 0xdcc3ff, 0xff9ec4, ['Peluche', 'Camita'], { nido: 0.09 }),
	m('sofaM', 'Sofá para mascota', 'mascotas', 120, 0.84, 0.52, 0.46, 0x35c3b8, 0xfff6e6, ['Tela', 'Cojín'], { tela: true, nido: 0.27 }),
	m('bufe', 'Comedor doble', 'mascotas', 65, 0.7, 0.3, 0.23, 0xb97a45, 0xef3f6b, ['Madera', 'Platos'], {}),
	m('pelotas', 'Piscina de pelotas', 'mascotas', 150, 1.0, 1.0, 0.46, 0x57a8f0, 0xff7fa4, ['Borde', 'Pelotas'], { nido: 0.3 }),
	// ── «Campo y dulces sueños» ──
	m('sillonP', 'Sillón de paja', 'sentarse', 260, 1.42, 0.8, 0.86, 0xef3f6b, 0xfff6e6, ['Manta', 'Cojín'], { tela: true, disenoA: 'cuadros', asientos: [[0, 0.1, 0.45, 0]] }),
	m('ovejaPuf', 'Puf de ovejita', 'sentarse', 130, 0.7, 0.78, 0.46, 0xfff6e6, 0x4b4360, ['Lana', 'Cara'], { asientos: [[0, -0.04, 0.44, 0]] }),
	m('gatitoS', 'Sillón de gatito', 'sentarse', 280, 1.04, 0.88, 1.2, 0xffb52e, 0xfff6e6, ['Peluche', 'Asiento'], { asientos: [[0, 0.12, 0.4, 0]] }),
	m('caballito', 'Caballito de madera', 'sentarse', 190, 0.44, 0.96, 0.92, 0xdba869, 0xfff6e6, ['Madera', 'Melena'], { asientos: [[0, -0.04, 0.55, 0]] }),
	m('camaC', 'Cama de rancho', 'dormir', 430, 1.6, 2.0, 1.2, 0x57a8f0, 0xb97a45, ['Cobija', 'Madera'], { tela: true, disenoA: 'cuadros', cama: 0.46 }),
	m('camaConejo', 'Cama de conejito', 'dormir', 490, 1.52, 2.0, 1.5, 0xffc2cf, 0xfff6e6, ['Cobija', 'Conejito'], { tela: true, disenoA: 'puntos', cama: 0.46 }),
	m('mesaB', 'Mesa de barril', 'mesas', 140, 0.92, 0.92, 0.66, 0xb97a45, 0xdba869, ['Barril', 'Tapa'], { tapa: 0.66 }),
	m('mesaLunaC', 'Mesita de luna', 'mesas', 150, 0.8, 0.8, 0.54, 0x283a86, 0xfff6e6, ['Tapa', 'Pata'], { tapa: 0.54 }),
	m('comodaG', 'Cómoda de granero', 'guardar', 240, 1.08, 0.48, 0.85, 0xe8543a, 0xfff6e6, ['Madera', 'Listones'], { tapa: 0.845 }),
	m('huevera', 'Canasta de huevos', 'cocina', 50, 0.46, 0.38, 0.34, 0xe0b878, 0xef3f6b, ['Mimbre', 'Lazo'], { va: 'encima' }),
	m('quesos', 'Tabla de quesos', 'cocina', 60, 0.6, 0.3, 0.12, 0xb97a45, 0xffcf5a, ['Madera', 'Queso'], { va: 'encima' }),
	m('mermelada', 'Mermeladas de la casa', 'cocina', 55, 0.46, 0.18, 0.15, 0xef3f6b, 0x57a8f0, ['Unas', 'Otra'], { va: 'encima', tela: true, disenoA: 'cuadros' }),
	m('ponques', 'Torre de ponquecitos', 'cocina', 75, 0.44, 0.44, 0.5, 0xffc2cf, 0xa6ece0, ['Unos', 'Otros'], { va: 'encima' }),
	m('malteada', 'Malteada', 'cocina', 35, 0.18, 0.16, 0.38, 0xffb8cf, 0xef3f6b, ['Malteada', 'Pitillo'], { va: 'encima' }),
	m('waffles', 'Waffles con fresas', 'cocina', 45, 0.32, 0.32, 0.18, 0xe8b060, 0xef3f6b, ['Waffles', 'Fresas'], { va: 'encima' }),
	m('colmenaL', 'Lámpara de colmena', 'luces', 120, 0.4, 0.36, 0.42, 0xffc23c, 0xb97a45, ['Colmena', 'Base'], { va: 'encima', luz: [0xffcf6a, 3, 0.3] }),
	m('conejoL', 'Lamparita conejito', 'luces', 110, 0.3, 0.32, 0.55, 0xfff0f4, 0xff9db8, ['Conejito', 'Detalles'], { va: 'encima', luz: [0xffd8e2, 3, 0.4] }),
	m('proyector', 'Proyector de estrellas', 'luces', 180, 0.3, 0.28, 0.31, 0x4b58b8, 0xcfc4d6, ['Bola', 'Base'], { va: 'encima', luz: [0xb8c4ff, 4.2, 0.5] }),
	m('lluviaE', 'Lluvia de estrellas', 'luces', 160, 1.3, 0.1, 0.9, 0xfff0b0, 0xb97a45, ['Estrellas', 'Palo'], { va: 'pared', alto: 1.65, luz: [0xffe7a0, 3.2, 1.5] }),
	m('lechera', 'Lechera con flores', 'plantas', 95, 0.62, 0.62, 0.95, 0xcfe3ea, 0x57a8f0, ['Lata', 'Detalles'], {}),
	m('girasolA', 'Alfombra girasol', 'alfombras', 120, 1.56, 1.56, 0.02, 0xffc23c, 0x8a5233, ['Pétalos', 'Centro'], { va: 'plano' }),
	m('vacaA', 'Alfombra de vaquita', 'alfombras', 130, 1.9, 1.2, 0.02, 0xfff6e6, 0x4b3a45, ['Fondo', 'Manchas'], { va: 'plano' }),
	m('osoA', 'Alfombra de osito', 'alfombras', 130, 1.36, 1.3, 0.02, 0xb8794a, 0xf2e3c4, ['Osito', 'Hocico'], { va: 'plano' }),
	m('lunaA', 'Alfombra de luna', 'alfombras', 120, 1.6, 1.6, 0.02, 0x3a4a9c, 0xffe08a, ['Cielo', 'Luna'], { va: 'plano', tela: true }),
	m('herradura', 'Herradura de la suerte', 'pared', 60, 0.5, 0.1, 0.62, 0xb8b4c4, 0xef3f6b, ['Herradura', 'Lazo'], { va: 'pared', alto: 1.6 }),
	m('florCorona', 'Corona de flores', 'pared', 85, 0.74, 0.14, 0.74, 0xef3f6b, 0xfff6e6, ['Grandes', 'Chicas'], { va: 'pared', alto: 1.55 }),
	m('atrapas', 'Atrapasueños', 'pared', 90, 0.52, 0.08, 0.98, 0xdcc3ff, 0x35c3b8, ['Aro', 'Plumas'], { va: 'pared', alto: 1.6 }),
	m('arcoP', 'Arcoíris de pared', 'pared', 115, 1.1, 0.14, 0.7, 0xef3f6b, 0xa57be8, ['Primera raya', 'Última raya'], { va: 'pared', alto: 1.6 }),
	m('nubeE', 'Repisa de nube', 'pared', 110, 0.94, 0.26, 0.5, 0xffffff, 0xb8794a, ['Nube', 'Osito'], { va: 'pared', alto: 1.55 }),
	m('vacaP', 'Vaquita de peluche', 'adornos', 90, 0.44, 0.44, 0.56, 0xfff6e6, 0x4b3a45, ['Peluche', 'Manchas'], { va: 'encima' }),
	m('pollitoP', 'Pollito de peluche', 'adornos', 50, 0.34, 0.34, 0.34, 0xffd957, 0xff9a3c, ['Peluche', 'Pico'], { va: 'encima' }),
	m('unicornio', 'Unicornio de peluche', 'adornos', 140, 0.34, 0.52, 0.64, 0xffffff, 0xff9ec4, ['Peluche', 'Melena'], { va: 'encima' }),
	m('cajaMusica', 'Caja de música', 'adornos', 150, 0.42, 0.34, 0.4, 0xffc2cf, 0xef3f6b, ['Caja', 'Forro'], { va: 'encima', usa: 'musica' }),
	m('tipi', 'Tienda de cuentos', 'adornos', 290, 1.5, 1.4, 1.65, 0xfff6e6, 0xb97a45, ['Tela', 'Palos'], { tela: true, disenoA: 'estrellas', luz: [0xffe08a, 2.6, 0.9] }),
	m('carreta', 'Carreta de flores', 'patio', 240, 0.96, 1.5, 0.95, 0xb97a45, 0xef3f6b, ['Madera', 'Ruedas'], {}),
	m('espantaP', 'Espantapájaros', 'patio', 130, 1.1, 0.5, 1.54, 0x57a8f0, 0xffcf5a, ['Camisa', 'Sombrero'], { tela: true, disenoA: 'cuadros' }),
	m('pozoD', 'Pozo de los deseos', 'patio', 360, 1.2, 1.1, 1.62, 0xcfc4d6, 0xe8543a, ['Piedra', 'Techo'], {}),
	m('molinillo', 'Molinillo de colores', 'patio', 55, 0.5, 0.3, 1.14, 0xef3f6b, 0x35c3b8, ['Unas aspas', 'Otras aspas'], {}),
	m('pajarera', 'Casita de pájaros', 'patio', 110, 0.46, 0.46, 1.58, 0xa6ece0, 0xef3f6b, ['Casita', 'Techo'], {}),
	m('veleta', 'Veleta de gallo', 'patio', 120, 0.8, 0.56, 1.58, 0xffb52e, 0x4b4360, ['Gallo', 'Hierro'], {}),
	m('castilloM', 'Castillo para mascota', 'mascotas', 230, 0.9, 0.88, 1.1, 0xdcc3ff, 0xff7fa4, ['Muros', 'Techos'], { nido: 0.11 }),
	m('donaM', 'Camita de dona', 'mascotas', 110, 0.82, 0.82, 0.27, 0xff9ec4, 0xfff6e6, ['Glaseado', 'Cojín'], { nido: 0.12 }),
	m('cascaron', 'Camita de cascarón', 'mascotas', 120, 0.92, 0.92, 0.36, 0xfff6e6, 0xffb52e, ['Cascarón', 'Cojín'], { nido: 0.17 }),
	m('tunelM', 'Túnel para jugar', 'mascotas', 130, 0.58, 1.32, 0.56, 0x35c3b8, 0xffd98a, ['Unas rayas', 'Otras rayas'], {}),
	m('rascaC', 'Rascador cactus', 'mascotas', 100, 0.56, 0.52, 0.95, 0x6cbb58, 0xe8a070, ['Cactus', 'Base'], {}),
	// ── Marcos de fotos: salen de la cámara ──
	m('fotoM', 'Foto con marco de madera', 'pared', 0, 0.66, 0.06, 0.66, 0xb97a45, 0xfff6e6, ['Marco', 'Borde'], { va: 'pared', alto: 1.45, regalo: true, foto: true }),
	m('fotoP', 'Foto instantánea', 'pared', 0, 0.56, 0.05, 0.68, 0xfffdf8, 0xef3f6b, ['Papel', 'Cinta'], { va: 'pared', alto: 1.45, regalo: true, foto: true }),
	m('fotoO', 'Foto con marco dorado', 'pared', 0, 0.78, 0.07, 0.78, 0xffcf5a, 0xb3224f, ['Marco', 'Borde'], { va: 'pared', alto: 1.45, regalo: true, foto: true }),
	m('fotoC', 'Foto con conchitas', 'pared', 0, 0.72, 0.08, 0.72, 0xffc2cf, 0xfff6e6, ['Conchas', 'Marco'], { va: 'pared', alto: 1.45, regalo: true, foto: true }),
	m('trofeo', 'Trofeo de colección', 'adornos', 0, 0.3, 0.22, 0.5, 0xffb52e, 0xffcf5a, ['Estrella', 'Copa'], { va: 'encima', regalo: true }),
	// ── Recuerdos: uno por cada historia terminada ──
	m('cuadroVilla', 'Villamona entera', 'pared', 0, 1.32, 0.1, 0.88, 0xb97a45, 0xfff6e6, ['Marco', 'Borde'], { va: 'pared', alto: 1.5, regalo: true }),
	m('comadre', 'La Comadre', 'pared', 0, 1.12, 0.16, 0.56, 0x4a98e0, 0xb97a45, ['Pez', 'Tabla'], { va: 'pared', alto: 1.5, regalo: true }),
	m('domingo', 'Raspado domingo', 'luces', 0, 0.3, 0.3, 0.55, 0xef3f6b, 0xffd98a, ['Vaso', 'Crema'], { va: 'encima', luz: [0xffcf7a, 3, 0.4], regalo: true }),
	m('mecedora214', 'La silla 214', 'sentarse', 0, 0.62, 1.0, 1.05, 0xb97a45, 0xef3f6b, ['Madera', 'Cojín'], { tela: true, asientos: [[0, 0.04, 0.4, 0]], regalo: true }),
	m('maniquiF', 'Maniquí de la suerte', 'adornos', 0, 0.46, 0.46, 1.25, 0xffa7bd, 0xffcf5a, ['Cuerpo', 'Base'], { regalo: true }),
	m('eulalia', 'La torta de Eulalia', 'cocina', 0, 0.48, 0.48, 0.52, 0xfff0d6, 0xef3f6b, ['Bizcocho', 'Crema'], { va: 'encima', regalo: true }),
	m('carritoN', 'El primer carrito', 'adornos', 0, 0.52, 0.28, 0.42, 0xff7fa4, 0x9ff0d8, ['Carrito', 'Techo'], { va: 'encima', regalo: true }),
	m('florNoche', 'Flor de una noche', 'plantas', 0, 0.5, 0.5, 0.95, 0x8a5fd0, 0xffc9e6, ['Maceta', 'Pétalos'], { luz: [0xffb8e8, 2.8, 0.8], regalo: true }),
	m('guitarraT', 'La primera guitarra', 'adornos', 0, 0.46, 0.34, 1.2, 0xe08a3c, 0x7d4c33, ['Caja', 'Mango'], { regalo: true }),
	m('huellas', 'Las huellas del refugio', 'pared', 0, 0.94, 0.09, 0.74, 0xb97a45, 0xfff6e6, ['Marco', 'Papel'], { va: 'pared', alto: 1.5, regalo: true }),
	m('estrellaS', 'La estrella con tu nombre', 'luces', 0, 0.32, 0.32, 0.46, 0xffe08a, 0xb97a45, ['Estrella', 'Tapa'], { va: 'encima', luz: [0xffe08a, 3, 0.25], regalo: true }),
	m('cinta', 'La primera grabación', 'adornos', 0, 0.58, 0.24, 0.44, 0xffcf5a, 0x57a8f0, ['Cinta', 'Base'], { va: 'encima', regalo: true }),
	// ── Uno por cada fiesta ──
	m('reinado', 'Corona de carnaval', 'adornos', 0, 0.36, 0.36, 0.32, 0xffcf5a, 0xa57be8, ['Corona', 'Cojín'], { va: 'encima', tela: true, regalo: true }),
	m('barquitoM', 'Barquito de la fiesta', 'adornos', 0, 0.48, 0.24, 0.56, 0x57a8f0, 0xfff6e6, ['Barco', 'Velas'], { va: 'encima', regalo: true }),
	m('guirnalda', 'Guirnalda de faroles', 'pared', 0, 1.5, 0.2, 0.55, 0xef3f6b, 0xfff6e6, ['Redondos', 'Largos'], { va: 'pared', alto: 1.75, luz: [0xffb87a, 3, 0], regalo: true }),
	m('arbolito', 'Arbolito de luces', 'luces', 0, 0.84, 0.84, 1.36, 0x3f9d57, 0xfff6e6, ['Ramas', 'Bolitas'], { luz: [0xffd98a, 3.4, 0.9], regalo: true })
];
/** Lo que deja cada vecino al terminar su historia. */
export const RECUERDO: Record<string, string> = { abril: 'cuadroVilla', chelo: 'comadre', nube: 'domingo', maruja: 'mecedora214', fito: 'maniquiF', berta: 'eulalia', gael: 'carritoN', ofelia: 'florNoche', tono: 'guitarraT', iris: 'huellas', simon: 'estrellaS', coral: 'cinta' };
export const MUEBLE = new Map(MUEBLES.map((q) => [q.id, q]));
/** Lo que se puede comprar en la mueblería. */
export const VENTA = MUEBLES.filter((q) => !q.fijo && !q.regalo);
