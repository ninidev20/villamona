<script lang="ts">
	// Lo que se sirve en el café, en píxeles.
	import type { Plato } from '../../nucleo/oficios/cafe';
	let { p, t = 30 }: { p: Plato; t?: number } = $props();
</script>
<svg viewBox="0 0 14 14" width={t} height={t} shape-rendering="crispEdges" aria-hidden="true">
	{#if p === 'taza'}<path d="M2 4h9v1h2v4h-2v1h1v2h-11v-2h1z" fill="#33214f" /><path d="M3 5h7v5h-7z" fill="#fff6e6" /><path d="M3 5h7v1h-7z" fill="#8a4a34" /><path d="M11 6h1v2h-1zM2 11h9v0h-9z" fill="#fff6e6" /><path d="M3 8h7v1h-7z" fill="#ef3f6b" /><path d="M4 1h1v2h-1zM7 0h1v3h-1z" fill="#a99bc0" />
	{:else if p === 'jugo'}<path d="M8 0h3v1h-2v2h2v7h-1v3h-7v-3h-1v-7h6z" fill="#33214f" /><path d="M3 4h7v5h-1v3h-5v-3h-1z" fill="#ffa03c" /><path d="M3 4h7v1h-7z" fill="#fff6e6" /><path d="M4 6h1v4h-1z" fill="#ffd08a" /><path d="M8 1h1v3h-1z" fill="#ef3f6b" />
	{:else if p === 'pan'}<path d="M4 3h6v1h2v1h1v5h-3v-1h-6v1h-3v-5h1v-1h2z" fill="#33214f" /><path d="M4 4h6v1h2v4h-1v-1h-1v0h-6v0h-1v1h-1v-4h2z" fill="#f0a94e" /><path d="M5 4h1v4h-1zM8 4h1v4h-1z" fill="#c97d2c" /><path d="M1 11h12v1h-12z" fill="#33214f" />
	{:else}<path d="M6 0h2v2h2v1h2v2h1v7h-12v-7h1v-2h2v-1h2z" fill="#33214f" /><path d="M2 6h10v5h-10z" fill="#f7c98a" /><path d="M3 4h8v1h1v1h-10v-1h1z" fill="#ff9ebd" /><path d="M2 8h10v1h-10z" fill="#ef3f6b" /><path d="M3 6h1v1h-1zM7 6h2v1h-2z" fill="#ff9ebd" /><path d="M6 1h2v2h-2z" fill="#d81e3f" />{/if}
</svg>
<style>svg { display: block; flex: none; }</style>
