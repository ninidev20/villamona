// El nombre del juego vive aquí y en ningún otro lado: cambiarlo es cambiar esta línea.
export const NOMBRE = 'Villamona';
/** Llave del guardado. No cambia aunque cambie el nombre, para no perder partidas. */
export const LLAVE = 'nini.casas.partida';
declare const __VERSION__: string;
export const VERSION = typeof __VERSION__ === 'string' ? __VERSION__ : '';
