<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { hayCanal } from '../juego/red';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let codigo = $state(''), copiado = $state(false); const via = hayCanal();
	const LUGAR: Record<string, string> = { calle: 'en la calle', casa: 'en la casa', muebleria: 'en la mueblería', ropa: 'en La Percha' };
	const enlace = $derived(j.sala ? `${location.origin}${location.pathname}#casa-${j.sala.codigo}` : ''), porEnlace = via !== 'claude';
	async function copiar() { try { await navigator.clipboard.writeText(porEnlace ? enlace : j.sala!.codigo); copiado = true; setTimeout(() => (copiado = false), 2500); } catch { copiado = false; } }
</script>
<div class="telon"><section class="cuadro" aria-label="Amigos">
	<header><h2>Amigos</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if !j.puedeInvitar}<p>Jugar con amigos todavía no está encendido aquí.</p>
	{:else if j.sala}
		{#if j.sala.soyDueno}<p>Tu casa está abierta. Dale este código a tus amigos:</p><button class="codigo" onclick={copiar} aria-label="Copiar el código {j.sala.codigo}">{j.sala.codigo}</button><button class="boton mar" onclick={copiar}><Icono n={copiado ? 'visto' : 'copiar'} t={22} />{copiado ? 'Copiado' : porEnlace ? 'Copiar enlace' : 'Copiar código'}</button>
			<button class="boton chico" class:puesto={j.decoran} aria-pressed={j.decoran} onclick={() => j.ponerDecoran(!j.decoran)}>{#if j.decoran}<Icono n="visto" t={18} />{/if}Pueden decorar conmigo</button>
		{:else}<p>{j.sala.estado === 'lista' ? `Estás en casa de ${j.sala.dueno}. ${j.decoran ? 'Te deja decorar.' : 'Aquí solo decora quien vive en la casa.'}` : 'Buscando la casa…'}</p>{/if}
		{#if j.sala.gente.length}<ul>{#each j.sala.gente as g (g.id)}<li><b>{g.nombre}</b> {LUGAR[g.lugar] ?? ''}</li>{/each}</ul>{:else if j.sala.soyDueno}<p class="nota">Todavía no llega nadie. Puedes seguir jugando mientras tanto.</p>{/if}
		<button class="boton peligro" onclick={() => { j.salirDeSala(); }}>{j.sala.soyDueno ? 'Cerrar mi casa' : 'Volver a mi barrio'}</button>
	{:else}
		<p>Invita hasta siete amigos a tu barrio. Pueden pasear, vestirse y decorar tu casa contigo.</p>
		<button class="boton va grande" onclick={() => void j.invitar()}>Abrir mi casa</button>
		<label for="cod">¿Te invitaron? Escribe el código</label>
		<div class="fila"><input id="cod" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="8 letras" bind:value={codigo} onkeydown={(e) => e.key === 'Enter' && void j.entrarASala(codigo)} /><button class="boton mar" disabled={codigo.trim().length < 8} onclick={() => void j.entrarASala(codigo)}>Visitar</button></div>
		{#if via === 'claude'}<p class="nota">En esta página privada, tus amigos entran con su cuenta de Claude y con permiso para colaborar, no solo para ver.</p>{/if}
	{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(430px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } .grande { font-size: 28px; min-height: 56px; } label { font-weight: 800; margin-top: 8px; }
	.codigo { font: 400 52px/1 Jersey, monospace; letter-spacing: 0.12em; background: var(--papel2); padding: 10px; user-select: text; } ul { margin: 0; padding: 8px 14px; list-style: none; background: #d9f6f1; } .fila { flex-wrap: nowrap; }
	input { flex: 1; width: 100%; border: 3px solid var(--linea); border-radius: 0; background: #fff; padding: 8px 10px; font-size: 20px; min-height: 48px; user-select: text; -webkit-user-select: text; }
</style>
