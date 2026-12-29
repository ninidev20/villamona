<script lang="ts">
	// El calendario de regalos: los treinta a la vista desde el primer día, con el de hoy y el de mañana aparte y grandes.
	import type { Juego } from '../juego/juego.svelte';
	import { MUEBLE } from '../nucleo/muebles';
	import { calendario, esGrande, nombreDeRegalo, PAGINA, type Regalo } from '../nucleo/regalos';
	import { PRENDA, type Aspecto } from '../nucleo/ropa';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props(), abre: HTMLElement | undefined = $state(), dias: HTMLElement | undefined = $state(), mira = $state(-1);
	$effect(() => abre?.focus({ preventScroll: true }));
	const l = $derived(calendario(j.p)), van = $derived(j.p.regalos.n % PAGINA), hay = $derived(j.regaloHoy), hoy = $derived(hay ? van : van - 1), otro = $derived(mira >= 0 && mira !== hoy && mira < l.length ? mira : hoy + 1);
	$effect(() => { const q = dias?.querySelector<HTMLElement>('.hoy, .manana'); if (dias && q) dias.scrollTop = Math.max(0, q.offsetTop - dias.offsetTop - q.offsetHeight); });
	const foto = (r: Regalo) => { if (r.t === 'mueble') { const q = MUEBLE.get(r.id)!; return j.retratos.mueble({ id: q.id, a: q.a, b: q.b, d: q.disenoA ?? 'liso' }); } const q = PRENDA.get(r.t === 'ropa' ? r.id : '')!; return j.retratos.prenda(q.id, q.a, q.b, q.d ?? 'liso', $state.snapshot(j.p.aspecto) as Aspecto); };
	const cuando = (k: number) => (k === hoy ? 'Hoy' : k === hoy + 1 ? 'Mañana' : `Día ${k + 1}`);
</script>
{#snippet cara(r: Regalo, t: number)}{#if r.t === 'monedas'}<i class="oro"><Icono n="moneda" {t} /></i>{:else}{#key r.id}<Retrato pide={() => foto(r)} />{/key}{/if}{/snippet}
{#snippet ficha(k: number, es: boolean)}<div class="ficha" class:es class:sigue={!es} class:abierto={k < van}><span class="foto">{@render cara(l[k], 56)}</span><div><b>{cuando(k)}</b><span>{nombreDeRegalo(l[k])}</span></div>{#if k < van}<em><Icono n="visto" t={22} o="#fff" /></em>{/if}</div>{/snippet}
<div class="telon"><section class="cuadro" aria-label="Un regalo cada día">
	<header><h2>Un regalo cada día</h2><span class="van">{van} de {PAGINA}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if l.length}<div class="todo">
		<div class="lado">
			<div class="dos">{#if hoy >= 0}{@render ficha(hoy, true)}{:else}<div class="ficha es abierto"><span class="foto"><i class="oro"><Icono n="visto" t={48} /></i></span><div><b>Hoy</b><span>Ya abriste el tuyo</span></div></div>{/if}{#if otro < l.length}{@render ficha(otro, false)}{:else}<div class="ficha sigue"><span class="foto"><i class="oro"><Icono n="regalo" t={52} a="#ff5f86" /></i></span><div><b>Mañana</b><span>Otro calendario, con 30 premios nuevos</span></div></div>{/if}</div>
			{#if j.regaloDicho}<p class="dicho" role="status">{j.regaloDicho}</p>{/if}
			{#if hay}<button class="boton va abre" bind:this={abre} onclick={() => { mira = -1; j.abrirRegalo(); }}><Icono n="regalo" t={26} a="#ff5f86" />Abrir el de hoy</button>{:else}<p class="nota">Mañana te espera el próximo. Si faltas un día no pierdes nada.</p>{/if}
		</div>
		<div class="rueda dias" bind:this={dias}>{#each l as r, k (k)}{@const abierto = k < van}<button class="dia" class:abierto class:hoy={k === hoy && hay} class:manana={k === hoy + 1} class:grande={esGrande(k)} class:puesto={k === otro && mira >= 0} aria-label="Día {k + 1}: {nombreDeRegalo(r)}{abierto ? ', ya es tuyo' : ''}" title={nombreDeRegalo(r)} onclick={() => { mira = k; j.sonido.son('toque'); }}><b>{k + 1}</b><span class="foto">{@render cara(r, 24)}</span>{#if k === hoy && hay}<small>Hoy</small>{:else if k === hoy + 1}<small>Mañana</small>{:else if r.t === 'monedas'}<small class="n">{r.n}</small>{/if}{#if abierto}<em><Icono n="visto" t={12} o="#fff" /></em>{/if}</button>{/each}</div>
	</div>{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(820px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; gap: 10px; flex: none; } h2 { font-size: 34px; flex: 1; line-height: 0.95; } .van { font: 400 26px/1 Jersey, monospace; white-space: nowrap; }
	.todo { display: grid; grid-template-columns: 250px 1fr; gap: 14px; min-height: 0; } .lado { display: flex; flex-direction: column; gap: 9px; min-height: 0; } .dos { display: grid; gap: 9px; }
	.ficha { position: relative; background: var(--papel2); box-shadow: 0 0 0 2px #e0c690; display: flex; align-items: center; gap: 8px; padding: 6px 8px; min-width: 0; } .ficha .foto { width: 92px; flex: none; } .ficha div { display: flex; flex-direction: column; min-width: 0; font-weight: 700; line-height: 1.15; } .ficha b { font: 400 28px/1 Jersey, monospace; } .es { background: var(--mango); box-shadow: 0 0 0 3px var(--linea); } .ficha.abierto { background: #d9f6f1; }
	.foto { aspect-ratio: 1; display: block; } .oro { display: grid; place-items: center; height: 100%; } em { position: absolute; right: 3px; top: 3px; background: var(--mar2); padding: 2px; display: flex; box-shadow: 0 0 0 2px var(--linea); }
	.dias { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; min-height: 0; padding: 4px; align-content: start; }
	.dia { position: relative; background: var(--papel2); padding: 2px; box-shadow: 0 0 0 2px #e0c690; border: 0; color: inherit; cursor: pointer; aspect-ratio: 1; display: grid; place-items: center; min-width: 0; } .dia b { position: absolute; left: 4px; top: 1px; font: 400 20px/1 Jersey, monospace; z-index: 1; text-shadow: 1px 1px 0 var(--papel2), -1px -1px 0 var(--papel2), 1px -1px 0 var(--papel2), -1px 1px 0 var(--papel2); } .dia .foto { width: 88%; } .dia em { right: 1px; top: 1px; padding: 1px; }
	small { position: absolute; inset: auto 0 0; background: var(--linea); color: #fff; font: 400 17px/1.05 Jersey, monospace; } .n { background: none; color: inherit; } .dia .oro { padding-bottom: 6%; }
	.grande { background: #ffdbe6; box-shadow: 0 0 0 2px #ff9dba; } .dia.abierto { background: #d9f6f1; box-shadow: 0 0 0 2px #9fd8cd; } .dia.abierto .foto { opacity: 0.5; } .manana { box-shadow: 0 0 0 3px var(--linea); } .hoy { background: var(--mango); box-shadow: 0 0 0 3px var(--linea); animation: late 1.1s infinite; } .puesto { box-shadow: 0 0 0 3px var(--mar2); } @keyframes late { 40% { transform: scale(1.05); } }
	.abre { align-self: center; font-size: 28px; } .dicho { margin: 0; text-align: center; font-weight: 800; background: #d9f6f1; padding: 7px 10px; } .nota { margin: 0; text-align: center; }
	@media (orientation: portrait) and (max-width: 700px) { section { padding: 11px; } h2 { font-size: 28px; } .todo { display: flex; flex-direction: column; gap: 8px; } .lado { flex: none; } .dos { grid-template-columns: 1fr 1fr; gap: 8px; } .ficha { flex-direction: column; text-align: center; gap: 2px; padding: 3px 5px 7px; font-size: 14px; } .ficha b { font-size: 24px; } .ficha .foto { width: 72px; } .dias { grid-template-columns: repeat(5, 1fr); gap: 7px; } }
	@media (max-width: 345px) { .dia small { font-size: 14px; } }
	@media (max-height: 480px) and (orientation: landscape) { section { padding: 8px 12px; gap: 5px; } h2 { font-size: 26px; } .todo { grid-template-columns: 218px 1fr; gap: 10px; } .dos, .lado { gap: 6px; } .ficha { padding: 3px 6px; font-size: 14px; } .ficha .foto { width: 58px; } .ficha b { font-size: 23px; } .abre { font-size: 23px; } .dicho, .nota { font-size: 14px; padding: 3px 6px; } }
</style>
