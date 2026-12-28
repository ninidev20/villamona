<script lang="ts">
	// Un raspado dibujado en píxeles: el mismo para el pedido y para el tuyo.
	import { SIROPE, type Vaso } from '../../nucleo/oficios/raspados';
	let { v, t = 96 }: { v: Vaso; t?: number } = $props();
	const alto = $derived(Math.round(3 + v.hielo * 11)), filas = $derived(Array.from({ length: alto }, (_, k) => { const f = (k + 0.5) / alto, w = Math.max(1, Math.round(7 * Math.sqrt(1 - Math.pow(f, 2.2)))), n = v.capas.length; return { y: 17 - k, w, c: n ? '#' + SIROPE.get(v.capas[Math.min(n - 1, Math.floor(f * n))])!.c.toString(16).padStart(6, '0') : '#eef9ff' }; })), punta = $derived(17 - alto);
</script>
<svg viewBox="0 -4 20 34" height={t} width={(t * 20) / 34} shape-rendering="crispEdges" aria-hidden="true">
	{#if v.hielo > 0.02}{#each filas as f (f.y)}<path d="M{10 - f.w - 1} {f.y}h{f.w * 2 + 2}v1h-{f.w * 2 + 2}z" fill="#33214f" />{/each}<path d="M{10 - filas[alto - 1].w} {punta}h{filas[alto - 1].w * 2}v1h-{filas[alto - 1].w * 2}z" fill="#33214f" />
	{#each filas as f (f.y)}<path d="M{10 - f.w} {f.y}h{f.w * 2}v1h-{f.w * 2}z" fill={f.c} />{/each}{#each filas as f (f.y)}{#if f.w > 2 && f.y % 2}<path d="M{12 - f.w} {f.y}h1v1h-1z" fill="#ffffff99" />{/if}{/each}
	{#if v.encima.includes('malteada')}{#each filas as f, k (f.y)}{#if k > alto * 0.45}<path d="M{8 + (k % 3)} {f.y}h1v1h-1zM{11 + (k % 2)} {f.y}h1v1h-1z" fill="#7a3f1a" />{/if}{/each}{/if}
	{#if v.encima.includes('leche')}<path d="M7 {punta}h6v2h1v3h-1v-2h-2v3h-1v-3h-2v2h-1z" fill="#fff" stroke="#33214f" stroke-width=".35" />{/if}
	{#if v.encima.includes('cereza')}<path d="M9 {punta - 3}h2v1h1v2h-1v1h-2v-1h-1v-2h1z" fill="#d81e3f" /><path d="M10 {punta - 5}h1v2h-1z" fill="#3f9d57" />{/if}{/if}
	<path d="M2 18h16v2h-1v4h-1v4h-1v1h-10v-1h-1v-4h-1v-4h-1z" fill="#33214f" /><path d="M3 18h14v2h-1v4h-1v4h-10v-4h-1v-4h-1z" fill="#fff7e6" /><path d="M5 20h2v8h-1v-4h-1zM9 20h2v8h-2zM13 20h2v4h-1v4h-1z" fill="#ef3f6b" />
</svg>
<style>svg { display: block; flex: none; }</style>
