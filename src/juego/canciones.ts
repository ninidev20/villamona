// Las canciones del juego, escritas a mano para él: cuatro acordes que dan dos vueltas y una melodía de ocho compases.
// Cada compás tiene ocho pasos. En los acordes la primera nota lleva el bajo; un cero en la melodía es silencio.
export interface Cancion { golpes: number; hamaca: number; acordes: number[][]; canta: number[]; /** Qué lleva el ritmo. */ ritmo: 'maraca' | 'nada' | 'grillos' | 'tambor'; suave: number; octava?: boolean }
export type Pieza = 'calle' | 'centro' | 'cerro' | 'playa' | 'casa' | 'noche' | 'fiesta';
const FA = [[53, 57, 60, 64], [50, 57, 60, 65], [55, 58, 62, 65], [48, 58, 64, 67]];
export const CANCIONES: Record<Pieza, Cancion> = {
	calle: { golpes: 92, hamaca: 0.12, acordes: FA, ritmo: 'maraca', suave: 1, octava: true, canta: [72, 0, 69, 67, 0, 69, 0, 65, 0, 67, 69, 0, 72, 0, 69, 0, 70, 0, 69, 67, 0, 65, 0, 62, 0, 64, 67, 0, 70, 69, 67, 0, 72, 0, 74, 72, 0, 69, 0, 67, 0, 69, 65, 0, 62, 0, 65, 0, 67, 0, 70, 69, 0, 67, 0, 65, 0, 65, 64, 0, 60, 0, 0, 0] },
	centro: { golpes: 104, hamaca: 0.2, acordes: [[48, 55, 59, 64], [57, 60, 64, 67], [50, 57, 60, 65], [55, 59, 62, 65]], ritmo: 'maraca', suave: 1, canta: [76, 0, 74, 72, 0, 67, 0, 72, 0, 76, 0, 72, 69, 0, 72, 0, 77, 0, 76, 74, 0, 69, 0, 74, 0, 71, 0, 74, 71, 0, 67, 0, 76, 0, 79, 0, 76, 74, 72, 0, 72, 0, 76, 0, 81, 0, 79, 76, 77, 0, 74, 0, 69, 0, 74, 77, 74, 0, 71, 0, 67, 0, 0, 0] },
	cerro: { golpes: 72, hamaca: 0, acordes: [[50, 57, 60, 65], [58, 62, 65, 69], [53, 57, 60, 64], [48, 55, 60, 64]], ritmo: 'nada', suave: 0.9, canta: [74, 0, 0, 0, 77, 0, 0, 0, 70, 0, 0, 0, 74, 0, 72, 0, 72, 0, 0, 0, 69, 0, 0, 67, 67, 0, 0, 0, 64, 0, 0, 0, 69, 0, 0, 74, 0, 0, 77, 0, 77, 0, 0, 0, 74, 0, 65, 0, 72, 0, 0, 76, 0, 0, 72, 0, 67, 0, 0, 0, 0, 0, 0, 0] },
	playa: { golpes: 112, hamaca: 0.08, acordes: [[55, 59, 62, 67], [48, 55, 60, 64], [55, 59, 62, 67], [50, 57, 62, 66]], ritmo: 'maraca', suave: 1, canta: [74, 0, 0, 71, 0, 0, 74, 0, 76, 0, 0, 72, 0, 0, 76, 0, 79, 0, 0, 74, 0, 71, 0, 74, 69, 0, 0, 74, 0, 0, 0, 0, 71, 0, 0, 74, 0, 0, 79, 0, 76, 0, 0, 79, 0, 0, 76, 0, 74, 0, 0, 71, 0, 74, 0, 71, 69, 0, 66, 0, 69, 0, 0, 0] },
	casa: { golpes: 76, hamaca: 0, acordes: FA, ritmo: 'nada', suave: 0.75, canta: [69, 0, 0, 0, 72, 0, 0, 0, 69, 0, 0, 0, 65, 0, 0, 0, 70, 0, 0, 0, 67, 0, 0, 0, 67, 0, 0, 0, 64, 0, 0, 0, 72, 0, 0, 0, 0, 0, 69, 0, 65, 0, 0, 0, 69, 0, 0, 0, 62, 0, 0, 0, 67, 0, 0, 0, 64, 0, 0, 0, 0, 0, 0, 0] },
	noche: { golpes: 66, hamaca: 0, acordes: [[57, 60, 64, 67], [53, 57, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67]], ritmo: 'grillos', suave: 0.7, canta: [76, 0, 0, 0, 0, 0, 72, 0, 69, 0, 0, 0, 0, 0, 0, 0, 67, 0, 0, 0, 72, 0, 0, 0, 71, 0, 0, 0, 0, 0, 0, 0, 72, 0, 0, 0, 76, 0, 0, 0, 77, 0, 0, 0, 0, 0, 72, 0, 76, 0, 0, 0, 0, 0, 67, 0, 67, 0, 0, 0, 0, 0, 0, 0] },
	fiesta: { golpes: 126, hamaca: 0.06, acordes: [[48, 55, 60, 64], [53, 57, 60, 65], [55, 59, 62, 65], [48, 55, 60, 64]], ritmo: 'tambor', suave: 1, canta: [72, 72, 0, 76, 0, 79, 0, 76, 77, 0, 81, 0, 77, 0, 72, 0, 74, 74, 0, 79, 0, 77, 0, 74, 76, 0, 72, 0, 67, 0, 0, 0, 79, 79, 0, 76, 0, 72, 0, 76, 77, 0, 81, 0, 84, 0, 81, 0, 83, 0, 79, 0, 74, 0, 77, 0, 76, 0, 0, 0, 72, 0, 0, 0] }
};
/** Qué suena: la fiesta manda, también adentro. Si no hay, la de la casa cuando estás bajo techo, y afuera la noche o el barrio. */
export function piezaDe(lugar: string, hora: number, fiesta: boolean, trabaja: boolean): Pieza {
	if (trabaja) return 'centro'; if (fiesta) return 'fiesta'; const fuera = lugar === 'calle' || lugar === 'centro' || lugar === 'cerro' || lugar === 'playa' || lugar === 'granja' || lugar === 'pueblito'; if (!fuera) return 'casa';
	return hora < 6 || hora > 19 ? 'noche' : lugar === 'pueblito' ? 'calle' : lugar === 'granja' ? 'cerro' : (lugar as Pieza);
}
