// Discos, aros y estrellas: formas chicas que usan los muebles, las fiestas y los recuerdos.
import type { Color, Forma } from './forma';
const TAU = Math.PI * 2;
/** Disco parado, mirando a +Z. */
export const disco = (f: Forma, x: number, y: number, z: number, r: number, g: number, c: Color, n = 22) => f.en(x, y, z, Math.PI / 2, 0, 0, () => f.torno([[0, -g / 2], [r * 0.96, -g / 2], [r, -g / 4], [r, g / 4], [r * 0.96, g / 2], [0, g / 2]], c, n));
/** Aro acostado de radio `R` y grueso `r`. */
export const aro = (f: Forma, y: number, R: number, r: number, c: Color | Color[], n = 26) => { const p: [number, number][] = []; for (let k = 0; k <= 10; k++) { const g = (k / 10) * TAU - Math.PI / 2; p.push([R + Math.cos(g) * r, y + Math.sin(g) * r]); } f.torno(p, c, n); };
/** Estrella gorda de cinco puntas, mirando a +Z. */
export function estrella(f: Forma, x: number, y: number, z: number, r: number, g: number, c: Color) {
	const pt = (k: number) => { const q = (k / 10) * TAU + Math.PI / 2, e = k % 2 ? r * 0.5 : r; return [x + Math.cos(q) * e, y + Math.sin(q) * e]; };
	for (const s of [1, -1]) for (let k = 0; k < 10; k++) { const a = pt(k), b = pt(k + 1), i = f.v.length / 16; f.vert(x, y, z + s * g, 0, 0, s, c); for (const q of [a, b]) f.vert(q[0], q[1], z, (q[0] - x) / r * 0.8, (q[1] - y) / r * 0.8, s, c); f.i.push(i, i + (s > 0 ? 1 : 2), i + (s > 0 ? 2 : 1)); }
}
