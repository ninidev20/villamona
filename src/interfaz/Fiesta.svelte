<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { MUEBLE } from '../nucleo/muebles';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const foto = (id: string) => { const q = MUEBLE.get(id)!; return j.retratos.mueble({ id, a: q.a, b: q.b, d: q.disenoA ?? 'liso' }); };
</script>
{#if j.fiesta}{@const q = j.fiesta}<div class="telon"><section class="cuadro" role="dialog" aria-label={q.titulo}>
	<span class="cor"><Icono n="corazon" t={54} a="#ff5f86" /></span><h2>{q.titulo}</h2><p>{q.texto}</p>
	<div class="cosas">{#each q.ids as id (id)}<div><Retrato pide={() => foto(id)} /><span>{MUEBLE.get(id)!.nombre}</span></div>{/each}</div>
	<button class="boton va" onclick={() => (j.fiesta = null)}>¡Qué bien!</button>
</section></div>{/if}
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.5); display: flex; align-items: center; justify-content: center; padding: 12px; z-index: 6; }
	section { width: min(430px, 100%); max-height: 100%; overflow: hidden auto; padding: 16px; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; animation: entra 0.3s cubic-bezier(0.2, 1.5, 0.4, 1); } @keyframes entra { from { transform: scale(0.85); opacity: 0; } }
	h2 { font-size: 34px; } .cosas { display: flex; gap: 8px; justify-content: center; width: 100%; } .cosas div { flex: 0 1 112px; background: var(--papel2); padding: 2px 4px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; } .cor { flex: none; padding: 5px; animation: late 0.9s infinite; } @keyframes late { 30% { transform: scale(1.14); } }
	@media (max-height: 480px) { .cor { display: none; } .cosas div { flex-basis: 92px; } }
</style>
