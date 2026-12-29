<script lang="ts">
	// El edificio del centro: quién vive en cada piso, y a dónde subir.
	import { INGLES } from '../idioma';
	import type { Juego } from '../juego/juego.svelte';
	import { ENTRADAS, type Entrada } from '../nucleo/adentro';
	import { tieneCasa } from '../nucleo/partida';
	import { VECINO } from '../nucleo/vecinos';
	import { VIVIENDAS } from '../nucleo/casa';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const pisos = [3, 2, 1, 0].map((n) => [n, ENTRADAS.filter((e) => e.piso === n)] as [number, Entrada[]]), aqui = $derived(j.p.casa.tipo === 'apto');
</script>
<div class="telon"><section class="cuadro" aria-label="Edificio">
	<header><h2>Edificio</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda lista">
		<div class="piso"><b class="n">4</b><div class="puertas"><div class="alto" class:mio={aqui}><span class="cara"><Icono n="casa" t={34} a="#ff6b57" /></span><p><b>{aqui ? 'Tu apartamento' : VIVIENDAS.apto.nombre}</b><small>{aqui ? 'Aquí vives' : tieneCasa(j.p, 'apto') ? 'Es tuyo' : 'En venta'}</small></p>
			{#if aqui}<button class="boton va chico" onclick={() => j.ir('casa')}>Subir</button>{:else}<span class="dos"><button class="boton mar chico" onclick={() => j.verMuestra('apto')}>Verlo</button><button class="boton chico" onclick={() => (j.panel = 'casas')}>Precio</button></span>{/if}</div></div></div>
		{#each pisos as [n, l] (n)}<div class="piso"><b class="n">{n || (INGLES ? 'G' : 'PB')}</b><div class="puertas">{#each l as e (e.id)}{@const v = VECINO.get(e.de)!}
			<button class="puerta" aria-label="Subir a la casa de {v.nombre}" onclick={() => j.ir(e.id)}><span class="cara"><Retrato pide={() => j.retratos.cara(v.aspecto)} /></span><span class="dice"><b>{v.nombre}</b><small>{j.estaEn(e.de, e.id) ? 'En casa' : e.id in j.p.conoce ? 'Salió' : 'Por conocer'}</small></span></button>{/each}</div></div>{/each}
	</div>
	<p class="nota">Aquí nadie cierra con llave. Pasa, aunque no estén.</p>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(500px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 6px; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } .lista { min-height: 0; padding: 4px; display: grid; gap: 8px; } .piso { display: flex; gap: 8px; align-items: stretch; background: var(--papel2); box-shadow: 0 0 0 2px #e2c796; padding: 6px; }
	.n { font: 400 34px/1 Jersey, monospace; width: 34px; flex: none; display: grid; place-items: center; color: var(--suave); } .puertas { flex: 1; min-width: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); gap: 6px; }
	.puerta, .alto { display: flex; align-items: center; gap: 7px; padding: 4px 6px; text-align: left; border: 0; color: inherit; font: inherit; background: var(--papel); box-shadow: 0 0 0 2px var(--linea); min-height: 58px; } .puerta { cursor: pointer; } .puerta:hover { background: #d9f6f1; } .alto { grid-column: 1 / -1; flex-wrap: wrap; } .alto p { flex: 1; margin: 0; min-width: 96px; line-height: 1.15; } .dos { display: flex; gap: 6px; } .mio { background: #d9f6f1; }
	.cara { width: 46px; flex: none; display: grid; place-items: center; } .dice { min-width: 0; line-height: 1.1; } small { display: block; font-weight: 700; font-size: 14px; color: var(--suave); } .nota { margin: 2px 4px; }
	@media (max-width: 345px) { .cara { width: 36px; } .n { width: 20px; font-size: 26px; } .puertas { grid-template-columns: repeat(auto-fit, minmax(105px, 1fr)); } } @media (max-height: 480px) { h2 { font-size: 27px; } section { padding: 8px 12px; } .puerta, .alto { min-height: 48px; } }
</style>
