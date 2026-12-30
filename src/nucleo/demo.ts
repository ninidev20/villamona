// Qué trae la demo gratis y qué es del juego completo. Aquí se decide todo; lo demás solo pregunta.
// Lo que alguien ya ganó nunca se le quita: la demo solo cierra lo que falta por conseguir.
import type { Vivienda } from './casa';
import type { Capitulo } from './historias';
import type { Mueble } from './muebles';
import { ENCARGO, type Encargo } from './vecinos';
import { PEINADOS } from './ropa';
import type { Oficio } from './oficios/comun';
const PRENDAS_DEMO = new Set(['camiseta', 'marinera', 'blusa', 'sueter', 'capucha', 'camisa', 'chaqueta', 'overol', 'vestido', 'vestidoL', 'bata', 'corto', 'largo', 'doblado', 'ancho', 'falda', 'faldaL', 'tenis', 'chancletas', 'zapatillas', 'botas', 'lluvia', 'gorra', 'paja', 'boina', 'lazo', 'flores', 'orejas', 'audifonos', 'redondos', 'corazon', 'sol', 'mochila', 'alas', 'capa',
	'corazonC', 'petoC', 'gatoS', 'peto', 'charol', 'girasolC', 'ganchitos', 'mochiG', 'canasta', 'algodonM', 'granjera', 'tirantesC', 'vaquitaB', 'florS', 'pollitoG', 'zanahoriaH', 'antifaz', 'mameluco', 'nubesZ', 'regaderaM', 'zanahoriaM', 'molinilloM']);
const DEL_COMPLETO = new Set(['cojinM', 'platoM', 'bolaM', 'banera', 'lavamanos', 'inodoro', 'toallero', 'microondas', 'licuadora', 'isla', 'litera', 'futon', 'divan', 'huevo', 'futbolito', 'compu', 'zapatera', 'arco', 'lava', 'neon', 'bambu', 'helecho', 'girasol', 'nubeA', 'corazonA', 'piano', 'arcade', 'chimenea',
	'esquinero', 'sofaC', 'camaNube', 'camaCora', 'picnic', 'cubos', 'castillo', 'lavadora', 'ducha', 'alacena', 'desayuno', 'pizza', 'medusa', 'globoL', 'orquidea', 'limonero', 'gatoA', 'ajedrezA', 'espejoSol', 'relojGato', 'repisaP', 'capiP', 'patoB', 'nieve', 'casitaM', 'camaraF', 'trampolin', 'fuente', 'estanque', 'perrera', 'torreG', 'sofaM', 'bufe', 'pelotas',
	'sillonP', 'ovejaPuf', 'gatitoS', 'caballito', 'camaC', 'camaConejo', 'mesaLunaC', 'comodaG', 'ponques', 'proyector', 'lluviaE', 'vacaA', 'osoA', 'lunaA', 'florCorona', 'atrapas', 'arcoP', 'nubeE', 'unicornio', 'cajaMusica', 'tipi', 'carreta', 'espantaP', 'pozoD', 'pajarera', 'veleta', 'castilloM', 'cascaron', 'tunelM', 'rascaC']), ENCARGOS_DEMO = new Set(['azul', 'flores', 'rosado', 'sombrero', 'rayas', 'elegante', 'lentes', 'plantas', 'luces', 'sillas', 'verde', 'galeria', 'papel', 'riega', 'paquete', 'raspado', 'tela']);
export const DEMO = { vecinos: ['maruja', 'fito', 'abril', 'chelo', 'nube'], trabajos: ['raspados', 'pesca'] as Oficio[], nivel: 3, coleccion: 'mar', capitulos: 1, casa: 'mar' as Vivienda };
/** Una prenda, un peinado (`pelo:…`), un tinte (`modo:…`) o el estuche. */
export const ropaEnDemo = (id: string) => (id.startsWith('pelo:') ? !PEINADOS.find((q) => q.id === id.slice(5))?.precio : PRENDAS_DEMO.has(id));
export const muebleEnDemo = (m: Mueble) => (m.col ? m.col === DEMO.coleccion : !DEL_COMPLETO.has(m.id));
export const encargoEnDemo = (e: Encargo) => ENCARGOS_DEMO.has(e.id) || (e.tipo === 'historia' && DEMO.vecinos.includes(e.de) && (e as Capitulo).cap <= DEMO.capitulos);
/** Los encargos de un vecino que se pueden cumplir en la demo. */
export const encargosEnDemo = (de: string) => [...ENCARGO.values()].filter((e) => e.de === de && ENCARGOS_DEMO.has(e.id));
