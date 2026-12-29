<script lang="ts">
	// Hay una partida en este aparato y otra distinta en la cuenta. Se enseñan las dos y escoge la persona; la otra queda apartada.
	import type { Juego, Resumen } from '../juego/juego.svelte';
	import { LUGAR } from '../idioma';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const d = $derived(j.dos!), num = (n: number, uno: string, varios: string) => `${n.toLocaleString(LUGAR)}${n === 1 ? uno : varios}`;
	const cuando = (t: number) => (t ? `Guardada el ${new Date(t).toLocaleString(LUGAR, { day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' })}` : '');
</script>
{#snippet ficha(r: Resumen, titulo: string, boton: string, hace: () => void)}
	<div class="ficha"><h3>{titulo}</h3><div class="quien"><div class="cara"><Retrato pide={() => j.retratos.cara(r.aspecto)} /></div><p><b>{r.nombre}</b><small>{num(r.dinero, ' moneda', ' monedas')}, {num(r.dias, ' día', ' días')}</small><small>{num(r.muebles, ' mueble', ' muebles')}, {num(r.ropa, ' prenda', ' prendas')}{r.mascotas ? `, ${num(r.mascotas, ' mascota', ' mascotas')}` : ''}</small>{#if r.fecha}<small>{cuando(r.fecha)}</small>{/if}</p></div><button class="boton va" onclick={hace}>{boton}</button></div>
{/snippet}
<div class="telon"><section class="cuadro" aria-label="Escoge tu partida">
	<h2>{d.alla ? 'Hay dos partidas' : 'Esta partida es de otra cuenta'}</h2>
	<div class="rueda cuerpo">
		<p>{d.alla ? '¿Con cuál sigues? La otra no se borra: queda apartada en este aparato, y vuelves a ella desde los ajustes.' : 'Alguien más jugó aquí con su cuenta. Puedes seguir con ella en la tuya, o empezar otra.'}</p>
		<div class="dos">
			{@render ficha(d.aqui, 'La de este aparato', 'Seguir con esta', () => j.escogerPartida('aqui'))}
			{#if d.alla}{@render ficha(d.alla, 'La de tu cuenta', 'Seguir con esta', () => j.escogerPartida('alla'))}{:else}<div class="ficha"><h3>Una nueva</h3><div class="quien nueva"><Icono n="casa" t={48} a="#ffb52e" /><p>Tu propia casa, desde el principio.</p></div><button class="boton" onclick={() => j.escogerPartida('nueva')}>Empezar otra</button></div>{/if}
		</div>
	</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.55); display: flex; align-items: center; justify-content: center; padding: 12px; z-index: 9; } section { max-height: 100%; width: min(640px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 8px; } h2 { font-size: 34px; } .cuerpo { min-height: 0; } .cuerpo > p { margin: 0 0 10px; }
	.dos { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } .ficha { background: var(--papel2); padding: 10px; display: flex; flex-direction: column; gap: 8px; } h3 { font-size: 25px; margin: 0; } .quien { display: flex; gap: 10px; align-items: center; flex: 1; } .quien p { margin: 0; min-width: 0; line-height: 1.25; } b, small { display: block; } small { font-size: 14px; } .cara { width: 84px; aspect-ratio: 1; flex: none; background: #bfeaf5; box-shadow: 0 0 0 2px var(--linea); overflow: hidden; } .ficha .boton { justify-content: center; }
	@media (max-width: 560px) { .dos { grid-template-columns: 1fr; } }
</style>
