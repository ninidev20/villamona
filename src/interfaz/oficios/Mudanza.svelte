<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Mudanza } from '../../juego/oficios/mudanza.svelte';
	import { CAMIONES } from '../../nucleo/oficios/mudanza';
	import Icono from '../Icono.svelte';
	let { w, j }: { w: Mudanza; j: Juego } = $props();
	const dicho = $derived(w.fase === 'sale' ? (w.listos >= CAMIONES ? '¡Todo listo!' : '¡Lleno! Viene otro.') : w.listos === 0 && w.fase === 'juega' && w.queda > w.total - 14 ? (j.tactil ? 'Arrastra al camión. Toca para girar.' : 'Arrastra al camión. Haz clic para girar.') : '');
</script>
<div class="camiones cuadro" role="img" aria-label="{w.listos} de {CAMIONES} camiones">{#each { length: CAMIONES } as _, k (k)}<svg width="33" height="22" viewBox="0 0 15 10" shape-rendering="crispEdges" class:falta={k >= w.listos}><path d="M0 0h9v8h-9zM9 3h4l2 2v3h-6z" fill="#33214f" /><path d="M1 1h7v6h-7zM10 4h2l2 2v1h-4z" fill="#26b9b0" /><path d="M2 7h3v3h-3zM10 7h3v3h-3z" fill="#33214f" /></svg>{/each}</div>
{#if dicho}<p class="dicho cuadro" role="status">{dicho}</p>{/if}
<div class="abajo"><button class="boton" disabled={w.fase !== 'juega'} onclick={() => w.vaciar()}><Icono n="atras" t={18} />Bajar todo</button></div>
<style>
	.camiones { position: absolute; left: calc(8px + var(--i)); top: calc(62px + var(--a)); display: flex; gap: 7px; padding: 6px 9px; } .falta { opacity: 0.22; }
	.dicho { position: absolute; left: 50%; top: calc(64px + var(--a)); transform: translateX(-50%); margin: 0; padding: 8px 15px 11px; font: 400 25px/1.05 Jersey, monospace; width: max-content; max-width: min(460px, calc(100vw - 30px)); text-align: center; pointer-events: none; }
	.abajo { position: absolute; right: calc(8px + var(--d)); bottom: calc(8px + var(--b)); }
	@media (max-width: 700px) { .dicho { left: calc(158px + var(--i)); right: 8px; transform: none; width: auto; top: calc(62px + var(--a)); font-size: 19px; padding: 5px 9px 7px; } } @media (max-height: 480px) { .dicho { top: 6px; left: auto; right: 8px; transform: none; width: auto; font-size: 20px; } }
</style>
