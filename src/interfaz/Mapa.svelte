<script lang="ts">
	// El mapa: cada barrio visto desde arriba, con quién anda por ahí y quién tiene algo para ti. Un toque y vas.
	import { BARRIOS, type Fuera } from '../juego/barrios';
	import type { Juego, Senal } from '../juego/juego.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const ZONAS: [Fuera, string][] = [...(j.enGrupo ? [['pueblito', 'Pueblito'] as [Fuera, string]] : []), ['calle', j.enGrupo ? 'Calle' : 'Calle del mar'], ['granja', 'Granja'], ['centro', 'Centro'], ['cerro', 'Cerro'], ['playa', 'Playa']];
	let b: Fuera = $state('calle'), l: Senal[] = $state.raw([]), vista: Awaited<ReturnType<Juego['vistaDe']>> = $state.raw(null), ve = $state('');
	b = j.afuera; l = j.senales();
	$effect(() => { const t = setInterval(() => (l = j.senales()), 400); return () => clearInterval(t); });
	$effect(() => { const q = b; let vale = true; vista = null; void j.vistaDe(q).then((v) => { if (vale) vista = v; }); return () => { vale = false; }; });
	const yo = $derived(l.find((q) => q.tipo === 'yo')), aqui = $derived(l.filter((q) => q.b === b)), elegida = $derived(aqui.find((q) => q.id === ve)), orden: Record<Senal['tipo'], number> = { sitio: 0, vecino: 1, amigo: 2, yo: 3 };
	const lugares = $derived(aqui.filter((q) => q.tipo === 'sitio')), gente = $derived(aqui.filter((q) => q.tipo === 'amigo' || q.tipo === 'vecino').sort((p, q) => Number(q.tipo === 'amigo') - Number(p.tipo === 'amigo') || Number(q.llama) - Number(p.llama)));
	const cuenta = (z: Fuera) => ({ llama: l.filter((q) => q.b === z && q.llama).length, amigos: l.filter((q) => q.b === z && q.tipo === 'amigo').length });
	const pos = (q: Senal) => { const [x, y] = vista!.donde(q.x, BARRIOS[q.b].suelo(q.x, q.z), q.z); return `left:${Math.max(4, Math.min(96, x * 100))}%;top:${Math.max(5, Math.min(97, y * 100))}%`; };
	const va = (q: Senal) => j.viajar(q.b, q.x, q.z + (q.tipo === 'sitio' ? 0 : 0.8));
</script>
{#snippet cara(q: Senal)}{#key JSON.stringify(q.aspecto)}<Retrato pide={() => j.retratos.cara(q.aspecto!)} />{/key}{/snippet}
<div class="telon"><section class="cuadro" aria-label="Mapa">
	<header><h2>Mapa</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<nav>{#each ZONAS as [z, n] (z)}{@const c = cuenta(z)}<button class="boton chico" class:puesto={b === z} aria-pressed={b === z} onclick={() => { b = z; ve = ''; }}>{#if !j.abre(z)}<Icono n="candado" t={16} />{/if}{n}{#if yo?.b === z}<i class="aqui" title="Aquí estás"></i>{/if}{#if c.amigos}<span class="n amigo" title="Amigos">{c.amigos}</span>{/if}{#if c.llama}<span class="n" title="Tienen algo para ti">!</span>{/if}</button>{/each}</nav>
	<div class="dos">
		<div class="plano">
			{#if vista}<img src={vista.u} alt="{BARRIOS[b].nombre} desde arriba" draggable="false" />
				{#each [...aqui].sort((p, q) => orden[p.tipo] - orden[q.tipo] || p.z - q.z) as q (q.id)}<button class="senal {q.tipo}" class:llama={q.llama} class:elegida={ve === q.id} style={pos(q)} aria-label={q.tipo === 'yo' ? 'Aquí estás tú' : `${q.nombre}${q.dice ? `. ${q.dice}` : ''}`} onclick={() => (ve = ve === q.id ? '' : q.id)}>{#if q.tipo === 'sitio'}<Icono n={q.icono!} t={18} a="#ffb52e" />{:else}<span class="cara">{@render cara(q)}</span>{/if}{#if q.llama}<b>!</b>{/if}</button>{/each}
			{:else}<p class="nota">Dibujando el mapa…</p>{/if}
			{#if elegida}<div class="dice cuadro"><p><b>{elegida.tipo === 'yo' ? 'Aquí estás tú' : elegida.nombre}</b>{#if elegida.dice}<small>{elegida.dice}</small>{/if}</p>{#if elegida.tipo !== 'yo'}<button class="boton va chico" onclick={() => va(elegida)}>Ir</button>{/if}</div>{/if}
		</div>
		<div class="lista rueda">
			{#if yo && yo.b !== b}<button class="boton mar ancho" onclick={() => { const [x, z] = j.entradaDe(b); j.viajar(b, x, z); }}>Ir {BARRIOS[b].nombre.replace(/^El /, 'al ').replace(/^La /, 'a la ').replace(/^The /, 'to the ')}</button>{/if}
			<h3>Lugares</h3><div class="fila">{#each lugares as q (q.id)}<button class="boton chico" onclick={() => va(q)}><Icono n={q.icono!} t={18} a="#ffb52e" />{q.nombre}</button>{/each}</div>
			<h3>{gente.some((q) => q.tipo === 'amigo') ? 'Amigos y vecinos' : 'Vecinos'}</h3>
			<ul>{#each gente as q (q.id)}<li class:llama={q.llama} class:amigo={q.tipo === 'amigo'}><span class="cara">{@render cara(q)}</span><p><b>{q.nombre}</b><small>{q.dice}</small></p><button class="boton chico" class:va={q.llama} aria-label="Ir con {q.nombre}" onclick={() => va(q)}>Ir</button></li>{:else}<li><p><small>Ahora mismo no hay nadie por aquí.</small></p></li>{/each}</ul>
		</div>
	</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { height: 100%; max-height: 640px; width: min(980px, 100%); display: flex; flex-direction: column; padding: 12px 14px; gap: 6px; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 23px; margin: 6px 0 2px; }
	nav { display: flex; gap: 6px; } nav .boton { position: relative; flex: 1 1 auto; justify-content: center; white-space: nowrap; } .aqui { width: 10px; height: 10px; background: var(--coral); box-shadow: 0 0 0 2px var(--linea); } .n { font: 400 18px/1 Jersey, monospace; min-width: 20px; padding: 1px 5px 3px; background: var(--mango); color: var(--tinta); box-shadow: 0 0 0 2px var(--linea); } .n.amigo { background: var(--hoja); }
	.dos { flex: 1; min-height: 0; display: flex; gap: 12px; } .plano { position: relative; height: 100%; aspect-ratio: 1; flex: none; background: #57bfe0; box-shadow: 0 0 0 3px var(--linea); overflow: hidden; margin: 3px; } .plano img { width: 100%; height: 100%; display: block; image-rendering: pixelated; } .plano .nota { position: absolute; inset: 0; display: grid; place-items: center; margin: 0; font-weight: 800; }
	.senal { position: absolute; transform: translate(-50%, -100%); padding: 0; border: 0; background: none; cursor: pointer; min-width: 30px; min-height: 30px; display: grid; place-items: center; } .sitio { background: var(--papel); box-shadow: 0 0 0 2px var(--linea); } .senal .cara { width: 34px; background: #d9f6f1; box-shadow: 0 0 0 2px var(--linea); }
	.amigo .cara { background: var(--hoja) !important; } .yo { z-index: 3; } .yo .cara { width: 42px; background: var(--mango); box-shadow: 0 0 0 3px var(--coral2), 0 0 0 5px var(--linea); animation: salta 1s infinite alternate ease-in-out; } @keyframes salta { to { transform: translateY(-5px); } } .senal b { position: absolute; right: -7px; top: -9px; font: 400 22px/1 Jersey, monospace; background: var(--mango); padding: 0 7px 3px; box-shadow: 0 0 0 2px var(--linea); } .llama { z-index: 2; } .elegida { z-index: 4; outline: 4px solid #fff; }
	.dice { position: absolute; left: 8px; right: 8px; bottom: 8px; z-index: 5; display: flex; align-items: center; gap: 8px; padding: 6px 8px 8px 12px; } .dice p { flex: 1; margin: 0; } small { display: block; font-weight: 700; font-size: 14px; line-height: 1.2; color: var(--suave); }
	.lista { flex: 1; min-width: 0; padding: 0 4px 6px; } .ancho { width: 100%; justify-content: center; } ul { list-style: none; margin: 0; padding: 2px; display: grid; gap: 6px; } li { display: flex; align-items: center; gap: 9px; background: var(--papel2); padding: 3px 5px 5px; box-shadow: 0 0 0 2px #e2c796; } li .cara { width: 44px; flex: none; } li p { flex: 1; margin: 0; line-height: 1.2; } li.llama { background: #ffe9b8; } li.amigo { background: #e2f6d8; }
	@media (orientation: portrait) { section { max-height: none; padding: 8px 8px; } h2 { font-size: 28px; } .dos { flex-direction: column; gap: 6px; } .plano { width: min(100% - 6px, 48vh); height: auto; align-self: center; } nav { gap: 2px; } }
	@media (max-width: 400px) { nav { flex-wrap: wrap; } nav .boton { font-size: 17px; padding-inline: 6px; gap: 4px; } } @media (max-height: 480px) { h2 { font-size: 25px; } section { padding: 6px 10px; gap: 2px; } }
	@media (prefers-reduced-motion: reduce) { .yo .cara { animation: none; } }
	@media (max-width: 345px) { nav { gap: 4px; } nav .boton { padding-inline: 4px; gap: 3px; font-size: 16px; } }
</style>
