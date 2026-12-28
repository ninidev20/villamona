<script lang="ts">
	// La fotito de un mueble o una prenda. Se pide solo cuando está a la vista.
	let { pide, alt = '' }: { pide: () => Promise<string>; alt?: string } = $props();
	let src = $state(''), el: HTMLElement | undefined = $state(), visto = $state(false);
	$effect(() => { if (!el || visto) return; if (!('IntersectionObserver' in window)) { visto = true; return; } const o = new IntersectionObserver((q) => { if (q.some((e) => e.isIntersecting)) { visto = true; o.disconnect(); } }, { rootMargin: '80px' }); o.observe(el); return () => o.disconnect(); });
	$effect(() => { if (!visto) return; let vale = true; void pide().then((u) => { if (vale) src = u; }); return () => { vale = false; }; });
</script>
<span bind:this={el}>{#if src}<img {src} {alt} draggable="false" />{/if}</span>
<style>
	span { display: block; width: 100%; aspect-ratio: 1; }
	img { width: 100%; height: 100%; display: block; image-rendering: auto; pointer-events: none; }
</style>
