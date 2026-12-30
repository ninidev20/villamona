<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { hayNuevo, NUEVOS, primeroLoNuevo } from '../nucleo/nuevo';
	import { CLASES, COLECCIONES, MUEBLE, VENTA, type Clase, type Coleccion } from '../nucleo/muebles';
	import { abierto, hacia, piezasDe, reunidas } from '../nucleo/amistad';
	import { VECINO } from '../nucleo/vecinos';
	import Corazones from './Corazones.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let clase: Clase = $state('sentarse'), ver: string = $state(''), cual: Coleccion | '' = $state('');
	$effect(() => { if (j.enTienda) { ver = j.enTienda; cual = ''; clase = MUEBLE.get(j.enTienda)?.clase ?? clase; } });
	$effect(() => { if (j.deClase) { clase = j.deClase; cual = ''; ver = ''; j.deClase = ''; } });
	const col = $derived(COLECCIONES.find((q) => q.id === cual)), lista = $derived(cual ? piezasDe(cual) : primeroLoNuevo(VENTA.filter((m) => m.clase === clase && !m.col), 'muebles', j.p.dia)), m = $derived(ver ? MUEBLE.get(ver) : undefined), tengo = $derived(m ? [...j.p.casa.objetos, ...j.p.casa.almacen].filter((o) => o.id === m.id).length : 0);
	let hojas: HTMLElement | undefined = $state();
	$effect(() => { const k = CLASES.findIndex((c) => c.id === clase), q = hojas?.children[k]; if (!hojas || !q) return; const a = hojas.getBoundingClientRect(), b = q.getBoundingClientRect(); hojas.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2; });
	const foto = (id: string) => { const q = MUEBLE.get(id)!; return j.retratos.mueble({ id, a: q.a, b: q.b, d: q.disenoA ?? 'liso' }); };
</script>
<section class="panel cuadro" aria-label="Mueblería">
	<header><h2>Mueblería</h2><div class="modos solo"><button class="boton chico" class:puesto={!cual} aria-pressed={!cual} onclick={() => (cual = '')}>Básico</button><button class="boton chico" class:puesto={!!cual} aria-pressed={!!cual} onclick={() => { cual ||= 'mar'; ver = ''; }}>Colecciones</button></div><span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if m}
		<div class="ficha">{#key m.id}<div class="grande"><Retrato pide={() => foto(m.id)} /></div>{/key}<div><h3>{m.nombre}</h3><p class="nota">{tengo ? `Ya tienes ${tengo}. ` : ''}Se puede pintar{m.tela ? ' y ponerle diseño' : ''}.</p>{#if !j.vendeMueble(m.id)}<button class="boton" onclick={() => j.comprar(m.id)}><Icono n="candado" t={20} />En el completo</button>{:else if abierto(j.p, m)}<button class="boton va" disabled={j.p.dinero < m.precio} onclick={() => j.comprar(m.id)}>Comprar <Icono n="moneda" t={22} o="#fff" />{m.precio}</button>{:else}<p class="pide"><Corazones n={m.pide!} t={18} /> Hazte más amigo de {VECINO.get(COLECCIONES.find((q) => q.id === m.col)!.de)!.nombre}.</p>{/if}</div></div>
	{/if}
	<div class="tira modos ancho"><button class="boton chico" class:puesto={!cual} aria-pressed={!cual} onclick={() => (cual = '')}>Básico</button><button class="boton chico" class:puesto={!!cual} aria-pressed={!!cual} onclick={() => { cual ||= 'mar'; ver = ''; }}>Colecciones</button></div>
	{#if cual && col}
		<nav class="tira filtros">{#each COLECCIONES as c (c.id)}<button class:puesto={cual === c.id} aria-pressed={cual === c.id} onclick={() => { cual = c.id; ver = ''; }}>{#if !j.completa && c.id !== 'mar'}<Icono n="candado" t={14} />{/if}{VECINO.get(c.de)!.nombre}</button>{/each}</nav>
		<div class="amigo"><b>{col.nombre}</b><Corazones n={j.corazonesDe(col.de)} falta={hacia(j.p.amistad[col.de])} /><span>{reunidas(j.p, col.id)} de {piezasDe(col.id).length}</span></div>
	{:else}<nav class="tira" bind:this={hojas}>{#each CLASES as c (c.id)}<button class="boton chico" class:puesto={clase === c.id} aria-pressed={clase === c.id} onclick={() => (clase = c.id)}>{c.nombre}</button>{/each}</nav>{/if}
	<div class="cuerpo rueda"><div class="rejilla">{#each lista as q (q.id)}{@const hay = j.vendeMueble(q.id)}{@const si = hay && abierto(j.p, q)}<button class="casilla" class:puesto={ver === q.id} class:lejos={si && j.p.dinero < q.precio} class:cerrada={!si} onclick={() => { ver = q.id; j.sonido.son('toque'); }}>{#if hayNuevo(j.p.dia) && NUEVOS.muebles.has(q.id)}<i class="nuevo">Nuevo</i>{/if}<Retrato pide={() => foto(q.id)} /><span>{q.nombre}</span>{#if si}<em>{#if j.p.tuvo.includes(q.id)}<Icono n="visto" t={16} />{/if}<Icono n="moneda" t={16} />{q.precio}</em>{:else if !hay}<em aria-label="En el juego completo"><Icono n="candado" t={16} /></em>{:else}<em class="corazon" aria-label="Pide {q.pide} corazones"><Icono n="corazon" t={16} a="#ff86ad" />{q.pide}</em>{/if}</button>{/each}</div></div>
</section>
<style>
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); bottom: calc(10px + var(--b)); width: min(420px, 44vw); display: flex; flex-direction: column; padding: 12px 8px 8px 12px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; } h2 { font-size: 34px; flex: 1; } h3 { font-size: 27px; } .plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.ficha { display: flex; gap: 12px; align-items: center; background: #d9f6f1; padding: 6px 10px; } .grande { width: 112px; flex: none; } .ficha .nota { margin: 3px 0 5px; }
	.cuerpo { flex: 1; min-height: 0; padding-right: 4px; } .rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; padding: 8px 6px; }
	.ancho { padding-bottom: 0; } .solo { display: none; flex: 1; } .filtros { gap: 2px; } .filtros button { min-height: 40px; padding: 4px 10px; font-weight: 800; color: var(--suave); } .filtros .puesto { color: var(--tinta); box-shadow: inset 0 -4px 0 var(--mar); } .amigo { display: flex; align-items: center; gap: 8px; padding: 0 6px; } .amigo b { flex: 1; line-height: 1.15; } .amigo span { font: 400 22px/1 Jersey, monospace; white-space: nowrap; }
	.pide { display: flex; gap: 8px; align-items: center; font-size: 15px; font-weight: 800; line-height: 1.2; } .cerrada :global(img) { filter: grayscale(0.85) brightness(0.92); opacity: 0.6; } .cerrada em { color: var(--coral2); }
	.casilla { display: flex; flex-direction: column; align-items: center; background: var(--papel2); padding: 2px 3px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; box-shadow: 0 0 0 2px #e2c796; } .casilla.puesto { box-shadow: 0 0 0 3px var(--linea); background: #d9f6f1; } .casilla em { font: 400 20px/1 Jersey, monospace; display: flex; gap: 4px; align-items: center; margin-top: 4px; } .lejos em { color: var(--coral2); }
	@media (orientation: portrait) { h2, .ancho { display: none; } .solo { display: flex; gap: 3px; } .solo .boton { padding-inline: 7px; font-size: 19px; } .panel { left: 0; right: 0; bottom: 0; top: auto; height: 62%; width: auto; margin: 0; padding: 10px 8px calc(8px + var(--b)); } h2 { font-size: 28px; } .rejilla { grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); } .grande { width: 76px; } .ficha { padding: 2px 8px; } }
	@media (max-height: 480px) and (orientation: landscape) { h2, .ancho { display: none; } .solo { display: flex; } .panel { width: min(430px, 52vw); padding: 7px; gap: 2px; } h2 { font-size: 25px; } .grande { width: 74px; } .ficha { padding: 2px 8px; } .ficha .nota { display: none; } }
	@media (orientation: landscape) and (min-height: 481px) { nav.tira { flex-wrap: wrap; overflow: visible; } }
	@media (max-width: 345px) { .solo .boton { padding-inline: 4px; font-size: 18px; } }
</style>
