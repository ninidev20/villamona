<script lang="ts">
	// Escoger en qué trabajar con un amigo. Cada quien hace su turno a la vez, y si a los dos les va bien, ganan más.
	import type { Juego } from '../juego/juego.svelte';
	import { EXTRA } from '../juego/juntos.svelte';
	import { LISTOS, OFICIOS } from '../nucleo/oficios/comun';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props(); const q = $derived(j.persona), l = OFICIOS.filter((o) => LISTOS.includes(o.id) && j.daTrabajo(o.id)); const cierra = () => { j.panel = ''; j.persona = null; };
</script>
<div class="telon"><section class="cuadro" aria-label="Trabajar en pareja">
	<header><h2>Trabajar con {q?.nombre ?? 'tu amigo'}</h2><button class="boton icono" aria-label="Cerrar" onclick={cierra}><Icono n="cerrar" t={20} /></button></header>
	<p>Cada quien hace su turno al mismo tiempo. Si los dos sacan al menos una estrella, cada uno gana {Math.round(EXTRA * 100)}% más.</p>
	<div class="rueda lista">{#each l as o (o.id)}<button class="boton" onclick={() => { if (q) j.juntos.proponer(q.id, o.id); cierra(); }}>{o.nombre}</button>{/each}</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(430px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; } h2 { font-size: 32px; flex: 1; overflow-wrap: anywhere; } .lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 4px; min-height: 0; padding: 2px; } .lista .boton { margin: 3px; }
</style>
