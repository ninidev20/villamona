// Qué trae la demo gratis y qué es del juego completo. Aquí se decide todo; lo demás solo pregunta.
// Lo que alguien ya ganó nunca se le quita: la demo solo cierra lo que falta por conseguir.
import type { Vivienda } from './casa';
import type { Capitulo } from './historias';
import type { Mueble } from './muebles';
import { ENCARGO, type Encargo } from './vecinos';
import { PEINADOS } from './ropa';
import type { Oficio } from './oficios/comun';
const PRENDAS_DEMO = new Set(['camiseta', 'marinera', 'blusa', 'sueter', 'capucha', 'camisa', 'chaqueta', 'overol', 'vestido', 'vestidoL', 'bata', 'corto', 'largo', 'doblado', 'ancho', 'falda', 'faldaL', 'tenis', 'chancletas', 'zapatillas', 'botas', 'lluvia', 'gorra', 'paja', 'boina', 'lazo', 'flores', 'orejas', 'audifonos', 'redondos', 'corazon', 'sol', 'mochila', 'alas', 'capa']);
const DE_MASCOTAS = new Set(['cojinM', 'platoM', 'bolaM']), ENCARGOS_DEMO = new Set(['azul', 'flores', 'rosado', 'sombrero', 'rayas', 'elegante', 'lentes', 'plantas', 'luces', 'sillas', 'verde', 'galeria', 'papel', 'riega', 'paquete', 'raspado', 'tela']);
export const DEMO = { vecinos: ['maruja', 'fito', 'abril', 'chelo', 'nube'], trabajos: ['raspados', 'pesca'] as Oficio[], nivel: 3, coleccion: 'mar', capitulos: 1, casa: 'mar' as Vivienda };
/** Una prenda, un peinado (`pelo:…`), un tinte (`modo:…`) o el estuche. */
export const ropaEnDemo = (id: string) => (id.startsWith('pelo:') ? !PEINADOS.find((q) => q.id === id.slice(5))?.precio : PRENDAS_DEMO.has(id));
export const muebleEnDemo = (m: Mueble) => (m.col ? m.col === DEMO.coleccion : !DE_MASCOTAS.has(m.id));
export const encargoEnDemo = (e: Encargo) => ENCARGOS_DEMO.has(e.id) || (e.tipo === 'historia' && DEMO.vecinos.includes(e.de) && (e as Capitulo).cap <= DEMO.capitulos);
/** Los encargos de un vecino que se pueden cumplir en la demo. */
export const encargosEnDemo = (de: string) => [...ENCARGO.values()].filter((e) => e.de === de && ENCARGOS_DEMO.has(e.id));
