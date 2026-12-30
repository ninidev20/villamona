<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { MADERAS, TELAS } from '../nucleo/colores';
	import { ALTOS, PAPELES, PISOS, type Objeto } from '../nucleo/casa';
	import { CLASES, MUEBLE, type Clase } from '../nucleo/muebles';
	import { valeUsado } from '../nucleo/partida';
	import { DISENOS } from '../motor/losas';
	import Colores from './Colores.svelte';
	import Disenos from './Disenos.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	let hoja: 'guardado' | 'paredes' | 'fuera' = $state('guardado'), clase: Clase | '' = $state(''), cual = $state(0), que: 'a' | 'b' | 'd' = $state('a'), vendo = $state(false), deQue: 'papel' | 'color' | 'color2' | 'piso' | 'tono' = $state('papel'), fu: 'pared' | 'techo' | 'puerta' = $state('pared');
	const planta = $derived(j.planta), nombres = $derived(j.cuartos), alAire = (k: number) => !!j.dentro.fuera && k === nombres.length - 1, alto = $derived(!j.ajena && !j.hogar.arriba ? ALTOS[j.hogar.tipo] : undefined);
	const ADENTRO = [['papel', 'Papel tapiz'], ['color', 'Color'], ['color2', 'Dibujo'], ['piso', 'Piso'], ['tono', 'Color del piso']] as const, AFUERA = [['piso', 'Piso'], ['tono', 'Color del piso'], ['color', 'Cerca']] as const, queCambia = $derived(alAire(cual) ? AFUERA : ADENTRO);
	const o = $derived(j.elegido), m = $derived(o ? MUEBLE.get(o.id)! : null), c = $derived(planta.cuartos[cual] ?? planta.cuartos[0]);
	const grupos = $derived.by(() => { const g = new Map<string, { o: Objeto; n: number }>(); for (const q of j.hogar.almacen) { if (clase && MUEBLE.get(q.id)!.clase !== clase) continue; const k = `${q.id}|${q.a}|${q.b}|${q.d}|${q.f ?? ''}`, v = g.get(k); if (v) v.n++; else g.set(k, { o: q, n: 1 }); } return [...g.values()]; });
	const clases = $derived(CLASES.filter((q) => j.hogar.almacen.some((e) => MUEBLE.get(e.id)!.clase === q.id)));
	$effect(() => { if (que === 'd' && !m?.tela) que = 'a'; });
	$effect(() => { if (clase && !clases.some((q) => q.id === clase)) clase = ''; });
	const PAL = [...new Set([...TELAS, ...MADERAS])];
	const x = $derived(j.marca ? Math.min(j.ancho - (j.ancho > j.alto ? Math.min(430, j.ancho * 0.44) + 130 : 124), Math.max(124, j.marca.x)) : 0), y = $derived(j.marca ? Math.min((j.ancho > j.alto ? j.alto : j.alto * 0.56) - 70, Math.max(70, j.marca.y + 12)) : 0);
</script>
{#if o && j.marca}
	<div class="alado" style:left="{x}px" style:top="{y}px">
		{#if m?.va !== 'pared'}<button class="boton icono mar" aria-label="Girar" title="Girar (R)" onclick={() => j.girar()}><Icono n="girar" t={26} /></button>{/if}
		<button class="boton icono" class:puesto={j.pintando} aria-label="Pintar" title="Pintar (P)" onclick={() => (j.pintando = !j.pintando)}><Icono n="brocha" t={26} /></button>
		{#if o.id !== 'gradas'}<button class="boton icono peligro" aria-label="Quitar y guardar" title="Guardar (Supr)" onclick={() => j.guardarMueble()}><Icono n="caja" t={26} /></button>{/if}
		<button class="boton icono va" aria-label="Así queda" onclick={() => { j.sel = null; j.pintando = false; }}><Icono n="visto" t={24} /></button>
	</div>
{/if}
<div class="arriba fila">
	<button class="boton icono" aria-label="Deshacer" disabled={!j.deshacerN} onclick={() => j.deshacer()}><Icono n="atras" t={26} /></button>
	<button class="boton chico" class:puesto={j.libre} aria-pressed={j.libre} title="Mover sin rejilla y encimar cosas" onclick={() => (j.libre = !j.libre)}><Icono n="libre" t={20} />Libre</button>
	<button class="boton icono" aria-label="Acercar" onclick={() => j.acercar(0.82)}><b>+</b></button>
	<button class="boton icono" aria-label="Alejar" onclick={() => j.acercar(1.22)}><b>−</b></button>
	{#if j.hogar.arriba}<button class="boton chico" onclick={() => { j.otroPiso(); cual = 0; }}><Icono n="casa" t={20} a="#ffbf3c" />{j.piso ? 'Ir abajo' : 'Ir arriba'}</button>{/if}
</div>
<section class="panel cuadro" aria-label="Decorar">
	{#if o && m && j.pintando}
		<header><h2>Pintar</h2><button class="boton va" onclick={() => (j.pintando = false)}>Listo</button></header>
		<div class="fila"><button class="boton chico" class:puesto={que === 'a'} onclick={() => (que = 'a')}>{m.partes[0]}</button><button class="boton chico" class:puesto={que === 'b'} onclick={() => (que = 'b')}>{m.partes[1]}</button>{#if m.tela}<button class="boton chico" class:puesto={que === 'd'} onclick={() => (que = 'd')}>Diseño</button>{/if}</div>
		<div class="cuerpo rueda">{#if que === 'd'}<Disenos suelto l={DISENOS} v={o.d} a={o.a} b={o.b} pon={(d) => j.pintar({ d })} />{:else}<Colores suelto l={PAL} v={que === 'a' ? o.a : o.b} nombre={que === 'a' ? m.partes[0] : m.partes[1]} pon={(q) => j.pintar({ [que]: q })} />{/if}</div>
	{:else}
		<header><h2>Decorar</h2><button class="boton va" onclick={() => j.cerrar()}>Listo</button></header>
		<nav class="tira"><button class="boton chico" class:puesto={hoja === 'guardado'} onclick={() => (hoja = 'guardado')}>Muebles</button><button class="boton chico" class:puesto={hoja === 'paredes'} onclick={() => { hoja = 'paredes'; cual = j.cuartoVisto(); deQue = alAire(cual) ? 'piso' : deQue; }}>Paredes y piso</button><button class="boton chico" class:puesto={hoja === 'fuera'} onclick={() => (hoja = 'fuera')}>Por fuera</button></nav>
		<div class="cuerpo rueda">
			{#if hoja === 'guardado'}
				{#if j.p.guia === 1}<p class="primera"><Icono n="nota" t={20} />Toca un mueble para ponerlo, y luego arrástralo.</p>{/if}
				{#if clases.length > 1 && j.p.guia !== 1}<div class="tira filtros"><button class:puesto={clase === ''} onclick={() => (clase = '')}>Todo</button>{#each clases as q (q.id)}<button class:puesto={clase === q.id} onclick={() => (clase = q.id)}>{q.nombre}</button>{/each}</div>{/if}
				{#if grupos.length}
					<div class="rejilla">{#each grupos as g (`${g.o.id}|${g.o.a}|${g.o.b}|${g.o.d}|${g.o.f ?? ''}`)}<div class="casilla"><button class="foto" onclick={() => j.sacar(g.o.n)}>{#if g.o.f && j.hogar.fotos?.[g.o.f]}<span class="colgada"><img src={j.hogar.fotos[g.o.f]} alt="" draggable="false" /></span>{:else}<Retrato pide={() => j.retratos.mueble($state.snapshot(g.o) as Objeto)} />{/if}<span>{MUEBLE.get(g.o.id)!.nombre}</span></button>{#if g.n > 1}<i>×{g.n}</i>{/if}{#if vendo && !j.ajena && !MUEBLE.get(g.o.id)!.regalo}<button class="boton chico" onclick={() => j.vender(g.o.n)}><Icono n="moneda" t={16} />{valeUsado(g.o.id)}</button>{/if}{#if vendo && !j.ajena && g.o.f}<button class="boton chico peligro" onclick={() => j.botar(g.o.n)}>Botar</button>{/if}</div>{/each}</div>
					{#if !j.ajena}<div class="fila pie"><button class="boton chico" class:puesto={vendo} aria-pressed={vendo} onclick={() => (vendo = !vendo)}>Vender o botar guardados</button></div>{/if}
				{:else}<p class="nota">{j.ajena ? 'Aquí no queda nada guardado. Puedes mover, girar y pintar lo que ya está puesto.' : 'No te queda nada guardado. En la mueblería hay más, y lo que quites de la casa vuelve aquí.'}</p>{/if}
			{:else if hoja === 'paredes'}
				<div class="tira">{#each nombres as n, k (n)}<button class="boton chico" class:puesto={cual === k} onclick={() => { cual = k; if (alAire(k) && (deQue === 'papel' || deQue === 'color2')) deQue = 'piso'; }}>{n}</button>{/each}</div>
				<div class="tira filtros">{#each queCambia as [k, n] (k)}<button class:puesto={deQue === k} onclick={() => (deQue = k)}>{n}</button>{/each}</div>
				{#if deQue === 'papel'}<Disenos suelto l={PAPELES} v={c.papel} a={c.pared} b={c.pared2} pon={(d) => j.pintarCuarto(cual, { papel: d })} />
				{:else if deQue === 'piso'}<Disenos suelto l={PISOS} v={c.piso} a={c.tono} b={0xfff6e6} pon={(d) => j.pintarCuarto(cual, { piso: d })} />
				{:else if deQue === 'color'}<Colores suelto l={TELAS} v={c.pared} nombre="Pared" pon={(q) => j.pintarCuarto(cual, { pared: q })} />
				{:else if deQue === 'color2'}<Colores suelto l={TELAS} v={c.pared2} nombre="Dibujo" pon={(q) => j.pintarCuarto(cual, { pared2: q })} />
				{:else}<Colores suelto l={PAL} v={c.tono} nombre="Piso" pon={(q) => j.pintarCuarto(cual, { tono: q })} />{/if}
			{:else}
				{#if alto}<div class="fila"><button class="boton va" onclick={() => void j.construirAltos()}><Icono n="casa" t={22} a="#ffd98a" />{#if alto.precio}Hacerle segundo piso: {alto.precio}{:else}Abrir el segundo piso{/if}</button></div>{/if}
				<p class="nota">Así se ve tu casa desde la calle.</p>
				<div class="fila"><button class="boton chico" class:puesto={fu === 'pared'} onclick={() => (fu = 'pared')}>Paredes</button><button class="boton chico" class:puesto={fu === 'techo'} onclick={() => (fu = 'techo')}>Techo</button><button class="boton chico" class:puesto={fu === 'puerta'} onclick={() => (fu = 'puerta')}>Puerta</button></div>
				<Colores suelto l={TELAS} v={j.hogar.fachada[fu]} nombre="Fachada" pon={(q) => j.pintarFachada({ [fu]: q })} />
				<div class="muestra" style:--p="#{j.hogar.fachada.pared.toString(16).padStart(6, '0')}" style:--t="#{j.hogar.fachada.techo.toString(16).padStart(6, '0')}" style:--u="#{j.hogar.fachada.puerta.toString(16).padStart(6, '0')}"><svg viewBox="0 0 32 24" shape-rendering="crispEdges" width="160"><path d="M15 1h2v1h2v1h2v1h2v1h2v1h2v1h2v1h2v2H1V8h2V7h2V6h2V5h2V4h2V3h2V2h2z" fill="var(--t)" /><path d="M4 10h24v13H4z" fill="var(--p)" /><path d="M4 12h24v1H4zM4 15h24v1H4zM4 18h24v1H4zM4 21h24v1H4z" fill="#33214f22" /><path d="M13 13h6v10h-6z" fill="var(--u)" /><path d="M6 13h5v5H6zM21 13h5v5h-5z" fill="#fff" /><path d="M7 14h3v3H7zM22 14h3v3h-3z" fill="#aee4f7" /><path d="M17 18h1v1h-1z" fill="#ffcf5a" /></svg></div>
			{/if}
		</div>
	{/if}
</section>
{#if !j.tactil && !o}<p class="pista">Arrastra un mueble para moverlo, o el fondo para girar la vista. Las flechas la corren.</p>{/if}
<style>
	.primera { display: flex; gap: 8px; background: var(--papel2); padding: 8px 10px; margin: 2px 0 8px; font-weight: 800; line-height: 1.25; }
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); bottom: calc(10px + var(--b)); width: min(400px, 40vw); display: flex; flex-direction: column; padding: 12px 8px 8px 12px; gap: 6px; }
	header { display: flex; align-items: center; } h2 { font-size: 34px; flex: 1; }
	.cuerpo { flex: 1; min-height: 0; padding-right: 4px; }
	.rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 10px; padding: 8px 6px; }
	.casilla { position: relative; background: var(--papel2); padding: 2px 3px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; text-align: center; box-shadow: 0 0 0 2px #e2c796; } .foto { width: 100%; display: block; }
	.colgada { display: grid; place-items: center; width: 100%; aspect-ratio: 1; } .colgada img { width: 78%; image-rendering: pixelated; box-shadow: 0 0 0 5px #fff, 0 0 0 7px var(--linea); pointer-events: none; }
	.casilla i { position: absolute; right: 5px; top: 3px; font: 400 22px/1 Jersey, monospace; }
	.filtros { gap: 2px; } .filtros button { min-height: 40px; padding: 4px 11px; font-weight: 800; color: var(--suave); } .filtros .puesto { color: var(--tinta); box-shadow: inset 0 -4px 0 var(--mar); }
	.pie { padding: 4px 3px; }
	.nota { padding: 8px; } .muestra { display: grid; place-items: center; padding: 12px; }
	.alado { position: absolute; transform: translate(-50%, 0); display: flex; gap: 3px; z-index: 3; }
	.arriba { position: absolute; left: calc(10px + var(--i)); top: calc(10px + var(--a)); gap: 4px; } .arriba b { font: 400 34px/1 Jersey, monospace; }
	.pista { position: absolute; left: calc(16px + var(--i)); bottom: calc(14px + var(--b)); max-width: 380px; padding: 7px 12px; background: rgb(51 33 79 / 0.78); color: #fff; font-size: 14px; }
	@media (orientation: portrait) { .panel { left: 0; right: 0; bottom: 0; top: auto; height: 43%; width: auto; margin: 0; padding: 8px 8px calc(6px + var(--b)); gap: 3px; } h2 { font-size: 28px; } .rejilla { grid-template-columns: repeat(auto-fill, minmax(84px, 1fr)); gap: 8px; } .pista { display: none; } }
	@media (max-height: 480px) and (orientation: landscape) { .panel { padding: 7px; gap: 2px; } h2 { font-size: 25px; } .pista { display: none; } }
	@media (orientation: landscape) and (min-height: 481px) { .tira { flex-wrap: wrap; overflow: visible; } }
</style>
