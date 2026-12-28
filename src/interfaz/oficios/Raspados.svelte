<script lang="ts">
	import type { Raspados } from '../../juego/oficios/raspados.svelte';
	import { hex } from '../../nucleo/colores';
	import { ENCIMA, SIROPE } from '../../nucleo/oficios/raspados';
	import Vaso from './Vaso.svelte';
	import Icono from '../Icono.svelte';
	let { w, tactil }: { w: Raspados; tactil: boolean } = $props();
	const que = $derived(w.pide ? `${w.pide.capas.map((c) => SIROPE.get(c)!.nombre).join(', luego ')}${w.pide.encima.length ? ` + ${w.pide.encima.map((e) => ENCIMA.find((q) => q.id === e)!.nombre.toLowerCase()).join(', ').replace(/, ([^,]+)$/, ' y $1')}` : ''}` : '');
	const listo = $derived(!!w.pide && w.mio.capas.length >= w.pide.capas.length && w.mio.hielo > 0.1);
	const suelta = () => w.raspar(false);
</script>
<svelte:window onpointerup={suelta} onpointercancel={suelta} />
<div class="globo cuadro" class:vacio={!w.pide}>
	{#if w.pide}<Vaso v={w.pide} t={92} /><div class="dicho"><p>{que}</p><div class="paciencia" role="meter" aria-label="Paciencia" aria-valuenow={Math.round(w.paciencia * 100)}><i style:width="{w.paciencia * 100}%" class:poca={w.paciencia < 0.35}></i></div></div>
	{:else if w.voz}<p class="voz" class:mal={!w.voz.bien}>{w.voz.t}</p>{:else}<p class="voz">Ya viene alguien…</p>{/if}
</div>
<div class="mesa cuadro">
	<div class="hielo"><div class="medida" aria-hidden="true"><i class="lleno" style:height="{w.mio.hielo * 100}%"></i>{#if w.pide}<i class="marca" style:bottom="{(w.pide.hielo - 0.075) * 100}%"></i>{/if}</div>
		<button class="boton mar grande" class:hundido={w.raspando} disabled={!w.pide} onpointerdown={(e) => { e.preventDefault(); w.raspar(true); }} oncontextmenu={(e) => e.preventDefault()}>Hielo{#if !tactil}<kbd>Espacio</kbd>{/if}</button></div>
	<div class="cosas">
		<div class="siropes" style:--n={w.siropes.length}>{#each w.siropes as s, k (s.id)}<button class="frasco" style:--c={hex(s.c)} disabled={!w.pide} onclick={() => w.echar(s.id)}><i></i><span>{s.nombre}</span>{#if !tactil}<kbd>{k + 1}</kbd>{/if}</button>{/each}</div>
		<div class="fila bajo">{#each w.encimas as e, k (e.id)}<button class="boton chico" class:puesto={w.mio.encima.includes(e.id)} aria-pressed={w.mio.encima.includes(e.id)} disabled={!w.pide} onclick={() => w.poner(e.id)}>{e.nombre}{#if !tactil}<kbd>{w.siropes.length + k + 1}</kbd>{/if}</button>{/each}<span class="aire"></span><button class="boton chico" aria-label="Botar y empezar otro" disabled={w.mio.hielo === 0} onclick={() => w.botar()}><Icono n="cerrar" t={16} />Botar</button></div>
	</div>
	<button class="boton va entregar" class:late={listo} disabled={!w.pide || w.mio.hielo === 0} onclick={() => w.entregar()}>Entregar</button>
</div>
<style>
	.globo { position: absolute; left: 50%; top: calc(64px + var(--a)); transform: translateX(-50%); display: flex; align-items: center; gap: 12px; padding: 8px 16px 8px 10px; width: min(330px, calc(100vw - 24px)); margin: 0; min-height: 108px; } .vacio { min-height: 0; padding: 12px 16px; }
	.dicho { flex: 1; } .dicho p { font: 400 25px/1.02 Jersey, monospace; margin-bottom: 9px; } .voz { font: 400 26px/1.05 Jersey, monospace; flex: 1; text-align: center; } .mal { color: var(--coral2); }
	.paciencia { height: 10px; background: var(--papel2); box-shadow: 0 0 0 2px var(--linea); } .paciencia i { display: block; height: 100%; background: var(--hoja); } .paciencia .poca { background: var(--coral); }
	.mesa { position: absolute; left: 50%; transform: translateX(-50%); bottom: calc(8px + var(--b)); width: min(820px, calc(100vw - 18px)); margin: 0; padding: 9px; display: flex; gap: 10px; align-items: stretch; }
	.hielo { display: flex; gap: 7px; } .medida { width: 22px; flex: none; position: relative; background: #fff; box-shadow: 0 0 0 3px var(--linea); margin: 3px; } .lleno { position: absolute; left: 0; right: 0; bottom: 0; background: #8fd8f5; } .marca { position: absolute; left: -5px; right: -5px; height: 15%; background: rgb(79 174 94 / 0.55); box-shadow: 0 0 0 2px var(--linea); }
	.grande { font-size: 27px; min-width: 98px; height: auto; flex-direction: column; gap: 5px; touch-action: none; } .hundido { transform: translateY(2px); filter: brightness(0.92); }
	.cosas { flex: 1; display: flex; flex-direction: column; gap: 5px; justify-content: space-between; } .siropes { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 5px; }
	.frasco { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; min-height: 62px; padding: 5px 2px 3px; background: var(--papel2); font-weight: 800; font-size: 13px; line-height: 1; box-shadow: 0 0 0 2px #e2c796; } .frasco i { width: 26px; height: 34px; background: var(--c); box-shadow: inset 5px 0 0 rgb(255 255 255 / 0.35), inset 0 -6px 0 rgb(51 33 79 / 0.16), 0 0 0 2px var(--linea), 0 -7px 0 -2px var(--papel), 0 -7px 0 0 var(--linea); margin-top: 7px; } .frasco:active:not(:disabled) { transform: translateY(2px); background: #ffdca0; }
	kbd { font: 400 15px/1 Jersey, monospace; opacity: 0.7; } .frasco kbd { position: absolute; right: 3px; top: 2px; }
	.bajo { gap: 3px; flex-wrap: nowrap; } .aire { flex: 1; } .entregar { font-size: 28px; padding-inline: 18px; } .late { animation: late 0.7s infinite alternate; } @keyframes late { to { filter: brightness(1.12); transform: scale(1.03); } }
	@media (max-width: 700px) { .mesa { flex-wrap: wrap; gap: 7px; } .cosas { order: -1; flex-basis: 100%; } .hielo { flex: none; } .grande { min-height: 62px; } .entregar { flex: 1; min-width: 0; min-height: 62px; } .bajo .boton { padding-inline: 8px; } }
	@media (max-width: 400px) { .bajo .boton { font-size: 17px; gap: 5px; padding-inline: 6px; margin: 2px; } .frasco { font-size: 11px; } }
	@media (max-height: 480px) { .globo { top: 6px; left: auto; right: 64px; transform: none; min-height: 0; width: 262px; padding: 5px 10px 5px 6px; } .globo :global(svg) { height: 70px; width: 41px; } .dicho p { font-size: 21px; margin-bottom: 6px; } .mesa { padding: 5px; } .frasco { min-height: 54px; } .frasco i { height: 26px; } }
</style>
