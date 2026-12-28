<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Estilo } from '../../juego/oficios/estilo.svelte';
	import { TONOS } from '../../nucleo/oficios/estilo';
	import { hex } from '../../nucleo/colores';
	let { w, j }: { w: Estilo; j: Juego } = $props();
	const ROTULO: Record<string, string> = { cabeza: 'Cabeza', lentes: 'Lentes', arriba: 'Arriba', abajo: 'Abajo', zapatos: 'Zapatos' };
</script>
{#snippet flecha(d: number)}<svg width="16" height="22" viewBox="0 0 7 10" shape-rendering="crispEdges" aria-hidden="true" style:transform={d < 0 ? 'scaleX(-1)' : ''}><path d="M1 0h2v1h1v1h1v1h1v1h1v2h-1v1h-1v1h-1v1h-1v1h-2v-2h1v-1h1v-1h1v-2h-1v-1h-1v-1h-1z" fill="#33214f" /></svg>{/snippet}
<div class="globo cuadro" class:lleno={w.juicio?.every(Boolean)}>
	<p class="saluda">{w.frase || w.pedido.saluda}</p>
	<ul>{#each w.pedido.deseos as d, k (d.dice)}<li class={w.juicio ? (w.juicio[k] ? 'si' : 'no') : ''}><i aria-hidden="true">{#if w.juicio}<svg width="16" height="16" viewBox="0 0 7 7" shape-rendering="crispEdges"><path d={w.juicio[k] ? 'M6 1h1v2h-1v1h-1v1h-1v1h-2v-1h-1v-1h-1v-2h1v1h1v1h1v-1h1v-1h1v-1h1z' : 'M0 0h2v1h1v1h1v-1h1v-1h2v2h-1v1h-1v1h1v1h1v2h-2v-1h-1v-1h-1v1h-1v1h-2v-2h1v-1h1v-1h-1v-1h-1z'} fill="currentColor" /></svg>{/if}</i>{d.dice}{#if w.juicio}<span class="solo">{w.juicio[k] ? 'cumplido' : 'no cumplido'}</span>{/if}</li>{/each}</ul>
</div>
<div class="panel cuadro">
	{#each w.huecos as k, n (k)}{@const o = w.opcion(k)}
		<div class="hueco" class:mira={!j.tactil && w.hueco === n} class:tapado={k === 'abajo' && w.tapado}>
			<button class="boton icono" aria-label="{ROTULO[k]}: anterior" disabled={w.fase === 'opina'} onclick={() => w.cambia(k, -1)}>{@render flecha(-1)}</button>
			<div class="que" aria-live="polite"><small>{ROTULO[k]}</small><b>{k === 'abajo' && w.tapado ? 'Lo tapa lo de arriba' : w.nombre(k)}</b>{#if o.tono}<i class="tono" style:background={hex(TONOS[o.tono])} title={o.tono}></i>{/if}</div>
			<button class="boton icono" aria-label="{ROTULO[k]}: siguiente" disabled={w.fase === 'opina'} onclick={() => w.cambia(k, 1)}>{@render flecha(1)}</button>
		</div>
	{/each}
	<button class="boton va mostrar" disabled={w.fase !== 'viste'} onclick={() => w.mostrar()}>¿Qué te parece?</button>
</div>
<style>
	.globo { position: absolute; left: calc((100% - min(410px, 46%)) / 2); top: calc(64px + var(--a)); transform: translateX(-50%); margin: 0; padding: 9px 16px 13px; width: min(400px, calc(54% - 40px)); } .lleno { background: #e9fbe0; }
	.saluda { font: 400 27px/1.05 Jersey, monospace; margin-bottom: 7px; } ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; } li { display: flex; gap: 9px; align-items: center; font-weight: 800; font-size: 17px; line-height: 1.15; } li i { width: 18px; height: 18px; flex: none; background: var(--papel2); box-shadow: 0 0 0 2px var(--linea); display: grid; place-items: center; } .si { color: #1d7a3b; } .no { color: var(--coral2); }
	.panel { position: absolute; right: calc(8px + var(--d)); top: 50%; transform: translateY(-50%); width: min(400px, 46%); margin: 0; padding: 10px; display: grid; gap: 5px; }
	.hueco { display: flex; align-items: center; gap: 2px; padding: 1px; } .mira { box-shadow: 0 0 0 3px var(--mar); background: #d6f5ef; } .tapado .que { opacity: 0.5; }
	.que { flex: 1; min-width: 0; position: relative; padding: 2px 40px 2px 9px; } .que small { display: block; font-weight: 700; color: var(--suave); font-size: 13px; line-height: 1.1; } .que b { display: block; font: 400 23px/1 Jersey, monospace; } .tono { position: absolute; right: 6px; top: 50%; translate: 0 -50%; width: 26px; height: 26px; box-shadow: 0 0 0 3px var(--linea); }
	.mostrar { font-size: 28px; min-height: 54px; } .solo { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
	@media (orientation: portrait) { .globo { left: 50%; width: min(440px, calc(100vw - 24px)); } .panel { left: 50%; right: auto; top: auto; bottom: calc(8px + var(--b)); transform: translateX(-50%); width: min(440px, calc(100vw - 18px)); padding: 6px; gap: 1px; } .mostrar { min-height: 48px; } }
	@media (max-width: 400px) { .saluda { font-size: 23px; margin-bottom: 4px; } li { font-size: 15px; } .globo { padding: 6px 12px 9px; } .que b { font-size: 21px; } }
	@media (max-height: 480px) and (orientation: landscape) { .globo { left: calc(8px + var(--i)); transform: none; width: 205px; top: 58px; padding: 5px 10px 9px; } .saluda { font-size: 21px; margin-bottom: 4px; } li { font-size: 14px; gap: 6px; } .panel { padding: 6px; gap: 0; } .mostrar { min-height: 46px; font-size: 24px; } .que b { font-size: 20px; } }
</style>
