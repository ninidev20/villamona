// Quién está en el grupo. Es la única pieza que lo decide: hoy se entra con un enlace o un código; cuando la web tenga
// su lista de amigos, se cambia aquí y el pueblito sigue igual. El juego solo pide unas llaves o lee una invitación.
import { codigoDe } from '../nucleo/linea';
import { codigoNuevo } from '../nucleo/partida';
/** El código lo ven todos; la clave solo la tiene quien abrió, y es lo que le deja sacar gente. */
export interface Llaves { codigo: string; clave: string }
/** Un grupo nuevo, abierto por mí. */
export async function abrirGrupo(): Promise<Llaves> { const clave = codigoNuevo(24); try { return { codigo: await codigoDe(clave), clave }; } catch { return { codigo: codigoNuevo(), clave: '' }; } }
/** A qué grupo lleva lo que alguien pegó: el código solo o el enlace entero. */
export function leerInvitacion(t: string): string | null { const c = t.trim().toLowerCase().replace(/^.*casa-/, ''); return /^[a-z0-9]{8}$/.test(c) ? c : null; }
export const enlaceDe = (codigo: string) => `${location.origin}${location.pathname.replace(/\/en\/$/, '/')}#casa-${codigo}`;
