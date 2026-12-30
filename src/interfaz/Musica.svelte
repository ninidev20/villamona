<script lang="ts">
	// Escoger la música: se toca una para oírla, y se queda solo si se le dice que sí.
	import { onDestroy } from 'svelte';
	import type { Juego } from '../juego/juego.svelte';
	import { musicaEnDemo, type Musica } from '../nucleo/musica';
	import Icono from './Icono.svelte';
	import { GRUPOS, nombreDe } from './musicas';
	let { j }: { j: Juego } = $props(), oye = $state<Musica | null>(null);
	const puesta = $derived(j.p.ajustes.disco), abierta = (q: Musica) => j.completa || musicaEnDemo(q) || q === puesta;
	const volumen = (v: number) => { j.p.ajustes.musica = v; j.sonido.musica = v; j.sonido.ajustar(); j.guardarPronto(); };
	const oir = (q: Musica) => { oye = q === oye ? null : q; j.sonido.prueba = oye; j.sonido.ultimo = performance.now(); if (oye && oye !== 'nada' && j.p.ajustes.musica < 0.05) volumen(0.5); };
	const poner = () => { if (!oye) return; if (!abierta(oye)) { j.verCompleta(`«${nombreDe(oye)}» viene en el juego completo.`); return; } j.p.ajustes.disco = oye; j.sonido.elige = oye; j.guardarPronto(); j.decir(oye === 'nada' ? 'Listo: sin música' : `Listo: suena ${nombreDe(oye)}`); oye = null; j.sonido.prueba = null; };
	onDestroy(() => { j.sonido.prueba = null; });
</script>
<div class="telon"><section class="cuadro" aria-label="La música">
	<header><h2>La música</h2><label>Volumen<input type="range" min="0" max="1" step="0.05" value={j.p.ajustes.musica} oninput={(e) => volumen(+e.currentTarget.value)} /></label><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda cuerpo">{#each GRUPOS as g (g.nombre)}{#if g.nombre}<h3>{g.nombre}</h3>{/if}<div class="lista">{#each g.l as q (q.id)}<button class="disco" class:oye={oye === q.id} class:puesta={puesta === q.id} aria-pressed={oye === q.id} onclick={() => oir(q.id)}><i class="cara" style:--a={g.a}><Icono n={abierta(q.id) ? (q.id === 'nada' ? 'cerrar' : q.id === 'auto' ? 'casa' : 'musica') : 'candado'} t={22} a={abierta(q.id) ? '#fff' : '#ffbf3c'} /></i><span><b>{q.nombre}</b><small>{q.dice}</small></span>{#if oye === q.id && q.id !== 'nada'}<i class="barras" aria-hidden="true"><u></u><u></u><u></u></i>{:else if puesta === q.id}<em>Puesta</em>{/if}</button>{/each}</div>{/each}</div>
	<footer role="status">{#if oye && oye !== puesta}<span>{oye === 'nada' ? 'Así queda, sin música.' : `Oyes ${nombreDe(oye)}.`}</span><button class="boton va" onclick={poner}>{#if abierta(oye)}<Icono n="visto" t={22} />Dejar esta{:else}<Icono n="candado" t={22} a="#ffbf3c" />En el completo{/if}</button>{:else}<span>Toca una para oírla. La que dejes se guarda con tu partida.</span>{/if}</footer>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(720px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 8px; }
	header { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; flex: none; } h2 { font-size: 34px; flex: 1; line-height: 0.95; } h3 { font-size: 25px; margin: 12px 0 5px; } .cuerpo { min-height: 0; padding: 3px 6px 6px 3px; }
	label { display: grid; grid-template-columns: 84px 1fr; align-items: center; font-weight: 800; flex: 1 0 100%; order: 1; } input { width: 100%; accent-color: var(--mar2); height: 40px; touch-action: none; }
	.lista { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); gap: 8px; }
	.disco { display: flex; align-items: center; gap: 9px; min-height: 56px; padding: 5px 9px 5px 5px; border: 0; background: var(--papel2); box-shadow: 0 0 0 2px #e0c690; color: inherit; font: inherit; text-align: left; cursor: pointer; min-width: 0; } .disco span { flex: 1; min-width: 0; display: flex; flex-direction: column; line-height: 1.15; } .disco b { font: 400 25px/1 Jersey, monospace; } small { font-size: 14px; font-weight: 700; }
	.puesta { background: #d9f6f1; box-shadow: 0 0 0 2px #9fd8cd; } .oye { background: var(--mango); box-shadow: 0 0 0 3px var(--linea); } em { font: 400 20px/1 Jersey, monospace; background: var(--mar2); color: #fff; padding: 3px 7px; }
	.cara { width: 44px; height: 44px; flex: none; display: grid; place-items: center; background: var(--a); box-shadow: inset 0 0 0 2px var(--linea); }
	.barras { display: flex; align-items: flex-end; gap: 3px; height: 24px; flex: none; } u { width: 5px; height: 100%; background: var(--linea); transform-origin: bottom; animation: suena 0.7s infinite steps(4) alternate; } u:nth-child(2) { animation-delay: -0.35s; animation-duration: 0.5s; } u:nth-child(3) { animation-delay: -0.2s; animation-duration: 0.9s; } @keyframes suena { from { transform: scaleY(0.25); } to { transform: scaleY(1); } }
	footer { flex: none; display: flex; align-items: center; gap: 10px; min-height: 52px; font-weight: 800; line-height: 1.2; } footer span { flex: 1; } footer .boton { flex: none; } footer span { min-width: 0; }
	@media (max-width: 345px) { footer .boton { font-size: 21px; padding-inline: 9px; } }
	@media (max-width: 480px) { section { padding: 11px; } h2 { font-size: 29px; } }
	@media (max-height: 480px) and (orientation: landscape) { section { padding: 8px 12px; gap: 3px; } h2 { font-size: 26px; } label { flex: 1; order: 0; } h2 { flex: none; } input { height: 30px; } footer { min-height: 46px; } h3 { margin: 7px 0 4px; } }
</style>
