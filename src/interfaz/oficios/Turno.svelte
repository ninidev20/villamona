<script lang="ts">
	// Lo común de todos los trabajos: explicar, reloj, y cobrar al final.
	import type { Juego } from '../../juego/juego.svelte';
	import { Raspados as ORaspados } from '../../juego/oficios/raspados.svelte';
	import { NIVELES, OFICIO, PROPINA } from '../../nucleo/oficios/comun';
	import { VECINO } from '../../nucleo/vecinos';
	import Icono from '../Icono.svelte';
	import Raspados from './Raspados.svelte';
	import { Pesca as OPesca } from '../../juego/oficios/pesca.svelte';
	import Pesca from './Pesca.svelte';
	import { Mudanza as OMudanza } from '../../juego/oficios/mudanza.svelte';
	import Mudanza from './Mudanza.svelte';
	import { Estilo as OEstilo } from '../../juego/oficios/estilo.svelte';
	import Estilo from './Estilo.svelte';
	import { Pintura as OPintura } from '../../juego/oficios/pintura.svelte';
	import Pintura from './Pintura.svelte';
	import { Cafe as OCafe } from '../../juego/oficios/cafe.svelte';
	import Cafe from './Cafe.svelte';
	import { Reparto as OReparto } from '../../juego/oficios/reparto.svelte';
	import Reparto from './Reparto.svelte';
	import { Bano as OBano } from '../../juego/oficios/bano.svelte';
	import Bano from './Bano.svelte';
	let { j }: { j: Juego } = $props();
	const t = $derived(j.turno!), o = $derived(OFICIO.get(t.oficio)!), m = $derived(j.p.trabajos[t.oficio]), w = $derived(j.trabajo), sig = $derived(NIVELES.find((n) => n > m.estrellas));
	const queda = $derived(w && 'queda' in w ? Math.ceil((w as { queda: number }).queda) : null);
	const NOTA = ['La próxima sale mejor.', 'Vas agarrando el truco.', '¡Muy buen turno!', '¡Turno redondo!'];
</script>
{#snippet estrellas(n: number, t: number)}<span class="estrellas" role="img" aria-label="{n} de 3 estrellas">{#each [0, 1, 2] as k (k)}<svg width={t} height={t} viewBox="0 0 11 11" shape-rendering="crispEdges" class:si={k < n} style:--k={k}><path d="M5 0h1v2h1v2h4v1h-1v1h-1v1h-1v1h1v3h-2v-1h-1v-1h-1v1h-1v1h-2v-3h1v-1h-1v-1h-1v-1h-1v-1h4v-2h1z" fill={k < n ? '#ffbf3c' : '#e6d2ab'} stroke="#33214f" stroke-width=".9" /></svg>{/each}</span>{/snippet}
{#if t.fase === 'juego' && w}
	<div class="arriba">
		<button class="boton icono" aria-label="Dejar el turno" onclick={() => j.salirTurno()}><Icono n="cerrar" t={20} /></button>
		{#if queda !== null}<span class="reloj cuadro" class:apura={queda <= 10} aria-label="Quedan {queda} segundos">{Math.floor(queda / 60)}:{String(queda % 60).padStart(2, '0')}</span>{/if}
		<span class="meta cuadro" role="meter" aria-label={j.juntos.pareja ? `Cómo va el turno. ${j.juntos.pareja.nombre} va por ${Math.round(j.juntos.pareja.va * 100)}` : 'Cómo va el turno'} aria-valuenow={Math.round(w.puntaje * 100)}><i style:width="{w.puntaje * 100}%"></i>{#if j.juntos.pareja}<i class="dupla" style:width="{j.juntos.pareja.va * 100}%"></i>{/if}{#each [30, 62, 90] as p (p)}<b style:left="{p}%" class:ya={w.puntaje * 100 >= p}></b>{/each}</span>
		<span class="plata cuadro" aria-label="Llevas {t.lleva} monedas">{#key t.lleva}<i class:sube={t.lleva > 0}><Icono n="moneda" t={20} />{t.lleva}</i>{/key}</span>
	</div>
	{#if w instanceof ORaspados}<Raspados {w} tactil={j.tactil} />{:else if w instanceof OPesca}<Pesca {w} {j} />{:else if w instanceof OMudanza}<Mudanza {w} {j} />{:else if w instanceof OEstilo}<Estilo {w} {j} />{:else if w instanceof OPintura}<Pintura {w} {j} />{:else if w instanceof OCafe}<Cafe {w} {j} />{:else if w instanceof OReparto}<Reparto {w} {j} />{:else if w instanceof OBano}<Bano {w} {j} />{/if}
	{#if t.sale}<div class="telon"><section class="cuadro" role="alertdialog" aria-label="¿Salir del turno?"><header class="centro"><h2>¿Ya te vas?</h2></header>
		{#if t.lleva}<p class="paga"><Icono n="moneda" t={36} />{t.lleva}</p><p class="que">Eso llevas ganado hasta ahora, y es tuyo.{#if t.estreno && w.puntaje < 0.3} Con una estrella te llevas además la propina de {PROPINA}.{/if}</p>{:else}<p class="que">Aún no has ganado monedas. Si sigues un poquito, te pagan lo que hagas.</p>{/if}
		<div class="fila fin"><button class="boton" onclick={() => j.cobrarYSalir()}>{t.lleva ? `Salir y cobrar ${t.lleva}` : 'Salir'}</button><button class="boton va empezar" {@attach (e) => (e as HTMLElement).focus()} onclick={() => j.seguirTurno()}>Seguir</button></div></section></div>{/if}
{:else}
	<div class="telon"><section class="cuadro" aria-label={o.nombre}>
		{#if t.fase === 'antes'}
			<header><h2>{o.nombre}</h2><span class="nivel">Nivel {t.nivel}</span></header>
			<p class="que">{o.que}</p>
			<ol>{#each o.pasos as p (p)}<li>{p}</li>{/each}</ol>
			<p class="nota">{(j.tactil ? o.dedos : o.teclas).join(' · ')}</p>
			{#if m.veces}<p class="datos">Tu mejor turno: {Math.round(m.mejor * 100)}%{#if sig}. {sig - m.estrellas === 1 ? `Te falta 1 estrella para el nivel ${t.nivel + 1}` : `Te faltan ${sig - m.estrellas} estrellas para el nivel ${t.nivel + 1}`}{/if}</p>{/if}
			{#if j.juntos.pareja}<p class="propina"><Icono n="amigos" t={22} />En pareja con {j.juntos.pareja.nombre}: su avance es la raya rosada</p>{/if}
			{#if t.estreno}<p class="propina"><Icono n="moneda" t={20} />+{PROPINA} por ser tu primer turno de hoy</p>{/if}
			<div class="fila fin"><button class="boton" onclick={() => j.dejarTurno()}>Ahora no</button><button class="boton va empezar" onclick={() => j.empezarTurno()}>Empezar</button></div>
		{:else}
			<header class="centro">{@render estrellas(t.estrellas, 58)}<h2>{t.entero ? NOTA[t.estrellas] : 'Cobraste lo que hiciste'}</h2></header>
			<p class="paga"><Icono n="moneda" t={36} />{t.paga}</p>
			<ul>{#each t.cuenta as c (c)}<li>{c}</li>{/each}{#if j.juntos.pareja?.mia}{@const q = j.juntos.pareja}<li class:bien={q.premio > 0}>{q.premio ? `Con ${q.nombre} ganaste ${q.premio} más` : !q.acabo ? `Esperando a ${q.nombre}…` : 'En pareja se gana más cuando los dos sacan una estrella'}</li>{/if}{#if t.record}<li class="bien">Es tu mejor turno hasta ahora</li>{/if}{#if t.subio}<li class="bien">Subiste al nivel {t.nivel + 1}: {VECINO.get(o.de)!.nombre} te va a pedir más y te paga mejor</li>{/if}</ul>
			<div class="fila fin"><button class="boton" onclick={() => j.dejarTurno()}>Volver al barrio</button><button class="boton va empezar" onclick={() => j.empezarTurno()}>Otro turno</button></div>
		{/if}
	</section></div>
{/if}
<style>
	.arriba { position: absolute; left: calc(8px + var(--i)); right: calc(8px + var(--d)); top: calc(8px + var(--a)); display: flex; align-items: center; gap: 6px; pointer-events: none; } .arriba .boton { pointer-events: auto; }
	.reloj { font: 400 31px/1 Jersey, monospace; padding: 6px 12px 10px; } .apura { background: var(--coral); color: #fff; }
	.meta { position: relative; flex: 1; max-width: 300px; height: 24px; background: var(--papel2); } .meta i { display: block; height: 100%; background: var(--mango); transition: width 0.3s; } .meta b { position: absolute; top: -6px; width: 5px; height: 36px; margin-left: -2px; background: var(--linea); } .meta .ya { background: var(--mar); box-shadow: 0 0 0 2px var(--linea); }
	.meta .dupla { position: absolute; left: 0; bottom: 0; height: 9px; background: #e0457b; box-shadow: 0 -2px 0 var(--linea); }
	.plata { padding: 5px 9px 8px; } .plata i { display: flex; gap: 5px; align-items: center; font: 400 27px/1 Jersey, monospace; } .sube { animation: brinca 0.4s cubic-bezier(0.2, 1.7, 0.4, 1); } @keyframes brinca { from { transform: translateY(-7px) scale(1.25); } } @media (prefers-reduced-motion: reduce) { .sube { animation: none; } }
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { width: min(440px, 100%); max-height: 100%; overflow: auto; padding: 16px; display: flex; flex-direction: column; gap: 9px; }
	header { display: flex; align-items: center; justify-content: space-between; gap: 10px; } h2 { font-size: 40px; } .nivel { font: 400 25px/1 Jersey, monospace; background: var(--mar); color: #fff; padding: 4px 11px 7px; } .centro { flex-direction: column; gap: 8px; text-align: center; }
	.que { font-size: 18px; } ol, ul { margin: 0; padding: 0; list-style: none; display: grid; gap: 6px; } ol { counter-reset: p; } ol li { counter-increment: p; display: flex; gap: 10px; align-items: center; font-weight: 700; } ol li::before { content: counter(p); font: 400 23px/1 Jersey, monospace; background: var(--mango); width: 30px; height: 32px; display: grid; place-items: center; padding-bottom: 3px; flex: none; box-shadow: 0 0 0 2px var(--linea); }
	ul { background: var(--papel2); padding: 10px 14px; } .bien { color: var(--mar2); font-weight: 900; } .datos { font-weight: 700; } .propina { display: flex; gap: 7px; align-items: center; font-weight: 800; color: var(--mango2); color: #8a5207; }
	.paga { font: 400 60px/1 Jersey, monospace; display: flex; gap: 12px; justify-content: center; align-items: center; } .fin { justify-content: flex-end; flex-wrap: nowrap; } .empezar { flex: 1; font-size: 30px; min-height: 58px; }
	@media (max-width: 400px) { .fin .boton { font-size: 19px; padding-inline: 9px; } .fin .empezar { font-size: 25px; } }
	.estrellas { display: flex; gap: 8px; } .estrellas .si { animation: cae 0.45s calc(var(--k) * 0.22s) cubic-bezier(0.2, 1.7, 0.4, 1) backwards; } @keyframes cae { from { transform: scale(0) rotate(-40deg); } }
	@media (max-width: 700px) { .meta { max-width: none; } }
	@media (max-height: 480px) { section { padding: 10px 14px; gap: 5px; } h2 { font-size: 30px; } .empezar { min-height: 46px; font-size: 26px; } .paga { font-size: 42px; } .estrellas svg { width: 38px; height: 38px; } .que { font-size: 16px; } .meta { max-width: 210px; } }
</style>
