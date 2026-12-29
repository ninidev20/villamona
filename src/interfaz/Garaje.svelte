<script lang="ts">
	// El garaje: los vehículos que uno tiene, sus colores y, en el taller, los que se venden.
	import type { Juego } from '../juego/juego.svelte';
	import { TELAS } from '../nucleo/colores';
	import { VEHICULOS, type Vehiculo } from '../nucleo/vehiculos';
	import Colores from './Colores.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let pinta: Vehiculo | '' = $state(''), parte: 'a' | 'b' = $state('a');
	const RAPIDO = { patines: 2, bici: 3, moto: 4, lancha: 4, carro: 5 } as const, bote = $derived(j.enTaller && j.lugar === 'cerro');
	const DE = $derived(VEHICULOS.filter((v) => (v.de === 'coral') === bote)), lista = $derived(DE.filter((v) => j.enTaller || j.p.garaje[v.id]));
</script>
<div class="telon"><section class="cuadro" aria-label={bote ? 'Las lanchas' : j.enTaller ? 'El taller' : 'Mis ruedas'}>
	<header><h2>{bote ? 'Las lanchas' : j.enTaller ? 'El taller' : 'Mis ruedas'}</h2><span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda lista">{#each lista as v (v.id)}{@const g = j.p.garaje[v.id]}{@const puesto = j.p.monta === v.id}
		<article class:puesto>
			<div class="foto">{#key `${g?.a}|${g?.b}`}<Retrato pide={() => j.retratos.vehiculo(v.id, g?.a ?? v.a, g?.b ?? v.b)} />{/key}</div>
			<div class="dice"><h3>{v.nombre}</h3><p>{v.dice}</p><p class="vel" aria-label="Rapidez {RAPIDO[v.id]} de 5">Rapidez {#each [1, 2, 3, 4, 5] as k (k)}<i class:si={k <= RAPIDO[v.id]}></i>{/each}</p>
				{#if g}<div class="fila">{#if bote}<p class="nota">Te espera en la punta del muelle.</p>{:else if puesto}<button class="boton" onclick={() => j.subirse('')}>Bajarme</button>{:else}<button class="boton va" onclick={() => { j.subirse(v.id); j.cerrar(); }}>Subirme</button>{/if}<button class="boton icono" class:puesto={pinta === v.id} aria-pressed={pinta === v.id} aria-label="Pintar {v.nombre.toLowerCase()}" onclick={() => (pinta = pinta === v.id ? '' : v.id)}><Icono n="brocha" t={22} /></button></div>
				{:else if !j.completa}<button class="boton" onclick={() => j.comprarRueda(v.id)}><Icono n="candado" t={20} />En el completo</button>
				{:else}<button class="boton va" disabled={j.p.dinero < v.precio} onclick={() => j.comprarRueda(v.id)}>Comprar <Icono n="moneda" t={22} o="#fff" />{v.precio}</button>{#if j.p.dinero < v.precio}<p class="nota">Te faltan {v.precio - j.p.dinero}.</p>{/if}{/if}
			</div>
			{#if g && pinta === v.id}<div class="pinta"><div class="fila">{#each ['a', 'b'] as const as q, k (q)}<button class="boton chico" class:puesto={parte === q} aria-pressed={parte === q} onclick={() => (parte = q)}>{v.partes[k]}</button>{/each}</div><Colores l={TELAS} v={g[parte]} nombre={v.partes[parte === 'a' ? 0 : 1]} pon={(c) => j.pintarRueda(v.id, { [parte]: c })} /></div>{/if}
		</article>{/each}</div>
	{#if !j.enTaller && lista.length < DE.length}<p class="nota">Gael vende más en el taller del centro.</p>{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(540px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 27px; } .plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.lista { display: flex; flex-direction: column; gap: 10px; min-height: 0; padding: 4px; } article { display: flex; flex-wrap: wrap; gap: 4px 12px; align-items: center; background: var(--papel2); padding: 6px 10px 8px; box-shadow: 0 0 0 2px #e2c796; flex: none; } article.puesto { background: #d9f6f1; }
	.foto { width: 138px; flex: none; } .dice { flex: 1; min-width: 0; } .dice p { margin: 2px 0 5px; font-size: 15px; line-height: 1.25; } .vel { display: flex; gap: 3px; align-items: center; font-weight: 800; } .vel i { width: 15px; height: 9px; background: #e2c796; } .vel i:first-of-type { margin-left: 5px; } .vel .si { background: var(--mar); } .pinta { flex-basis: 100%; min-width: 0; }
	@media (max-width: 440px) { .foto { width: 92px; } article { padding: 6px 7px 8px; column-gap: 8px; } .dice .boton { font-size: 20px; padding-inline: 9px; } } @media (max-width: 345px) { .foto { width: 72px; } h3 { font-size: 24px; } h2 { font-size: 30px; } }
	@media (max-height: 480px) { .foto { width: 104px; } h2 { font-size: 27px; } section { padding: 8px 12px; } }
</style>
