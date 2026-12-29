// Lo que se puede decir en línea. Entre desconocidos nunca viaja texto escrito: solo números que apuntan a estas listas.
import { cuentaMascota, oyeMascota } from './mascotas';
import { INGLES } from '../idioma';
import { leerAspecto } from './ropa';
export const FRASES = ['¡Hola!', '¡Qué lindo!', 'Ven a ver esto', '¡Me encanta!', 'Jajaja', '¿Lo muevo?', '¡Gracias!', 'Ya vuelvo', '¿Bailamos?', '¡Chao!'];
export const GESTOS_EN_LINEA = ['', 'saluda', 'baila', 'feliz', 'corazon', 'risa', 'sentado', 'acostado', 'modela', 'riega', 'cintura', 'paz', 'brazos', 'penosa', 'heroe', 'piso'];
/** El apodo con el que te ven los desconocidos: nunca tu nombre. */
const QUIEN = ['Mango', 'Coco', 'Tucán', 'Cangrejo', 'Guayaba', 'Colibrí', 'Maracuyá', 'Delfín', 'Raspado', 'Caracol', 'Pelícano', 'Tamarindo', 'Tortuga', 'Erizo', 'Marañón', 'Perezoso', 'Faro', 'Tambor', 'Palmera', 'Cometa'];
const COMO = ['Feliz', 'Veloz', 'Valiente', 'Brillante', 'Elegante', 'Genial', 'Alegre', 'Estelar', 'Puntual', 'Dulce', 'Azul', 'Audaz', 'Tropical', 'Sonriente', 'Amable', 'Radiante'];
export type Apodo = [quien: number, como: number];
// Todos los adjetivos valen igual con cualquier palabra, y ninguno dice si alguien es hombre o mujer.
export const apodoNuevo = (r = Math.random): Apodo => [Math.floor(r() * QUIEN.length), Math.floor(r() * COMO.length)];
export function leerApodo(q: unknown): Apodo { const [a, b] = Array.isArray(q) ? q : []; return [Number.isInteger(a) && a >= 0 && a < QUIEN.length ? a : 0, Number.isInteger(b) && b >= 0 && b < COMO.length ? b : 0]; }
/** Para quien no escribió su nombre: una palabra corta, distinta de la de los demás. */
export const nombreLibre = (r = Math.random) => QUIEN[Math.floor(r() * QUIEN.length)];
export const escribeApodo = (a: Apodo) => (INGLES ? `${COMO[a[1]]} ${QUIEN[a[0]]}` : `${QUIEN[a[0]]} ${COMO[a[1]]}`);
/** El primero libre a partir del que se pidió: en una plaza no hay dos con el mismo. */
export function apodoLibre(a: Apodo, usados: Apodo[]): Apodo { const T = QUIEN.length * COMO.length; for (let k = 0, n = a[1] * QUIEN.length + a[0]; k < T; k++, n = (n + 7) % T) { const q: Apodo = [n % QUIEN.length, Math.floor(n / QUIEN.length)]; if (!usados.some((u) => u[0] === q[0] && u[1] === q[1])) return q; } return a; }
export const TOPE_PLAZA = 10, TOPE_CASA = 8;
/** La plaza tiene un reloj para todos: así dos desconocidos ven la misma hora y el mismo clima. */
export const DIA_MS = 1200000;
export const horaDePlaza = (ms: number) => ({ dia: Math.floor(ms / DIA_MS), hora: ((ms % DIA_MS) / DIA_MS) * 24 });
/** El código de una casa sale de una clave que solo tiene su dueño: con ella el servidor sabe quién manda ahí. */
export async function codigoDe(clave: string): Promise<string> { const h = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`villamona:${clave}`))); return [...h.slice(0, 8)].map((v) => 'abcdefghjkmnpqrstuvwxyz23456789'[v % 31]).join(''); }

const num = (v: unknown, a: number, b: number) => { const n = Number(v); return Number.isFinite(n) ? Math.round(Math.min(b, Math.max(a, n)) * 100) / 100 : 0; };
/** Lo único que una persona desconocida puede contar de sí misma. Todo lo demás se bota. */
export function limpiarEstado(q: unknown): Record<string, unknown> | null {
	if (!q || typeof q !== 'object') return null; const e = q as Record<string, unknown>, aqui = e.l === 'centro', r: Record<string, unknown> = { nn: leerApodo(e.nn), l: aqui ? 'centro' : 'fuera' };
	if (aqui) { const m = String(e.mo ?? '').match(/^(patines|bici|moto|carro)\|(\d{1,8})\|(\d{1,8})$/); Object.assign(r, { x: num(e.x, -20, 20), y: num(e.y, -2, 3), z: num(e.z, -20, 20), g: num(e.g, -50, 50), m: num(e.m, 0, 1), a: GESTOS_EN_LINEA.includes(String(e.a)) ? e.a : '', f: Number.isInteger(e.f) && (e.f as number) >= 0 && (e.f as number) < FRASES.length ? e.f : -1, fn: num(e.fn, 0, 1e6), mo: m ? m[0] : '' }); const pa = oyeMascota(e.pa); if (pa) r.pa = cuentaMascota(pa); }
	if (typeof e.ap === 'string' && e.ap.length < 2600) try { r.ap = JSON.stringify(leerAspecto(JSON.parse(e.ap))); } catch { /* se queda sin ropa nueva */ }
	return r;
}
