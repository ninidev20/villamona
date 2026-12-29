// Las losas de pixel art: cuadros de 32 × 32 pintados con código. Rojo: cuánto aclara u oscurece (128 es
// igual). Verde: cuánto entra el segundo color. Así una misma flor sirve en cualquier tela y color.
export const LADO = 32;
export const NOMBRES = [
	'liso', 'tejido', 'rayas', 'rayasH', 'puntos', 'cuadros', 'flores', 'corazones', 'estrellas', 'zigzag', 'hojas', 'olas',
	'madera', 'tablas', 'tablon', 'ladrillo', 'zinc', 'grama', 'arena', 'adoquin', 'baldosa', 'damero', 'espiga', 'mimbre', 'peluche',
	'pared', 'listones', 'rombos', 'libros', 'pantalla', 'cuadroA', 'cuadroB', 'cuadroC', 'reloj', 'frutas', 'vidrio', 'teja', 'metal', 'piel', 'pelo', 'agua', 'corcho', 'pCorazon', 'pEstrella', 'pNota', 'pMoneda', 'pBrillo', 'pHoja', 'pZeta', 'pMano', 'manchas', 'atigrado'
] as const;
export type Losa = (typeof NOMBRES)[number];
export const T = Object.fromEntries(NOMBRES.map((n, i) => [n, i])) as Record<Losa, number>;

/** Diseños que se pueden escoger para tela, papel de pared y ropa. */
export const DISENOS: { id: Losa; nombre: string }[] = [
	{ id: 'liso', nombre: 'Liso' }, { id: 'rayas', nombre: 'Rayas' }, { id: 'rayasH', nombre: 'Marinero' }, { id: 'puntos', nombre: 'Puntitos' }, { id: 'cuadros', nombre: 'Cuadritos' },
	{ id: 'flores', nombre: 'Flores' }, { id: 'corazones', nombre: 'Corazones' }, { id: 'estrellas', nombre: 'Estrellas' }, { id: 'zigzag', nombre: 'Zigzag' }, { id: 'hojas', nombre: 'Hojas' }, { id: 'olas', nombre: 'Olas' }, { id: 'frutas', nombre: 'Frutas' }, { id: 'rombos', nombre: 'Rombos' }
];

const azar = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
type Px = (x: number, y: number) => [number, number];
/** Dibujo escrito con letras: '#' es el segundo color, '+' el segundo más oscuro, 'o' sombra, '.' nada. */
const sello = (f: string[], x0: number, y0: number, x: number, y: number): [number, number] | null => {
	const q = (x - x0 + LADO) % LADO, r = (y - y0 + LADO) % LADO, c = f[r]?.[q];
	return !c || c === '.' ? null : c === '#' ? [128, 255] : c === '+' ? [104, 255] : c === '*' ? [150, 255] : c === 'o' ? [100, 0] : [156, 0];
};
const FLOR = ['.##...', '####..', '##o###', '.#oo##', '.####.', '..##..'], FLORC = ['.#.', '#o#', '.#.'];
const COR = ['.##.##.', '#*#####', '#######', '.#####.', '..###..', '...#...'], ESTR = ['...#...', '..###..', '#######', '.#####.', '.##.##.', '##...##'];
const HOJA = ['....##', '..####', '.##+#.', '##+##.', '#+##..', '+##...'], PINA = ['..#.#.', '...#..', '.oooo.', 'o,oo,o', 'oo,o,o', 'o,oo,o', '.oooo.'], CEREZA = ['...#..', '..#.#.', '.#..#.', '##.###', '##.###'];
const chispa = (f: string[], a: number, b: number): Px => (x, y) => { const c = f[y - b]?.[x - a]; return !c || c === '.' ? N0(0) : [c === '*' ? 165 : c === '+' ? 100 : 128, 255]; };
const N0 = (n: number): [number, number] => [n, 0];

function pinta(n: Losa, r: () => number): Px {
	const ruido = Array.from({ length: LADO * LADO }, r), v = (x: number, y: number) => ruido[((y + LADO) % LADO) * LADO + ((x + LADO) % LADO)];
	const sellos = (l: [string[], number, number][], base: Px): Px => (x, y) => { for (const [f, a, b] of l) { const q = sello(f, a, b, x, y); if (q) return q; } return base(x, y); };
	const tela: Px = (x, y) => N0(128 + ((x + y) % 2 ? 3 : -3) + (v(x, y) > 0.92 ? -5 : 0));
	const beta = (y: number, x: number, l: number) => { const o = Math.sin((x + l * 9) * 0.35) * 1.5 + Math.sin(x * 0.13 + l) * 2, q = Math.floor(y + o) % 5; return q === 0 ? -10 : q === 2 ? 5 : 0; };
	const cuadro = (f: Px): Px => (x, y) => f(x, y);
	switch (n) {
		case 'liso': return (x, y) => N0(128 + (v(x, y) > 0.94 ? -5 : v(x, y) < 0.05 ? 5 : 0));
		case 'tejido': return tela;
		case 'rayas': return (x) => [128, x % 8 < 4 ? 255 : 0];
		case 'rayasH': return (_x, y) => [128, y % 8 < 3 ? 255 : 0];
		case 'puntos': return (x, y) => { const f = Math.floor(y / 8), a = (x + (f % 2) * 4) % 8, b = y % 8; return [128, (a > 1 && a < 5 && b > 1 && b < 5 && !((a === 2 || a === 4) && (b === 2 || b === 4))) || (a === 3 && b > 1 && b < 5) || (b === 3 && a > 1 && a < 5) ? 255 : 0]; };
		case 'cuadros': return (x, y) => { const a = x % 16 < 8 ? 1 : 0, b = y % 16 < 8 ? 1 : 0; return [128 + ((x + y) % 2 && a !== b ? 6 : 0), a && b ? 255 : a || b ? 118 : 0]; };
		case 'flores': return sellos([[FLOR, 3, 3], [FLOR, 19, 18], [FLORC, 21, 5], [FLORC, 6, 22], [['o.', '.o'], 13, 11], [['.o', 'o.'], 29, 13], [['o.', '.o'], 13, 27]], tela);
		case 'corazones': return sellos([[COR, 4, 4], [COR, 20, 20]], tela);
		case 'estrellas': return sellos([[ESTR, 4, 3], [ESTR, 20, 19], [['.#.', '###', '.#.'], 22, 6], [['.#.', '###', '.#.'], 6, 22]], tela);
		case 'zigzag': return (x, y) => { const z = Math.abs((x % 16) - 8), q = (y + z) % 16; return [128, q < 4 ? 255 : 0]; };
		case 'hojas': return sellos([[HOJA, 3, 2], [HOJA, 19, 10], [HOJA, 6, 18], [HOJA, 22, 25]], tela);
		case 'olas': return (x, y) => { const f = Math.floor(y / 8), a = (x + (f % 2) * 8) % 16 - 7.5, b = 8 - (y % 8), d = Math.hypot(a, b); return [128, (d > 6 && d < 8) || (d > 2.6 && d < 4.4) ? 255 : 0]; };
		case 'frutas': return sellos([[PINA, 3, 2], [CEREZA, 20, 4], [PINA, 20, 18], [CEREZA, 4, 21]], tela);
		case 'madera': return (x, y) => N0(128 + beta(y, x, 0) + (v(x >> 2, y) > 0.94 ? -10 : 0));
		case 'tablas': return (x, y) => { const f = Math.floor(y / 8), c = (x + f * 13) % 32; return N0(y % 8 === 7 ? 84 : c === 0 ? 92 : 128 + beta(y, x, f) + [6, -7, 2, -3][f]); };
		case 'tablon': return (x, y) => { const f = Math.floor(y / 8); return N0(y % 8 === 7 ? 88 : y % 8 === 0 ? 142 : 128 + (Math.floor(y + Math.sin(x * 0.3 + f * 2)) % 4 === 0 ? -5 : 0)); };
		case 'listones': return (x, y) => { const f = Math.floor(x / 8); return N0(x % 8 === 7 ? 92 : x % 8 === 0 ? 142 : 128 + (v(f, y >> 2) > 0.9 ? -4 : 0)); };
		case 'ladrillo': return (x, y) => { const f = Math.floor(y / 8), c = (x + (f % 2) * 8) % 16; return y % 8 === 7 || c === 15 ? [116, 160] : N0(128 + (v(Math.floor((x + (f % 2) * 8) / 16), f) - 0.5) * 26 + (y % 8 === 0 ? 10 : 0)); };
		case 'zinc': return (x, y) => N0([146, 138, 126, 108, 96, 110, 126, 138][x % 8] + (y === 31 ? -18 : 0) + (v(x >> 1, y >> 1) > 0.96 ? -12 : 0));
		case 'teja': return (x, y) => { const f = Math.floor(y / 8), c = (x + (f % 2) * 4) % 8, b = y % 8; return N0(b === 7 ? 88 : c === 7 && b > 1 ? 100 : 128 + (v((x + (f % 2) * 4) >> 3, f) - 0.5) * 22 + (b === 0 ? 12 : 0)); };
		case 'grama': return (x, y) => { const q = v(x, y); return [128 + (q > 0.9 ? 18 : q < 0.12 ? -16 : v(x >> 1, y >> 1) > 0.75 ? 7 : 0), v((x + 9) >> 2, (y + 5) >> 2) > 0.72 ? 90 : 0]; };
		case 'arena': return (x, y) => N0(128 + (v(x, y) > 0.92 ? -14 : v(x, y) < 0.08 ? 12 : 0) + (Math.floor(y + Math.sin(x * 0.4) * 1.4) % 11 === 0 ? -5 : 0));
		case 'adoquin': return (x, y) => { const f = Math.floor(y / 8), c = (x + (f % 2) * 5) % 11; return c === 10 || y % 8 === 7 ? N0(98) : N0(128 + (v(Math.floor((x + (f % 2) * 5) / 11) + 7, f) - 0.5) * 26 + (y % 8 === 0 || c === 0 ? 9 : 0)); };
		case 'baldosa': return (x, y) => { const a = x % 16, b = y % 16, d = Math.abs(a - 7.5) + Math.abs(b - 7.5); return a === 15 || b === 15 ? N0(104) : [128 + (a === 0 || b === 0 ? 10 : 0), d < 3.5 || (d > 6 && d < 8) ? 255 : 0]; };
		case 'damero': return (x, y) => [x % 16 === 15 || y % 16 === 15 ? 112 : x % 16 === 0 || y % 16 === 0 ? 138 : 128, (x >> 4) + (y >> 4) === 1 ? 255 : 0];
		case 'espiga': return (x, y) => { const c = Math.floor(x / 8), q = (y + (c % 2 ? x % 8 : 7 - (x % 8))) % 8; return N0(x % 8 === 7 ? 98 : q === 0 ? 96 : 128 + (v(c + 3, Math.floor((y + (c % 2 ? x % 8 : 7 - (x % 8))) / 8)) - 0.5) * 24); };
		case 'mimbre': return (x, y) => { const a = (x >> 2) % 2 === (y >> 2) % 2; return N0((a ? x % 4 : y % 4) === 3 ? 92 : a ? 138 : 122); };
		case 'peluche': return (x, y) => N0(118 + v(x, y) * 22);
		case 'pared': return (x, y) => N0(128 + (v(x >> 1, y >> 1) > 0.95 ? -4 : 0));
		case 'rombos': return (x, y) => { const d = Math.abs((x % 16) - 7.5) + Math.abs((y % 16) - 7.5); return [128, d < 2 || (d > 7 && d < 8.6) ? 255 : 0]; };
		case 'libros': return () => N0(128);
		case 'pantalla': return (x, y) => N0(y % 2 ? 122 : 134);
		case 'vidrio': return (x, y) => N0((x + y) % 32 < 5 || ((x + y) % 32 > 8 && (x + y) % 32 < 11) ? 160 : 128);
		case 'metal': return (x, y) => N0(128 + (y % 8 === 0 ? 6 : 0) + (v(x >> 3, y) > 0.9 ? 5 : 0));
		case 'piel': return () => N0(128);
		case 'pelo': return (x, y) => N0(128 + (Math.floor(x + Math.sin(y * 0.3) * 1.2) % 6 === 0 ? -14 : Math.floor(x + Math.sin(y * 0.3) * 1.2) % 6 === 3 ? 7 : 0));
		case 'agua': return (x, y) => [128, v(x >> 2, y) > 0.86 ? 255 : 0];
		case 'corcho': return (x, y) => N0(128 + (v(x, y) - 0.5) * 40);
		case 'manchas': return (x, y) => { const M = [[7, 6, 6.2, 4.6], [22, 14, 7.4, 5.4], [9, 24, 5, 5.6], [27, 28, 3.4, 3]], w = (a: number) => (((a + 16) % 32) + 32) % 32 - 16; return [128 + (v(x, y) > 0.9 ? -4 : 0), M.some(([a, b, c, d]) => Math.hypot(w(x - a) / c, w(y - b) / d) + Math.sin(x * 0.9 + y * 0.6) * 0.09 < 1) ? 255 : 0]; };
		case 'atigrado': return (x, y) => { const q = (y + Math.round(Math.sin(x * 0.42) * 1.8)) % 8; return [128 + (v(x, y) > 0.9 ? -4 : 0), q >= 0 && q < 2 && (x + (y >> 3) * 11) % 32 < 23 ? 255 : 0]; };
		// Cuadros: el primer color es el fondo y el segundo, la figura.
		case 'cuadroA': return cuadro((x, y) => { const s = Math.hypot(x - 21, y - 11) < 5.5; if (s) return [140, 255]; if (y > 25 - Math.abs(x - 9) * 0.7 && y < 27) return N0(74); if (y > 26) return [y % 3 === 0 ? 150 : 96, 90]; return N0(y < 8 ? 150 : y < 16 ? 136 : 122); });
		case 'cuadroB': return cuadro((x, y) => { const p = Math.hypot(x - 15.5, y - 13), a = Math.atan2(y - 13, x - 15.5); if (p < 3) return N0(78); if (p < 6.5 + Math.cos(a * 6) * 2.6) return [p > 6.5 ? 116 : 134, 255]; if (Math.abs(x - 15.5) < 1.2 && y > 18) return N0(76); if (y > 21 && y < 26 && Math.abs(x - 15.5) < 7 - Math.abs(y - 23) * 1.6) return N0(84); return N0(140); });
		case 'cuadroC': return cuadro((x, y) => { const c = Math.hypot((x - 15.5) * 0.9, y - 18) < 8.5, o = (Math.abs(x - 9.5) < 6 - (y - 4) * -0.4 && y > 4 && y < 12 && x > 7 - (12 - y) * 0.1 && x < 8 + (y - 3) * 0.7) || (y > 4 && y < 12 && x < 24.5 && x > 23 - (y - 3) * 0.7); if ((x === 12 || x === 19) && y > 14 && y < 18) return N0(40); if (y === 20 && x > 13 && x < 18) return N0(60); return c || o ? [128, 255] : N0((x + y) % 8 < 4 ? 140 : 128); });
		case 'reloj': return cuadro((x, y) => { const d = Math.hypot(x - 15.5, y - 15.5); if (d > 15.6) return N0(128); if (d > 12.5) return [120, 255]; if ((Math.abs(x - 15.5) < 1 && y > 6 && y < 17) || (Math.abs(y - 15.5) < 1 && x > 14 && x < 23)) return N0(40); if (d > 10 && (Math.abs(x - 15.5) < 1 || Math.abs(y - 15.5) < 1)) return N0(80); return N0(150); });
		// Chispas: el segundo color es lo que se ve.
		case 'pCorazon': return chispa(['..####....####..', '.######..######.', '################', '###**###########', '##**############', '################', '.##############.', '..############..', '...##########...', '....########....', '.....######.....', '......####......', '.......##.......'], 8, 9);
		case 'pEstrella': return chispa(['.......##.......', '.......##.......', '......####......', '......#**#......', '......#*##......', '################', '.##############.', '..############..', '...##########...', '...##########...', '..#####..#####..', '..###......###..', '.##..........##.'], 8, 9);
		case 'pNota': return chispa(['......########', '......########', '......########', '......##....##', '......##....##', '......##....##', '......##....##', '..######.#####', '.#######.#####', '.#######.#####', '..#####...###.'], 9, 10);
		case 'pMoneda': return chispa(['....######....', '..##******##..', '.#**######**#.', '.#*###**###*#.', '#*###*######*#', '#*###*######*#', '#*####**####*#', '#*######*###*#', '#*######*###*#', '.#*###**###*#.', '.#**######**#.', '..##******##..', '....######....'], 9, 9);
		case 'pBrillo': return chispa(['.....##.....', '.....##.....', '.....##.....', '....####....', '....#**#....', '#####**#####', '#####**#####', '....#**#....', '....####....', '.....##.....', '.....##.....', '.....##.....'], 10, 10);
		case 'pHoja': return chispa(['......####', '...#######', '..###+####', '.###+####.', '.##+####..', '##+####...', '#+###.....', '+.........'], 11, 12);
		case 'pZeta': return chispa(['##########', '##########', '......###.', '....###...', '..###.....', '##########', '##########'], 11, 12);
		case 'pMano': return chispa(['...##.##....', '.#.##.##.##.', '.#########..', '.##########.', '.##########.', '##.########.', '###########.', '.##########.', '..########..', '...######...'], 10, 11);
	}
}
/** Todas las losas seguidas, listas para la tarjeta. */
export function losas(): Uint8Array {
	const d = new Uint8Array(NOMBRES.length * LADO * LADO * 4);
	NOMBRES.forEach((n, k) => {
		const f = pinta(n, azar(k * 977 + 13));
		for (let y = 0; y < LADO; y++) for (let x = 0; x < LADO; x++) {
			// La fila de arriba del dibujo va arriba: V crece hacia arriba.
			const [a, b] = f(x, LADO - 1 - y), i = (k * LADO * LADO + y * LADO + x) * 4;
			d[i] = a; d[i + 1] = b; d[i + 2] = 0; d[i + 3] = 255;
		}
	});
	return d;
}
