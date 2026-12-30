<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { ALTOS, casaInicial, TIPOS, VIVIENDAS, type Vivienda } from '../nucleo/casa';
	import { tieneCasa } from '../nucleo/partida';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let seguro: Vivienda | '' = $state('');
	const fachada = (t: Vivienda) => (j.p.casa.tipo === t ? j.p.casa : (j.p.otras.find((c) => c.tipo === t) ?? casaInicial('', t))).fachada;
</script>
<div class="telon"><section class="cuadro" aria-label="Casas">
	<header><h2>Casas</h2><span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<p class="nota">Cada casa se queda como la dejes. Lo que tengas guardado se va contigo.</p>
	<div class="rueda lista">{#each TIPOS as t (t)}{@const v = VIVIENDAS[t]}{@const mia = tieneCasa(j.p, t)}{@const aqui = j.p.casa.tipo === t}
		<article class:aqui><div class="foto"><Retrato pide={() => j.retratos.casa(t, { ...fachada(t) })} /></div><div class="dice"><h3>{v.nombre}</h3><p>{v.dice}</p>
			{#if aqui}<span class="vive"><Icono n="visto" t={18} />Aquí vives</span>{#if ALTOS[t] && !j.ajena}{@const a = ALTOS[t]!}{#if j.p.casa.arriba}<p>Tiene segundo piso: {a.cuartos.join(', ').toLowerCase()}.</p>{:else}<p>Le cabe un segundo piso con escalera: {a.cuartos.join(', ').toLowerCase()}. Lo de abajo se queda como está.</p><button class="boton va" disabled={j.p.dinero < a.precio} onclick={() => void j.construirAltos()}>{#if a.precio}Construirlo <Icono n="moneda" t={22} o="#fff" />{a.precio}{:else}Abrir el segundo piso{/if}</button>{#if j.p.dinero < a.precio}<p class="nota">Te faltan {a.precio - j.p.dinero}.</p>{/if}{/if}{/if}
			{:else if mia}<button class="boton mar" onclick={() => j.mudarme(t)}>Mudarme</button>
			{:else if !j.vendeCasa(t)}<button class="boton" onclick={() => j.mudarme(t)}><Icono n="candado" t={20} />En el completo</button>
			{:else if seguro === t}<div class="fila"><button class="boton va" onclick={() => { seguro = ''; j.mudarme(t); }}>Sí, comprar</button><button class="boton chico" onclick={() => (seguro = '')}>No</button></div>
			{:else}<button class="boton va" disabled={j.p.dinero < v.precio} onclick={() => (seguro = t)}>Comprar <Icono n="moneda" t={22} o="#fff" />{v.precio}</button>{#if j.p.dinero < v.precio}<p class="nota">Te faltan {v.precio - j.p.dinero}.</p>{/if}{/if}
			{#if !mia && !j.ajena && seguro !== t}<button class="boton chico ver" onclick={() => j.verMuestra(t)}>Verla por dentro</button>{/if}
		</div></article>{/each}</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(560px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 27px; } .plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.lista { display: flex; flex-direction: column; gap: 10px; min-height: 0; padding: 4px; } article { display: flex; gap: 12px; align-items: center; background: var(--papel2); padding: 6px 10px 8px; box-shadow: 0 0 0 2px #e2c796; flex: none; } .aqui { background: #d9f6f1; }
	.ver { margin-top: 5px; } .foto { width: 150px; flex: none; } .dice { flex: 1; } .dice p { margin: 3px 0 6px; font-size: 15px; line-height: 1.25; } .vive { display: inline-flex; gap: 6px; align-items: center; font: 400 23px/1 Jersey, monospace; color: var(--mar2); min-height: 40px; }
	@media (max-width: 440px) { .foto { width: 92px; } article { padding: 6px 7px 8px; gap: 8px; } .dice .boton { font-size: 20px; padding-inline: 9px; gap: 6px; } } @media (max-width: 345px) { .foto { width: 70px; } h3 { font-size: 24px; } }
	@media (max-height: 480px) { .foto { width: 104px; } h2 { font-size: 27px; } section { padding: 8px 12px; } }
</style>
