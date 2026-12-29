<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { hayAmigos, invitarAmigos } from '../juego/amigos';
	import { hayCanal } from '../juego/red';
	import { escribeApodo, TOPE_PLAZA } from '../nucleo/linea';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let codigo = $state(''), copiado = $state(false), echa = $state(''); const via = hayCanal();
	const LUGAR: Record<string, string> = { calle: 'en la calle', centro: 'en el centro', casa: 'en la casa', muebleria: 'en la mueblería', ropa: 'en La Percha', fuera: 'ocupado con algo' };
	const enlace = $derived(j.sala ? `${location.origin}${location.pathname}#casa-${j.sala.codigo}` : ''), porEnlace = via !== 'claude';
	async function copiar() { try { await navigator.clipboard.writeText(porEnlace ? enlace : j.sala!.codigo); copiado = true; setTimeout(() => (copiado = false), 2500); } catch { copiado = false; } }
	function sacar(id: string) { if (echa !== id) { echa = id; return; } echa = ''; j.echar(id); }
</script>
<div class="telon"><section class="cuadro" aria-label="Jugar con más gente">
	<header><h2>{j.sala?.plaza ? 'La plaza' : j.sala ? 'Tu gente' : '¿Con quién juegas?'}</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if j.sala?.plaza}
		{#if j.sala.estado === 'lista'}<p>{j.sala.gente.length ? `Hay ${j.sala.gente.length + 1} de ${TOPE_PLAZA} en la plaza.` : 'Por ahora no hay nadie más. Si alguien llega, te lo encuentras en el centro.'}</p>{:else}<p>Buscando una plaza con gente…</p>{/if}
		<div class="soy"><span>Aquí te llamas <b>{escribeApodo(j.apodo)}</b></span><button class="boton chico" onclick={() => j.otroApodo()}>Cambiar</button></div>
		{#if j.sala.gente.length}<ul>{#each j.sala.gente as g (g.id)}<li><b>{g.nombre}</b> <button class="boton chico" aria-label="Ver qué hacer con {g.nombre}" onclick={() => { j.persona = { id: g.id, nombre: g.nombre }; j.panel = 'persona'; }}>Ver</button></li>{/each}</ul>{/if}
		<p class="nota">Nadie ve tu nombre ni entra a tu casa sin que le invites. Se habla con gestos y frases.</p>
		{#if j.lugar !== 'centro'}<button class="boton va" onclick={() => { j.panel = ''; j.ir('centro'); }}>Ir al centro</button>{/if}
		<button class="boton peligro" onclick={() => j.salirDeSala()}>Salir de la plaza</button>
	{:else if j.sala}
		{#if j.sala.soyDueno && j.sala.anonima}<p>Tu casa está abierta solo para quien invitaste.</p>
		{:else if j.sala.soyDueno}<p>Tu casa está abierta. Dale este código a tus amigos:</p><button class="codigo" onclick={copiar} aria-label="Copiar el código {j.sala.codigo}">{j.sala.codigo}</button><button class="boton mar" onclick={copiar}><Icono n={copiado ? 'visto' : 'copiar'} t={22} />{copiado ? 'Copiado' : porEnlace ? 'Copiar enlace' : 'Copiar código'}</button>{#if hayAmigos()}<button class="boton va" onclick={() => invitarAmigos(copiar)}><Icono n="amigos" t={22} />Invitar amigos</button>{/if}
		{:else}<p>{j.sala.estado === 'lista' ? `Estás en casa de ${j.sala.dueno}. ${j.decoran ? 'Te deja decorar.' : 'Aquí solo decora quien vive en la casa.'}` : 'Buscando la casa…'}</p>{/if}
		{#if j.sala.soyDueno}<button class="boton chico" class:puesto={j.decoran} aria-pressed={j.decoran} onclick={() => j.ponerDecoran(!j.decoran)}>{#if j.decoran}<Icono n="visto" t={18} />{/if}Pueden decorar conmigo</button>{/if}
		{#if j.sala.gente.length}<ul>{#each j.sala.gente as g (g.id)}<li><span><b>{g.nombre}</b> {LUGAR[g.lugar] ?? ''}</span>{#if j.sala.soyDueno}<button class="boton chico" class:peligro={echa === g.id} onclick={() => sacar(g.id)}>{echa === g.id ? '¿Seguro?' : 'Sacar'}</button>{/if}</li>{/each}</ul>{:else if j.sala.soyDueno}<p class="nota">Todavía no llega nadie. Puedes seguir jugando mientras tanto.</p>{/if}
		<button class="boton peligro" onclick={() => j.salirDeSala()}>{j.sala.soyDueno ? 'Cerrar mi casa' : 'Volver a mi barrio'}</button>
	{:else}
		<div class="modo"><h3>A tu ritmo</h3><p>Es como estás ahora. Nadie te ve y todo se guarda aquí.</p></div>
		<div class="modo"><h3>Con tus amigos</h3>
			{#if j.puedeInvitar}<p>Hasta siete amigos en tu barrio. Pasean, se visten y decoran contigo.</p><button class="boton va" onclick={() => void j.invitar()}>Abrir mi casa</button>
				<label for="cod">¿Te invitaron? Escribe el código</label>
				<div class="fila"><input id="cod" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="8 letras" bind:value={codigo} onkeydown={(e) => e.key === 'Enter' && void j.entrarASala(codigo)} /><button class="boton mar" disabled={codigo.trim().length < 8} onclick={() => void j.entrarASala(codigo)}>Visitar</button></div>
				{#if via === 'claude'}<p class="nota">En esta página privada, tus amigos entran con su cuenta de Claude y con permiso para colaborar, no solo para ver.</p>{/if}
			{:else}<p>Todavía no está encendido aquí.</p>{/if}</div>
		<div class="modo"><h3>Con gente al azar</h3>
			{#if j.puedePlaza}<p>Te los encuentras en el centro. A tu casa solo entra quien invites, y no hay chat escrito.</p><button class="boton va" onclick={() => void j.irAPlaza()}>Ir a la plaza</button>
			{:else}<p>Se abre cuando Villamona esté en ninidev20.dev.</p>{/if}</div>
	{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(430px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; overflow-y: auto; } section > * { flex-shrink: 0; }
	header { display: flex; align-items: center; } h2 { font-size: 34px; flex: 1; } h3 { font-size: 26px; } label { font-weight: 800; margin-top: 4px; } .modo { background: var(--papel2); padding: 9px 12px 12px; display: flex; flex-direction: column; gap: 7px; } .modo p { margin: 0; }
	.codigo { font: 400 52px/1 Jersey, monospace; letter-spacing: 0.12em; background: var(--papel2); padding: 10px; user-select: text; } ul { margin: 0; padding: 6px 12px; list-style: none; background: #d9f6f1; } li, .soy { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 3px 0; } .fila { flex-wrap: nowrap; }
	input { flex: 1; width: 100%; border: 3px solid var(--linea); border-radius: 0; background: #fff; padding: 8px 10px; font-size: 20px; min-height: 48px; user-select: text; -webkit-user-select: text; }
</style>
