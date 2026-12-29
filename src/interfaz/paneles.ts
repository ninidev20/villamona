// Las ventanas que no hacen falta para empezar. En la web llegan aparte, apenas se ve la primera pantalla.
import Ajustes from './Ajustes.svelte';
import Amigos from './Amigos.svelte';
import Casas from './Casas.svelte';
import Completa from './Completa.svelte';
import Decorar from './Decorar.svelte';
import Diario from './Diario.svelte';
import DosPartidas from './DosPartidas.svelte';
import Edificio from './Edificio.svelte';
import Foto from './Foto.svelte';
import Garaje from './Garaje.svelte';
import Mapa from './Mapa.svelte';
import Mascotas from './Mascotas.svelte';
import Pasarela from './Pasarela.svelte';
import Tienda from './Tienda.svelte';
export { Completa, DosPartidas };
export const VENTANA = { ajustes: Ajustes, amigos: Amigos, casas: Casas, decorar: Decorar, diario: Diario, edificio: Edificio, foto: Foto, garaje: Garaje, mapa: Mapa, mascotas: Mascotas, muebleria: Tienda, pasarela: Pasarela };
export type Ventana = keyof typeof VENTANA;
