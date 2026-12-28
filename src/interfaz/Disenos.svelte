<script lang="ts" module>
	import { LADO, losas, NOMBRES, type Losa } from '../motor/losas';
	import { hex } from '../nucleo/colores';
	let todas: Uint8Array | null = null; const hechas = new Map<string, string>();
	/** Dibuja la losa con esos dos colores, tal como se verá. */
	export function muestra(id: Losa, a: number, b: number): string {
		const k = `${id}${a}|${b}`; if (hechas.has(k)) return hechas.get(k)!;
		todas ??= losas(); const c = document.createElement('canvas'); c.width = c.height = LADO; const x = c.getContext('2d')!, im = x.createImageData(LADO, LADO), o = NOMBRES.indexOf(id) * LADO * LADO * 4;
		const q = (v: number, s: number) => (v >> s) & 255;
		for (let y = 0; y < LADO; y++) for (let i = 0; i < LADO; i++) { const p = o + ((LADO - 1 - y) * LADO + i) * 4, m = todas[p + 1] / 255, l = todas[p] / 128, d = (y * LADO + i) * 4; for (const [e, s] of [[0, 16], [1, 8], [2, 0]]) im.data[d + e] = Math.min(255, (q(a, s) * (1 - m) + q(b, s) * m) * l); im.data[d + 3] = 255; }
		x.putImageData(im, 0, 0); const u = c.toDataURL(); if (hechas.size > 300) hechas.clear(); hechas.set(k, u); return u;
	}
</script>
<script lang="ts">
	let { l, v, a, b, pon, suelto = false }: { suelto?: boolean; l: readonly { id: Losa; nombre: string }[]; v: Losa; a: number; b: number; pon: (d: Losa) => void } = $props();
	void hex;
</script>
<div class="disenos" class:suelto role="group" aria-label="Diseño">{#each l as d (d.id)}<button class:puesto={d.id === v} aria-pressed={d.id === v} onclick={() => pon(d.id)}><img src={muestra(d.id, a, b)} alt="" draggable="false" /><span>{d.nombre}</span></button>{/each}</div>
<style>
	.disenos { display: flex; flex-wrap: wrap; gap: 6px; padding: 5px; }
	button { width: 66px; font-size: 13px; font-weight: 700; text-align: center; }
	img { display: block; width: 60px; height: 44px; object-fit: cover; margin: 0 auto 7px; image-rendering: pixelated; box-shadow: 0 0 0 2px var(--linea); pointer-events: none; }
	.puesto img { box-shadow: 0 0 0 2px var(--linea), 0 0 0 4px #fff, 0 0 0 7px var(--linea); }
	@media (max-height: 560px), (orientation: portrait) { .disenos:not(.suelto) { flex-wrap: nowrap; overflow-x: auto; touch-action: pan-x; overscroll-behavior: contain; scrollbar-width: none; } button { flex: none; } }
</style>
