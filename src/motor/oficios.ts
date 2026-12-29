// Las piezas que solo salen en los trabajos: el puesto de raspados, la caña, los peces y el camión.
import { Forma, P } from './forma';
import { T } from './losas';
const CR = 0xfff6e6, RO = 0xff7fa4, AZ = 0x283a86, MA = 0xb97a45, DO = 0xffcf5a;

/** El mostrador del puesto. El frente, donde trabajas, da a +Z. */
export function puesto(siropes: number[]): Forma {
	const f = new Forma();
	f.tela(T.listones, 32, () => f.caja(0, 0.4, -0.05, 2.7, 0.76, 0.62, RO, 0.03)); f.tela(T.madera, 32, () => f.cojin(0, 0.8, 0, 2.9, 0.08, 0.86, CR, 0.03, 2));
	f.tela(T.madera, 32, () => { f.caja(0.35, 0.13, -1.0, 4.3, 0.26, 0.95, MA, 0.02); });
	// Toldo a rayas sobre dos palos.
	for (const s of [-1, 1]) f.tela(T.madera, 32, () => f.palo([s * 1.32, 0.82, -0.32], [s * 1.32, 2.2, -0.32], 0.035, CR, 8));
	f.tela(T.rayas, 12, () => f.en(0, 2.24, -0.1, 0.24, 0, 0, () => f.tabla(0, 0, 0, 3.0, 0.04, 1.0, 0xef3f6b))); for (let k = 0; k < 13; k++) f.bola(-1.44 + k * 0.24, 2.09, 0.39, 0.125, k % 2 ? CR : 0xef3f6b, 0.8, 0.2, 8);
	// Bloque de hielo en su raspadora.
	f.en(1.1, 0.84, -0.12, 0, -0.3, 0, () => { f.tela(T.metal, 32, () => { f.caja(0, 0.03, 0, 0.44, 0.06, 0.36, 0xc9d3dc, 0.015); for (const s of [-1, 1]) f.caja(s * 0.19, 0.27, 0, 0.04, 0.44, 0.1, 0xc9d3dc, 0.01); f.caja(0, 0.49, 0, 0.44, 0.05, 0.12, 0xc9d3dc, 0.012); }); f.luce(0.22, () => f.cojin(0, 0.2, 0, 0.28, 0.24, 0.27, 0xd8f3ff, 0.03, 2)); f.palo([0, 0.5, 0], [0, 0.64, 0], 0.02, AZ, 7); f.palo([-0.13, 0.65, 0], [0.13, 0.65, 0], 0.02, AZ, 7); f.bola(0.14, 0.65, 0, 0.034, 0xef3f6b, 1, 1, 8); });
	// Botellas de sirope, en fila.
	siropes.forEach((c, k) => f.en(-1.2 + (k % 3) * 0.2, 0.84, -0.22 + Math.floor(k / 3) * 0.22, 0, 0, 0, () => { f.luce(0.18, () => f.torno([[0, 0], [0.066, 0.004], [0.07, 0.03], [0.07, 0.19], [0.03, 0.26], [0.026, 0.3]], c, 12)); f.torno([[0.032, 0.29], [0.034, 0.33], [0.012, 0.35], [0.01, 0.41], [0, 0.41]], CR, 10); f.cara(0, 0.11, 0.0715, 0.07, 0.07, CR); }));
	return f;
}
/** El vaso de cono de papel. */
export function vaso(): Forma { const f = new Forma(); f.tela(T.rayas, 24, () => f.torno([[0, 0], [0.085, 0], [0.09, 0.01], [0.148, 0.27], [0.154, 0.275], [0.154, 0.285], [0.14, 0.285], [0.135, 0.25]], [CR, CR, CR, 0xef3f6b, 0xef3f6b, CR, CR], 22)); return f; }
export const REBANADAS = 6;
/** La loma de hielo, en rebanadas que se tiñen por separado (tintas 1 a 6). Mide 0.26 de alto. */
export function hielo(): Forma {
	const f = new Forma(), A = 0.26, r = (t: number) => 0.142 * Math.sqrt(Math.max(0, 1 - Math.pow(t, 2.1)));
	f.luce(0.1, () => f.tela(T.peluche, 64, () => { for (let k = 0; k < REBANADAS; k++) { const p: [number, number][] = []; for (let i = 0; i <= 2; i++) { const t = (k + i / 2) / REBANADAS; p.push([r(t), t * A]); } f.torno(p, P(k + 1), 22); } }));
	return f;
}
export function encima(id: string): Forma {
	const f = new Forma();
	// La punta de la loma queda en y = 0.
	if (id === 'leche') { f.cojin(0, -0.012, 0, 0.13, 0.045, 0.13, CR, 0.022, 2); for (let k = 0; k < 7; k++) { const g = k * 0.9, l = 0.05 + (k % 3) * 0.032; f.palo([Math.cos(g) * 0.052, -0.02, Math.sin(g) * 0.052], [Math.cos(g) * 0.112, -0.035 - l, Math.sin(g) * 0.112], 0.015, CR, 6); f.bola(Math.cos(g) * 0.112, -0.035 - l, Math.sin(g) * 0.112, 0.018, CR, 1, 1, 7); } }
	if (id === 'malteada') for (let k = 0; k < 26; k++) { const t = 0.1 + ((k * 0.618) % 1) * 0.62, g = k * 2.4, R = 0.145 * Math.sqrt(t); f.caja(Math.cos(g) * R, -t * t * 0.2 - 0.002, Math.sin(g) * R, 0.021, 0.014, 0.021, k % 3 ? 0x9a5426 : 0xc98a4e, 0.003); }
	if (id === 'cereza') { f.bola(0, 0.035, 0, 0.042, 0xd81e3f, 1, 1, 12); f.palo([0, 0.07, 0], [0.03, 0.14, 0.01], 0.006, 0x3f9d57, 5); }
	return f;
}
/** La caña, parada en el origen y apuntando a +Z. Mide 1. */
export function cana(): Forma { const f = new Forma(); f.palo([0, 0, -0.16], [0, 0, 0.14], 0.019, 0x33214f, 8, 0.017); f.palo([0, 0, 0.14], [0, 0, 1], 0.012, MA, 7, 0.004); f.en(0, -0.03, 0.05, 0, 0, Math.PI / 2, () => { f.torno([[0, -0.018], [0.03, -0.018], [0.03, 0.018], [0, 0.018]], RO, 12); }); f.palo([0.03, -0.03, 0.05], [0.03, -0.055, 0.065], 0.005, CR, 5); for (const z of [0.45, 0.72, 0.98]) f.bola(0, 0, z, 0.011, CR, 1, 1, 6); return f; }
/** Un tramo de hilo de largo 1 sobre +Z. */
export function hilo(): Forma { const f = new Forma(); f.luce(0.4, () => f.palo([0, 0, 0], [0, 0, 1], 0.0045, 0xffffff, 4)); return f; }
export function corcho(): Forma { const f = new Forma(); f.torno([[0, -0.07], [0.05, -0.05], [0.068, 0]], CR, 14); f.torno([[0.068, 0], [0.05, 0.05], [0.018, 0.072], [0, 0.075]], 0xef3f6b, 14); f.palo([0, 0.06, 0], [0, 0.14, 0], 0.009, 0x33214f, 6); return f; }
/** Un pez de largo 1, mirando a +Z. Las tintas 1, 2 y 3 son lomo, barriga y aletas. */
export function pez(forma: string): Forma {
	const f = new Forma(), A = P(1), B = P(2), C = P(3), ojo = (x: number, y: number, z: number, r: number) => { for (const s of [-1, 1]) { f.bola(s * x, y, z, r, 0xffffff, 1, 1, 9); f.bola(s * (x + r * 0.55), y, z + r * 0.12, r * 0.62, 0x1e1630, 1, 1, 8); } };
	/** Cuerpo por anillos: [z, alto, ancho, centro]. */
	const cuerpo = (l: [number, number, number, number][]) => f.tela(T.pelo, 48, () => { const N = 14, fila: number[] = []; l.forEach(([z, h, w, y], k) => { const p = l[Math.max(0, k - 1)], q = l[Math.min(l.length - 1, k + 1)], nz = -((q[1] - p[1]) / Math.max(0.001, q[0] - p[0])); fila.push(f.v.length / 16); for (let c = 0; c <= N; c++) { const a = (c / N) * Math.PI * 2, s = Math.sin(a), e = Math.cos(a); f.vert(s * w, y + e * h, z, s / Math.max(0.02, w), e / Math.max(0.02, h), nz * 8, e > -0.12 ? A : B); } }); for (let k = 0; k < l.length - 1; k++) for (let c = 0; c < N; c++) { const a = fila[k] + c, b = fila[k + 1] + c; f.i.push(a, b, b + 1, a, b + 1, a + 1); } });
	const aleta = (p: [number, number, number][], g = 0.012) => { const n = p.length, m = p.reduce((q, r) => [q[0] + r[0] / n, q[1] + r[1] / n, q[2] + r[2] / n], [0, 0, 0]); for (const s of [-1, 1]) { const u = [p[1][0] - p[0][0], p[1][1] - p[0][1], p[1][2] - p[0][2]], v = [p[2][0] - p[0][0], p[2][1] - p[0][1], p[2][2] - p[0][2]], nn = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...nn) || 1, k = (s * g) / l, b = f.v.length / 16; f.vert(m[0] + nn[0] * k, m[1] + nn[1] * k, m[2] + nn[2] * k, nn[0] * s, nn[1] * s, nn[2] * s, C); for (const q of p) f.vert(q[0], q[1], q[2], nn[0] * s, nn[1] * s, nn[2] * s, C); for (let c = 0; c < n; c++) f.i.push(b, b + 1 + c, b + 1 + ((c + 1) % n)); } };
	if (forma === 'cosa') { f.tela(T.madera, 32, () => { f.cojin(0, -0.28, 0.12, 0.3, 0.22, 0.74, A, 0.09, 3); f.torno([[0.13, -0.3], [0.15, 0.05], [0.17, 0.42], [0.14, 0.42], [0.12, 0.1]], A, 14); f.torno([[0.165, 0.34], [0.19, 0.36], [0.19, 0.44], [0.13, 0.44]], B, 14); f.cojin(0, -0.4, 0.12, 0.33, 0.06, 0.8, C, 0.02, 2); }); for (const y of [-0.08, 0.04, 0.16]) f.palo([-0.07, y, 0.15], [0.07, y + 0.04, 0.155], 0.012, B, 5); return f; }
	if (forma === 'globo') { f.tela(T.pelo, 48, () => { f.bola(0, 0, 0, 0.42, B, 0.94, 1, 18, -1, 0.1); f.bola(0, 0, 0, 0.422, A, 0.94, 1, 18, 0.0, 1); }); for (let k = 0; k < 34; k++) { const h = 1 - (2 * (k + 0.5)) / 34, a = k * 2.4, q = Math.sqrt(1 - h * h), n = [Math.cos(a) * q, h * 0.94, Math.sin(a) * q]; if (n[2] > 0.75) continue; f.palo([n[0] * 0.4, n[1] * 0.4, n[2] * 0.4], [n[0] * 0.5, n[1] * 0.5, n[2] * 0.5], 0.022, C, 5, 0.002); } ojo(0.24, 0.14, 0.3, 0.085); f.bola(0, -0.03, 0.42, 0.06, 0xff8a9a, 0.7, 0.8, 9); aleta([[0, 0, -0.4], [0, 0.15, -0.58], [0, -0.15, -0.58]]); for (const s of [-1, 1]) aleta([[s * 0.4, 0.02, 0.05], [s * 0.56, 0.12, -0.05], [s * 0.54, -0.08, -0.08]]); return f; }
	if (forma === 'plano') { cuerpo([[-0.32, 0.012, 0.02, 0], [-0.24, 0.05, 0.13, 0], [-0.08, 0.075, 0.36, 0], [0.04, 0.082, 0.42, 0], [0.2, 0.07, 0.24, 0], [0.33, 0.035, 0.08, 0], [0.37, 0.005, 0.01, 0]]); f.palo([0, 0, -0.3], [0.03, 0.02, -0.72], 0.016, C, 6, 0.004); for (const s of [-1, 1]) { f.bola(s * 0.085, 0.075, 0.17, 0.035, 0xffffff, 1, 1, 8); f.bola(s * 0.09, 0.09, 0.185, 0.021, 0x1e1630, 1, 1, 7); } for (const [x, z] of [[0.18, 0], [-0.2, 0.03], [0.1, -0.12], [-0.08, -0.1], [0.28, 0.06]]) f.bola(x, 0.055, z, 0.03, C, 0.7, 1, 7); return f; }
	const l = forma === 'largo', h = l ? 0.12 : 0.2, w = l ? 0.075 : 0.105;
	cuerpo([[-0.4, 0.025, 0.012, 0], [-0.32, h * 0.32, w * 0.34, 0], [-0.18, h * 0.72, w * 0.72, 0], [0, h, w, 0], [0.16, h * 0.96, w * 1.02, 0], [0.3, h * 0.72, w * 0.86, -0.005], [0.4, h * 0.36, w * 0.5, -0.01], [0.44, 0.012, 0.012, -0.012]]);
	aleta(l ? [[0, 0.02, -0.38], [0, 0.2, -0.56], [0, 0.03, -0.45], [0, -0.03, -0.45], [0, -0.2, -0.56], [0, -0.02, -0.38]] : [[0, 0.03, -0.38], [0, 0.17, -0.55], [0, 0.04, -0.5], [0, -0.04, -0.5], [0, -0.17, -0.55], [0, -0.03, -0.38]]);
	aleta([[0, h * 0.9, 0.12], [0, h * 1.5, 0.02], [0, h * 1.35, -0.14], [0, h * 0.62, -0.2]]); aleta([[0, -h * 0.85, -0.02], [0, -h * 1.4, -0.12], [0, -h * 0.65, -0.2]]);
	for (const s of [-1, 1]) aleta([[s * w * 0.95, -0.03, 0.16], [s * (w + 0.075), -0.085, 0.02], [s * (w + 0.02), -0.005, 0.02]]);
	ojo(w * 0.72, 0.035, 0.3, l ? 0.034 : 0.046); return f;
}
/** El camión visto desde arriba: la cama mide w × h cuadros de 1 y queda centrada en el origen, con el piso en y = 0. La cabina va hacia −Z. */
export function camion(w: number, h: number): Forma {
	const f = new Forma(), W = w / 2, D = h / 2;
	f.tela(T.madera, 22, () => { for (let x = 0; x < w; x++) for (let z = 0; z < h; z++) f.cojin(x - W + 0.5, -0.05, z - D + 0.5, 0.95, 0.1, 0.95, (x + z) % 2 ? 0xe9b878 : 0xf3cc92, 0.03, 1); });
	f.caja(0, -0.22, 0, w + 0.3, 0.26, h + 0.3, 0x5a4a7a, 0.05);
	for (const s of [-1, 1]) { f.caja(s * (W + 0.14), 0.1, 0, 0.2, 0.5, h + 0.44, 0x26b9b0, 0.05); f.caja(s * (W + 0.14), 0.36, 0, 0.24, 0.06, h + 0.48, CR, 0.02); }
	f.caja(0, 0.1, -D - 0.14, w + 0.44, 0.5, 0.2, 0x26b9b0, 0.05); f.caja(0, 0.36, -D - 0.14, w + 0.48, 0.06, 0.24, CR, 0.02); f.caja(0, -0.28, D + 0.34, w + 0.2, 0.1, 0.5, 0x1b8c86, 0.03);
	const c = Math.min(w, 4.4), z = -D - 1.15; f.cojin(0, 0.12, z, c, 0.95, 1.6, 0x26b9b0, 0.24, 3); f.cojin(0, 0.62, z + 0.12, c - 0.5, 0.42, 1.1, CR, 0.18, 3); f.caja(0, 0.46, z - 0.55, c - 0.8, 0.3, 0.32, 0x8fdcf0, 0.06); f.caja(0, -0.16, z - 0.86, c - 0.1, 0.24, 0.16, 0xc9d3dc, 0.05);
	for (const s of [-1, 1]) { f.bola(s * (c / 2 - 0.45), 0.06, z - 0.8, 0.17, 0xfff1b8, 1, 0.6, 12); for (const q of [z, D - 0.7]) f.en(s * (q === z ? c / 2 : W + 0.2), -0.42, q, 0, 0, Math.PI / 2, () => { f.torno([[0, -0.16], [0.4, -0.16], [0.44, -0.1], [0.44, 0.1], [0.4, 0.16], [0, 0.16]], 0x2a2440, 18); f.torno([[0, s * -0.17], [0.2, s * -0.17]], 0xc9d3dc, 12, false); }); }
	return f;
}
/** La base de una pieza y, si no lleva mueble, sus cajas de cartón. Tinta 1: su color. */
export function bulto(celdas: [number, number][], conCajas: boolean): Forma {
	const f = new Forma(), W = Math.max(...celdas.map((c) => c[0])) + 1, D = Math.max(...celdas.map((c) => c[1])) + 1, hay = (x: number, z: number) => celdas.some((c) => c[0] === x && c[1] === z), une = (y: number, al: number, m: number, c: ReturnType<typeof P>, b: number) => { for (const [x, z] of celdas) { const X = x - W / 2 + 0.5, Z = z - D / 2 + 0.5, l = 1 - m * 2; f.caja(X, y + al / 2, Z, l, al, l, c, b); if (hay(x + 1, z)) f.caja(X + 0.5, y + al / 2, Z, m * 2 + b * 2.6, al - 0.0004, l, c, 0.001); if (hay(x, z + 1)) f.caja(X, y + al / 2, Z + 0.5, l, al - 0.0008, m * 2 + b * 2.6, c, 0.001); if (hay(x + 1, z) && hay(x, z + 1) && hay(x + 1, z + 1)) f.caja(X + 0.5, y + al / 2, Z + 0.5, m * 2 + b * 3, al - 0.0012, m * 2 + b * 3, c, 0.001); } };
	une(0, 0.11, 0.045, P(1), 0.03);
	if (conCajas) f.tela(T.liso, 32, () => { celdas.forEach(([x, z], k) => { const X = x - W / 2 + 0.5, Z = z - D / 2 + 0.5, al = 0.44 + ((k * 7 + x * 3) % 3) * 0.05, ho = (k + x + z) % 2; f.caja(X, 0.11 + al / 2, Z, 0.83, al, 0.83, 0xdba869, 0.025); f.tela(T.liso, 32, () => { f.caja(X, 0.115 + al, Z, ho ? 0.84 : 0.17, 0.012, ho ? 0.17 : 0.84, P(1), 0.003); if (k % 2 === 0) { for (const q of [-1, 1]) f.en(X + 0.22, 0.118 + al, Z - 0.24, 0, 0, 0, () => f.caja(q * 0.04, 0, 0, 0.022, 0.006, 0.13, 0x7a4a28, 0.001)); } }); }); });
	return f;
}
/** La pasarela de Fito: tarima larga, telón y focos. La punta da a +Z. */
export function pasarela(): Forma {
	const f = new Forma(), MO = 0x6a3fb0, CL = 0xfff6e6;
	f.tela(T.damero, 16, () => f.tabla(0, -0.03, -0.4, 9, 0.06, 9, 0x4b3a78));
	f.tela(T.listones, 32, () => f.caja(0, 0.17, -1.0, 1.7, 0.34, 6.4, 0xff7fa4, 0.03)); f.tela(T.tablon, 32, () => f.caja(0, 0.345, -1.0, 1.78, 0.04, 6.5, CL, 0.012));
	f.tela(T.estrellas, 24, () => f.tabla(0, 0.362, -1.0, 1.0, 0.012, 6.3, 0xffd9ec));
	f.luce(0.75, () => { for (const s of [-1, 1]) for (let k = 0; k < 14; k++) f.bola(s * 0.88, 0.27, -4.0 + k * 0.45, 0.05, k % 2 ? 0xffd98a : 0xfff6e6, 1, 1, 8); for (let k = 0; k < 4; k++) f.bola(-0.6 + k * 0.4, 0.27, 2.24, 0.05, k % 2 ? 0xffd98a : 0xfff6e6, 1, 1, 8); });
	// Telón de pliegues, abierto en el medio, con su cenefa.
	f.tela(T.tejido, 32, () => { for (const s of [-1, 1]) for (let k = 0; k < 13; k++) f.en(s * (0.78 + k * 0.29), 0, -3.75 - (k % 2) * 0.09, 0, 0, 0, () => f.torno([[0.2, 0], [0.19, 1.4], [0.17, 3.4]], k % 2 ? MO : 0x7a4bc4, 9, true, 1, 0.6)); for (let k = 0; k < 17; k++) f.en(-3.9 + k * 0.49, 2.72, -3.5, 0, 0, 0, () => f.bola(0, 0, 0, 0.29, k % 2 ? 0xef3f6b : 0xffb52e, 1.25, 0.2, 10)); f.tabla(0, 3.05, -3.6, 9, 0.5, 0.1, 0xef3f6b); });
	f.tabla(0, 1.4, -4.35, 9, 3.2, 0.1, 0x2c1b45); f.luce(0.55, () => { for (const [x, y, r] of [[0, 1.75, 0.09], [-0.32, 2.15, 0.06], [0.35, 2.2, 0.07], [-0.24, 1.3, 0.05], [0.28, 1.35, 0.05]]) for (let k = 0; k < 5; k++) { const g = (k / 5) * Math.PI * 2 + 0.31; f.palo([x, y, -4.28], [x + Math.cos(g) * r, y + Math.sin(g) * r, -4.28], r * 0.42, 0xffd98a, 5, 0.004); } });
	return f;
}
