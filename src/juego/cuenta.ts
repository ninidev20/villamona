// La cuenta de ninidev20.dev: quién entró, qué juegos tiene y su partida guardada. Solo existe allá: en cualquier otro
// sitio contesta que no se sabe y el juego sigue igual, con la partida del aparato.
export interface Quien { /** Un código corto que distingue cuentas en este aparato, sin guardar el correo. */ de: string; nombre: string; juegos: string[] }
const huella = async (t: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].slice(0, 6).map((b) => b.toString(16).padStart(2, '0')).join('');
/** Lee lo que contesta la cuenta: `null` es que nadie entró, y `undefined` que no se supo. */
export async function leerQuien(r: unknown): Promise<Quien | null | undefined> {
	if (!r || typeof r !== 'object' || !('cuenta' in r)) return undefined; const c = (r as { cuenta: { correo?: unknown; nombre?: unknown; juegos?: unknown } | null }).cuenta; if (!c) return null; if (typeof c !== 'object') return undefined;
	return { de: await huella(`villamona:${typeof c.correo === 'string' ? c.correo.toLowerCase() : ''}`), nombre: typeof c.nombre === 'string' ? c.nombre.slice(0, 40) : '', juegos: Array.isArray(c.juegos) ? c.juegos.filter((j): j is string => typeof j === 'string') : [] };
}
let una: Promise<Quien | null | undefined> | undefined;
/** Se pregunta una sola vez por visita, y nadie espera la respuesta para jugar. */
export const quienSoy = () => (una ??= (async () => { if (!import.meta.env?.VITE_SALAS && !import.meta.env?.VITE_DEMO) return undefined; try { const r = await fetch('/cuenta/api/yo', { signal: AbortSignal.timeout(8000) }); return r.ok ? await leerQuien(await r.json()) : undefined; } catch { return undefined; } })());
/** Donde vive la partida de la cuenta. Cada vez que se guarda sube su versión: así se nota si otro aparato guardó en el medio. */
export interface Nube { lee(): Promise<{ datos: unknown; version: number } | null>; /** La versión nueva, 0 si otro aparato guardó antes, o `null` si no se pudo. */ guarda(datos: unknown, version: number): Promise<number | null> }
export const nube: Nube = {
	async lee() { try { const r = await fetch('/cuenta/api/partida?juego=villamona', { signal: AbortSignal.timeout(15000) }); if (!r.ok) return null; const q = (await r.json()) as { datos?: unknown; version?: unknown }; return typeof q.version === 'number' ? { datos: q.datos ?? null, version: q.version } : null; } catch { return null; } },
	async guarda(datos, version) { try { const r = await fetch('/cuenta/api/partida', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ juego: 'villamona', datos, version }), signal: AbortSignal.timeout(20000) }); if (r.status === 409) return 0; const q = r.ok ? ((await r.json()) as { version?: unknown }) : null; return typeof q?.version === 'number' ? q.version : null; } catch { return null; } }
};
