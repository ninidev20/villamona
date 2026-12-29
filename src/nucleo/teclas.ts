// Las teclas que se pueden cambiar. El juego siempre habla con los códigos de fábrica; aquí se traduce la que se tocó.
export const TECLAS = [['KeyW', 'Adelante'], ['KeyS', 'Atrás'], ['KeyA', 'Izquierda'], ['KeyD', 'Derecha'], ['KeyE', 'Usar lo que tengas al lado'], ['KeyC', 'Decorar'], ['KeyV', 'Vestirte'], ['KeyM', 'Mapa'], ['KeyT', 'Diario'], ['KeyF', 'Tomar una foto'], ['KeyH', 'Saludar'], ['KeyB', 'Bailar'], ['KeyG', 'Mascotas'], ['KeyR', 'Ruedas']] as const;
export type Cambios = Record<string, string>;
const DE_FABRICA = new Set<string>(TECLAS.map((t) => t[0]));
/** Solo letras, números y signos: Escape, Enter, espacio y las flechas siempre hacen lo mismo. */
export const sirveTecla = (c: string) => /^(Key[A-Z]|Digit\d|Numpad\w+|Semicolon|Comma|Period|Slash|Backslash|Quote|Bracket(Left|Right)|Minus|Equal|Backquote|IntlBackslash|Tab|CapsLock)$/.test(c);
export const teclaDe = (accion: string, q: Cambios) => q[accion] ?? accion;
/** De la tecla tocada a la acción de fábrica, o vacío si esa tecla ya no hace nada. */
export function accionDe(c: string, q: Cambios): string { for (const a in q) if (q[a] === c) return a; return q[c] ? '' : c; }
/** Le da otra tecla a una acción. Si era de otra, se cambian de sitio: nunca queda una acción sin tecla. */
export function cambiarTecla(q: Cambios, accion: string, c: string): Cambios {
	if (!DE_FABRICA.has(accion) || !sirveTecla(c)) return q; const n = { ...q }, vieja = teclaDe(accion, q), otra = accionDe(c, q); if (otra === accion) return q;
	if (DE_FABRICA.has(otra)) n[otra] = vieja; n[accion] = c; for (const a in n) if (n[a] === a) delete n[a]; return n;
}
export function leerTeclas(q: unknown): Cambios { let n: Cambios = {}; if (q && typeof q === 'object') for (const [a, c] of Object.entries(q)) if (typeof c === 'string' && DE_FABRICA.has(a) && sirveTecla(c)) n[a] = c; const usadas = TECLAS.map((t) => teclaDe(t[0], n)); if (new Set(usadas).size !== usadas.length) n = {}; return n; }
const SIGNOS: Record<string, string> = { Semicolon: 'Ñ', Comma: ',', Period: '.', Slash: '/', Backslash: '\\', Quote: "'", BracketLeft: '[', BracketRight: ']', Minus: '-', Equal: '=', Backquote: '`', IntlBackslash: '<', CapsLock: 'Mayús' };
export const nombreTecla = (c: string) => SIGNOS[c] ?? c.replace(/^(Key|Digit)/, '').replace(/^Numpad/, 'Num ');
