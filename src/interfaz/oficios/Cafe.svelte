<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Cafe } from '../../juego/oficios/cafe.svelte';
	import { BANDEJA, PLATOS } from '../../nucleo/oficios/cafe';
	import Icono from '../Icono.svelte';
	import Plato from './Plato.svelte';
	let { w, j }: { w: Cafe; j: Juego } = $props();
	const nombre = (p: string) => PLATOS.find((q) => q.id === p)!.nombre, DICE: Record<string, string> = { libre: 'preparar', hace: 'preparándose', listo: 'listo para recoger', quemado: 'quemado, bótalo' };
	const ico = $derived(j.ancho < 420 ? 20 : 26), va = (que: string, k: number) => w.cola.some((q) => q.que === que && q.k === k);
	const an = (n: number) => Math.max(25, (n * (ico + 2) + 12) / 2) + 5;
	const pista = $derived(w.voz ? w.voz.t : w.s.servidos === 0 ? (w.lleva.length ? (j.tactil ? 'Ahora toca su mesa.' : 'Ahora llévalo a su mesa.') : w.mesas.some((m) => m.estado === 'espera') ? (w.barra.some((b) => b.estado === 'listo') ? 'Ya está: recógelo en la barra.' : 'Prepara en la barra lo que piden.') : 'Ya viene alguien…') : '');
</script>
{#each w.barra as b, k (k)}{@const s = w.sitios.barra[k]}{#if s}
	<button class="puesto {b.estado}" class:va={va('barra', k)} style="left:{s.x}px;top:{s.y}px" aria-label="{nombre(b.plato)}: {DICE[b.estado]}" onpointerdown={(e) => { e.preventDefault(); w.ir('barra', k); }} onkeydown={(e) => { if (e.key === 'Enter') w.ir('barra', k); }}>
		{#if b.estado === 'hace'}<i style:height="{b.va * 100}%"></i>{/if}<span><Plato p={b.plato} t={ico + 6} /></span>{#if b.estado === 'quemado'}<em><Icono n="cerrar" t={18} /></em>{/if}{#if !j.tactil}<kbd>{k + 1}</kbd>{/if}
	</button>{/if}{/each}
{#each w.mesas as m, k (k)}{@const s = w.sitios.mesas[k]}{#if s && m.estado === 'espera'}
	<button class="orden" class:va={va('mesa', k)} class:apura={m.paciencia < 0.3} style="left:clamp({an(m.pide.length)}px, {s.x}px, {j.ancho - an(m.pide.length)}px);top:{s.y}px" aria-label="Mesa {k + 1}, quiere {m.pide.filter((p) => !p.ya).map((p) => nombre(p.p)).join(' y ')}" onpointerdown={(e) => { e.preventDefault(); w.ir('mesa', k); }} onkeydown={(e) => { if (e.key === 'Enter') w.ir('mesa', k); }}>
		<span class="pide">{#each m.pide as p, i (i)}<span class:ya={p.ya}><Plato p={p.p} t={ico} /></span>{/each}</span><span class="pac"><i style:width="{m.paciencia * 100}%" class:poca={m.paciencia < 0.3}></i></span>{#if !j.tactil}<kbd>{'QWER'[k]}</kbd>{/if}
	</button>{/if}{/each}
{#if pista}<p class="dicho cuadro" class:mal={w.voz && !w.voz.bien} role="status">{pista}</p>{/if}
<div class="bandeja cuadro" role="group" aria-label="Tu bandeja">{#each { length: BANDEJA } as _, k (k)}<span class="hueco">{#if w.lleva[k]}<Plato p={w.lleva[k]} t={34} />{/if}</span>{/each}<button class="boton chico" disabled={!w.lleva.length} onclick={() => w.vaciar()}>Vaciar{#if !j.tactil}<kbd>X</kbd>{/if}</button></div>
<style>
	.puesto, .orden { position: absolute; transform: translate(-50%, -50%); touch-action: none; cursor: pointer; background: var(--papel); box-shadow: 0 0 0 3px var(--linea), 0 5px 0 0 rgb(51 33 79 / 0.35); color: var(--linea); display: grid; place-items: center; overflow: visible; } .puesto { width: 48px; height: 48px; } .puesto > * { grid-area: 1 / 1; } .puesto span { position: relative; } .puesto i { position: absolute; left: 0; right: 0; bottom: 0; background: #ffd98a; } .hace span { opacity: 0.75; }
	.listo { background: var(--hoja); animation: late 0.45s infinite alternate ease-in-out; } @keyframes late { to { transform: translate(-50%, -62%) scale(1.06); } } .quemado { background: #b8abc9; } .quemado span { filter: grayscale(1) brightness(0.55); } em { position: absolute; right: -7px; top: -7px; background: var(--coral); color: #fff; padding: 2px; box-shadow: 0 0 0 2px var(--linea); }
	.orden { width: max-content; padding: 5px 6px 6px; min-width: 50px; min-height: 46px; gap: 4px; align-content: center; } .pide { display: flex; gap: 2px; justify-content: center; } .ya { opacity: 0.22; } .pac { width: 100%; height: 6px; background: var(--papel2); box-shadow: 0 0 0 1.5px var(--linea); } .pac i { display: block; height: 100%; background: var(--hoja); } .pac .poca { background: var(--coral); } .apura { animation: tiembla 0.14s infinite alternate; } @keyframes tiembla { from { margin-left: -2px; } to { margin-left: 2px; } }
	.va { box-shadow: 0 0 0 3px var(--linea), 0 0 0 7px var(--mango); } button:active { filter: brightness(0.94); } kbd { font: 400 16px/1 Jersey, monospace; } .puesto kbd, .orden kbd { position: absolute; left: -6px; top: -9px; background: var(--linea); color: #fff; padding: 1px 5px 3px; }
	.dicho { position: absolute; left: 50%; top: calc(64px + var(--a)); transform: translateX(-50%); margin: 0; padding: 7px 15px 10px; font: 400 25px/1.05 Jersey, monospace; width: max-content; max-width: calc(100vw - 30px); text-align: center; pointer-events: none; } .mal { color: var(--coral2); }
	.bandeja { position: absolute; left: 50%; bottom: calc(8px + var(--b)); transform: translateX(-50%); margin: 0; padding: 7px 9px; display: flex; gap: 8px; align-items: center; } .hueco { width: 46px; height: 46px; display: grid; place-items: center; background: var(--papel2); box-shadow: inset 0 0 0 2px #e2c796; }
	@media (max-height: 480px) { .dicho { top: 8px; left: auto; right: 10px; transform: none; font-size: 21px; padding: 4px 11px 7px; } .bandeja { left: calc(8px + var(--i)); transform: none; padding: 5px 7px; gap: 5px; } .hueco { width: 40px; height: 40px; } }
</style>
