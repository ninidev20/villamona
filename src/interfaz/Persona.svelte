<script lang="ts">
	// Lo que se puede hacer con alguien que uno se encuentra en la plaza, y las invitaciones que llegan.
	import type { Juego } from '../juego/juego.svelte';
	import { OFICIO } from '../nucleo/oficios/comun';
	let { j }: { j: Juego } = $props();
	let seguro = $state(false); $effect(() => { void j.persona; seguro = false; });
</script>
{#if j.convite && j.panel !== 'persona'}{@const q = j.convite}
	<div class="gente cuadro" role="alertdialog" aria-label="Te invitan"><p><b>{q.nombre}</b> te invita a su casa.</p><div class="fila"><button class="boton va" onclick={() => j.responder(true)}>Ir a su casa</button><button class="boton" onclick={() => j.responder(false)}>Ahora no</button></div></div>
{:else if j.juntos.invita && !j.panel}{@const q = j.juntos.invita}
	<div class="gente cuadro" role="alertdialog" aria-label="Te invitan a trabajar"><p><b>{q.nombre}</b> quiere trabajar contigo: {OFICIO.get(q.o)!.nombre.toLowerCase()}.</p><div class="fila"><button class="boton va" onclick={() => j.enPareja(j.juntos.responder(true))}>Vamos</button><button class="boton" onclick={() => j.juntos.responder(false)}>Ahora no</button></div></div>
{:else if j.panel === 'persona' && j.persona && j.enGrupo}{@const q = j.persona}
	<div class="gente cuadro" role="dialog" aria-label={q.nombre}><b class="quien">{q.nombre}</b>
		<div class="fila"><button class="boton va" onclick={() => { j.cerrar(); j.gestoDe('saluda'); j.frase('¡Hola!'); }}>Saludar</button><button class="boton mar" onclick={() => (j.panel = 'regalo')}>Darle un regalo</button><button class="boton mar" onclick={() => (j.panel = 'dupla')}>Trabajar juntos</button><button class="boton" onclick={() => j.cerrar()}>Cerrar</button></div>
	</div>
{:else if j.panel === 'persona' && j.persona}{@const q = j.persona}
	<div class="gente cuadro" role="dialog" aria-label={q.nombre}><b class="quien">{q.nombre}</b>
		<div class="fila"><button class="boton va" onclick={() => { j.panel = ''; j.gestoDe('saluda'); j.frase('¡Hola!'); }}>Saludar</button><button class="boton mar" onclick={() => void j.convidar(q.id)}>Invitar a mi casa</button><button class="boton" onclick={() => j.ocultar(q.id)}>Dejar de ver</button><button class="boton" class:peligro={seguro} onclick={() => { if (seguro) j.echar(q.id); else seguro = true; }}>{seguro ? '¿Seguro?' : 'Pedir que salga'}</button><button class="boton" onclick={() => j.cerrar()}>Cerrar</button></div>
	</div>
{/if}
<style>
	.gente { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); width: min(560px, calc(100vw - 24px)); padding: 22px 16px 12px; margin: 0; z-index: 4; font-size: 19px; } p { margin: 0 0 10px; } .quien { position: absolute; left: 12px; top: -20px; background: #35c3b8; color: #14333a; border: 3px solid var(--linea); padding: 4px 12px; font: 400 26px/1 Jersey, monospace; }
</style>
