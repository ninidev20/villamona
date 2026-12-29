// Los trabajos con todo lo suyo: escenas, reglas y botones. En la web llegan aparte, cuando ya se está jugando.
import Turno from '../../interfaz/oficios/Turno.svelte';
import type { Oficio } from '../../nucleo/oficios/comun';
import type { Juego } from '../juego.svelte';
import type { Base } from './base.svelte';
import { Bano } from './bano.svelte';
import { Cafe } from './cafe.svelte';
import { Estilo } from './estilo.svelte';
import { Mudanza } from './mudanza.svelte';
import { Pesca } from './pesca.svelte';
import { Pintura } from './pintura.svelte';
import { Raspados } from './raspados.svelte';
import { Reparto } from './reparto.svelte';
export function contratar(j: Juego, o: Oficio, n: number): Base { switch (o) { case 'pesca': return new Pesca(j, n); case 'mudanza': return new Mudanza(j, n); case 'estilo': return new Estilo(j, n); case 'pintura': return new Pintura(j, n); case 'bano': return new Bano(j, n); case 'cafe': return new Cafe(j, n); case 'reparto': return new Reparto(j, n); default: return new Raspados(j, n); } }
export { Turno };
