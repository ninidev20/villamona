// Teclado, ratón y dedos. Un dedo a la izquierda es la palanca; en lo demás, arrastrar gira la vista, tocar
// hace algo y pellizcar acerca. Con el ratón, arrastrar gira y un clic lleva o usa.
import type { Juego } from './juego.svelte';
const RADIO = 52, QUIETO = 9;
interface Dedo { que: 'palanca' | 'mira' | 'mueble' | 'trabajo'; x: number; y: number; x0: number; y0: number; movio: boolean; boton: number; t: number }
export function entradas(c: HTMLCanvasElement, j: Juego): () => void {
	const dedos = new Map<number, Dedo>(); let pellizco = 0, medio: [number, number] | null = null;
	const quita: (() => void)[] = [], en = (o: EventTarget, t: string, f: (e: never) => void, op: AddEventListenerOptions = { passive: false }) => { o.addEventListener(t, f as EventListener, op); quita.push(() => o.removeEventListener(t, f as EventListener, op)); };
	const anda = () => j.pantalla === 'jugando' && (j.panel === '' || j.panel === 'gestos');
	const pone = (id: number, x: number, y: number, boton: number, dedo: boolean) => {
		j.sonido.despertar(); j.tactil = dedo;
		if (j.trabajo) { if (dedos.size === 0 && boton === 0) { dedos.set(id, { que: 'trabajo', x, y, x0: x, y0: y, movio: false, boton, t: performance.now() }); if (j.turno?.fase === 'juego') j.trabajo.baja?.(x, y); } return; }
		if (dedo && anda() && (j.p.ajustes.zurdo ? x > j.ancho * 0.58 : x < j.ancho * 0.42) && y > j.alto * 0.42 && ![...dedos.values()].some((d) => d.que === 'palanca')) { dedos.set(id, { que: 'palanca', x, y, x0: x, y0: y, movio: false, boton, t: performance.now() }); return; }
		const mueble = boton === 0 && dedos.size === 0 && j.agarrar(x, y);
		dedos.set(id, { que: mueble ? 'mueble' : 'mira', x, y, x0: x, y0: y, movio: false, boton, t: performance.now() });
		if (dedos.size === 2 && ![...dedos.values()].some((d) => d.que !== 'mira')) { pellizco = separa(); medio = centro(); for (const d of dedos.values()) d.movio = true; }
	};
	const miras = () => [...dedos.values()].filter((d) => d.que === 'mira'), separa = () => { const [a, b] = miras(); return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0; }, centro = (): [number, number] => { const [a, b] = miras(); return [(a.x + b.x) / 2, (a.y + b.y) / 2]; };
	const mueve = (id: number, x: number, y: number) => {
		const d = dedos.get(id); if (!d) return; const dx = x - d.x, dy = y - d.y; d.x = x; d.y = y;
		if (!d.movio && Math.hypot(x - d.x0, y - d.y0) > QUIETO) d.movio = true;
		if (d.que === 'trabajo') { j.trabajo?.mueve?.(x, y); return; }
		if (d.que === 'palanca') {
			if (!d.movio) return; let a = x - d.x0, b = y - d.y0; const l = Math.hypot(a, b); if (l > RADIO) { d.x0 = x - (a * RADIO) / l; d.y0 = y - (b * RADIO) / l; a = x - d.x0; b = y - d.y0; }
			j.palanca = { x: d.x0, y: d.y0, dx: a, dy: b }; j.mover(a / RADIO, -b / RADIO); return;
		}
		if (d.que === 'mueble') { if (d.movio) j.arrastrarMueble(x, y); return; }
		if (miras().length >= 2) { const s = separa(), m = centro(); if (pellizco > 0 && s > 0) j.acercar(pellizco / s); if (medio) j.correrVista((m[0] - medio[0]) / 1, (m[1] - medio[1]) / 1); pellizco = s; medio = m; return; }
		if (d.movio) { if (d.boton === 1 || (d.boton === 0 && j.mayus)) j.correrVista(dx, dy); else j.orbitar(dx, dy); }
	};
	const suelta = (id: number, robado = false) => {
		const d = dedos.get(id); if (!d) return; dedos.delete(id);
		if (d.que === 'trabajo') { j.trabajo?.sube?.(d.x, d.y); return; }
		if (d.que === 'palanca') { j.palanca = null; j.mover(0, 0); if (!d.movio && !robado) j.tocar(d.x, d.y); return; }
		if (d.que === 'mueble') { j.soltarMueble(); if (!d.movio && !robado) j.tocar(d.x, d.y); return; }
		if (!d.movio && !robado && d.boton === 0) j.tocar(d.x, d.y);
		pellizco = 0; medio = null;
	};
	// El navegador no arrastra nada por su cuenta: si algo quedó escogido, se llevaba la imagen del juego y soltaba el mueble.
	en(window, 'dragstart', (e: DragEvent) => e.preventDefault(), { capture: true, passive: false });
	en(c, 'mousedown', (e: MouseEvent) => { e.preventDefault(); getSelection()?.removeAllRanges(); });
	const toques = 'ontouchstart' in window;
	// Cada toque queda reclamado: ni la página ni la app se quedan con el arrastre (lección de Pumzaka).
	const toque = (f: (id: number, x: number, y: number) => void) => (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); for (const q of e.changedTouches) f(q.identifier, q.clientX, q.clientY); };
	en(c, 'touchstart', toque((i, x, y) => pone(i, x, y, 0, true))); en(c, 'touchmove', toque(mueve)); en(c, 'touchend', toque((i) => suelta(i))); en(c, 'touchcancel', toque((i) => suelta(i, true)));
	en(c, 'pointerdown', (e: PointerEvent) => { if (e.pointerType === 'touch' && toques) return; try { c.setPointerCapture(e.pointerId); } catch { /* sigue igual */ } (document.activeElement as HTMLElement | null)?.blur?.(); pone(e.pointerId + 1000, e.clientX, e.clientY, e.button, e.pointerType === 'touch'); });
	en(c, 'pointermove', (e: PointerEvent) => { if (!(e.pointerType === 'touch' && toques)) mueve(e.pointerId + 1000, e.clientX, e.clientY); });
	en(c, 'pointerup', (e: PointerEvent) => { if (!(e.pointerType === 'touch' && toques)) suelta(e.pointerId + 1000); }); en(c, 'pointercancel', (e: PointerEvent) => suelta(e.pointerId + 1000, true));
	en(c, 'contextmenu', (e: Event) => e.preventDefault());
	en(c, 'wheel', (e: WheelEvent) => { e.preventDefault(); j.acercar(Math.exp(topa(e.deltaY) * 0.0014)); });
	const topa = (v: number) => Math.max(-120, Math.min(120, v)), escribe = (e: KeyboardEvent) => /^(INPUT|TEXTAREA|SELECT)$/.test((e.target as HTMLElement)?.tagName ?? '');
	en(window, 'keydown', (e: KeyboardEvent) => {
		j.mayus = e.shiftKey; if (e.ctrlKey || e.metaKey) { if (e.code === 'KeyZ' && j.panel === 'decorar') { e.preventDefault(); j.deshacer(); } return; }
		if (escribe(e)) { if (e.code === 'Escape') (e.target as HTMLElement).blur(); return; }
		// Con un botón escogido por teclado, Enter y espacio son del botón.
		if ((e.code === 'Enter' || e.code === 'Space') && /^(BUTTON|A)$/.test((e.target as HTMLElement)?.tagName ?? '')) return;
		if (/^(Arrow|Space)/.test(e.code)) e.preventDefault(); if (e.repeat) return; j.tactil = false; j.sonido.despertar(); j.tecla(j.accion(e.code), true);
	});
	en(window, 'keyup', (e: KeyboardEvent) => { j.mayus = e.shiftKey; j.tecla(e.code, false); j.tecla(j.accion(e.code), false); });
	en(window, 'blur', () => { j.soltarTeclas(); for (const id of [...dedos.keys()]) suelta(id, true); });
	return () => quita.forEach((f) => f());
}
