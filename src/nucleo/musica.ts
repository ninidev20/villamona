// Qué música se puede escoger. Aquí solo van los nombres cortos, que se guardan con la partida; las canciones llegan aparte.
export const DISCOS_ID = ['vela', 'cometas', 'final', 'vals', 'mariposas', 'rocio', 'cumbia', 'cafe', 'cajita'] as const;
export const PIEZAS_ID = ['calle', 'casa', 'centro', 'cerro', 'playa', 'noche', 'fiesta'] as const;
/** `auto` sigue al barrio y a la hora; `nada` calla la música y deja los demás sonidos. */
export type Musica = 'auto' | 'nada' | (typeof DISCOS_ID)[number] | (typeof PIEZAS_ID)[number];
const TODAS = new Set<string>(['auto', 'nada', ...DISCOS_ID, ...PIEZAS_ID]);
export const leerMusica = (q: unknown): Musica => (typeof q === 'string' && TODAS.has(q) ? (q as Musica) : 'auto');
/** La demo trae las del barrio y una de cada familia; las demás se pueden oír. */
const EN_DEMO = new Set<string>(['auto', 'nada', ...PIEZAS_ID, 'vela', 'vals', 'cafe']);
export const musicaEnDemo = (q: Musica) => EN_DEMO.has(q);
