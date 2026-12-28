<script lang="ts">
	import { ICONOS } from './iconos';
	let { n, t = 24, a = '#ffbf3c', o = '#fff7e6' }: { n: string; t?: number; a?: string; o?: string } = $props();
	const pasos = (c: string) => (ICONOS[n] ?? []).map((f, y) => [...f].map((q, x) => (q === c ? `M${x} ${y}h1v1h-1z` : '')).join('')).join('');
</script>
<svg width={t} height={t} viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path d={pasos('o')} fill={o} /><path d={pasos('a')} fill={a} /><path d={pasos('#')} fill="currentColor" /></svg>
<style>svg { flex: none; display: block; }</style>
