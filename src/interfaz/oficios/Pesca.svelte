<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Pesca } from '../../juego/oficios/pesca.svelte';
	import { CARNADAS } from '../../nucleo/oficios/pesca';
	let { w, j }: { w: Pesca; j: Juego } = $props();
	const nada = $derived(w.estado === 'listo' && !w.sacados.length && w.carnadas === CARNADAS), dicho = $derived(w.aviso || (nada ? (j.tactil ? 'Toca el agua cerca de una sombra.' : 'Haz clic cerca de una sombra, o apunta con las flechas y dale a Espacio.') : w.estado === 'espera' && w.sacados.length === 0 && w.carnadas === CARNADAS ? 'Espera a que el corcho se hunda…' : ''));
	const zona = $derived(w.tension > 0.78 ? 'mal' : w.tension > 0.55 ? 'ojo' : 'bien');
	const sitio = $derived.by(() => { void w.estado; const [x, y] = w.donde; return `left:${Math.max(60, Math.min(j.ancho - 60, x))}px;top:${Math.max(90, y)}px`; });
</script>
<div class="carnadas cuadro" role="img" aria-label="Quedan {w.carnadas} carnadas">{#each { length: CARNADAS } as _, k (k)}<svg width="19" height="22" viewBox="0 0 8 9" shape-rendering="crispEdges" class:gastada={k >= w.carnadas}><path d="M2 0h3v1h1v2h-1v-1h-1v-1h-1v3h2v1h1v3h-1v1h-3v-1h-1v-2h1v1h1v1h1v-2h-2v-1h-1v-4h1z" fill="#ef6a8a" /><path d="M2 1h1v1h-1z" fill="#33214f" /></svg>{/each}</div>
{#if dicho}<p class="dicho cuadro" role="status">{dicho}</p>{/if}
{#if w.estado === 'pica'}<strong class="ya" style={sitio}>¡YA!</strong>{/if}
{#if w.estado === 'pelea'}
	<div class="pelea cuadro"><p class={w.tira ? 'tira' : ''}>{w.tira ? '¡Afloja, que tira!' : w.jalando ? 'Recogiendo…' : j.tactil ? 'Deja el dedo para recoger' : 'Deja apretado para recoger'}</p>
		<div class="hilo" role="meter" aria-label="Tensión del hilo" aria-valuenow={Math.round(w.tension * 100)}><i class={zona} style:width="{w.tension * 100}%"></i><b></b></div>
		<div class="cerca" role="meter" aria-label="Qué tan cerca está" aria-valuenow={Math.round((1 - w.lejos) * 100)}><i style:width="{Math.max(0, 1 - w.lejos) * 100}%"></i></div></div>
{/if}
{#if w.ficha}<div class="ficha cuadro" role="status"><h3>{w.ficha.pez.nombre}</h3><p class="cm">{w.ficha.cm} cm{#if w.ficha.primero}<span>¡Nuevo!</span>{:else if w.ficha.record}<span>¡Tu récord!</span>{/if}</p><p>{w.ficha.pez.dice}</p></div>{/if}
<style>
	.carnadas { position: absolute; left: calc(8px + var(--i)); top: calc(62px + var(--a)); display: flex; gap: 3px; padding: 6px 9px; } .gastada { opacity: 0.18; }
	.dicho { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); padding: 10px 16px 13px; font: 400 26px/1.05 Jersey, monospace; text-align: center; width: max-content; max-width: min(560px, calc(100vw - 30px)); margin: 0; pointer-events: none; }
	.ya { position: absolute; transform: translate(-50%, -100%); font: 400 74px/1 Jersey, monospace; color: #fff; -webkit-text-stroke: 10px #ef3f6b; paint-order: stroke fill; animation: ya 0.16s infinite alternate; pointer-events: none; } @keyframes ya { to { transform: translate(-50%, -108%) scale(1.1); } }
	.pelea { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); width: min(430px, calc(100vw - 26px)); margin: 0; padding: 10px 14px 14px; pointer-events: none; display: grid; gap: 9px; } .pelea p { font: 400 30px/1 Jersey, monospace; text-align: center; } .tira { color: var(--coral2); }
	.hilo, .cerca { position: relative; height: 24px; background: var(--papel2); box-shadow: 0 0 0 3px var(--linea); } .hilo i, .cerca i { display: block; height: 100%; } .hilo b { position: absolute; left: 78%; top: -3px; bottom: -3px; width: 3px; background: var(--linea); } .cerca { height: 12px; } .cerca i { background: var(--mar); } .bien { background: var(--hoja); } .ojo { background: var(--mango); } .mal { background: var(--coral); }
	.ficha { position: absolute; left: 50%; bottom: calc(22px + var(--b)); transform: translateX(-50%); width: min(380px, calc(100vw - 30px)); margin: 0; padding: 12px 18px 16px; text-align: center; pointer-events: none; animation: sube 0.28s cubic-bezier(0.2, 1.5, 0.4, 1); } @keyframes sube { from { transform: translate(-50%, 40px) scale(0.8); } } h3 { font: 400 42px/1 Jersey, monospace; margin: 0; } .cm { font: 400 32px/1.2 Jersey, monospace; } .cm span { background: var(--mango); margin-left: 10px; padding: 0 9px 3px; } .ficha p:last-child { font-weight: 700; }
	@media (max-height: 480px) { .ficha { left: auto; right: 16px; transform: none; bottom: 50%; translate: 0 50%; width: 280px; animation: none; } .dicho { font-size: 22px; padding: 6px 12px 9px; } .pelea { padding: 6px 12px 10px; gap: 6px; } .pelea p { font-size: 24px; } }
</style>
