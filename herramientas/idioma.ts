// Pasa el juego ya armado a otro idioma: cambia cada texto que se lee por el del diccionario, sin tocar el código fuente
// ni meter nada en la primera carga. Lo que falte por traducir se devuelve, y el armado no sigue.
interface Nodo { type: string; start: number; end: number; [k: string]: unknown }
export type Diccionario = Record<string, string>;
/** Los atributos que alguien lee u oye. */
const ATR = /\b(aria-label|placeholder|title|alt)="([^"]*)"/g;
/** ¿Parece un texto para leer, y no un nombre interno? */
/** Lo que tiene letras pero no se lee: clases, medidas, teclas y código para la tarjeta de video. */
const TECNICO = /svelte-\w+$|^#version|^uniform |^\(\w[\w-]*: ?\w+\)$|px[ ,)]|^(Key|Digit|Arrow|Shift|Num)\w*$|^(Escape|Enter|Space|Delete|Backspace|Module|NaN|IntersectionObserver)$|^(use strict|legacy props|form reset|propagation stopped at|is custom element|is html)$|^(boton|senal|orden|hilo|puesto|panel|cuadro)( (chico|icono|va|mar|cuadro|\{\}))+$/;
export const seLee = (s: string) => !TECNICO.test(s) && /[a-záéíóúñ]/i.test(s) && (/[áéíóúñ¡¿]/i.test(s) || /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(s) || /[a-záéíóúñ,.:}]{2,} [a-záéíóúñ{]/i.test(s) || /^ [a-záéíóúñ]+/.test(s) || /[,·}] [a-záéíóúñ]{3,}/i.test(s));
export function traducir(codigo: string, ast: unknown, dic: Diccionario, igual: Set<string>, faltan: Set<string>): string {
	const busca = (s: string): string | undefined => { const v = Object.hasOwn(dic, s) ? dic[s] : undefined; if (v === undefined && seLee(s) && !igual.has(s)) faltan.add(s); return v; };
	/** Un pedazo de página: solo se tocan los textos entre etiquetas y los atributos que se leen. */
	const html = (s: string) => s.replace(/(<[^>]*>)|([^<]+)/g, (_, et: string | undefined, t: string) => {
		if (et) return et.replace(ATR, (todo, a: string, v: string) => { const e = v && busca(v); return e ? `${a}="${e.replaceAll('"', '&quot;')}"` : todo; });
		const m = t.match(/^(\s*)([\s\S]*?)(\s*)$/)!, e = m[2] && busca(m[2]); return e ? m[1] + e + m[3] : t;
	});
	const deTexto = (s: string) => (/^\s*<[a-z!]|<\/[a-z]+>/.test(s) ? html(s) : /^\s+\S|\S\s+$/.test(s) && !Object.hasOwn(dic, s) ? conAire(s) : busca(s) ?? s);
	/** Los espacios de los lados no cuentan para buscarlo. */
	const conAire = (s: string) => { const m = s.match(/^(\s*)([\s\S]*?)(\s*)$/)!, e = busca(m[2]); return e === undefined ? s : m[1] + e + m[3]; };
	const cruda = (s: string) => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
	const hijos = (n: Nodo, salida: Nodo[]) => { for (const k in n) { const v = n[k]; if (k === 'type' || !v || typeof v !== 'object') continue; if (k === 'key' && !n.computed && (n.type === 'Property' || n.type === 'PropertyDefinition' || n.type === 'MethodDefinition')) continue; for (const q of Array.isArray(v) ? v : [v]) if (q && typeof q === 'object' && typeof (q as Nodo).type === 'string') salida.push(q as Nodo); } return salida; };
	const pon = (n: Nodo): string => {
		if (n.type === 'Literal') { if (typeof n.value !== 'string') return codigo.slice(n.start, n.end); const e = deTexto(n.value); return e === n.value ? codigo.slice(n.start, n.end) : JSON.stringify(e); }
		if (n.type === 'TemplateLiteral') {
			const q = (n.quasis as { value: { cooked: string } }[]).map((t) => t.value.cooked), x = (n.expressions as Nodo[]).map(pon), k = q.join('{}');
			if (x.length) { const e = q.some((t) => /<[a-z]/.test(t)) ? undefined : busca(k); if (e !== undefined) return `\`${e.split(/(\{\d\})/).map((t) => (/^\{\d\}$/.test(t) ? `\${${x[+t[1]]}}` : cruda(t))).join('')}\``; return `\`${q.map((t, i) => cruda(t) + (i < x.length ? `\${${x[i]}}` : '')).join('')}\``; }
			return `\`${cruda(deTexto(q[0]))}\``;
		}
		let s = '', en = n.start; for (const h of hijos(n, []).sort((a, b) => a.start - b.start)) { if (h.start < en) continue; s += codigo.slice(en, h.start) + pon(h); en = h.end; } return s + codigo.slice(en, n.end);
	};
	const r = ast as Nodo; return codigo.slice(0, r.start) + pon(r) + codigo.slice(r.end);
}
