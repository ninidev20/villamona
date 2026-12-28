<script lang="ts">
	import Icono from './Icono.svelte';
	// Los tres corazones de amistad. El que se está llenando dice cuánto le falta.
	let { n, falta = 0, t = 20 }: { n: number; falta?: number; t?: number } = $props();
</script>
<span role="img" aria-label="Amistad: {n} de 3 corazones">{#each [0, 1, 2] as k (k)}<i class:lleno={k < n}><Icono n="corazon" {t} a={k < n ? '#ff5f86' : '#e6d3ad'} o={k < n ? '#fff7e6' : '#e6d3ad'} />{#if k === n && falta > 0}<b style:clip-path="inset(0 {100 - falta * 100}% 0 0)"><Icono n="corazon" {t} a="#ff86ad" o="#ff86ad" /></b>{/if}</i>{/each}</span>
<style>span { display: inline-flex; gap: 3px; flex: none; } i { position: relative; display: block; } b { position: absolute; inset: 0; }</style>
