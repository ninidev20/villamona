// La cámara: qué poses, caras, filtros y marcos hay, y cómo una imagen del juego se vuelve foto.
import type { Gesto } from '../motor/animar';
import { FOTO } from '../motor/pintor';

export const POSES_FOTO: { id: Gesto; n: string }[] = [{ id: '', n: 'Normal' }, { id: 'cintura', n: 'Con estilo' }, { id: 'paz', n: 'Paz' }, { id: 'brazos', n: '¡Eso!' }, { id: 'corazon', n: 'Corazón' }, { id: 'penosa', n: 'Con pena' }, { id: 'heroe', n: 'Valiente' }, { id: 'piso', n: 'En el piso' }, { id: 'baila', n: 'Bailando' }];
export const CARAS_FOTO = ['Tranquila', 'Ojos cerrados', 'Feliz', 'Sorpresa'];
export type Filtro = 'nada' | 'tarde' | 'mar' | 'dulce' | 'viejo' | 'gris';
type M = [number, number, number, number][];
/** Cada filtro es una matriz de color: rojo, verde, azul y cuánto se suma. */
export const FILTROS: { id: Filtro; n: string; m: M }[] = [
	{ id: 'nada', n: 'Ninguno', m: [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]] },
	{ id: 'tarde', n: 'Tarde', m: [[1.12, 0.06, 0, 8], [0.04, 0.98, 0, 4], [0, 0.04, 0.78, 0]] },
	{ id: 'mar', n: 'Mar', m: [[0.84, 0.04, 0, 0], [0, 1.0, 0.05, 6], [0, 0.08, 1.06, 12]] },
	{ id: 'dulce', n: 'Dulce', m: [[0.86, 0.06, 0.06, 38], [0.05, 0.84, 0.05, 22], [0.05, 0.08, 0.86, 32]] },
	{ id: 'viejo', n: 'Antigua', m: [[0.45, 0.68, 0.17, 12], [0.36, 0.6, 0.15, 4], [0.26, 0.46, 0.12, 0]] },
	{ id: 'gris', n: 'Blanco y negro', m: [[0.32, 0.62, 0.12, 0], [0.32, 0.62, 0.12, 0], [0.32, 0.62, 0.12, 0]] }
];
/** Para que el visor se vea como va a salir, en CSS (0 a 1). */
export const matrizCss = (f: Filtro) => FILTROS.find((q) => q.id === f)!.m.map(([a, b, c, d]) => `${a} ${b} ${c} 0 ${d / 255}`).join(' ') + ' 0 0 0 1 0';
export const MARCOS: { id: string; n: string }[] = [{ id: 'fotoP', n: 'Instantánea' }, { id: 'fotoM', n: 'Madera' }, { id: 'fotoO', n: 'Dorado' }, { id: 'fotoC', n: 'Conchitas' }];
export const LADO_FOTO = 540;

export function filtrar(d: Uint8ClampedArray, f: Filtro) {
	const m = FILTROS.find((q) => q.id === f)!.m; if (f === 'nada') return;
	for (let i = 0; i < d.length; i += 4) { const [r, g, b] = [d[i], d[i + 1], d[i + 2]]; for (let k = 0; k < 3; k++) d[i + k] = m[k][0] * r + m[k][1] * g + m[k][2] * b + m[k][3]; }
}
const lienzo = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/** Revela: la grande para guardar en el aparato, con su cartoncito, y la chiquita que se cuelga. */
export function revelar(d: Uint8ClampedArray<ArrayBuffer>, f: Filtro, quien: string, lugar: string): { grande: string; chica: string } {
	for (let i = 3; i < d.length; i += 4) d[i] = 255;
	filtrar(d, f);
	const a = lienzo(LADO_FOTO, LADO_FOTO); a.getContext('2d')!.putImageData(new ImageData(d, LADO_FOTO, LADO_FOTO), 0, 0);
	const b = lienzo(FOTO, FOTO), x = b.getContext('2d')!; x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, FOTO, FOTO);
	const g = lienzo(LADO_FOTO + 60, LADO_FOTO + 140), y = g.getContext('2d')!; y.fillStyle = '#fffaf0'; y.fillRect(0, 0, g.width, g.height); y.drawImage(a, 30, 30);
	y.fillStyle = '#33214f'; y.font = '54px Jersey, monospace'; y.textBaseline = 'middle'; y.fillText(quien, 32, LADO_FOTO + 84, 330); y.font = '34px Jersey, monospace'; y.textAlign = 'right'; y.fillStyle = '#c93a34'; y.fillText(lugar, g.width - 32, LADO_FOTO + 86, 220);
	return { grande: g.toDataURL('image/png'), chica: b.toDataURL('image/jpeg', 0.8) };
}
/** Lee una foto guardada y devuelve sus píxeles. */
export function leerFoto(u: string): Promise<Uint8ClampedArray | null> {
	return new Promise((listo) => { const i = new Image(); i.onload = () => { const c = lienzo(FOTO, FOTO), x = c.getContext('2d', { willReadFrequently: true })!; x.drawImage(i, 0, 0, FOTO, FOTO); try { listo(x.getImageData(0, 0, FOTO, FOTO).data); } catch { listo(null); } }; i.onerror = () => listo(null); i.src = u; });
}
interface Bajadas { save(q: { filename: string; data: Blob }): Promise<unknown> }
/** Ofrece la foto al aparato. En la página privada lo hace Claude; en la web, el navegador. */
export async function bajar(u: string, nombre: string): Promise<boolean> {
	const b = await (await fetch(u)).blob(), cl = (window as unknown as { claude?: { use(n: string): Promise<unknown> } }).claude;
	if (cl?.use) { try { const d = (await Promise.race([cl.use('downloads'), new Promise((r) => setTimeout(() => r(null), 8000))])) as Bajadas | null; if (!d) return false; await d.save({ filename: nombre, data: b }); return true; } catch { return false; } }
	const l = document.createElement('a'); l.href = URL.createObjectURL(b); l.download = nombre; document.body.append(l); l.click(); l.remove(); setTimeout(() => URL.revokeObjectURL(l.href), 20000); return true;
}
