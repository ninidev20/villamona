<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Reparto } from '../../juego/oficios/reparto.svelte';
	let { w, j }: { w: Reparto; j: Juego } = $props();
	const pista = $derived(w.voz ? w.voz.t : w.entregas === 0 ? (j.tactil ? 'Arrastra el dedo y sigue la flecha. Suelta para frenar.' : 'Sigue la flecha y frena en el círculo.') : ''), estado = $derived(w.cuidado > 0.9 ? 'Intacto' : w.cuidado > 0.6 ? 'Un golpe' : w.cuidado > 0.3 ? 'Maltratado' : 'Hecho un acordeón');
</script>
{#if w.palanca}<div class="palanca" aria-hidden="true" style="left:{w.palanca.x}px;top:{w.palanca.y}px"><i style="transform:translate({w.palanca.dx}px,{w.palanca.dy}px)"></i></div>{/if}
<div class="carga cuadro" role="status" aria-label="{w.entregas} entregados. Paquete: {estado}">
	<svg width="34" height="34" viewBox="0 0 14 14" shape-rendering="crispEdges" class:golpe={w.cuidado < 0.6}><path d="M5 0h1v1h2v-1h1v1h1v1h3v11h-12v-11h3v-1h1z" fill="#33214f" /><path d="M2 3h10v9h-10z" fill="#e0a468" /><path d="M6 3h2v9h-2zM2 7h10v1h-10z" fill="#ef3f6b" /><path d="M2 3h10v1h-10z" fill="#f2c28c" /></svg>
	<div><b>{w.entregas === 1 ? '1 entregado' : `${w.entregas} entregados`}</b><span class="barra"><i style:width="{Math.max(4, w.cuidado * 100)}%" class:mal={w.cuidado < 0.6}></i></span></div>
</div>
{#if pista}<p class="dicho cuadro" class:mala={w.voz && !w.voz.bien} role="status">{pista}</p>{/if}
<style>
	.palanca { position: absolute; width: 124px; height: 124px; margin: -62px 0 0 -62px; border-radius: 50%; background: rgb(255 246 230 / 0.3); box-shadow: inset 0 0 0 4px rgb(255 246 230 / 0.75); pointer-events: none; display: grid; place-items: center; } .palanca i { width: 52px; height: 52px; border-radius: 50%; background: var(--papel); box-shadow: 0 0 0 4px var(--linea); }
	.carga { position: absolute; left: calc(8px + var(--i)); top: calc(66px + var(--a)); margin: 0; display: flex; gap: 9px; align-items: center; padding: 6px 11px 7px 8px; pointer-events: none; } .carga b { font: 400 24px/1 Jersey, monospace; display: block; margin-bottom: 5px; } .barra { display: block; width: 104px; height: 10px; background: var(--papel2); box-shadow: 0 0 0 2px var(--linea); } .barra i { display: block; height: 100%; background: var(--hoja); transition: width 0.2s; } .barra .mal { background: var(--coral); } .golpe { transform: rotate(-9deg); }
	.dicho { position: absolute; left: 50%; bottom: calc(16px + var(--b)); transform: translateX(-50%); margin: 0; padding: 7px 15px 10px; font: 400 25px/1.05 Jersey, monospace; width: max-content; max-width: calc(100vw - 30px); text-align: center; pointer-events: none; } .mala { color: var(--coral2); }
	@media (max-height: 480px) { .dicho { font-size: 21px; bottom: 8px; } .carga { top: auto; bottom: 8px; } }
</style>
