<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { CLASES, MUEBLE, MUEBLES, type Clase } from '../nucleo/muebles';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let clase: Clase = $state('sentarse'), ver: string = $state('');
	$effect(() => { if (j.enTienda) { ver = j.enTienda; clase = MUEBLE.get(j.enTienda)?.clase ?? clase; } });
	const lista = $derived(MUEBLES.filter((m) => m.clase === clase && !m.fijo)), m = $derived(ver ? MUEBLE.get(ver) : undefined), tengo = $derived(m ? [...j.p.casa.objetos, ...j.p.casa.almacen].filter((o) => o.id === m.id).length : 0);
	const foto = (id: string) => { const q = MUEBLE.get(id)!; return j.retratos.mueble({ id, a: q.a, b: q.b, d: q.disenoA ?? 'liso' }); };
</script>
<section class="panel cuadro" aria-label="Mueblería">
	<header><h2>Mueblería</h2><span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if m}
		<div class="ficha">{#key m.id}<div class="grande"><Retrato pide={() => foto(m.id)} /></div>{/key}<div><h3>{m.nombre}</h3><p class="nota">{tengo ? `Ya tienes ${tengo}. ` : ''}Se puede pintar{m.tela ? ' y ponerle diseño' : ''}.</p><button class="boton va" disabled={j.p.dinero < m.precio} onclick={() => j.comprar(m.id)}>Comprar <Icono n="moneda" t={22} o="#fff" />{m.precio}</button></div></div>
	{/if}
	<nav class="tira">{#each CLASES as c (c.id)}<button class="boton chico" class:puesto={clase === c.id} aria-pressed={clase === c.id} onclick={() => (clase = c.id)}>{c.nombre}</button>{/each}</nav>
	<div class="cuerpo rueda"><div class="rejilla">{#each lista as q (q.id)}<button class="casilla" class:puesto={ver === q.id} class:lejos={j.p.dinero < q.precio} onclick={() => { ver = q.id; j.sonido.son('toque'); }}><Retrato pide={() => foto(q.id)} /><span>{q.nombre}</span><em><Icono n="moneda" t={16} />{q.precio}</em></button>{/each}</div></div>
</section>
<style>
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); bottom: calc(10px + var(--b)); width: min(420px, 44vw); display: flex; flex-direction: column; padding: 12px 8px 8px 12px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 34px; flex: 1; } h3 { font-size: 27px; } .plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.ficha { display: flex; gap: 12px; align-items: center; background: #d9f6f1; padding: 6px 10px; } .grande { width: 112px; flex: none; } .ficha .nota { margin: 3px 0 5px; }
	.cuerpo { flex: 1; min-height: 0; padding-right: 4px; } .rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; padding: 8px 6px; }
	.casilla { display: flex; flex-direction: column; align-items: center; background: var(--papel2); padding: 2px 3px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; box-shadow: 0 0 0 2px #e2c796; } .casilla.puesto { box-shadow: 0 0 0 3px var(--linea); background: #d9f6f1; } .casilla em { font: 400 20px/1 Jersey, monospace; display: flex; gap: 4px; align-items: center; margin-top: 4px; } .lejos em { color: var(--coral2); }
	@media (orientation: portrait) { .panel { left: 0; right: 0; bottom: 0; top: auto; height: 56%; width: auto; margin: 0; padding: 10px 8px calc(8px + var(--b)); } h2 { font-size: 28px; } .rejilla { grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); } .grande { width: 88px; } }
	@media (max-height: 480px) and (orientation: landscape) { .panel { width: min(430px, 52vw); padding: 7px; gap: 2px; } h2 { font-size: 25px; } .grande { width: 74px; } .ficha { padding: 2px 8px; } .ficha .nota { display: none; } }
	@media (orientation: landscape) and (min-height: 481px) { nav.tira { flex-wrap: wrap; overflow: visible; } }
</style>
