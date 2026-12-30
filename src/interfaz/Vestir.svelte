<script lang="ts">
	import { hayNuevo, NUEVOS, primeroLoNuevo } from '../nucleo/nuevo';
	import type { Juego } from '../juego/juego.svelte';
	import { hex, OJOS, PELOS, PIELES, TELAS } from '../nucleo/colores';
	import { BOCAS, CARITAS, CEJAS, ESTUCHE, LABIOS, MIRADAS, MODOS, nombreDe, OPCIONAL, PEINADOS, poner, precioDe, PRENDA, PRENDAS, SOMBRAS, type Aspecto, type Parte } from '../nucleo/ropa';
	import { conConjunto, CONJUNTOS, cuestaDe, faltaDe, llevaConjunto } from '../nucleo/conjuntos';
	import { tieneRopa, TOPE_NOMBRE } from '../nucleo/partida';
	import { DISENOS } from '../motor/losas';
	import Colores from './Colores.svelte';
	import Disenos from './Disenos.svelte';
	import Icono from './Icono.svelte';
	import Retrato from './Retrato.svelte';
	let { j }: { j: Juego } = $props();
	const crear = $derived(j.pantalla === 'crear'), tienda = $derived(j.vengoDe === 'tienda' && !crear), salon = $derived(j.vengoDe === 'salon' && !crear), paga = $derived(tienda || salon);
	type Hoja = 'cara' | 'pelo' | 'maquillaje' | Parte | 'conjuntos' | 'listos';
	const HOJAS: { id: Hoja; n: string }[] = [{ id: 'listos', n: 'Conjuntos' }, { id: 'cara', n: 'Cara' }, { id: 'pelo', n: 'Peinado' }, { id: 'maquillaje', n: 'Maquillaje' }, { id: 'arriba', n: 'Arriba' }, { id: 'abajo', n: 'Abajo' }, { id: 'zapatos', n: 'Zapatos' }, { id: 'cabeza', n: 'Cabeza' }, { id: 'lentes', n: 'Lentes' }, { id: 'espalda', n: 'Espalda' }, { id: 'mano', n: 'En la mano' }, { id: 'conjuntos', n: 'Conjuntos' }];
	const estuche = $derived(tieneRopa(j.p, 'estuche'));
	const visible = (h: Hoja) => (crear ? !['cabeza', 'lentes', 'espalda', 'mano', 'conjuntos', 'listos', 'maquillaje'].includes(h) : salon ? ['pelo', 'maquillaje', 'cara'].includes(h) : tienda ? !['conjuntos', 'cara', 'pelo', 'maquillaje'].includes(h) : h !== 'listos' && (h !== 'maquillaje' || estuche));
	let hoja = $state<Hoja>('pelo'), que: 'a' | 'b' | 'd' = $state('a'), nombre = $state('');
	$effect(() => { hoja = salon || crear ? 'pelo' : tienda ? 'listos' : 'arriba'; });
	$effect(() => { j.zona = ['cara', 'pelo', 'maquillaje', 'cabeza', 'lentes'].includes(hoja) ? 'cabeza' : hoja === 'zapatos' || hoja === 'abajo' ? 'abajo' : 'todo'; return () => { j.zona = 'todo'; }; });
	const a = $derived((j.prueba ?? j.p.aspecto) as Aspecto);
	const pon = (q: Partial<Aspecto>, alegre = false) => { const n = { ...($state.snapshot(a) as Aspecto), ...q }; if (crear) j.p.aspecto = n; j.probar(n, alegre); };
	const parte = $derived(hoja in OPCIONAL ? (hoja as Parte) : null), puesta = $derived(parte ? a.puesto[parte] : undefined), prenda = $derived(puesta ? PRENDA.get(puesta.id) : undefined);
	/** Los lentes se pintan por el marco o por el cristal; al abrirlos toca el cristal, que es lo que más se ve. */
	const anteojos = $derived(parte === 'lentes' && !!puesta && puesta.id !== 'parche');
	$effect(() => { que = hoja === 'lentes' ? 'b' : 'a'; });
	const lista = $derived(parte ? primeroLoNuevo(PRENDAS.filter((q) => q.parte === parte && (tienda || (crear ? q.gratis : tieneRopa(j.p, q.id)))), 'ropa', tienda ? j.p.dia : 0) : []);
	const visten = (id: string | null) => { const p = { ...($state.snapshot(a.puesto) as Aspecto['puesto']) }; if (!parte) return; if (id === null) delete p[parte]; else { const v = p[parte], q = poner(id); p[parte] = v?.id === id ? v : q; } pon({ puesto: p }, true); };
	const tinte = (q: object) => { if (!parte || !puesta) return; pon({ puesto: { ...($state.snapshot(a.puesto) as Aspecto['puesto']), [parte]: { ...($state.snapshot(puesta) as object), ...q } as never } }); };
	const falta = $derived(j.porPagar), total = $derived(j.cuesta);
	const cortes = $derived(primeroLoNuevo(PEINADOS.filter((q) => salon || tieneRopa(j.p, `pelo:${q.id}`)), 'pelo', salon ? j.p.dia : 0)), modos = $derived(MODOS.filter((q) => salon || tieneRopa(j.p, `modo:${q.id}`)));
	let tono: 1 | 2 = $state(1); $effect(() => { if (a.modo === 'uno') tono = 1; });
	$effect(() => { if (que === 'd' && !prenda?.tela) que = 'a'; });
	let ultimo = $state('');
	/** Lo que está viendo ahora y todavía no es suyo: eso es lo que ofrece el botón grande. */
	const deAqui = $derived(parte ? (puesta ? [puesta.id] : []) : hoja === 'pelo' ? [`pelo:${a.pelo}`, `modo:${a.modo}`] : hoja === 'maquillaje' ? ['estuche'] : []), esta = $derived(ultimo && falta.includes(ultimo) && deAqui.includes(ultimo) ? ultimo : (falta.find((id) => deAqui.includes(id)) ?? (falta.length === 1 ? falta[0] : '')));
	/** El conjunto que lleva puesto entero, lo que falta para que sea suyo y si se puede comprar aquí. */
	const entero = $derived(CONJUNTOS.find((q) => llevaConjunto(a, q))), leFalta = $derived(entero ? faltaDe(j.p, entero) : []), deTienda = $derived(hoja === 'listos' && leFalta.length > 0), suyos = $derived(CONJUNTOS.filter((q) => !faltaDe(j.p, q).length));
	const vende = (l: string[]) => l.every((id) => j.vendeRopa(id));
	const hay = $derived(falta.filter((id) => j.vendeRopa(id)).length);
	let cuenta = $state(false);
	$effect(() => { if (!falta.length) cuenta = false; });
	const DONDE: Record<string, string> = { arriba: 'Arriba', abajo: 'Abajo', zapatos: 'Zapatos', cabeza: 'En la cabeza', lentes: 'Lentes', espalda: 'En la espalda', mano: 'En la mano' };
	const donde = (id: string) => (id.startsWith('pelo:') ? 'Peinado' : id.startsWith('modo:') ? 'Color de pelo' : id === 'estuche' ? 'Maquillaje' : DONDE[PRENDA.get(id)!.parte]);
	const retrato = (id: string) => { const q = PRENDA.get(id), u = $state.snapshot(a) as Aspecto, v = q && u.puesto[q.parte]; return q ? j.retratos.prenda(id, v?.a ?? q.a, v?.b ?? q.b, v?.d ?? q.d ?? 'liso', u) : id.startsWith('pelo:') ? j.retratos.peinado(id.slice(5), u) : j.retratos.cara(u); };
	const listo = () => { if (crear) { j.crear(nombre); return; } if (falta.length) return; j.salirDeVestir(true); };
	/** Para el segundo tinte hay tonos que nadie trae de nacimiento. */
	const TINTES = [...PELOS.slice(5), 0xef3f6b, 0xff8a5c, 0xffb52e, 0x283a86, 0xa6ece0, 0xdcc3ff, 0x2b2030];
</script>
{#snippet paleta(l: number[], v: number, nombre: string, da: (c: number) => void)}<div class="paleta" role="group" aria-label={nombre}>{#each l as c (c)}<button class="color" class:puesto={c === v} class:sin={!c} style:--c={c ? hex(c) : 'var(--papel)'} aria-label={c ? `${nombre} ${hex(c)}` : `Sin ${nombre.toLowerCase()}`} aria-pressed={c === v} onclick={() => da(c)}>{#if !c}<Icono n="cerrar" t={18} />{/if}</button>{/each}</div>{/snippet}
<section class="panel cuadro" class:crea={crear} aria-label={crear ? 'Crea a tu personaje' : 'Vestirse'}>
	<header>
		{#if crear}<h2>¿Quién va a vivir aquí?</h2>{:else}<h2>{tienda ? 'La Percha' : salon ? 'Peluquería' : 'Tu ropa'}</h2>{#if paga}<span class="plata"><Icono n="moneda" t={22} />{j.p.dinero}</span>{/if}<button class="boton icono" aria-label={falta.length ? 'Salir sin comprar' : 'Salir sin cambiar'} onclick={() => j.salirDeVestir(false)}><Icono n="cerrar" t={20} /></button>{/if}
	</header>
	<nav class="tira" class:guarda={cuenta} aria-label="Qué cambiar">{#each HOJAS.filter((h) => visible(h.id)) as h (h.id)}<button class="boton chico" class:puesto={hoja === h.id && !cuenta} aria-pressed={hoja === h.id && !cuenta} onclick={(e) => { hoja = h.id; cuenta = false; e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); }}>{h.n}</button>{/each}</nav>
	{#if hoja === 'listos' && entero && !cuenta}<div class="tira piezas" role="group" aria-label="Lo que trae {entero.nombre}">{#each entero.lleva as e (e.id)}<button class="pieza" class:suya={tieneRopa(j.p, e.id)} onclick={() => (hoja = PRENDA.get(e.id)!.parte)}>{nombreDe(e.id)}{#if tieneRopa(j.p, e.id)}<small>Es tuya</small>{:else if !j.vendeRopa(e.id)}<Icono n="candado" t={14} />{:else}<span><Icono n="moneda" t={14} />{precioDe(e.id)}</span>{/if}</button>{/each}</div>{/if}
	<div class="cuerpo rueda">
		{#if cuenta && falta.length}
			<h3>Te estás probando</h3><p class="nota">Todavía no es tuyo. Compra solo lo que quieras.</p>
			<ul class="bolsa">{#each falta as id (id)}<li><span class="mini"><Retrato pide={() => retrato(id)} /></span><span class="que"><b>{nombreDe(id)}</b><small>{donde(id)}</small></span>{#if j.vendeRopa(id)}<button class="boton chico va" aria-label="Comprar {nombreDe(id)} por {precioDe(id)}" onclick={() => j.comprarUna(id)}><Icono n="moneda" t={18} o="#fff" />{precioDe(id)}</button>{:else}<button class="boton chico" aria-label="{nombreDe(id)} viene en el juego completo" onclick={() => j.comprarUna(id)}><Icono n="candado" t={18} /></button>{/if}<button class="boton chico" aria-label="Quitarme {nombreDe(id)}" onclick={() => j.quitarPrueba(id)}><Icono n="cerrar" t={16} /></button></li>{/each}</ul>
			{#if total > j.p.dinero}<p class="nota">Para todo te faltan {total - j.p.dinero} monedas. Puedes comprar una sola.</p>{/if}
			<button class="boton chico" onclick={() => j.salirDeVestir(false)}>Salir sin comprar nada</button>
		{:else if hoja === 'cara'}
			<h3>Piel</h3><Colores l={PIELES} v={a.piel} nombre="Piel" pon={(c) => pon({ piel: c })} />
			<h3>Ojos</h3><Colores l={OJOS} v={a.ojos} nombre="Ojos" pon={(c) => pon({ ojos: c })} />
			<div class="fila opciones">{#each MIRADAS as m, k (m)}<button class="boton chico" class:puesto={a.mirada === k} aria-pressed={a.mirada === k} onclick={() => pon({ mirada: k })}>{m}</button>{/each}</div>
			<div class="fila opciones"><button class="boton chico" class:puesto={!!a.ojo2} aria-pressed={!!a.ojo2} onclick={() => pon({ ojo2: a.ojo2 ? 0 : OJOS.find((c) => c !== a.ojos)! })}>Uno de cada color</button></div>
			{#if a.ojo2}<Colores l={OJOS} v={a.ojo2} nombre="El otro ojo" pon={(c) => pon({ ojo2: c })} />{/if}
			<h3>Cejas</h3><div class="fila opciones">{#each CEJAS as m, k (m)}<button class="boton chico" class:puesto={a.cejas === k} aria-pressed={a.cejas === k} onclick={() => pon({ cejas: k })}>{m}</button>{/each}</div>
			<h3>Boca</h3><div class="fila opciones">{#each BOCAS as m, k (m)}<button class="boton chico" class:puesto={a.boca === k} aria-pressed={a.boca === k} onclick={() => pon({ boca: k })}>{m}</button>{/each}</div>
			<h3>Cachetes</h3>
			<div class="fila opciones">{#each ['Sin rubor', 'Poquito', 'Mucho'] as m, k (m)}<button class="boton chico" class:puesto={a.rubor === k} aria-pressed={a.rubor === k} onclick={() => pon({ rubor: k })}>{m}</button>{/each}<button class="boton chico" class:puesto={a.pecas} aria-pressed={a.pecas} onclick={() => pon({ pecas: !a.pecas })}>Pecas</button></div>
		{:else if hoja === 'pelo'}
			{#if modos.length > 1}<div class="tira opciones">{#each modos as q (q.id)}<button class="boton chico" class:puesto={a.modo === q.id} aria-pressed={a.modo === q.id} onclick={() => { ultimo = `modo:${q.id}`; pon({ modo: q.id }); if (q.id !== 'uno') tono = 2; }}>{q.nombre}{#if salon && !tieneRopa(j.p, `modo:${q.id}`)}<span class="cuesta">{#if j.vendeRopa(`modo:${q.id}`)}<Icono n="moneda" t={15} />{q.precio}{:else}<Icono n="candado" t={15} />{/if}</span>{/if}</button>{/each}</div>{/if}
			{#if a.modo !== 'uno'}<div class="fila opciones"><button class="tono" class:puesto={tono === 1} aria-pressed={tono === 1} onclick={() => (tono = 1)}><i style:background={hex(a.tinte)}></i>Primer color</button><button class="tono" class:puesto={tono === 2} aria-pressed={tono === 2} onclick={() => (tono = 2)}><i style:background={hex(a.tinte2)}></i>Segundo color</button></div>{/if}
			<Colores l={tono === 2 ? TINTES : PELOS} v={tono === 1 ? a.tinte : a.tinte2} nombre={tono === 1 ? 'Color de pelo' : 'Segundo color'} pon={(c) => pon(tono === 1 ? { tinte: c } : { tinte2: c })} />
			<div class="rejilla">{#each cortes as p (p.id)}{#key `${a.tinte}|${a.tinte2}|${a.modo}|${a.piel}|${a.ojos}|${a.ojo2}|${a.cejas}|${a.boca}|${a.mirada}|${a.labios}|${a.sombra}|${a.carita}`}<button class="casilla" class:puesto={a.pelo === p.id} aria-pressed={a.pelo === p.id} onclick={() => { ultimo = `pelo:${p.id}`; pon({ pelo: p.id }, true); }}>{#if salon && hayNuevo(j.p.dia) && NUEVOS.pelo.has(p.id) && !tieneRopa(j.p, `pelo:${p.id}`)}<i class="nuevo">Nuevo</i>{/if}<Retrato pide={() => j.retratos.peinado(p.id, $state.snapshot(a) as Aspecto)} /><span>{p.nombre}</span>{#if salon}<em>{#if tieneRopa(j.p, `pelo:${p.id}`)}Es tuyo{:else if !j.vendeRopa(`pelo:${p.id}`)}<Icono n="candado" t={16} />{:else}<Icono n="moneda" t={16} />{p.precio}{/if}</em>{/if}</button>{/key}{/each}</div>
			{#if !salon && !crear}<p class="nota">En la peluquería de la calle hay más cortes, tinte de dos colores y maquillaje.</p>{/if}
		{:else if hoja === 'maquillaje'}
			{#if !estuche}<p class="nota">{j.vendeRopa('estuche') ? `Pruébalo todo. El estuche cuesta ${ESTUCHE} una sola vez y luego lo usas en tu casa cuando quieras.` : 'Pruébalo todo. El estuche viene en el juego completo.'}</p>{/if}
			<h3>Labios</h3>{@render paleta(LABIOS, a.labios, 'Labios', (c) => pon({ labios: c }))}
			<h3>Sombra</h3>{@render paleta(SOMBRAS, a.sombra, 'Sombra', (c) => pon({ sombra: c }))}
			<h3>Dibujito</h3>
			<div class="fila opciones">{#each CARITAS as q (q.id)}<button class="boton chico" class:puesto={a.carita === q.id} aria-pressed={a.carita === q.id} onclick={() => pon({ carita: q.id })}>{q.nombre}</button>{/each}</div>
		{:else if hoja === 'listos'}
			<div class="rejilla armados">{#each primeroLoNuevo(CONJUNTOS, 'conjuntos', j.p.dia) as q (q.id)}{@const l = faltaDe(j.p, q)}<button class="casilla" class:puesto={entero === q} aria-pressed={entero === q} onclick={() => j.probarConjunto(q)}>{#if l.length && hayNuevo(j.p.dia) && NUEVOS.conjuntos.has(q.id)}<i class="nuevo">Nuevo</i>{/if}<Retrato pide={() => j.retratos.entero(conConjunto($state.snapshot(j.p.aspecto) as Aspecto, q))} /><span>{q.nombre}</span><em>{#if !l.length}Es tuyo{:else if !vende(l)}<Icono n="candado" t={16} />{:else}<Icono n="moneda" t={16} />{cuestaDe(j.p, q)}{/if}</em></button>{/each}</div>
			<p class="nota">El precio es el de todas sus prendas juntas. Lo que ya es tuyo no se cobra otra vez.</p>
		{:else if hoja === 'conjuntos'}
			<p class="nota">Guarda lo que llevas puesto y vuelve a ponértelo con un toque.</p>
			<div class="rejilla dos">{#each j.p.conjuntos as c, k (k)}<div class="casilla quieta">{#if c}{#key JSON.stringify(c)}<button class="foto" aria-label="Ponerme el conjunto {k + 1}" onclick={() => j.probar($state.snapshot(c) as Aspecto)}><Retrato pide={() => j.retratos.entero($state.snapshot(c) as Aspecto)} /></button>{/key}{:else}<div class="vacio">Vacío</div>{/if}<button class="boton chico" onclick={() => j.guardarConjunto(k)}>{c ? 'Cambiar' : 'Guardar'}</button></div>{/each}</div>
			{#if suyos.length}<h3>De La Percha</h3><div class="rejilla armados">{#each suyos as q (q.id)}<button class="casilla" class:puesto={entero === q} aria-pressed={entero === q} onclick={() => j.probarConjunto(q)}><Retrato pide={() => j.retratos.entero(conConjunto($state.snapshot(j.p.aspecto) as Aspecto, q))} /><span>{q.nombre}</span></button>{/each}</div>{:else}<p class="nota">En La Percha venden conjuntos enteros. Los que completes salen también aquí.</p>{/if}
		{:else if parte}
			{#if puesta && prenda}
				<div class="tinta">
					<div class="fila"><button class="boton chico" class:puesto={que === 'a'} aria-pressed={que === 'a'} onclick={() => (que = 'a')}>{anteojos ? 'Marco' : 'Color'}</button><button class="boton chico" class:puesto={que === 'b'} aria-pressed={que === 'b'} onclick={() => (que = 'b')}>{anteojos ? 'Cristal' : 'Detalles'}</button>{#if prenda.tela}<button class="boton chico" class:puesto={que === 'd'} onclick={() => (que = 'd')}>Diseño</button>{/if}</div>
					{#if que === 'd'}<Disenos l={DISENOS} v={puesta.d} a={puesta.a} b={puesta.b} pon={(d) => tinte({ d })} />{:else}<Colores l={TELAS} v={que === 'a' ? puesta.a : puesta.b} nombre={que === 'a' ? (anteojos ? 'Marco' : 'Color') : anteojos ? 'Cristal' : 'Detalles'} pon={(c) => tinte({ [que]: c })} />{/if}
				</div>
			{/if}
			<div class="rejilla">
				{#if OPCIONAL[parte]}<button class="casilla" class:puesto={!puesta} aria-pressed={!puesta} onclick={() => visten(null)}><span class="nada"><Icono n="cerrar" t={36} /></span><span>Nada</span></button>{/if}
				{#each lista as q (q.id)}{@const m = puesta?.id === q.id ? puesta : null}{#key m ? `${m.a}|${m.b}|${m.d}` : ''}<button class="casilla" class:puesto={!!m} aria-pressed={!!m} onclick={() => visten(q.id)}>{#if tienda && hayNuevo(j.p.dia) && NUEVOS.ropa.has(q.id) && !tieneRopa(j.p, q.id)}<i class="nuevo">Nuevo</i>{/if}<Retrato pide={() => j.retratos.prenda(q.id, m?.a ?? q.a, m?.b ?? q.b, m?.d ?? q.d ?? 'liso', $state.snapshot(a) as Aspecto)} /><span>{q.nombre}</span>{#if tienda}<em>{#if tieneRopa(j.p, q.id)}Es tuya{:else if !j.vendeRopa(q.id)}<Icono n="candado" t={16} />{:else}<Icono n="moneda" t={16} />{q.precio}{/if}</em>{/if}</button>{/key}{/each}
			</div>
			{#if !tienda && !crear}<p class="nota">En La Percha hay más para escoger.</p>{/if}
			{#if a.puesto.arriba && PRENDA.get(a.puesto.arriba.id)?.entero && parte === 'abajo'}<p class="nota">Llevas algo de una sola pieza: lo de abajo se verá cuando te lo quites.</p>{/if}
		{/if}
	</div>
	<footer>
		{#if crear}<label>Tu nombre<input id="nombre" maxlength={TOPE_NOMBRE} autocomplete="off" enterkeyhint="done" placeholder={j.nombreCuenta || 'Vecino'} bind:value={nombre} onkeydown={(e) => e.key === 'Enter' && listo()} /></label>{/if}
		<button class="boton azar" class:cede={paga && falta.length > 0} onclick={() => { if (crear) { const antes = j.p.aspecto; j.sorpresa(); if (j.prueba) j.p.aspecto = $state.snapshot(j.prueba) as Aspecto; void antes; } else j.sorpresa(); }} aria-label="Sorpréndeme"><Icono n="dado" t={26} /></button>
		{#if crear || !falta.length}<button class="boton va ancho" onclick={listo}>{crear ? 'Mudarme' : 'Listo'}</button>
		{:else if cuenta}<button class="boton" onclick={() => (cuenta = false)}>Volver</button><button class="boton va ancho doble" disabled={!hay} onclick={() => j.comprarPuesto()}><small>{hay < 2 ? 'Comprar' : `Comprar las ${hay} por`}</small><span><Icono n="moneda" t={20} o="#fff" />{total}</span></button>
		{:else}
			{#if deTienda && entero}{#if vende(leFalta)}<button class="boton va ancho doble" onclick={() => j.comprarElConjunto(entero)}><small>{leFalta.length < entero.lleva.length ? 'Completar' : 'Comprar'} {entero.nombre}</small><span><Icono n="moneda" t={20} o="#fff" />{cuestaDe(j.p, entero)}</span></button>{:else}<button class="boton ancho doble" onclick={() => j.comprarElConjunto(entero)}><small>{entero.nombre}</small><span><Icono n="candado" t={20} />En el completo</span></button>{/if}
			{:else if esta && !j.vendeRopa(esta)}<button class="boton ancho doble" onclick={() => j.comprarUna(esta)}><small>{nombreDe(esta)}</small><span><Icono n="candado" t={20} />En el completo</span></button>
			{:else if esta}<button class="boton va ancho doble" onclick={() => j.comprarUna(esta)}><small>Comprar {nombreDe(esta)}</small><span><Icono n="moneda" t={20} o="#fff" />{precioDe(esta)}</span></button>{/if}
			{#if falta.length > 1 || (!esta && !deTienda)}<button class="boton doble" class:ancho={!esta && !deTienda} onclick={() => (cuenta = true)} aria-label="Ver las {falta.length} cosas que te estás probando"><small>Te pruebas</small><span>{falta.length === 1 ? '1 cosa' : `${falta.length} cosas`}</span></button>{/if}
		{/if}
	</footer>
</section>
<style>
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); bottom: calc(10px + var(--b)); width: min(430px, 44vw); display: flex; flex-direction: column; padding: 12px 8px 8px 12px; gap: 6px; }
	header { display: flex; align-items: center; gap: 8px; padding-right: 4px; } h2 { font-size: 34px; flex: 1; } h3 { font-size: 24px; margin: 10px 0 2px 4px; }
	.plata { display: flex; gap: 6px; align-items: center; font: 400 26px/1 Jersey, monospace; }
	.cuerpo { flex: 1; min-height: 0; padding-right: 4px; }
	.rejilla { display: grid; grid-template-columns: repeat(auto-fill, minmax(98px, 1fr)); gap: 10px; padding: 8px 6px; } .dos { grid-template-columns: repeat(2, minmax(0, 1fr)); }
	.armados { grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); }
	.piezas { gap: 5px; padding: 2px 4px 5px; flex: none; } .pieza { display: flex; flex-direction: column; align-items: center; flex: none; padding: 4px 9px 5px; min-height: 44px; background: var(--papel2); box-shadow: 0 0 0 2px #e2c796; font-size: 13px; font-weight: 800; line-height: 1.15; white-space: nowrap; } .pieza span { display: flex; gap: 3px; align-items: center; font: 400 18px/1 Jersey, monospace; } .pieza small { font-size: 12px; font-weight: 700; color: var(--suave); } .suya { background: #d9f6f1; }
	.casilla { display: flex; flex-direction: column; align-items: center; background: var(--papel2); padding: 2px 3px 7px; font-size: 14px; font-weight: 700; line-height: 1.15; text-align: center; box-shadow: 0 0 0 2px #e2c796; }
	.casilla.puesto { background: #d9f6f1; box-shadow: 0 0 0 3px var(--linea); }
	.casilla em { font: 400 20px/1 Jersey, monospace; display: flex; gap: 4px; align-items: center; margin-top: 4px; }
	.quieta { padding: 6px; } .foto { width: 100%; } .vacio { width: 100%; aspect-ratio: 1; display: grid; place-items: center; color: var(--suave); }
	.nada { width: 100%; aspect-ratio: 1; display: grid; place-items: center; color: #cdb387; }
	.opciones { padding: 4px 2px; gap: 5px; }
	.tinta { border-bottom: 3px dotted #e2c796; padding-bottom: 6px; }
	.nota { padding: 4px 8px 8px; } .cuesta { display: inline-flex; gap: 3px; align-items: center; font-size: 17px; }
	.tono { display: flex; align-items: center; gap: 7px; min-height: 40px; padding: 4px 10px; font-weight: 800; color: var(--suave); } .tono i { width: 22px; height: 22px; box-shadow: 0 0 0 2px var(--linea); } .tono.puesto { color: var(--tinta); box-shadow: inset 0 -4px 0 var(--mar); }
	.paleta { display: flex; flex-wrap: wrap; padding: 3px; } @media (max-width: 480px) { .paleta { flex-wrap: nowrap; overflow-x: auto; touch-action: pan-x; scrollbar-width: none; padding: 5px 4px; } } .paleta .color { width: 40px; height: 40px; } .sin { display: grid; place-items: center; }
	.bolsa { list-style: none; margin: 0; padding: 4px 4px 8px; display: grid; gap: 7px; } .bolsa li { display: flex; align-items: center; gap: 6px; background: var(--papel2); box-shadow: 0 0 0 2px #e2c796; padding: 4px 4px 6px; } .mini { width: 52px; flex: none; } .que { flex: 1; min-width: 0; display: grid; line-height: 1.15; } .que small { font-size: 13px; font-weight: 700; color: var(--suave); }
	footer .doble { flex-direction: column; gap: 0; padding-block: 3px 6px; min-width: 0; } .doble small { font: 800 14px/1.15 Nunito, sans-serif; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; } .doble span { display: flex; gap: 5px; align-items: center; font-size: 23px; line-height: 1; }
	footer { display: flex; align-items: flex-end; gap: 6px; padding-top: 4px; } footer .ancho { flex: 1; font-size: 28px; min-height: 54px; } footer .boton { min-height: 54px; }
	label { flex: 1.2; font-weight: 800; font-size: 14px; display: block; margin: 3px; } input { width: 100%; display: block; min-height: 46px; padding: 4px 10px; font-size: 18px; font-weight: 800; background: #fff; border: 3px solid var(--linea); border-radius: 0; user-select: text; -webkit-user-select: text; }
	@media (max-width: 400px), (max-height: 480px) and (orientation: landscape) { .cede { display: none; } }
	@media (orientation: portrait) {
		.guarda { display: none; }
		.panel { left: 0; right: 0; bottom: 0; top: auto; height: 53%; width: auto; margin: 0; padding: 10px 8px calc(8px + var(--b)); } h2 { font-size: 28px; }
		.rejilla { grid-template-columns: repeat(auto-fill, minmax(86px, 1fr)); gap: 8px; }
		h3 { font-size: 21px; margin-top: 4px; }
	}
	@media (orientation: portrait) and (max-height: 700px) { .panel { height: 62%; gap: 2px; } .crea header { display: none; } .tinta { padding-bottom: 2px; } footer .ancho, footer .boton { min-height: 46px; font-size: 23px; } input { min-height: 40px; } }
	@media (max-height: 480px) and (orientation: landscape) { .panel { width: min(430px, 52vw); padding: 7px; gap: 2px; } h2 { font-size: 25px; } footer .ancho, footer .boton { min-height: 44px; font-size: 24px; } .pieza { flex-direction: row; gap: 6px; min-height: 32px; padding: 2px 8px 3px; } }
	@media (orientation: landscape) and (min-height: 481px) { nav.tira { flex-wrap: wrap; overflow: visible; } }
</style>
