<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { PREMIO } from '../nucleo/pasarela';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	const t = $derived(j.tema), van = $derived(j.fallo?.bien ?? j.gustos), n = $derived(van.filter(Boolean).length), hoy = $derived(j.hoyPasarela);
	const DICE = ['Hmm. Tiene… intención. Vuelve a intentarlo.', 'Por ahí va la cosa. Le falta una vueltica.', '¡Casi me caigo de la silla! Un detallito más y lloro.', '¡Eso es! Apaguen todo, ya vi lo que tenía que ver.'];
</script>
{#if j.desfile && !j.fallo}
	<button class="salta" aria-label="Saltar el desfile" onclick={() => j.desfile?.saltar()}><span>Toca para saltar</span></button>
{:else}
	<section class="panel cuadro" class:sobre={!!j.desfile} role="dialog" aria-label="La pasarela de Fito">
		<header><h2>{j.fallo ? 'Fito dice' : 'La pasarela'}</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
		{#if j.fallo}<div class="estrellas" aria-label="{n} de 3 estrellas">{#each [0, 1, 2] as k (k)}<span class:si={k < n} style:--k={k}><Icono n="estrella" t={54} a={k < n ? '#ffbf3c' : '#e2c796'} /></span>{/each}</div><p class="dice">«{DICE[n]}»</p>
		{:else}<p class="hoy">Hoy: <b>{t.nombre}</b></p><p class="dice">«{t.dice}»</p>{/if}
		<ul>{#each t.gustos as g, k (g.dice)}<li class:si={van[k]}><Icono n={van[k] ? 'visto' : 'cerrar'} t={20} /><span>{g.dice}</span></li>{/each}</ul>
		{#if j.fallo}<p class="paga">{#if j.fallo.paga}<Icono n="moneda" t={24} />+{j.fallo.paga}{:else}Hoy ya cobraste eso. Mejora para ganar más.{/if}</p>
		{:else}<p class="nota">{hoy < 0 ? `Fito paga hasta ${PREMIO[3]} por día.` : hoy === 3 ? 'Hoy ya te llevaste las tres estrellas. Mañana hay otro tema.' : `Hoy llevas ${hoy} de 3. Si lo mejoras, te paga la diferencia.`}</p>{/if}
		<div class="fila fin">{#if j.fallo}<button class="boton" onclick={() => { j.dejarPasarela(); j.abrirPasarela(); }}>{n < 3 ? 'Probar otra vez' : 'Ver el tema'}</button><button class="boton va" onclick={() => j.cerrar()}>Listo</button>
		{:else}<button class="boton" onclick={() => j.vestir('vestir', 'pasarela')}><Icono n="percha" t={24} />Cambiarme</button><button class="boton va" onclick={() => j.desfilar()}>Desfilar</button>{/if}</div>
	</section>
{/if}
<style>
	.panel { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: min(440px, calc(100vw - 24px)); max-height: calc(100% - 20px); overflow: hidden auto; padding: 12px 14px 14px; margin: 0; display: flex; flex-direction: column; gap: 8px; }
	.sobre { left: auto; right: calc(14px + var(--d)); transform: translateY(-50%); width: min(380px, 42vw); }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } .hoy { font-size: 18px; } .hoy b { font: 400 29px/1 Jersey, monospace; color: var(--coral2); } .dice { font-weight: 700; }
	ul { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 5px; } li { display: flex; gap: 9px; align-items: center; background: var(--papel2); padding: 8px 10px; font-weight: 800; line-height: 1.2; min-height: 44px; box-shadow: 0 0 0 2px #e2c796; } li.si { background: #d9f6f1; box-shadow: 0 0 0 2px var(--mar2); } li :global(svg) { flex: none; } li:not(.si) :global(svg) { opacity: 0.4; }
	.estrellas { display: flex; justify-content: center; gap: 6px; } .estrellas .si { animation: sale 0.4s calc(var(--k) * 0.18s) cubic-bezier(0.2, 1.7, 0.4, 1) backwards; } @keyframes sale { from { transform: scale(0) rotate(-40deg); } }
	.paga { display: flex; justify-content: center; align-items: center; gap: 7px; font: 400 27px/1.1 Jersey, monospace; text-align: center; } .fin { justify-content: flex-end; }
	.salta { position: absolute; inset: 0; width: 100%; } .salta span { position: absolute; left: 50%; bottom: calc(22px + var(--b)); transform: translateX(-50%); background: rgb(51 33 79 / 0.7); color: #fff; padding: 6px 14px; font-weight: 800; }
	@media (orientation: portrait) { .sobre { left: 0; right: 0; top: auto; bottom: 0; transform: none; width: auto; max-height: 56%; padding-bottom: calc(12px + var(--b)); } }
	@media (max-height: 480px) { h2 { font-size: 26px; } .panel { padding: 8px 10px; gap: 4px; } li { min-height: 32px; padding: 4px 9px; } .estrellas :global(svg) { width: 34px; height: 34px; } .sobre { width: 46vw; } }
</style>
