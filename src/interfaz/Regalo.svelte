<script lang="ts">
	// Escoger qué regalarle a un amigo del pueblito, de lo que está guardado en casa.
	import type { Juego } from '../juego/juego.svelte';
	import { regalable } from '../juego/juntos.svelte';
	import { MUEBLE } from '../nucleo/muebles';
	import type { Objeto } from '../nucleo/casa';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props(); let cual: number | null = $state(null);
	const q = $derived(j.persona), van = $derived(new Set(j.juntos.enCamino.map((e) => e.n))), l = $derived(j.p.casa.almacen.filter((o) => regalable(o) && !van.has(o.n))), o = $derived(l.find((e) => e.n === cual));
	const cierra = () => { j.panel = ''; j.persona = null; };
</script>
<div class="telon"><section class="cuadro" aria-label="Un regalo">
	<header><h2>Un regalo para {q?.nombre ?? 'tu amigo'}</h2><button class="boton icono" aria-label="Cerrar" onclick={cierra}><Icono n="cerrar" t={20} /></button></header>
	{#if l.length}
		<p>Escoge algo de lo que tienes guardado. Lo que regalas pasa a ser suyo.</p>
		<div class="rueda rejilla">{#each l as e (e.n)}<button class="casilla" class:puesto={cual === e.n} aria-pressed={cual === e.n} onclick={() => (cual = cual === e.n ? null : e.n)}><Retrato pide={() => j.retratos.mueble($state.snapshot(e) as Objeto)} /><span>{MUEBLE.get(e.id)!.nombre}</span></button>{/each}</div>
		<button class="boton va" disabled={!o || !q} onclick={() => { if (o && q && j.juntos.regalar(q.id, o.n)) { j.decir('Va en camino'); cierra(); } }}>{o ? `Regalar: ${MUEBLE.get(o.id)!.nombre}` : 'Escoge un regalo'}</button>
	{:else}<p>No tienes nada guardado. Quita un mueble de tu casa o compra uno, y vuelve.</p>{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(460px, 100%); padding: 14px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; } h2 { font-size: 32px; flex: 1; overflow-wrap: anywhere; } .rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 7px; min-height: 0; padding: 3px; }
	.casilla { background: var(--papel2); padding: 2px 4px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; text-align: center; box-shadow: 0 0 0 2px #e0c690; } .casilla span { display: block; } .casilla.puesto { box-shadow: 0 0 0 3px var(--linea); background: #d9f6f1; }
</style>
