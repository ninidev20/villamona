<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Pesca } from '../../juego/oficios/pesca.svelte';
	import { CARNADAS } from '../../nucleo/oficios/pesca';
	import Pececito from './Pececito.svelte';
	let { w, j }: { w: Pesca; j: Juego } = $props();
	const primera = $derived(w.leccion || (!w.sacados.length && w.carnadas === CARNADAS));
	/** El paso de ahora: qué hacer, con su dibujo. */
	const paso = $derived(w.estado === 'listo' && w.carnadas > 0 ? { n: 1, d: 'lanza', t: j.tactil ? 'Toca el agua cerca de una sombra' : 'Haz clic cerca de una sombra, o apunta con las flechas y dale a Espacio' } : w.estado === 'espera' || w.estado === 'vuela' ? { n: 2, d: 'espera', t: 'Espera. No toques hasta que el corcho se hunda' } : w.estado === 'pica' ? { n: 3, d: 'toca', t: j.tactil ? '¡Toca ahora!' : '¡Ahora! Haz clic o dale a Espacio' } : null);
	const color = $derived(w.tension > 0.8 ? 'mal' : w.tension > 0.58 ? 'ojo' : 'bien'), pct = $derived(Math.max(0, Math.min(1, w.lejos)));
	const sitio = $derived.by(() => { void w.estado; const [x, y] = w.donde; return `left:${Math.max(60, Math.min(j.ancho - 60, x))}px;top:${Math.max(90, y)}px`; });
	const orden = $derived(w.tira ? 'suelta' : w.jalando ? 'bien' : 'jala');
</script>
<div class="carnadas cuadro" role="img" aria-label="Quedan {w.carnadas} carnadas">{#each { length: CARNADAS } as _, k (k)}<svg width="18" height="24" viewBox="0 0 9 12" shape-rendering="crispEdges" class:gastada={k >= w.carnadas}><path d="M5 0h3v1h-3zM5 2h3v1h-3zM6 1h1v8h-1zM5 9h1v1h-1zM2 10h3v1h-3zM1 7h1v3h-1zM2 7h1v1h-1z" fill="#33214f" /><path d="M0 5h3v1h1v2h-1v-1h-3zM3 8h1v1h-1z" fill="#ef6a8a" /></svg>{/each}</div>
{#if w.estado === 'pica'}<strong class="ya" style={sitio}>¡YA!</strong>{/if}
{#if w.fallo}
	<div class="abajo cuadro fallo" role="status"><Pececito que={w.fallo.que} t={64} /><p>{w.fallo.dice}</p></div>
{:else if w.estado === 'pelea' && w.lucha}
	<div class="abajo cuadro pelea">
		<div class="orden {orden}" role="status"><Pececito que={orden === 'suelta' ? 'suelta' : 'jala'} t={46} /><p>{orden === 'suelta' ? '¡Suelta, que tira!' : orden === 'bien' ? 'Bien, sigue así' : j.tactil ? 'Deja el dedo apretado' : 'Deja apretado para traerlo'}</p></div>
		<div class="mar" role="meter" aria-label="Qué tan cerca está el pez" aria-valuenow={Math.round((1 - pct) * 100)}>
			<svg class="muelle" width="30" height="42" viewBox="0 0 10 14" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 0h5v3h-5zM1 3h7v5h-7zM2 8h2v3h-2zM5 8h2v3h-2z" fill="#33214f" /><path d="M3 1h3v2h-3z" fill="#f0b88c" /><path d="M2 4h5v3h-5z" fill="#ffb52e" /><path d="M0 11h10v3h-10z" fill="#b97a45" /></svg>
			<i class="hilo {color}" class:tiembla={color === 'mal'} style:width="calc((100% - 96px) * {pct} + 8px)"></i>
			<span class="nada" class:brinca={w.tira} style:left="calc(34px + (100% - 96px) * {pct})"><Pececito que="pez" t={54} pez={w.lucha} /></span>
		</div>
		{#if color === 'mal'}<p class="cruje">¡El hilo se va a romper!</p>{:else if w.leccion}<p class="nota">Paso 4 de 4: tráelo hasta el muelle. Cuando el hilo se ponga rojo, suelta.</p>{/if}
	</div>
{:else if w.aviso}<p class="abajo cuadro dicho" role="status">{w.aviso}</p>
{:else if paso && (primera || w.estado === 'pica')}
	<div class="abajo cuadro paso" class:ahora={w.estado === 'pica'} role="status"><Pececito que={paso.d} t={56} /><p><small>Paso {paso.n} de 4</small>{paso.t}</p></div>
{/if}
{#if w.ficha}<div class="ficha cuadro" role="status"><h3>{w.ficha.pez.nombre}</h3><p class="cm">{w.ficha.cm} cm{#if w.ficha.primero}<span>¡Nuevo!</span>{:else if w.ficha.record}<span>¡Tu récord!</span>{/if}</p><p>{w.ficha.pez.dice}</p></div>{/if}
<style>
	.carnadas { position: absolute; left: calc(8px + var(--i)); top: calc(62px + var(--a)); display: flex; gap: 3px; padding: 6px 9px; } .gastada { opacity: 0.18; }
	.abajo { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); margin: 0; pointer-events: none; font: 400 26px/1.05 Jersey, monospace; } .abajo p { margin: 0; }
	.dicho { padding: 10px 16px 13px; text-align: center; width: max-content; max-width: min(560px, calc(100vw - 30px)); }
	.paso, .fallo { display: flex; align-items: center; gap: 14px; padding: 10px 18px 12px 12px; width: max-content; max-width: min(520px, calc(100vw - 24px)); } small { display: block; font: 800 14px/1.3 Nunito, sans-serif; opacity: 0.75; } .ahora { background: var(--hoja); font-size: 34px; } .fallo { background: #ffd9d0; animation: sube 0.28s cubic-bezier(0.2, 1.5, 0.4, 1); }
	.ya { position: absolute; transform: translate(-50%, -100%); font: 400 74px/1 Jersey, monospace; color: #fff; -webkit-text-stroke: 10px #ef3f6b; paint-order: stroke fill; animation: ya 0.16s infinite alternate; pointer-events: none; } @keyframes ya { to { transform: translate(-50%, -108%) scale(1.1); } }
	.pelea { width: min(480px, calc(100vw - 24px)); padding: 10px 12px 12px; display: grid; gap: 9px; }
	.orden { display: flex; align-items: center; justify-content: center; gap: 12px; padding: 5px 12px 7px; font-size: 32px; box-shadow: 0 0 0 3px var(--linea); background: var(--papel2); } .orden.bien { background: var(--hoja); } .orden.jala { background: var(--mango); } .orden.suelta { background: var(--coral2); color: #fff; animation: late 0.18s infinite alternate; } @keyframes late { to { transform: scale(1.03); } }
	.mar { position: relative; height: 62px; background: linear-gradient(#bff0f4 0 34%, #57c9dc 34% 40%, #2fa9c6 40%); box-shadow: 0 0 0 3px var(--linea); overflow: hidden; } .muelle { position: absolute; left: 4px; bottom: 6px; }
	.hilo { position: absolute; left: 30px; top: 32px; height: 5px; } .hilo.bien { background: #fff; } .hilo.ojo { background: var(--mango); height: 6px; } .hilo.mal { background: #ef3f3f; height: 8px; } .tiembla { animation: tiembla 0.07s infinite alternate; } @keyframes tiembla { from { transform: translateY(-2px); } to { transform: translateY(2px); } }
	.nada { position: absolute; top: 6px; transition: left 0.12s linear; } .brinca { animation: brinca 0.22s infinite alternate; } @keyframes brinca { from { transform: translateY(3px) rotate(7deg); } to { transform: translateY(-7px) rotate(-12deg); } }
	.cruje, .nota { text-align: center; font-size: 22px; } .cruje { color: var(--coral2); }
	.ficha { position: absolute; left: 50%; bottom: calc(22px + var(--b)); transform: translateX(-50%); width: min(380px, calc(100vw - 30px)); margin: 0; padding: 12px 18px 16px; text-align: center; pointer-events: none; animation: sube 0.28s cubic-bezier(0.2, 1.5, 0.4, 1); } @keyframes sube { from { transform: translate(-50%, 40px) scale(0.8); } } h3 { font: 400 42px/1 Jersey, monospace; margin: 0; } .cm { font: 400 32px/1.2 Jersey, monospace; } .cm span { background: var(--mango); margin-left: 10px; padding: 0 9px 3px; } .ficha p:last-child { font-weight: 700; }
	@media (prefers-reduced-motion: reduce) { .ya, .orden.suelta, .tiembla, .brinca { animation: none; } }
	@media (max-height: 480px) { .ficha { left: auto; right: 16px; transform: none; bottom: 50%; translate: 0 50%; width: 280px; animation: none; } .abajo { font-size: 21px; bottom: calc(8px + var(--b)); } .paso, .fallo { padding: 4px 12px 6px 8px; } .pelea { padding: 6px 10px 8px; gap: 6px; } .orden { font-size: 24px; padding: 0 10px 2px; } .mar { height: 54px; } .nota { display: none; } }
</style>
