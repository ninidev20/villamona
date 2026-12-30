// Las historias: cinco capítulos por vecino. Se abren con la amistad y cada uno termina en algo que hacer.
import type { Encargo, Pide } from './vecinos';
/** Puntos de amistad para cada capítulo. */
export const PIDE_CAP = [10, 25, 45, 70, 100];
export interface Capitulo extends Encargo { cap: number; titulo: string; /** Lo que cuenta antes de pedir: cada página con lo que tú contestas. */ antes: [string, string][]; /** Cómo se recuerda en el diario. */ queda: string }
/** Lo que pide cada capítulo. Lo que se cuenta está en `cuentos.ts`, que llega aparte: aquí quedan en blanco hasta entonces. */
const PIDEN: Record<string, Pide[]> = {
	abril: [
		{ t: 'color', f: 'amarillo', n: 2 },
		{ t: 've', l: 'calle', x: -9.1, z: 16.6, r: 2.6, de: [19, 5], que: 'Ve al muelle cuando sea de noche' },
		{ t: 'clase', c: 'pared', n: 6 },
		{ t: 'lleva', a: 'fito' },
		{ t: 'gana', o: 'pintura', n: 3 }
	],
	chelo: [
		{ t: 'gana', o: 'pesca', n: 1 },
		{ t: 'lleva', a: 'gael' },
		{ t: 've', l: 'calle', x: -9.1, z: 16.6, r: 2.6, de: [4, 7], que: 'Ve al muelle entre las 4 y las 7 de la mañana' },
		{ t: 'color', f: 'azul', n: 3 },
		{ t: 'gana', o: 'pesca', n: 3 }
	],
	nube: [
		{ t: 'gana', o: 'raspados', n: 2 },
		{ t: 'lleva', a: 'tono' },
		{ t: 'riega' },
		{ t: 'casaColor', f: 'rosado', n: 4 },
		{ t: 'gana', o: 'raspados', n: 3 }
	],
	maruja: [
		{ t: 'clase', c: 'sentarse', n: 5 },
		{ t: 'gana', o: 'mudanza', n: 2 },
		{ t: 've', l: 'calle', x: 5.5, z: 12.6, r: 3.4, de: [5, 10], que: 'Busca madera en la playa por la mañana' },
		{ t: 'lleva', a: 'ofelia' },
		{ t: 'casaColor', f: 'marron', n: 5 }
	],
	fito: [
		{ t: 'vestido' },
		{ t: 'color', f: 'morado', n: 2 },
		{ t: 'monta' },
		{ t: 'gana', o: 'estilo', n: 3 },
		{ t: 'clase', c: 'luces', n: 6 }
	],
	berta: [
		{ t: 'gana', o: 'cafe', n: 1 },
		{ t: 'lleva', a: 'maruja' },
		{ t: 've', l: 'centro', x: 3.2, z: 12.4, r: 3.8, de: [17, 20], que: 'Ve a la laguna del parque entre las 5 y las 8 de la tarde' },
		{ t: 'casaColor', f: 'rojo', n: 4 },
		{ t: 'gana', o: 'cafe', n: 3 }
	],
	gael: [
		{ t: 'gana', o: 'reparto', n: 1 },
		{ t: 'lleva', a: 'abril' },
		{ t: 've', l: 'calle', x: -9.1, z: 16.6, r: 2.6, que: 'Ve al muelle y para la oreja' },
		{ t: 'monta' },
		{ t: 'gana', o: 'reparto', n: 3 }
	],
	ofelia: [
		{ t: 'clase', c: 'plantas', n: 6 },
		{ t: 'lleva', a: 'chelo' },
		{ t: 'riega' },
		{ t: 'color', f: 'verde', n: 3 },
		{ t: 've', l: 'centro', x: 11.5, z: 13.2, r: 2.6, de: [19, 5], que: 'Ve al vivero cuando sea de noche' }
	],
	tono: [
		{ t: 'lleva', a: 'nube' },
		{ t: 'clase', c: 'sentarse', n: 6 },
		{ t: 've', l: 'centro', x: -2.6, z: 12.6, r: 3.2, de: [5, 9], que: 'Ve a la glorieta del parque entre las 5 y las 9 de la mañana' },
		{ t: 'diseno', d: 'frutas' },
		{ t: 'gana', o: 'cafe', n: 3 }
	],
	iris: [
		{ t: 'mascota' },
		{ t: 'lleva', a: 'fito' },
		{ t: 'gana', o: 'bano', n: 2 },
		{ t: 'clase', c: 'mascotas', n: 5 },
		{ t: 'mascota', viste: true }
	],
	simon: [
		{ t: 've', l: 'cerro', x: 5.2, z: -3.2, r: 1.8, de: [19, 4], que: 'Ve al mirador de noche' },
		{ t: 'lleva', a: 'chelo' },
		{ t: 'color', f: 'verde', n: 2 },
		{ t: 'casaColor', f: 'verde', n: 6 },
		{ t: 've', l: 'cerro', x: 5.2, z: -3.2, r: 1.8, de: [19, 4], que: 'Ve al mirador de noche' }
	],
	coral: [
		{ t: 'lleva', a: 'berta' },
		{ t: 'islita' },
		{ t: 'lleva', a: 'tono' },
		{ t: 'clase', c: 'luces', n: 5 },
		{ t: 'gana', o: 'reparto', n: 2 }
	]
};
export const HISTORIAS: Capitulo[] = Object.entries(PIDEN).flatMap(([de, l]) => l.map((pide, k): Capitulo => ({ id: `h-${de}-${k + 1}`, de, tipo: 'historia', cap: k + 1, titulo: '', antes: [], pide, dice: '', gracias: '', queda: '', paga: 60 + k * 25 })));
export const CAPITULO = new Map(HISTORIAS.map((c) => [c.id, c]));
export const capitulosDe = (de: string) => HISTORIAS.filter((c) => c.de === de);
/** El capítulo que toca con alguien, si ya hay confianza y ya llegó lo que cuenta. */
export function capituloDe(de: string, vistos: string[], puntos: number): Capitulo | null { const c = capitulosDe(de).find((q) => !vistos.includes(q.id)); return c && c.titulo && puntos >= PIDE_CAP[c.cap - 1] ? c : null; }
