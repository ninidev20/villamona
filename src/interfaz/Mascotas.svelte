<script lang="ts">
	// Las mascotas: adoptarlas en el refugio, escoger cuál va contigo, pintarlas y vestirlas.
	import { hayNuevo, NUEVOS, primeroLoNuevo } from '../nucleo/nuevo';
	import type { Juego } from '../juego/juego.svelte';
	import { PELOS, TELAS } from '../nucleo/colores';
	import { ADORNO, ADORNOS, CARINO, ESPECIE, ESPECIES, nuevaMascota, PELAJE, TOPE_MASCOTAS, VAS, type Especie, type Va } from '../nucleo/mascotas';
	import Colores from './Colores.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let adopta = $state(j.enRefugio && j.p.mascotas.length === 0), quien: Especie | '' = $state(''), nombre = $state(''), ver = $state(j.p.conmigo >= 0 ? j.p.conmigo : (j.p.mascotas[0]?.n ?? -1)), que: 'pelo' | Va = $state('cabeza'), parte: 'a' | 'b' = $state('a');
	const m = $derived(j.p.mascotas.find((q) => q.n === ver) ?? j.p.mascotas[0]), f = $derived(m ? ESPECIE.get(m.especie)! : undefined), lleno = $derived(j.p.mascotas.length >= TOPE_MASCOTAS), puesto = $derived.by(() => { const v: string = que; return m && v !== 'pelo' ? m.lleva[v as Va] : undefined; }), COLORES = [...new Set([...PELOS, ...TELAS])];
	const llave = (q: NonNullable<typeof m>) => JSON.stringify([q.especie, q.a, q.b, q.d, q.lleva]), copia = () => $state.snapshot(m!) as NonNullable<typeof m>;
	function escoge(e: Especie) { quien = e; nombre = ESPECIE.get(e)!.nombres[j.p.mascotas.length % 4]; j.sonido.son('toque'); }
	function llevar() { if (!quien) return; const q = j.adoptar(quien, nombre); if (q) { ver = q.n; quien = ''; adopta = false; } }
</script>
<div class="telon"><section class="cuadro" aria-label={adopta ? 'Adoptar una mascota' : 'Mis mascotas'}>
	<header><h2>{adopta ? 'El refugio' : 'Mis mascotas'}</h2><span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if j.enRefugio && j.p.mascotas.length}<div class="fila modos"><button class="boton chico" class:puesto={adopta} aria-pressed={adopta} onclick={() => (adopta = true)}>Adoptar</button><button class="boton chico" class:puesto={!adopta} aria-pressed={!adopta} onclick={() => (adopta = false)}>Mis mascotas</button></div>{/if}
	{#if adopta}
		{#if quien}{@const e = ESPECIE.get(quien)!}
			<div class="nueva"><div class="grande"><Retrato pide={() => j.retratos.mascota(nuevaMascota(0, e.id), 'sentada')} /></div><div class="dice"><h3>{e.nombre}</h3><p>{e.dice}</p><label>¿Cómo se va a llamar?<input bind:value={nombre} maxlength="12" autocomplete="off" /></label><div class="fila"><button class="boton" onclick={() => (quien = '')}>Volver</button><button class="boton va" disabled={j.p.dinero < e.aporte || !nombre.trim()} onclick={llevar}>Adoptar <Icono n="moneda" t={22} o="#fff" />{e.aporte}</button></div>{#if j.p.dinero < e.aporte}<p class="nota">Te faltan {e.aporte - j.p.dinero}.</p>{/if}</div></div>
			<p class="nota">El aporte es para la comida de las que se quedan. Tu mascota nunca pasa hambre ni se enferma.</p>
		{:else}
			<p class="nota">{lleno ? 'Ya tienes seis. ¡Eso es una manada!' : 'Escoge a quien te escogió.'}</p>
			<div class="rueda rejilla">{#each ESPECIES as e (e.id)}<button class="casilla" disabled={lleno} onclick={() => escoge(e.id)}><Retrato pide={() => j.retratos.mascota(nuevaMascota(0, e.id))} /><span>{e.nombre}</span><em><Icono n="moneda" t={16} />{e.aporte}</em></button>{/each}</div>
		{/if}
	{:else if m && f}
		{#if j.p.mascotas.length > 1}<nav class="tira">{#each j.p.mascotas as q (q.n)}<button class="boton chico" class:puesto={q.n === m.n} aria-pressed={q.n === m.n} onclick={() => (ver = q.n)}>{q.nombre}</button>{/each}</nav>{/if}
		<div class="par"><div class="nueva"><div class="grande">{#key llave(m)}<Retrato pide={() => j.retratos.mascota(copia(), '', que === 'espalda' ? 1.3 : 0.5)} />{/key}</div>
			<div class="dice"><label class="corto"><span class="oculto">Nombre</span><input value={m.nombre} maxlength="12" autocomplete="off" onchange={(ev) => { j.llamarla(m, ev.currentTarget.value); ev.currentTarget.value = m.nombre; }} /></label>
				<div class="carino" role="meter" aria-label="Cariño" aria-valuenow={m.carino}><Icono n="corazon" t={20} a="#ff86ad" /><span><i style:width="{(m.carino / CARINO.tope) * 100}%"></i></span></div>
				<p>{m.carino < CARINO.trae ? 'Acaríciala cada día: cuando te tenga confianza te va a traer cosas.' : m.trajo === j.p.dia ? 'Ya te trajo algo hoy.' : 'Hoy tiene algo para ti. Acaríciala.'}</p>
				<button class="boton" class:va={j.p.conmigo !== m.n} onclick={() => j.llevar(m.n)}>{j.p.conmigo === m.n ? 'Que se quede en casa' : 'Que venga conmigo'}</button></div></div>
		<div class="otro"><nav class="tira"><button class="boton chico" class:puesto={que === 'pelo'} aria-pressed={que === 'pelo'} onclick={() => { que = 'pelo'; parte = 'a'; }}>Colores</button>{#each VAS as v (v.id)}<button class="boton chico" class:puesto={que === v.id} aria-pressed={que === v.id} onclick={() => { que = v.id; parte = 'a'; }}>{v.nombre}</button>{/each}</nav>
		<div class="rueda cuerpo">
			{#if que === 'pelo'}
				{#if f.pelajes.length > 1}<div class="fila">{#each f.pelajes as d (d)}<button class="boton chico" class:puesto={m.d === d} aria-pressed={m.d === d} onclick={() => j.pintarMascota(m, { d })}>{PELAJE[d]}</button>{/each}</div>{/if}
				<div class="fila">{#each ['a', 'b'] as const as q, k (q)}<button class="boton chico" class:puesto={parte === q} aria-pressed={parte === q} onclick={() => (parte = q)}>{f.partes[k]}</button>{/each}</div>
				<Colores suelto l={COLORES} v={m[parte]} nombre={f.partes[parte === 'a' ? 0 : 1]} pon={(c) => j.pintarMascota(m, { [parte]: c })} />
			{:else}
				<div class="rejilla">{#each primeroLoNuevo(ADORNOS.filter((a) => a.va === que), 'mascotas', j.p.dia) as a (a.id)}{@const mio = j.p.adornos.includes(a.id)}<button class="casilla" class:puesto={puesto?.id === a.id} aria-pressed={puesto?.id === a.id} disabled={!mio && j.p.dinero < a.precio} onclick={() => j.adornar(m, a.id)}>{#if hayNuevo(j.p.dia) && !mio && NUEVOS.mascotas.has(a.id)}<i class="nuevo">Nuevo</i>{/if}<Retrato pide={() => j.retratos.mascota({ ...copia(), lleva: { [a.va]: { id: a.id, a: a.a, b: a.b } } }, '', a.va === 'espalda' ? 1.3 : 0.5)} /><span>{a.nombre}</span>{#if mio}<em>{puesto?.id === a.id ? 'Puesto' : 'Ponérselo'}</em>{:else}<em><Icono n="moneda" t={16} />{a.precio}</em>{/if}</button>{/each}</div>
				{#if puesto}<div class="fila">{#each ['a', 'b'] as const as q, k (q)}<button class="boton chico" class:puesto={parte === q} aria-pressed={parte === q} onclick={() => (parte = q)}>{k ? 'Detalle' : ADORNO.get(puesto.id)!.nombre}</button>{/each}</div><Colores l={TELAS} v={puesto[parte]} nombre={parte === 'a' ? 'Color' : 'Detalle'} pon={(c) => j.pintarAdorno(m, que as Va, { [parte]: c })} />{/if}
			{/if}
		</div></div></div>
	{:else}<p class="nota">Todavía no tienes mascota. En el cerro hay un refugio, e Iris anda buscándoles familia.</p>{/if}
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(560px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 8px; min-height: 0; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 30px; } .plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; } .nota { font-weight: 700; }
	.rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 8px; padding: 4px; } .cuerpo { display: flex; flex-direction: column; gap: 8px; min-height: 0; } .par, .otro { display: flex; flex-direction: column; gap: 8px; min-height: 0; } .casilla { background: var(--papel2); box-shadow: 0 0 0 2px #e2c796; padding: 2px 3px 7px; font-weight: 700; line-height: 1.15; display: flex; flex-direction: column; align-items: center; } .casilla.puesto { background: #d9f6f1; box-shadow: 0 0 0 3px var(--linea); } .casilla:disabled { opacity: 0.6; } .casilla em { margin-top: auto; padding-top: 3px; font: 400 20px/1 Jersey, monospace; font-style: normal; display: flex; gap: 5px; justify-content: center; align-items: center; }
	.nueva { display: flex; gap: 12px; align-items: center; flex: none; } .grande { width: 168px; flex: none; background: var(--papel2); } .dice { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 7px; } .dice p { font-size: 15px; line-height: 1.25; } label { font-weight: 800; display: grid; gap: 4px; } input { font: 400 28px/1 Jersey, monospace; width: 100%; min-width: 0; padding: 4px 10px 8px; background: #fff; border: 0; box-shadow: 0 0 0 3px var(--linea); color: inherit; }
	.oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); } .carino { display: flex; gap: 8px; align-items: center; } .carino span { flex: 1; height: 13px; background: var(--papel2); box-shadow: 0 0 0 2px var(--linea); } .carino i { display: block; height: 100%; background: #ff86ad; } .tira { flex: none; }
	@media (max-width: 440px) { .grande { width: 124px; } .rejilla { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; } h2 { font-size: 30px; } section { padding: 10px; } .casilla :global(span) { font-size: 13px; } .dice .boton { white-space: normal; line-height: 1; padding-inline: 6px; } }
	@media (max-height: 480px) { .grande { width: 104px; } h2 { font-size: 27px; } section { padding: 8px 12px; gap: 5px; width: min(680px, 100%); } .par { flex-direction: row; gap: 12px; flex: 1; } .par .nueva { flex-direction: column; width: 186px; gap: 5px; overflow-y: auto; align-items: stretch; padding: 3px; justify-content: flex-start; } .par .grande { align-self: center; } .par .dice { flex: none; } .otro { flex: 1; min-width: 0; } .dice p { font-size: 14px; } .par .boton { white-space: normal; line-height: 1; } }
</style>
