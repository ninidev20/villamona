// El baño del refugio: qué mascota llega, qué tan sucia, y cómo la quieren al salir.
import { ADORNOS, ESPECIES, nuevaMascota, type Mascota } from '../mascotas';
import { barajar, uno } from './comun';
export const TURNO_B = 85;
/** Por nivel: manchas de menos y de más, cada cuánto se sacude, cuántos adornos para escoger y meta. */
export const CURVA_B = [
	{ manchas: [3, 3], sacude: 9, elige: 3, meta: 7.4 }, { manchas: [3, 4], sacude: 7.5, elige: 3, meta: 6.8 }, { manchas: [4, 5], sacude: 6.5, elige: 4, meta: 5.8 },
	{ manchas: [4, 6], sacude: 5.5, elige: 4, meta: 5.1 }, { manchas: [5, 6], sacude: 4.6, elige: 5, meta: 4.5 }
] as const;
export const SITIOS_MANCHA = 7;
export interface Cliente { m: Mascota; /** En qué sitios del cuerpo tiene lodo. */ manchas: number[]; /** Cómo la quieren: el adorno que va. */ quiere: string; elige: string[] }
const PELOS = [0xe0a566, 0x8a5233, 0xfff6e6, 0xf2994a, 0x9a93a8, 0xc98a5a, 0xb8794a, 0x4b4360];
export function llega(nivel: number, r: () => number, antes = ''): Cliente {
	const c = CURVA_B[nivel - 1], e = uno(ESPECIES.filter((q) => q.id !== antes), r), m = nuevaMascota(0, e.id, uno(e.nombres, r)); if (e.id !== 'pato' && e.id !== 'tortuga' && r() < 0.6) m.a = uno(PELOS, r); if (e.pelajes.length > 1 && r() < 0.5) m.d = uno(e.pelajes, r);
	const n = c.manchas[0] + Math.floor(r() * (c.manchas[1] - c.manchas[0] + 1)), elige = barajar(ADORNOS, r).slice(0, c.elige).map((q) => q.id);
	return { m, manchas: barajar([...Array(SITIOS_MANCHA).keys()], r).slice(0, n), quiere: uno(elige, r), elige };
}
/** Lo que vale un baño: que salga como la querían, sin sustos y sin tardar una vida. */
export const valeBano = (bien: boolean, sustos: number, segundos: number, manchas: number) => Math.max(0.15, (bien ? 1 : 0.55) - sustos * 0.12) * (0.75 + 0.25 * Math.max(0, Math.min(1, 1.6 - segundos / (6 + manchas * 3.2))));
