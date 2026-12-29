// En qué idioma está la página. Los textos se cambian al armar el juego (herramientas/idioma.ts); aquí solo está lo
// que depende del orden de las palabras o de la dirección.
export const INGLES = typeof document !== 'undefined' && document.documentElement.lang === 'en';
/** ¿Hay otra página en el otro idioma? En la de un solo archivo, no. */
export const HAY_IDIOMAS = !!import.meta.env.VITE_IDIOMAS;
export const LUGAR = INGLES ? 'en' : 'es-PA';
/** Pasa a la otra página sin perder la invitación que viniera en el enlace. */
const LLAVE = 'nini.casas.idioma';
export function otroIdioma() { try { localStorage.setItem(LLAVE, INGLES ? 'es' : 'en'); } catch { /* se escoge otra vez la próxima */ } location.assign((INGLES ? '../' : 'en/') + location.search + location.hash); }
