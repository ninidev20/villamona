<script lang="ts">
	import { DICHO, familia, hex } from '../nucleo/colores';
	let { l, v, pon, nombre, suelto = false }: { suelto?: boolean; l: readonly number[]; v: number; pon: (c: number) => void; nombre: string } = $props();
</script>
<div class="colores" class:suelto role="group" aria-label={nombre}>{#each l as c (c)}<button class="color" class:puesto={c === v} style:--c={hex(c)} data-n={DICHO[familia(c)][1]} aria-label="{nombre}: {DICHO[familia(c)][0].toLowerCase()}, {hex(c)}" aria-pressed={c === v} onclick={() => pon(c)}></button>{/each}</div>
<style>
	.colores { display: flex; flex-wrap: wrap; padding: 3px; }
	@media (max-height: 560px), (orientation: portrait) { .colores:not(.suelto) { flex-wrap: nowrap; overflow-x: auto; touch-action: pan-x; overscroll-behavior: contain; scrollbar-width: none; padding: 6px 4px; } }
</style>
