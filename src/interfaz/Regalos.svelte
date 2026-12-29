<script lang="ts">
	// El calendario de regalos: la semana que va, con lo que trae cada día a la vista.
	import type { Juego } from '../juego/juego.svelte';
	import { MUEBLE } from '../nucleo/muebles';
	import { nombreDeRegalo, PAGINA, pagina, type Regalo } from '../nucleo/regalos';
	import { PRENDA, type Aspecto } from '../nucleo/ropa';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props(), abre: HTMLElement | undefined = $state(); $effect(() => abre?.focus());
	const n = $derived(j.p.regalos.n), hay = $derived(j.regaloHoy), acaba = $derived(!hay && n > 0 && n % 7 === 0), va = $derived(acaba ? n - 1 : n), hoja = $derived(Math.floor(va / PAGINA)), l = $derived(pagina(j.p.yo, hoja, j.completa)), de = $derived(Math.floor((va % PAGINA) / 7) * 7), semana = $derived(l.slice(de, de + 7).map((r, k) => ({ r, k: hoja * PAGINA + de + k })));
	const foto = (r: Regalo) => { if (r.t === 'mueble') { const q = MUEBLE.get(r.id)!; return j.retratos.mueble({ id: q.id, a: q.a, b: q.b, d: q.disenoA ?? 'liso' }); } const q = PRENDA.get(r.t === 'ropa' ? r.id : '')!; return j.retratos.prenda(q.id, q.a, q.b, q.d ?? 'liso', $state.snapshot(j.p.aspecto) as Aspecto); };
</script>
<div class="telon"><section class="cuadro" aria-label="Un regalo cada día">
	<header><h2>Un regalo cada día</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda dias">{#each semana as { r, k } (k)}{@const abierto = k < n}{@const toca = hay && k === n}<div class="dia" class:abierto class:toca class:grande={k % 7 === 6} aria-label="Regalo {k + 1}: {nombreDeRegalo(r)}{abierto ? ', ya es tuyo' : ''}" role="img"><b>{k + 1}</b><span class="foto">{#if r.t === 'monedas'}<i class="oro"><Icono n="moneda" t={44} /></i>{:else}<Retrato pide={() => foto(r)} />{/if}</span><small>{nombreDeRegalo(r)}</small>{#if abierto}<em><Icono n="visto" t={22} o="#fff" /></em>{/if}</div>{/each}</div>
	{#if j.regaloDicho}<p class="dicho" role="status">{j.regaloDicho}</p>{/if}
	{#if hay}<button class="boton va abre" bind:this={abre} onclick={() => j.abrirRegalo()}><Icono n="regalo" t={26} a="#ff5f86" />Abrir el de hoy</button>{:else}<p class="nota">Mañana te espera el próximo. Si faltas un día no pierdes nada: sigue aquí cuando vuelvas.</p>{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(560px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; } h2 { font-size: 34px; flex: 1; line-height: 0.95; }
	.dias { display: grid; grid-template-columns: repeat(4, 1fr); gap: 9px; min-height: 0; padding: 4px; } .grande { grid-column: span 2; }
	.dia { position: relative; background: var(--papel2); padding: 3px 4px 7px; text-align: center; box-shadow: 0 0 0 2px #e0c690; display: flex; flex-direction: column; align-items: center; } .dia b { position: absolute; left: 6px; top: 2px; font: 400 24px/1 Jersey, monospace; } .foto { width: min(100%, 92px); aspect-ratio: 1; display: block; } .oro { display: grid; place-items: center; height: 100%; } small { font-size: 14px; font-weight: 700; line-height: 1.1; }
	.abierto { background: #d9f6f1; } .abierto .foto { opacity: 0.55; } em { position: absolute; right: 4px; top: 4px; background: var(--mar2); padding: 2px; display: flex; box-shadow: 0 0 0 2px var(--linea); }
	.toca { background: var(--mango); box-shadow: 0 0 0 3px var(--linea); animation: late 1.1s infinite; } @keyframes late { 40% { transform: scale(1.04); } }
	.abre { align-self: center; font-size: 28px; } .dicho { margin: 0; text-align: center; font-weight: 800; background: #d9f6f1; padding: 7px 10px; } .nota { margin: 0; text-align: center; }
	@media (max-width: 420px) { .dias { grid-template-columns: repeat(3, 1fr); gap: 7px; } .grande { grid-column: 1 / -1; } .grande .foto { width: 84px; } }
	@media (max-height: 480px) { section { padding: 8px 12px; gap: 5px; width: min(680px, 100%); } h2 { font-size: 26px; } .dias { grid-template-columns: repeat(8, 1fr); } .grande { grid-column: span 2; } small { font-size: 12px; } .foto { width: min(100%, 64px); } .abre { font-size: 24px; } }
</style>
