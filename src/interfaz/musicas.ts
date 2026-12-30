// La música para escoger, como se lee en pantalla.
import { DISCOS, type Familia } from '../juego/discos';
import type { Musica } from '../nucleo/musica';
export interface Ficha { id: Musica; nombre: string; dice: string }
const deFamilia = (f: Familia): Ficha[] => DISCOS.filter((q) => q.familia === f).map((q) => ({ id: q.id as Musica, nombre: q.nombre, dice: q.dice }));
export const GRUPOS: { nombre: string; a: string; l: Ficha[] }[] = [
	{ nombre: '', a: '#ffbf3c', l: [{ id: 'auto', nombre: 'La del barrio', dice: 'Cambia sola con el lugar y la hora' }, { id: 'nada', nombre: 'Sin música', dice: 'Solo los sonidos del juego' }] },
	{ nombre: 'Muy emocionantes', a: '#ff6b57', l: deFamilia('emocion') },
	{ nombre: 'Jardín de flores', a: '#ff86ad', l: deFamilia('jardin') },
	{ nombre: 'De otros estilos', a: '#a57be8', l: deFamilia('otros') },
	{ nombre: 'Siempre la misma del barrio', a: '#35cfc4', l: [{ id: 'calle', nombre: 'Calle Marea', dice: 'La de salir a caminar' }, { id: 'casa', nombre: 'En casa', dice: 'Tranquila, de estar adentro' }, { id: 'centro', nombre: 'El centro', dice: 'Con ritmo, de ir de compras' }, { id: 'cerro', nombre: 'El cerro', dice: 'Suave, de mirar lejos' }, { id: 'playa', nombre: 'La playa', dice: 'Con maracas, de sol' }, { id: 'noche', nombre: 'De noche', dice: 'Lenta, con grillos' }, { id: 'fiesta', nombre: 'La fiesta', dice: 'La que suena cuando hay baile' }] }
];
const TODAS = new Map(GRUPOS.flatMap((g) => g.l).map((q) => [q.id, q]));
export const nombreDe = (id: Musica) => TODAS.get(id)!.nombre;
