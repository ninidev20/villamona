// Mudanza: un camión de cuadros y cosas que lo llenan justo. Siempre tiene solución, porque nace de partir el camión lleno.
import { barajar, uno } from './comun';
export type Celda = [number, number];
export interface Pieza { n: number; celdas: Celda[]; /** Cuartos de vuelta. */ g: number; /** Esquina en el camión, o null si está afuera. */ en: Celda | null; mueble: string | null }
export const CAMION = [[4, 4], [5, 4], [5, 5], [6, 5], [6, 6]] as const;
export const TIEMPO = [150, 160, 180, 200, 230], CAMIONES = 3;
export const normal = (c: Celda[]): Celda[] => { const x = Math.min(...c.map((q) => q[0])), y = Math.min(...c.map((q) => q[1])); return c.map(([a, b]) => [a - x, b - y] as Celda).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
export const caja = (c: Celda[]): [number, number] => [Math.max(...c.map((q) => q[0])) + 1, Math.max(...c.map((q) => q[1])) + 1];
/** Las celdas ya giradas, a favor del reloj. */
export function girada(c: Celda[], g: number): Celda[] { let q = normal(c); for (let k = 0; k < ((g % 4) + 4) % 4; k++) { const h = caja(q)[1]; q = normal(q.map(([x, y]) => [h - 1 - y, x] as Celda)); } return q; }
export const ocupa = (p: Pieza): Celda[] => (p.en ? girada(p.celdas, p.g).map(([x, y]) => [x + p.en![0], y + p.en![1]] as Celda) : []);
export function cabeAhi(l: Pieza[], p: Pieza, en: Celda, w: number, h: number, g = p.g): boolean {
	const lleno = new Set(l.filter((q) => q.n !== p.n).flatMap(ocupa).map(([x, y]) => x + y * 32));
	return girada(p.celdas, g).every(([x, y]) => { const a = x + en[0], b = y + en[1]; return a >= 0 && b >= 0 && a < w && b < h && !lleno.has(a + b * 32); });
}
export const lleno = (l: Pieza[]) => l.every((p) => p.en);
const FIGURA: Record<string, string[]> = { '1x1': ['banqueta', 'osito', 'torta', 'cactus', 'puff'], '2x1': ['sofa', 'comoda', 'fregador', 'escritorio', 'mesita'], '3x1': ['sofa', 'fregador', 'escritorio', 'comoda'], '4x1': ['mostrador'], '5x1': ['mostrador'], '2x2': ['sillon', 'redonda', 'puff', 'pecera', 'estufa'], '3x2': ['comedor'] };
/** Los muebles con ese tamaño, según qué hay en el juego. */
export const quePuede = (c: Celda[], hay: (id: string) => boolean): { ids: string[]; g: number } => { const [w, h] = caja(c); if (w * h !== c.length) return { ids: [], g: 0 }; const a = Math.max(w, h), b = Math.min(w, h); return { ids: (FIGURA[`${a}x${b}`] ?? []).filter(hay), g: w >= h ? 0 : 1 }; };
/** Parte el camión en trozos de 2 a 5 cuadros. */
export function cargar(nivel: number, r: () => number, hay: (id: string) => boolean = () => true): { w: number; h: number; piezas: Pieza[]; solucion: { en: Celda; celdas: Celda[] }[] } {
	const [w, h] = CAMION[nivel - 1], chico = nivel < 3 ? 3 : 4, grande = nivel < 2 ? 4 : 5;
	for (let intento = 0; ; intento++) {
		const de = new Int8Array(w * h).fill(-1), partes: Celda[][] = []; let mal = false;
		const vecinas = (x: number, y: number) => ([[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]] as Celda[]).filter(([a, b]) => a >= 0 && b >= 0 && a < w && b < h && de[a + b * w] < 0);
		while (!mal) {
			// Empieza por el rincón más encerrado: así no quedan huecos sueltos.
			const libres = [...de.keys()].filter((k) => de[k] < 0); if (!libres.length) break;
			const k0 = libres.map((k) => ({ k, v: vecinas(k % w, Math.floor(k / w)).length + r() * 0.5 })).sort((a, b) => a.v - b.v)[0].k, n = partes.length, meta = chico + Math.floor(r() * (grande - chico + 1)), t: Celda[] = [[k0 % w, Math.floor(k0 / w)]]; de[k0] = n;
			while (t.length < meta) { const o = [...new Map(t.flatMap(([x, y]) => vecinas(x, y)).map((q) => [q[0] + q[1] * w, q])).values()]; if (!o.length) break; const q = o.map((c) => ({ c, v: vecinas(...c).length + r() * 1.6 })).sort((a, b) => a.v - b.v)[0].c; de[q[0] + q[1] * w] = n; t.push(q); }
			partes.push(t); if (t.length < 2 && (nivel < 2 || partes.filter((p) => p.length < 2).length > 1)) mal = true;
		}
		if (mal && intento < 400) continue;
		if (partes.length > (nivel > 3 ? 9 : 7) && intento < 400) continue;
		const usados = new Set<string>(), piezas = barajar(partes, r).map((c, n): Pieza => { const q = normal(c), { ids, g } = quePuede(q, hay), o = ids.filter((i) => !usados.has(i)), mueble = o.length ? uno(o, r) : null; if (mueble) usados.add(mueble); return { n, celdas: girada(q, g), g: Math.floor(r() * 4), en: null, mueble }; });
		return { w, h, piezas, solucion: partes.map((c) => ({ en: [Math.min(...c.map((q) => q[0])), Math.min(...c.map((q) => q[1]))], celdas: normal(c) })) };
	}
}
/** Camiones llenos, algo por lo que quedó a medias, y un premio por terminar con tiempo. */
export const valeMudanza = (listos: number, medio: number, sobra: number) => Math.min(1, listos * 0.27 + (listos < CAMIONES ? medio * 0.13 : 0) + (listos >= CAMIONES ? Math.min(0.19, sobra * 0.5) : 0));
