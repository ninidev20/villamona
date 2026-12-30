<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { enlaceDe } from '../juego/grupo';
	import { hayAmigos, invitarAmigos } from '../juego/amigos';
	import { hayCanal } from '../juego/red';
	import { escribeApodo, TOPE_PLAZA } from '../nucleo/linea';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let codigo = $state(''), copiado = $state(false), echa = $state(''); const via = hayCanal();
	const LUGAR: Record<string, string> = { calle: 'en la calle', centro: 'en el centro', cerro: 'en el cerro', playa: 'en la playa', pueblito: 'en el pueblito', casa: 'en la casa', fuera: 'ocupado con algo' };
	const donde = (g: { id: string; lugar: string }) => LUGAR[g.lugar] && !j.enGrupo ? LUGAR[g.lugar] : j.dondeAnda(g.id).replace(/^E/, 'e') || LUGAR[g.lugar] || '';
	const enlace = $derived(j.sala ? enlaceDe(j.sala.codigo) : ''), porEnlace = via !== 'claude';
	async function copiar() { try { await navigator.clipboard.writeText(porEnlace ? enlace : j.sala!.codigo); copiado = true; setTimeout(() => (copiado = false), 2500); } catch { copiado = false; } }
	function sacar(id: string) { if (echa !== id) { echa = id; return; } echa = ''; j.echar(id); }
</script>
{#snippet fiesta()}{#if j.enCasa && !j.ajena}{#if j.juntos.aqui}<button class="boton chico" onclick={() => j.juntos.acabar()}>Terminar la fiesta</button>{:else}<button class="boton chico mar" onclick={() => { j.panel = ''; j.juntos.empezar(); }}><Icono n="estrella" t={18} />Hacer una fiesta con piñata</button>{/if}{/if}{/snippet}
<div class="telon"><section class="cuadro" aria-label="Jugar con más gente">
	<header><h2>{j.sala?.plaza ? 'La plaza' : j.enGrupo ? 'El pueblito' : j.sala ? 'Tu gente' : '¿Con quién juegas?'}</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if j.sala?.plaza}
		{#if j.sala.estado === 'lista'}<p>{j.sala.gente.length ? `Hay ${j.sala.gente.length + 1} de ${TOPE_PLAZA} en la plaza.` : 'Por ahora no hay nadie más. Si alguien llega, te lo encuentras en el centro.'}</p>{:else}<p>Buscando una plaza con gente…</p>{/if}
		<div class="soy"><span>Aquí te llamas <b>{escribeApodo(j.apodo)}</b></span><button class="boton chico" onclick={() => j.otroApodo()}>Cambiar</button></div>
		{#if j.sala.gente.length}<ul>{#each j.sala.gente as g (g.id)}<li><b>{g.nombre}</b> <button class="boton chico" aria-label="Ver qué hacer con {g.nombre}" onclick={() => { j.persona = { id: g.id, nombre: g.nombre }; j.panel = 'persona'; }}>Ver</button></li>{/each}</ul>{/if}
		<p class="nota">Nadie ve tu nombre ni entra a tu casa sin que le invites. Se habla con gestos y frases.</p>
		{#if j.lugar !== 'centro'}<button class="boton va" onclick={() => { j.panel = ''; j.ir('centro'); }}>Ir al centro</button>{/if}
		<button class="boton peligro" onclick={() => j.salirDeSala()}>Salir de la plaza</button>
	{:else if j.sala}
		{#if j.sala.soyDueno && j.sala.anonima}<p>Tu casa está abierta solo para quien invitaste.</p>
		{:else if j.sala.soyDueno}<p>Dale este código a tus amigos. Cada quien llega con su propia casa.</p><button class="codigo" onclick={copiar} aria-label="Copiar el código {j.sala.codigo}">{j.sala.codigo}</button><button class="boton mar" onclick={copiar}><Icono n={copiado ? 'visto' : 'copiar'} t={22} />{copiado ? 'Copiado' : porEnlace ? 'Copiar enlace' : 'Copiar código'}</button>{#if hayAmigos()}<button class="boton va" onclick={() => invitarAmigos(copiar)}><Icono n="amigos" t={22} />Invitar amigos</button>{/if}
		{:else if j.enGrupo}<p>{j.sala.estado === 'lista' ? 'Tu casa está aquí mientras juegas con ellos, y todo se te sigue guardando.' : 'Buscando el pueblito…'}</p>
		{:else}<p>{j.sala.estado === 'lista' ? `Estás en casa de ${j.sala.dueno}. ${j.decoran ? 'Te deja decorar.' : 'Aquí solo decora quien vive en la casa.'}` : 'Buscando la casa…'}</p>{/if}
		{#if j.enGrupo && j.sala.estado === 'lista'}{@const si = j.p.ajustes.decoran}<div class="mia"><h3>Mi casa</h3><button class="boton chico" class:puesto={!j.cerrada} aria-pressed={!j.cerrada} onclick={() => j.cerrarPuerta(!j.cerrada)}>{#if !j.cerrada}<Icono n="visto" t={18} />{/if}Pueden entrar</button><button class="boton chico" class:puesto={si && !j.cerrada} aria-pressed={si} disabled={j.cerrada} onclick={() => j.ponerDecoran(!si)}>{#if si && !j.cerrada}<Icono n="visto" t={18} />{/if}Pueden mover muebles</button>{@render fiesta()}</div>
		{:else if j.sala.soyDueno}<button class="boton chico" class:puesto={j.decoran} aria-pressed={j.decoran} onclick={() => j.ponerDecoran(!j.decoran)}>{#if j.decoran}<Icono n="visto" t={18} />{/if}Pueden decorar conmigo</button>{/if}
		{#if j.sala.gente.length}<ul>{#each j.sala.gente as g (g.id)}<li><span><b>{g.nombre}</b> {donde(g)}</span>{#if j.enGrupo}<button class="boton chico" aria-label="Regalo o trabajo con {g.nombre}" onclick={() => j.amigo(g.id)}>Ver</button>{/if}{#if j.sala.soyDueno}<button class="boton chico" class:peligro={echa === g.id} onclick={() => sacar(g.id)}>{echa === g.id ? '¿Seguro?' : 'Sacar'}</button>{/if}</li>{/each}</ul>{:else if j.sala.soyDueno}<p class="nota">Todavía no llega nadie. Puedes seguir jugando mientras tanto.</p>{/if}
		{#if j.enGrupo && j.sala.estado === 'lista' && j.lugar !== 'pueblito'}<button class="boton va" onclick={() => { j.panel = ''; j.ir('pueblito'); }}>Ir al pueblito</button>{/if}
		<button class="boton peligro" onclick={() => j.salirDeSala()}>{j.enGrupo ? 'Salir del pueblito' : j.sala.soyDueno ? 'Cerrar mi casa' : 'Volver a mi barrio'}</button>
	{:else}
		<div class="modo"><h3>A tu ritmo</h3><p>Es como estás ahora. Nadie te ve y todo se guarda aquí.</p>{@render fiesta()}</div>
		<div class="modo"><h3>Con tus amigos</h3>
			{#if j.puedeInvitar}<p>Las casas de todos, hasta ocho, en un mismo pueblito. Cada quien entra a la de los demás.</p><button class="boton va" onclick={() => void j.invitar()}>Abrir el pueblito</button>
				<label for="cod">¿Te invitaron? Escribe el código</label>
				<div class="fila"><input id="cod" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="80" placeholder="Las 8 letras" bind:value={codigo} onkeydown={(e) => e.key === 'Enter' && void j.entrarASala(codigo)} /><button class="boton mar" disabled={codigo.trim().length < 8} onclick={() => void j.entrarASala(codigo)}>Llegar</button></div>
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
	.codigo { font: 400 52px/1 Jersey, monospace; letter-spacing: 0.12em; background: var(--papel2); padding: 10px; user-select: text; } ul { margin: 0; padding: 6px 12px; list-style: none; background: #d9f6f1; } .mia { background: var(--papel2); padding: 8px 12px 10px; display: flex; flex-wrap: wrap; gap: 7px; align-items: center; } .mia h3 { flex-basis: 100%; } li, .soy { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 3px 0; } .fila { flex-wrap: nowrap; }
	input { flex: 1; width: 100%; border: 3px solid var(--linea); border-radius: 0; background: #fff; padding: 8px 10px; font-size: 20px; min-height: 48px; user-select: text; -webkit-user-select: text; }
</style>
