// Qué muebles hay, cuánto cuestan y cómo se comportan. Las medidas van en metros.
import type { Losa } from '../motor/losas';
export type Clase = 'sentarse' | 'dormir' | 'mesas' | 'guardar' | 'luces' | 'plantas' | 'alfombras' | 'pared' | 'cocina' | 'adornos';
export const CLASES: { id: Clase; nombre: string }[] = [
	{ id: 'sentarse', nombre: 'Sentarse' }, { id: 'dormir', nombre: 'Dormir' }, { id: 'mesas', nombre: 'Mesas' }, { id: 'guardar', nombre: 'Guardar' }, { id: 'cocina', nombre: 'Cocina' }, { id: 'luces', nombre: 'Luces' }, { id: 'plantas', nombre: 'Plantas' }, { id: 'alfombras', nombre: 'Alfombras' }, { id: 'pared', nombre: 'Pared' }, { id: 'adornos', nombre: 'Adornos' }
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
	/** Dónde se acuesta. */
	cama?: number;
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
}
const m = (id: string, nombre: string, clase: Clase, precio: number, w: number, d: number, h: number, a: number, b: number, partes: [string, string], mas: Partial<Mueble> = {}): Mueble => ({ id, nombre, clase, precio, w, d, h, a, b, partes, ...mas });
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
	m('tarima', 'Tarima', 'adornos', 0, 0.9, 0.9, 0.16, 0xfff6e6, 0xffb52e, ['', ''], { fijo: true }),
	m('guitarra', 'Guitarra', 'adornos', 120, 0.46, 0.36, 1.05, 0xe08a1e, 0x54302a, ['Caja', 'Mástil'])
];
export const MUEBLE = new Map(MUEBLES.map((q) => [q.id, q]));
