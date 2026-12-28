<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { hex, OJOS, PELOS, PIELES, TELAS } from '../nucleo/colores';
	import { ASPECTO, OPCIONAL, PEINADOS, poner, PRENDA, PRENDAS, type Aspecto, type Parte } from '../nucleo/ropa';
	import { tieneRopa } from '../nucleo/partida';
	import { DISENOS } from '../motor/losas';
	import Colores from './Colores.svelte';
	import Disenos from './Disenos.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const crear = $derived(j.pantalla === 'crear'), tienda = $derived(j.vengoDe === 'tienda' && !crear);
	type Hoja = 'cara' | 'pelo' | Parte | 'conjuntos';
	const HOJAS: { id: Hoja; n: string }[] = [{ id: 'cara', n: 'Cara' }, { id: 'pelo', n: 'Peinado' }, { id: 'arriba', n: 'Arriba' }, { id: 'abajo', n: 'Abajo' }, { id: 'zapatos', n: 'Zapatos' }, { id: 'cabeza', n: 'Cabeza' }, { id: 'lentes', n: 'Lentes' }, { id: 'espalda', n: 'Espalda' }, { id: 'conjuntos', n: 'Conjuntos' }];
	let hoja: Hoja = $state('pelo'), que: 'a' | 'b' | 'd' = $state('a'), nombre = $state('');
	$effect(() => { hoja = tienda ? 'arriba' : 'pelo'; });
	$effect(() => { j.zona = ['cara', 'pelo', 'cabeza', 'lentes'].includes(hoja) ? 'cabeza' : hoja === 'zapatos' || hoja === 'abajo' ? 'abajo' : 'todo'; return () => { j.zona = 'todo'; }; });
	const a = $derived((j.prueba ?? j.p.aspecto) as Aspecto);
	const pon = (q: Partial<Aspecto>, alegre = false) => { const n = { ...($state.snapshot(a) as Aspecto), ...q }; if (crear) j.p.aspecto = n; j.probar(n, alegre); };
	const parte = $derived(hoja in OPCIONAL ? (hoja as Parte) : null), puesta = $derived(parte ? a.puesto[parte] : undefined), prenda = $derived(puesta ? PRENDA.get(puesta.id) : undefined);
	const lista = $derived(parte ? PRENDAS.filter((q) => q.parte === parte && (tienda || (crear ? q.gratis : tieneRopa(j.p, q.id)))) : []);
	const visten = (id: string | null) => { const p = { ...($state.snapshot(a.puesto) as Aspecto['puesto']) }; if (!parte) return; if (id === null) delete p[parte]; else { const v = p[parte], q = poner(id); p[parte] = v?.id === id ? v : q; } pon({ puesto: p }, true); };
	const tinte = (q: object) => { if (!parte || !puesta) return; pon({ puesto: { ...($state.snapshot(a.puesto) as Aspecto['puesto']), [parte]: { ...($state.snapshot(puesta) as object), ...q } as never } }); };
	const falta = $derived(j.porPagar), total = $derived(falta.reduce((n, id) => n + (PRENDA.get(id)?.precio ?? 0), 0));
	$effect(() => { if (que === 'd' && !prenda?.tela) que = 'a'; });
	const listo = () => { if (crear) { j.crear(nombre); return; } if (falta.length && !j.comprarPuesto()) return; j.salirDeVestir(true); };
	const MIRADAS = ['Redondos', 'Tranquilos', 'Dormilones', 'Vivos'];
	void hex; void ASPECTO;
</script>
<section class="panel cuadro" class:crea={crear} aria-label={crear ? 'Crea a tu personaje' : 'Vestirse'}>
	<header>
		{#if crear}<h2>¿Quién va a vivir aquí?</h2>{:else}<h2>{tienda ? 'La Percha' : 'Tu ropa'}</h2>{#if tienda}<span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span>{/if}<button class="boton icono" aria-label="Salir sin cambiar" onclick={() => j.salirDeVestir(false)}><Icono n="cerrar" t={20} /></button>{/if}
	</header>
	<nav class="tira" aria-label="Qué cambiar">{#each HOJAS.filter((h) => !(crear && ['cabeza', 'lentes', 'espalda', 'conjuntos'].includes(h.id)) && !(tienda && h.id === 'conjuntos')) as h (h.id)}<button class="boton chico" class:puesto={hoja === h.id} aria-pressed={hoja === h.id} onclick={() => (hoja = h.id)}>{h.n}</button>{/each}</nav>
	<div class="cuerpo rueda">
		{#if hoja === 'cara'}
			<h3>Piel</h3><Colores l={PIELES} v={a.piel} nombre="Piel" pon={(c) => pon({ piel: c })} />
			<h3>Ojos</h3><Colores l={OJOS} v={a.ojos} nombre="Ojos" pon={(c) => pon({ ojos: c })} />
			<div class="fila opciones">{#each MIRADAS as m, k (m)}<button class="boton chico" class:puesto={a.mirada === k} aria-pressed={a.mirada === k} onclick={() => pon({ mirada: k })}>{m}</button>{/each}</div>
			<h3>Cachetes</h3>
			<div class="fila opciones">{#each ['Sin rubor', 'Poquito', 'Mucho'] as m, k (m)}<button class="boton chico" class:puesto={a.rubor === k} aria-pressed={a.rubor === k} onclick={() => pon({ rubor: k })}>{m}</button>{/each}<button class="boton chico" class:puesto={a.pecas} aria-pressed={a.pecas} onclick={() => pon({ pecas: !a.pecas })}>Pecas</button></div>
		{:else if hoja === 'pelo'}
			<Colores l={PELOS} v={a.tinte} nombre="Color de pelo" pon={(c) => pon({ tinte: c })} />
			<div class="rejilla">{#each PEINADOS as p (p.id)}{#key `${a.tinte}|${a.piel}|${a.ojos}|${a.mirada}`}<button class="casilla" class:puesto={a.pelo === p.id} aria-pressed={a.pelo === p.id} onclick={() => pon({ pelo: p.id }, true)}><Retrato pide={() => j.retratos.peinado(p.id, $state.snapshot(a) as Aspecto)} /><span>{p.nombre}</span></button>{/key}{/each}</div>
		{:else if hoja === 'conjuntos'}
			<p class="nota">Guarda lo que llevas puesto y vuelve a ponértelo con un toque.</p>
			<div class="rejilla dos">{#each j.p.conjuntos as c, k (k)}<div class="casilla quieta">{#if c}{#key JSON.stringify(c)}<button class="foto" aria-label="Ponerme el conjunto {k + 1}" onclick={() => j.probar($state.snapshot(c) as Aspecto)}><Retrato pide={() => j.retratos.entero($state.snapshot(c) as Aspecto)} /></button>{/key}{:else}<div class="vacio">Vacío</div>{/if}<button class="boton chico" onclick={() => j.guardarConjunto(k)}>{c ? 'Cambiar' : 'Guardar'}</button></div>{/each}</div>
		{:else if parte}
			{#if puesta && prenda}
				<div class="tinta">
					<div class="fila"><button class="boton chico" class:puesto={que === 'a'} onclick={() => (que = 'a')}>Color</button><button class="boton chico" class:puesto={que === 'b'} onclick={() => (que = 'b')}>Detalles</button>{#if prenda.tela}<button class="boton chico" class:puesto={que === 'd'} onclick={() => (que = 'd')}>Diseño</button>{/if}</div>
					{#if que === 'd'}<Disenos l={DISENOS} v={puesta.d} a={puesta.a} b={puesta.b} pon={(d) => tinte({ d })} />{:else}<Colores l={TELAS} v={que === 'a' ? puesta.a : puesta.b} nombre={que === 'a' ? 'Color' : 'Detalles'} pon={(c) => tinte({ [que]: c })} />{/if}
				</div>
			{/if}
			<div class="rejilla">
				{#if OPCIONAL[parte]}<button class="casilla" class:puesto={!puesta} aria-pressed={!puesta} onclick={() => visten(null)}><span class="nada"><Icono n="cerrar" t={36} /></span><span>Nada</span></button>{/if}
				{#each lista as q (q.id)}{@const m = puesta?.id === q.id ? puesta : null}{#key m ? `${m.a}|${m.b}|${m.d}` : ''}<button class="casilla" class:puesto={!!m} aria-pressed={!!m} onclick={() => visten(q.id)}><Retrato pide={() => j.retratos.prenda(q.id, m?.a ?? q.a, m?.b ?? q.b, m?.d ?? q.d ?? 'liso', $state.snapshot(a) as Aspecto)} /><span>{q.nombre}</span>{#if tienda}<em>{#if tieneRopa(j.p, q.id)}Es tuya{:else}<Icono n="moneda" t={16} />{q.precio}{/if}</em>{/if}</button>{/key}{/each}
			</div>
			{#if !tienda && !crear}<p class="nota">En La Percha hay más para escoger.</p>{/if}
			{#if a.puesto.arriba && PRENDA.get(a.puesto.arriba.id)?.entero && parte === 'abajo'}<p class="nota">Llevas algo de una sola pieza: lo de abajo se verá cuando te lo quites.</p>{/if}
		{/if}
	</div>
	<footer>
		{#if crear}<label>Tu nombre<input id="nombre" maxlength="14" autocomplete="off" enterkeyhint="done" placeholder="Vecino" bind:value={nombre} onkeydown={(e) => e.key === 'Enter' && listo()} /></label>{/if}
		<button class="boton" onclick={() => { if (crear) { const antes = j.p.aspecto; j.sorpresa(); if (j.prueba) j.p.aspecto = $state.snapshot(j.prueba) as Aspecto; void antes; } else j.sorpresa(); }} aria-label="Sorpréndeme"><Icono n="dado" t={26} /></button>
		<button class="boton va ancho" onclick={listo}>{#if crear}Mudarme{:else if falta.length}Comprar <Icono n="moneda" t={22} o="#fff" />{total}{:else}Listo{/if}</button>
	</footer>
</section>
<style>
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); bottom: calc(10px + var(--b)); width: min(430px, 44vw); display: flex; flex-direction: column; padding: 12px 8px 8px 12px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; padding-right: 4px; } h2 { font-size: 34px; flex: 1; } h3 { font-size: 24px; margin: 10px 0 2px 4px; }
	.plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.cuerpo { flex: 1; min-height: 0; padding-right: 4px; }
	.rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; padding: 8px 6px; } .dos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	.casilla { display: flex; flex-direction: column; align-items: center; background: var(--papel2); padding: 2px 3px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; text-align: center; box-shadow: 0 0 0 2px #e2c796; }
	.casilla.puesto { background: #d9f6f1; box-shadow: 0 0 0 3px var(--linea); }
	.casilla em { font: 400 20px/1 Jersey, monospace; display: flex; gap: 4px; align-items: center; margin-top: 4px; }
	.quieta { padding: 6px; } .foto { width: 100%; } .vacio { width: 100%; aspect-ratio: 1; display: grid; place-items: center; color: var(--suave); }
	.nada { width: 100%; aspect-ratio: 1; display: grid; place-items: center; color: #cdb387; }
	.opciones { padding: 4px 2px; gap: 5px; }
	.tinta { border-bottom: 3px dotted #e2c796; padding-bottom: 6px; }
	.nota { padding: 4px 8px 8px; }
	footer { display: flex; align-items: flex-end; gap: 6px; padding-top: 4px; } footer .ancho { flex: 1; font-size: 28px; min-height: 54px; } footer .boton { min-height: 54px; }
	label { flex: 1.2; font-weight: 800; font-size: 14px; display: block; margin: 3px; } input { width: 100%; display: block; min-height: 46px; padding: 4px 10px; font-size: 18px; font-weight: 800; background: #fff; border: 3px solid var(--linea); border-radius: 0; user-select: text; -webkit-user-select: text; }
	@media (orientation: portrait) {
		.panel { left: 0; right: 0; bottom: 0; top: auto; height: 53%; width: auto; margin: 0; padding: 10px 8px calc(8px + var(--b)); } h2 { font-size: 28px; }
		.rejilla { grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 8px; }
		h3 { font-size: 21px; margin-top: 4px; }
	}
	@media (orientation: portrait) and (max-height: 700px) { .panel { height: 62%; gap: 2px; } .crea header { display: none; } .tinta { padding-bottom: 2px; } footer .ancho, footer .boton { min-height: 46px; font-size: 23px; } input { min-height: 40px; } }
	@media (max-height: 480px) and (orientation: landscape) { .panel { width: min(430px, 52vw); padding: 7px; gap: 2px; } h2 { font-size: 25px; } footer .ancho, footer .boton { min-height: 44px; font-size: 24px; } }
	@media (orientation: landscape) and (min-height: 481px) { nav.tira { flex-wrap: wrap; overflow: visible; } }
</style>
