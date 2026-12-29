<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { corazones } from '../nucleo/amistad';
	import { climaDe, fiestaDe, hayMercado, horasDeLluvia, proximos, semana } from '../nucleo/calendario';
	import { capitulosDe, PIDE_CAP } from '../nucleo/historias';
	import { barrioDeFiesta } from '../nucleo/horarios';
	import { logros, total } from '../nucleo/logros';
	import { VECINOS } from '../nucleo/vecinos';
	import Corazones from './Corazones.svelte';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let hoja: 'hoy' | 'historias' | 'logros' = $state('hoy'), abierta = $state('');
	const LUGAR: Record<string, string> = { calle: 'La calle del mar', centro: 'El centro', muebleria: 'La mueblería', ropa: 'La Percha', casa: 'Tu casa' }, HOJAS = [['hoy', 'Hoy'], ['historias', 'Historias'], ['logros', 'Logros']] as const;
	const dia = $derived(j.hoy), fi = $derived(fiestaDe(dia)), cl = $derived(climaDe(dia)), l = $derived(logros(j.p)), pct = $derived(total(l));
	const h = (n: number) => { const q = Math.round(n); return `${q % 12 || 12} ${q < 12 ? 'a. m.' : 'p. m.'}`; };
	const tiempo = $derived(cl === 'lluvia' ? `Llueve de ${h(horasDeLluvia(dia)[0])} a ${h(horasDeLluvia(dia)[1])}` : cl === 'estrellas' ? 'Cielo claro. Desde las 7 p. m. caen estrellas: pide un deseo en el muelle o en la laguna' : 'Sol todo el día');
	const gente = $derived((void j.hora, VECINOS.map((v) => ({ v, ...j.donde(v.id) }))));
</script>
<div class="telon"><section class="cuadro" aria-label="Diario">
	<header><h2>Diario</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="hojas" role="tablist">{#each HOJAS as [id, n] (id)}<button class="boton chico" role="tab" aria-selected={hoja === id} class:puesto={hoja === id} onclick={() => (hoja = id)}>{n}</button>{/each}</div>
	<div class="rueda lista">
		{#if hoja === 'hoy'}
			<div class="dia"><b>{semana(dia)}</b><span>Día {dia + 1} en Villamona</span></div>
			<p class="renglon"><Icono n={cl === 'lluvia' ? 'gota' : cl === 'estrellas' ? 'estrella' : 'sol'} a={cl === 'lluvia' ? '#57a8f0' : '#ffbf3c'} t={24} />{tiempo.replace(/\.$/, '')}.</p>
			{#if fi}<p class="renglon fiesta"><Icono n="estrella" t={24} /><span><b>{fi.nombre}.</b> {fi.dice} {barrioDeFiesta(fi.id) === 'calle' ? 'Baila con todos en la calle del mar, de 10 a. m. a 11 p. m.' : 'Baila con todos en el centro, de 10 a. m. a 11 p. m.'}</span></p>{:else if hayMercado(dia)}<p class="renglon fiesta"><Icono n="moneda" t={24} /><span><b>Día de mercado.</b> Toño tiene algo a mitad de precio.</span></p>{/if}
			<button class="boton chico regalos" onclick={() => j.verRegalos()}><Icono n="regalo" t={22} a="#ff5f86" />{j.regaloHoy ? 'Abrir el regalo de hoy' : 'Regalos de cada día'}</button>
			<h3>Lo que viene</h3><ul>{#each proximos(dia) as q (q.faltan)}<li><b>{q.que}</b> {q.faltan === 1 ? 'mañana' : `en ${q.faltan} días`}</li>{/each}</ul>
			<h3>Dónde están</h3><ul class="gente">{#each gente as g (g.v.id)}<li><b>{g.v.nombre}</b><span>{LUGAR[g.lugar]}</span><small>{g.hace}</small></li>{/each}</ul>
		{:else if hoja === 'historias'}
			{#each VECINOS as v (v.id)}{@const caps = capitulosDe(v.id)}{@const n = caps.filter((c) => j.p.historias.includes(c.id)).length}{@const pts = j.p.amistad[v.id] ?? 0}
				<article class:fin={n === 5}><button class="nombre" aria-expanded={abierta === v.id} disabled={!n} onclick={() => (abierta = abierta === v.id ? '' : v.id)}><b>{v.nombre}</b><span class="puntos" role="img" aria-label="{n} de 5 capítulos">{#each [0, 1, 2, 3, 4] as k (k)}<i class:si={k < n}></i>{/each}</span><Corazones n={corazones(pts)} /></button>
					{#if abierta === v.id}<ol>{#each caps.slice(0, n) as c (c.id)}<li><b>{c.titulo}.</b> {c.queda}</li>{/each}</ol>{/if}
					<p class="sigue">{n === 5 ? 'Historia completa.' : j.p.encargo && caps[n].id === j.p.encargo.id ? `Vas por «${caps[n].titulo}».` : pts >= PIDE_CAP[n] ? 'Tiene algo que contarte.' : 'Para el próximo capítulo falta un poco más de amistad.'}</p></article>{/each}
		{:else}
			<div class="dia"><b>{pct}%</b><span>de Villamona</span></div><div class="barra grande"><i style:width="{pct}%"></i></div>
			<ul class="logros">{#each l as q (q.nombre)}<li><span>{q.nombre}</span><b>{q.lleva}/{q.de}</b><div class="barra"><i class:lleno={q.lleva >= q.de} style:width="{Math.min(100, (q.lleva / q.de) * 100)}%"></i></div></li>{/each}</ul>
			{#if j.p.deseos.n}<p class="sigue">{j.p.deseos.n === 1 ? 'Has pedido 1 deseo.' : `Has pedido ${j.p.deseos.n} deseos.`}</p>{/if}
		{/if}
	</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { width: min(520px, 100%); height: min(660px, 100%); display: flex; flex-direction: column; padding: 14px; gap: 8px; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 25px; margin-top: 4px; } .hojas { display: flex; gap: 4px; } .hojas .boton { flex: 1; }
	.lista { flex: 1; min-height: 0; display: flex; flex-direction: column; gap: 8px; padding: 2px; } .dia { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 10px; } .dia b { font: 400 40px/1 Jersey, monospace; } .dia span { font-weight: 700; }
	.regalos { align-self: flex-start; } .renglon { display: flex; gap: 10px; align-items: center; font-weight: 700; line-height: 1.25; } .fiesta { background: var(--mango); padding: 9px 11px; box-shadow: 0 0 0 2px var(--linea); font-weight: 600; }
	ul, ol { margin: 0; padding: 0; list-style: none; display: grid; gap: 5px; } .gente li { display: grid; grid-template-columns: 1fr auto; gap: 0 10px; background: var(--papel2); padding: 6px 10px; } .gente span { font-weight: 700; } .gente small { grid-column: 1 / -1; font-size: 14px; }
	article { background: var(--papel2); padding: 4px 10px 8px; flex: none; } .fin { background: #d9f6f1; } .nombre { all: unset; box-sizing: border-box; width: 100%; min-height: 44px; display: flex; align-items: center; gap: 10px; cursor: pointer; } .nombre:disabled { cursor: default; opacity: 1; } .nombre:focus-visible { outline: 3px solid var(--mar); } .nombre b { font: 400 26px/1 Jersey, monospace; flex: 1; } .puntos { display: flex; gap: 4px; } .puntos i { width: 13px; height: 13px; background: #fff; box-shadow: 0 0 0 2px var(--linea); } .puntos .si { background: var(--mango); }
	ol { padding: 2px 0 6px; } ol li { font-size: 15px; line-height: 1.3; } .sigue { font-size: 15px; font-weight: 700; } .logros li { display: grid; grid-template-columns: 1fr auto; gap: 3px 10px; font-weight: 700; } .logros .barra { grid-column: 1 / -1; }
	.barra { height: 10px; background: #fff; box-shadow: 0 0 0 2px var(--linea); margin: 2px; } .barra i { display: block; height: 100%; background: var(--mango); } .barra .lleno { background: var(--hoja); } .grande { height: 18px; flex: none; }
	@media (max-height: 480px) { h2 { font-size: 27px; } section { padding: 8px 12px; gap: 5px; } .dia b { font-size: 30px; } }
</style>
