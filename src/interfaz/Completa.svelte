<script lang="ts">
	// Lo que trae el juego completo. Se abre al tocar cualquier candado de la demo, y dice «Muy pronto» hasta que
	// la cuenta de ninidev20.dev lo ponga a la venta: entonces sale el precio y el botón, que lleva a pagar allá.
	import { onMount } from 'svelte';
	import { ENTRAR, precioHoy } from '../juego/cuenta';
	import type { Juego } from '../juego/juego.svelte';
	import { casaInicial, TIPOS } from '../nucleo/casa';
	import { COLECCIONES, VENTA } from '../nucleo/muebles';
	import { OFICIOS } from '../nucleo/oficios/comun';
	import { PEINADOS, PRENDAS } from '../nucleo/ropa';
	import { VECINOS } from '../nucleo/vecinos';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props(), precio = $state<string | null>(null);
	onMount(async () => { precio = await precioHoy(); });
	const TRAE = [
		['mapa', 'El centro, el cerro y la playa', 'Tres barrios más, con café, mirador, faro y mar para nadar'], ['casa', `${TIPOS.length} casas para mudarte`, 'Con patio, de altos, apartamento, cabaña y un bote'],
		['sol', 'La granja entera', 'Dieciséis siembras, cinco animales, miel y cuatro veces más tierra'], ['huella', 'Seis mascotas', 'Se adoptan, se visten y te siguen'], ['rueda', 'Cinco vehículos', 'Patines, bici, moto, carrito y lancha'],
		['percha', `${PRENDAS.length} prendas y ${PEINADOS.length} peinados`, 'Y tintes de dos colores y maquillaje'], ['estrella', `${VENTA.length} muebles`, `Con ${COLECCIONES.length} colecciones y tus fotos en la pared`],
		['nota', `${VECINOS.length} vecinos y ${OFICIOS.length} trabajos`, 'Cada vecino con su historia de cinco capítulos']
	] as const;
</script>
<div class="telon"><section class="cuadro" aria-label="El juego completo">
	<header><h2>El juego completo <span class="pronto">{precio ?? 'Muy pronto'}</span></h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda cuerpo">
		{#if j.vende?.por}<p class="porque"><Icono n="candado" t={20} a="#ffb52e" />{j.vende.por}</p>{/if}
		<div class="casas" aria-hidden="true">{#each ['altos', 'cabana', 'bote'] as const as t (t)}<div><Retrato pide={() => j.retratos.casa(t, { ...casaInicial('', t).fachada })} /></div>{/each}</div>
		<ul>{#each TRAE as [i, t, d] (t)}<li><Icono n={i} t={24} a="#ffb52e" /><p><b>{t}</b><small>{d}</small></p></li>{/each}</ul>
	</div>
	<p class="nota">{j.guardaMas ? 'Lo que ya ganaste sigue siendo tuyo y lo puedes usar. Lo que falta se abre con el juego completo.' : 'Sigues con tu misma partida, tu casa y tus monedas.'} {precio ? 'Es un solo pago.' : ''} ¿Te invitaron a probarlo? <a href={ENTRAR}>Entra a tu cuenta</a>.</p>
	<footer><button class="boton" class:va={!precio} onclick={() => j.cerrar()}>Seguir jugando</button>{#if precio}<a class="boton va" href="/cuenta?comprar=villamona">Comprar</a>{/if}</footer>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; z-index: 5; } section { max-height: 100%; width: min(520px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 8px; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 34px; flex: 1; } .cuerpo { min-height: 0; } .porque { display: flex; gap: 8px; align-items: center; margin: 0 0 8px; padding: 7px 10px; background: #fff0c4; font-weight: 800; }
	.casas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 8px; } .casas > div { background: #bfeaf5; box-shadow: 0 0 0 2px var(--linea); aspect-ratio: 1.25; overflow: hidden; margin: 2px; }
	ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; } li { display: flex; gap: 10px; align-items: center; background: var(--papel2); padding: 6px 10px; } li p { margin: 0; line-height: 1.2; } b { display: block; } small { font-size: 14px; } .nota { margin: 0; } .nota a { color: inherit; font-weight: 800; }
	footer { display: flex; gap: 10px; align-items: center; } footer .boton { flex: 1; justify-content: center; text-decoration: none; color: inherit; } .pronto { display: inline-block; font: 400 21px/1 Jersey, monospace; background: #35c3b8; color: #14333a; padding: 3px 9px 5px; vertical-align: middle; white-space: nowrap; }
	@media (max-height: 480px) { .casas { display: none; } h2 { font-size: 27px; } } @media (max-width: 360px) { h2 { font-size: 29px; } footer .boton { padding-inline: 6px; font-size: 20px; } }
</style>
