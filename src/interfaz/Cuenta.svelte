<script lang="ts">
	// El botón de la cuenta: «Iniciar sesión», o el nombre de quien ya entró. Donde no hay cuentas no sale nada.
	import { ENTRAR } from '../juego/cuenta';
	import type { Juego } from '../juego/juego.svelte';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
</script>
{#if j.sesion}<a class="boton chico" class:va={j.sesion === 'sin'} href={j.sesion === 'sin' ? ENTRAR : '/cuenta'} onclick={() => j.guardar()} aria-label={j.sesion === 'sin' ? 'Iniciar sesión' : j.cuentaDe ? `Tu cuenta: ${j.cuentaDe}` : 'Tu cuenta'}>{#if j.sesion === 'con'}<Icono n="visto" t={18} />{/if}<span>{j.sesion === 'sin' ? 'Iniciar sesión' : j.cuentaDe || 'Tu cuenta'}</span></a>{/if}
<style>a { text-decoration: none; color: var(--tinta); max-width: 200px; min-width: 0; pointer-events: auto; } span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }</style>
