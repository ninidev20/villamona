// Los colores que se pueden escoger. Se guardan por su valor, no por su puesto: agregar más no rompe nada.
export const TELAS = [
	0xfff6e6, 0xf2e3c4, 0xcfc4d6, 0x8f86a0, 0x4b4360, 0x2a2440,
	0xffc2cf, 0xff7fa4, 0xef3f6b, 0xb3224f, 0xff8a5c, 0xe8543a,
	0xffd98a, 0xffb52e, 0xe08a1e, 0xb8794a, 0x7d4c33, 0x54302a,
	0xd8ee9a, 0x86cf5b, 0x3f9d57, 0x1f6b52, 0xa6ece0, 0x35c3b8,
	0x148a94, 0xaddcff, 0x57a8f0, 0x2c62c9, 0x283a86, 0xdcc3ff,
	0xa57be8, 0x6a3fb0
];
export const MADERAS = [0xf0d3a4, 0xdba869, 0xb97a45, 0x8a5233, 0x5b3526, 0xfff3df, 0xe9e2f2, 0xffb9c6, 0x9edccf, 0xa9c8f2, 0xffd278, 0x4a4163];
export const PIELES = [0xffe3cd, 0xfbd0ae, 0xf0b88c, 0xdc9a6a, 0xc07c4e, 0x9c5f3b, 0x7a4630, 0x573024];
export const PELOS = [0x2b2030, 0x4a2c26, 0x74402a, 0xa8622f, 0xd9964a, 0xf6cf7a, 0xc7432f, 0xefe6ee, 0x9a93a8, 0xff86ad, 0x9b6be0, 0x3f8fe0, 0x2fb9a4, 0x6dbb52, 0x1c2f5e, 0x6b1f3a, 0xe8d9b0, 0xffb199, 0xc9a2f2, 0x9fe3f5];
export const OJOS = [0x3a2530, 0x7a4326, 0x3f8a4f, 0x2f74c9, 0x7f4fc4, 0x1f9a94, 0xc7532f, 0x8a8fa8, 0xd99a1f, 0xef5f9a, 0x57c8f0, 0x9fd05a];
/** Familias de color para los gustos de los vecinos. */
export type Familia = 'rojo' | 'rosado' | 'naranja' | 'amarillo' | 'verde' | 'azul' | 'morado' | 'marron' | 'claro' | 'oscuro';
export function familia(c: number): Familia {
	const r = (c >> 16) / 255, g = ((c >> 8) & 255) / 255, b = (c & 255) / 255, M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, s = M ? d / M : 0;
	if (M < 0.42) return 'oscuro';
	if (s < 0.16) return M > 0.75 ? 'claro' : 'oscuro';
	let h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4;
	h = (h * 60 + 360) % 360;
	if (h >= 10 && h < 42 && M < 0.76) return 'marron';
	if (h < 12) return s < 0.55 ? 'rosado' : 'rojo';
	if (h < 32) return 'naranja';
	if (h < 62) return 'amarillo';
	if (h < 168) return 'verde';
	if (h < 246) return 'azul';
	if (h < 295) return 'morado';
	return s > 0.72 && M < 0.9 ? 'rojo' : 'rosado';
}
/** Cómo se dice y cómo se abrevia, para quien no distingue bien los colores. */
export const DICHO: Record<Familia, [string, string]> = { rojo: ['Rojo', 'Rj'], rosado: ['Rosado', 'Rs'], naranja: ['Anaranjado', 'An'], amarillo: ['Amarillo', 'Am'], verde: ['Verde', 'Vd'], azul: ['Azul', 'Az'], morado: ['Morado', 'Mo'], marron: ['Marrón', 'Ca'], claro: ['Claro', 'Cl'], oscuro: ['Oscuro', 'Os'] };
export const hex = (c: number) => '#' + c.toString(16).padStart(6, '0');
