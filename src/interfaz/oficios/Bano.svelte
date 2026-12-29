<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Bano } from '../../juego/oficios/bano.svelte';
	import { ADORNO } from '../../nucleo/mascotas';
	import Retrato from '../Retrato.svelte';
	let { w, j }: { w: Bano; j: Juego } = $props();
	const pinta = (id: string) => { const a = ADORNO.get(id)!; return j.retratos.mascota({ ...w.c.m, lleva: { [a.va]: { id, a: a.a, b: a.b } } }, '', a.va === 'espalda' ? 1.2 : 0.45); };
	const dicho = $derived(w.sacude === 'ya' ? '¡Se está sacudiendo!' : w.sacude === 'aviso' ? '¡Suelta, que se va a sacudir!' : w.fase === 'viste' ? 'Ponle lo que pidieron' : w.fase === 'sale' && w.voz ? w.voz.t : w.fase === 'llega' ? 'Aquí viene…' : w.conAgua ? 'Ahora, agua para la espuma' : j.tactil ? 'Frota el lodo con el dedo' : 'Frota el lodo con el ratón');
</script>
{#key w.c}<div class="pide cuadro"><div class="foto"><Retrato pide={() => pinta(w.c.quiere)} /></div><p><b>{w.c.m.nombre}</b>Quiere salir con: {ADORNO.get(w.c.quiere)!.nombre.toLowerCase()}</p></div>{/key}
<p class="dicho cuadro" class:mal={!!w.sacude} class:sube={w.fase === 'viste'} role="status">{dicho}</p>
{#if w.fase === 'viste'}<div class="elige cuadro">{#each w.c.elige as id, k (id)}<button class="casilla" onclick={() => w.vestir(id)}><Retrato pide={() => pinta(id)} /><span>{ADORNO.get(id)!.nombre}</span>{#if !j.tactil}<kbd>{k + 1}</kbd>{/if}</button>{/each}</div>
{:else}<div class="van cuadro" role="img" aria-label="{w.limpias} de {w.manchas.length} manchas limpias">{#each w.manchas as q, k (k)}<i class:espuma={q.paso === 1} class:lista={q.paso === 2}></i>{/each}</div>{/if}
<style>
	.pide { position: absolute; left: calc(8px + var(--i)); top: calc(62px + var(--a)); display: flex; gap: 8px; align-items: center; padding: 5px 12px 5px 5px; width: 252px; margin: 0; } .foto { width: 82px; flex: none; } .pide p { font-weight: 700; line-height: 1.2; font-size: 15px; } .pide b { display: block; font: 400 27px/1 Jersey, monospace; }
	.dicho { position: absolute; left: 50%; bottom: calc(76px + var(--b)); transform: translateX(-50%); padding: 7px 16px 10px; font: 400 26px/1.05 Jersey, monospace; white-space: nowrap; margin: 0; pointer-events: none; } .mal { background: var(--coral); color: #fff; }
	.van { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); display: flex; gap: 9px; padding: 11px 15px; pointer-events: none; } .van i { width: 21px; height: 21px; background: #7d5230; box-shadow: 0 0 0 3px var(--linea); } .van .espuma { background: #fff; } .van .lista { background: #8fdcf0; }
	.elige { position: absolute; left: 50%; bottom: calc(8px + var(--b)); transform: translateX(-50%); display: flex; gap: 6px; padding: 8px; width: min(620px, calc(100vw - 16px)); } .casilla { flex: 1; min-width: 0; position: relative; } .casilla :global(span:first-child), .casilla :global(canvas), .casilla :global(img) { max-width: 104px; margin: 0 auto; } .casilla span { font-size: 13px; line-height: 1.05; } kbd { position: absolute; right: 5px; top: 3px; font: 400 17px/1 Jersey, monospace; opacity: 0.7; }
	.dicho.sube { bottom: calc(178px + var(--b)); }
	@media (max-width: 480px) { .dicho { font-size: 22px; } .elige { flex-wrap: wrap; } .casilla { flex: 1 1 28%; } .dicho.sube { bottom: auto; top: calc(166px + var(--a)); } .pide { width: 222px; } .foto { width: 70px; } .casilla :global(span:first-child) { max-width: 92px; margin: 0 auto; } }
	@media (max-height: 480px) { .pide { width: 216px; top: calc(54px + var(--a)); } .foto { width: 58px; } .dicho { bottom: calc(58px + var(--b)); font-size: 22px; } .van { bottom: calc(8px + var(--b)); padding: 8px 12px; } .elige { width: min(470px, 62vw); left: auto; right: calc(8px + var(--d)); transform: none; } .dicho.sube { bottom: auto; top: calc(8px + var(--a)); left: 62%; } .casilla :global(span:first-child) { max-width: 74px; margin: 0 auto; } }
</style>
