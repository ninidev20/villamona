// ¿Este navegador tiene el juego completo? Es la única pieza que lo decide. En ninidev20.dev se juega la demo; quien
// abre su enlace de prueba (`#llave-…`) se queda con el completo en ese navegador, con la misma partida de siempre.
// En el código solo está la huella de la llave, y de una huella no se saca la llave. Cambiarla cierra los enlaces viejos.
// La compra se conectará aquí. El candado es de cortesía: el código es libre y corre en el aparato de cada quien.
export const ES_DEMO = import.meta.env?.VITE_DEMO === '1';
const HUELLA = 'd32681dc07df452da91dbb257513de2da8e45f571c2e0ae3029c41c3d7b5327f', GUARDA = 'nini.casas.llave';
/** Los caracteres de una llave que vino en el enlace, si vino. */
export const llaveDe = (hash: string) => hash.match(/^#llave-([a-z0-9]{20,40})$/)?.[1] ?? '';
export const huellaDeLlave = async (k: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(k)))].map((b) => b.toString(16).padStart(2, '0')).join('');
/** `recien` avisa que se acaba de abrir con un enlace; `mala`, que el enlace no sirve. */
export async function revisarLlave(): Promise<{ si: boolean; recien: boolean; mala: boolean }> {
	if (!ES_DEMO) return { si: true, recien: false, mala: false };
	if (/^(localhost|127\.)/.test(location.hostname) && new URLSearchParams(location.search).has('completa')) return { si: true, recien: false, mala: false };
	const nueva = llaveDe(location.hash); let k = nueva; try { k ||= localStorage.getItem(GUARDA) ?? ''; } catch { /* sin permiso para guardar */ }
	// La llave se quita de la barra de direcciones, para que no se comparta sin querer.
	if (nueva) history.replaceState(null, '', location.pathname + location.search);
	if (!k) return { si: false, recien: false, mala: false }; let si = false; try { si = (await huellaDeLlave(k)) === HUELLA; } catch { /* navegador sin cifrado */ }
	if (si && nueva) try { localStorage.setItem(GUARDA, k); } catch { /* vale por esta vez */ }
	return { si, recien: si && !!nueva, mala: !si && !!nueva };
}
