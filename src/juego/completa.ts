// ¿Esta persona tiene el juego completo? Es la única pieza que lo decide. En ninidev20.dev se juega la demo; quien entró
// a su cuenta y tiene Villamona entre sus juegos, por invitación o cuando se venda, juega el completo con la misma
// partida de siempre. Aquí no hay correos ni listas: eso lo sabe la cuenta. El candado es de cortesía: el código es
// libre y corre en el aparato de cada quien.
export const ES_DEMO = import.meta.env?.VITE_DEMO === '1';
const GUARDA = 'nini.casas.completa', YO = '/cuenta/api/yo';
/** Lo que contesta la cuenta: si lo tiene, si no, o que no se supo. */
export function loTiene(r: unknown): boolean | null {
	if (!r || typeof r !== 'object' || !('cuenta' in r)) return null; const c = (r as { cuenta: { juegos?: unknown } | null }).cuenta; return !!c && Array.isArray(c.juegos) && c.juegos.includes('villamona');
}
/** Para abrir al instante no se espera a la cuenta: vale lo que dijo la última vez. */
export function deEntrada(): boolean {
	if (!ES_DEMO) return true; if (typeof location === 'undefined') return false;
	if (/^(localhost|127\.)/.test(location.hostname) && new URLSearchParams(location.search).has('completa')) return true;
	try { return localStorage.getItem(GUARDA) === '1'; } catch { return false; }
}
/** Le pregunta a la cuenta, sin apuro. Sin conexión se queda lo que ya se sabía. */
export async function revisarCuenta(): Promise<{ si: boolean; recien: boolean }> {
	const antes = deEntrada(); if (!ES_DEMO) return { si: true, recien: false }; let q: boolean | null = null;
	try { const r = await fetch(YO, { signal: AbortSignal.timeout(8000) }); if (r.ok) q = loTiene(await r.json()); } catch { /* sin conexión, o aquí no hay cuentas */ }
	if (q === null) return { si: antes, recien: false };
	try { if (q) localStorage.setItem(GUARDA, '1'); else localStorage.removeItem(GUARDA); } catch { /* vale por esta vez */ }
	// Si dejó de tenerlo, esta partida se termina completa y la próxima abre como demo.
	return { si: q || antes, recien: q && !antes };
}
