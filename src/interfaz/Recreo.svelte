<script lang="ts">
	// La puerta a los demás juegos de NiniDev20, con su logo. Antes de irse, guarda.
	import { RECREO } from '../juego/cuenta';
	import type { Juego } from '../juego/juego.svelte';
	import nini from './nini.webp';
	/** `corta`: en pantallas angostas el texto va en dos renglones. */
	let { j, t, corta = false }: { j: Juego; t: string; corta?: boolean } = $props();
</script>
<a class="boton chico" class:corta {...RECREO} onclick={() => j.guardar()}><img src={nini} width="26" height="26" alt="" /><span>{t}</span></a>
<style>a { text-decoration: none; color: var(--tinta); } a { flex: none; pointer-events: auto; } img { border-radius: 50%; flex: none; } span { white-space: nowrap; } @media (max-width: 420px) { .corta span { white-space: normal; width: min-content; line-height: 0.75; text-align: left; } }</style>
