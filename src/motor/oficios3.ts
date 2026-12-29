// Lo del baño de mascotas: la tina, el lodo, la espuma, el cepillo y la regadera.
import { Forma } from './forma';
import { T } from './losas';
const CR = 0xfff6e6, OS = 0x3a2c48, DO = 0xffcf5a, ME = 0xc9d3dc, TAU = Math.PI * 2;
export function tina(): Forma {
	const f = new Forma(); f.torno([[0, 0.1], [0.4, 0.1], [0.56, 0.2], [0.62, 0.46], [0.6, 0.47], [0.53, 0.24], [0.4, 0.17], [0, 0.17]], 0x57a8f0, 30, true, 1, 0.78);
	const p: [number, number][] = []; for (let k = 0; k <= 6; k++) { const q = (k / 6) * TAU; p.push([0.615 + Math.cos(q) * 0.03, 0.465 + Math.sin(q) * 0.03]); } f.torno(p, CR, 30, true, 1, 0.78); for (const [x, z] of [[-0.36, -0.24], [0.36, -0.24], [-0.36, 0.24], [0.36, 0.24]]) f.bola(x, 0.07, z, 0.075, DO, 1, 1, 10);
	f.luce(0.15, () => f.tela(T.agua, 24, () => f.torno([[0.585, 0.385], [0, 0.39]], 0x8fe0f2, 28, false, 1, 0.78))); for (let k = 0; k < 26; k++) { const g = (k / 26) * TAU, r = 0.5 + (k % 3) * 0.02; f.bola(Math.cos(g) * r, 0.395 + (k % 4) * 0.012, Math.sin(g) * r * 0.78, 0.05 + (k % 3) * 0.018, 0xffffff, 0.8, 1, 8); }
	// Una mesita con toallas y frascos.
	f.en(1.05, 0, -0.2, 0, 0, 0, () => { f.tela(T.madera, 32, () => { f.cojin(0, 0.42, 0, 0.5, 0.05, 0.4, CR, 0.02, 2); for (const x of [-0.2, 0.2]) for (const z of [-0.15, 0.15]) f.palo([x, 0.4, z], [x * 1.1, 0, z * 1.1], 0.02, 0xb97a45, 7); }); f.tela(T.peluche, 40, () => { [0xff7fa4, 0xffd98a, 0x86cf5b].forEach((c, k) => f.cojin(-0.08, 0.48 + k * 0.06, 0, 0.27, 0.055, 0.24, c, 0.025, 2)); }); for (const [x, c, h] of [[0.12, 0xa57be8, 0.12], [0.19, 0x35c3b8, 0.16]] as const) f.en(x, 0.445, 0.06, 0, 0, 0, () => f.torno([[0, 0], [0.034, 0], [0.034, h * 0.7], [0.012, h * 0.85], [0.012, h], [0, h]], [c, c, c, OS, OS], 10)); });
	return f;
}
export function lodo(): Forma { const f = new Forma(); f.tela(T.corcho, 60, () => { f.bola(0, 0, 0, 0.044, 0x6b4326, 0.8, 1, 9); f.bola(0.033, 0.012, 0.006, 0.026, 0x7d5230, 0.8, 1, 8); f.bola(-0.028, -0.018, 0.01, 0.028, 0x5c3820, 0.8, 1, 8); f.bola(0.006, 0.034, -0.012, 0.022, 0x7d5230, 0.8, 1, 7); }); return f; }
export function bola(): Forma { const f = new Forma(); for (let k = 0; k < 9; k++) { const g = k * 2.4, r = k ? 0.022 + k * 0.0035 : 0; f.bola(Math.cos(g) * r, Math.sin(g) * r, 0.006 + (k % 3) * 0.009, 0.034 - (k % 4) * 0.004, k % 3 === 1 ? 0xe6f7ff : 0xffffff, 1, 1, 9); } return f; }
export function cepillo(): Forma { const f = new Forma(); f.tela(T.corcho, 60, () => f.cojin(0, 0, 0, 0.17, 0.075, 0.11, 0xffd957, 0.03, 3)); f.cojin(0, -0.036, 0, 0.165, 0.02, 0.105, 0x86cf5b, 0.009, 2); for (let k = 0; k < 6; k++) f.bola(-0.07 + k * 0.028, -0.045, 0.05 - (k % 2) * 0.03, 0.02, 0xffffff, 1, 1, 7); return f; }
export function regadera(): Forma { const f = new Forma(); f.en(0, 0, 0, 0.35, 0, 0, () => { f.torno([[0, -0.01], [0.062, -0.01], [0.066, 0.012], [0.03, 0.04], [0, 0.045]], ME, 16); f.torno([[0.055, -0.013], [0, -0.012]], OS, 14, false); f.palo([0, 0.03, -0.01], [0, 0.07, -0.18], 0.018, 0xef3f6b, 10); }); return f; }
