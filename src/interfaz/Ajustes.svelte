<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { HAY_IDIOMAS, INGLES, otroIdioma } from '../idioma';
	import { NOMBRE, VERSION } from '../nombre';
	import { cambiarTecla, nombreTecla, sirveTecla, TECLAS, teclaDe } from '../nucleo/teclas';
	import { nombreLimpio, TOPE_NOMBRE } from '../nucleo/partida';
	import { ENTRAR } from '../juego/cuenta';
	import Cuenta from './Cuenta.svelte';
	import Recreo from './Recreo.svelte';
	import Icono from './Icono.svelte';
	import { nombreDe } from './musicas';
	let { j }: { j: Juego } = $props();
	let cambia = $state(''), nombre = $state('');
	const ponNombre = (n: string) => { if (j.llamarse(n)) { nombre = ''; j.decir(`Listo: ahora te llamas ${j.p.nombre}`); } };
	/** Espera la tecla nueva. Escape deja la que estaba. */
	function oye(e: KeyboardEvent) { if (!cambia) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.code === 'Escape') { cambia = ''; return; } if (!sirveTecla(e.code)) return; j.p.ajustes.teclas = cambiarTecla($state.snapshot(j.p.ajustes.teclas), cambia, e.code); cambia = ''; j.guardarPronto(); }
	const LETRA = [[1, 'Normal'], [1.15, 'Grande'], [1.3, 'Más grande']] as const, pon = <K extends keyof typeof j.p.ajustes>(k: K, v: (typeof j.p.ajustes)[K]) => { j.p.ajustes[k] = v; j.guardarPronto(); };
	let copiado = $state(''), pega = $state(''), seguro = $state(false), seVa = $state(false), queda: HTMLElement | undefined = $state(), verCodigo = $state(''); const apartada = j.hayApartada;
	const vol = (k: 'sonido' | 'musica', v: number) => { j.p.ajustes[k] = v; if (k === 'sonido') j.sonido.volumen = v; else j.sonido.musica = v; j.sonido.ajustar(); if (k === 'sonido') j.sonido.son('toque'); j.guardarPronto(); };
	$effect(() => queda?.focus());
	async function copiar() { const t = j.copiarPartida(); try { await navigator.clipboard.writeText(t); copiado = 'Copiada. Pégala en el otro aparato.'; verCodigo = ''; } catch { verCodigo = t; copiado = 'Copia este texto:'; } }
</script>
<svelte:window onkeydowncapture={oye} />
<div class="telon"><section class="cuadro" aria-label="Ajustes">
	<header><h2>Ajustes</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda cuerpo">
		{#if j.sesion}<div class="fila cuenta"><Cuenta {j} /><span>{j.sesion === 'sin' ? 'Tu partida te sigue a cualquier aparato.' : 'Tu partida se guarda en tu cuenta.'}</span></div>{/if}
		<h3>Tu nombre</h3><form class="fila pegar" onsubmit={(e) => { e.preventDefault(); ponNombre(nombre); }}><input id="tu-nombre" type="text" aria-label="Tu nombre" maxlength={TOPE_NOMBRE} autocomplete="off" enterkeyhint="done" placeholder={j.p.nombre} bind:value={nombre} /><button class="boton chico" disabled={!nombreLimpio(nombre) || nombreLimpio(nombre) === j.p.nombre}>Cambiar</button></form>
		{#if j.nombreCuenta && j.nombreCuenta !== j.p.nombre}<div class="fila cuenta-n"><button class="boton chico" onclick={() => ponNombre(j.nombreCuenta)}>Usar el de mi cuenta: {j.nombreCuenta}</button></div>{/if}
		<label>Sonidos<input type="range" min="0" max="1" step="0.05" value={j.p.ajustes.sonido} oninput={(e) => vol('sonido', +e.currentTarget.value)} /></label>
		<label>Música<input type="range" min="0" max="1" step="0.05" value={j.p.ajustes.musica} oninput={(e) => vol('musica', +e.currentTarget.value)} /></label>
		<div class="fila"><button class="boton chico" onclick={() => (j.panel = 'musica')}><Icono n="musica" t={20} a="#ff86ad" />{nombreDe(j.p.ajustes.disco)}</button><span class="nota">Toca para escoger otra.</span></div>
		<h3>Gráficos</h3><div class="fila">{#each [['auto', 'Automático'], ['alta', 'Más bonito'], ['baja', 'Más liviano']] as const as [k, n] (k)}<button class="boton chico" class:puesto={j.p.ajustes.calidad === k} onclick={() => j.ponerCalidad(k)}>{n}</button>{/each}</div>
		<h3>Letra</h3><div class="fila">{#each LETRA as [k, n] (k)}<button class="boton chico" class:puesto={j.p.ajustes.letra === k} onclick={() => pon('letra', k)}>{n}</button>{/each}</div>
		<h3>Colores</h3><div class="fila"><button class="boton chico" class:puesto={!j.p.ajustes.nombres} onclick={() => pon('nombres', false)}>Solos</button><button class="boton chico" class:puesto={j.p.ajustes.nombres} onclick={() => pon('nombres', true)}>Con su nombre</button></div>
		<h3>Movimiento</h3><div class="fila"><button class="boton chico" class:puesto={!j.quieto} onclick={() => pon('quieto', false)}>Todo</button><button class="boton chico" class:puesto={j.quieto} onclick={() => pon('quieto', true)}>Menos</button></div>
		{#if HAY_IDIOMAS}<h3>Idioma</h3><div class="fila"><button class="boton chico" lang={INGLES ? 'es' : 'en'} onclick={() => { j.guardar(); otroIdioma(); }}>English</button></div>{/if}
		<h3>Controles</h3>
		{#if j.tactil}<p>Arrastra {j.p.ajustes.zurdo ? 'a la derecha para caminar y a la izquierda' : 'a la izquierda para caminar y a la derecha'} para mirar. Toca a un vecino, una puerta o un mueble para usarlo. Pellizca para acercar.</p><div class="fila"><button class="boton chico" class:puesto={!j.p.ajustes.zurdo} onclick={() => pon('zurdo', false)}>Palanca a la izquierda</button><button class="boton chico" class:puesto={j.p.ajustes.zurdo} onclick={() => pon('zurdo', true)}>A la derecha</button></div>
		{:else}<p>También puedes caminar con las flechas o con un clic en el piso. Toca una tecla de la lista para cambiarla.</p><ul>{#each TECLAS as [a, n] (a)}<li><span>{n}</span><button class="boton chico" class:puesto={cambia === a} aria-label="{n}: {nombreTecla(teclaDe(a, j.p.ajustes.teclas))}. Cambiar" onclick={() => (cambia = cambia === a ? '' : a)}>{cambia === a ? 'Toca la nueva' : nombreTecla(teclaDe(a, j.p.ajustes.teclas))}</button></li>{/each}</ul>{#if Object.keys(j.p.ajustes.teclas).length}<div class="fila"><button class="boton chico" onclick={() => pon('teclas', {})}>Dejar las de siempre</button></div>{/if}<p class="nota">Al decorar: R gira, P pinta y Supr guarda.</p>{/if}
		{#if !j.completa}<h3>El juego completo</h3><div class="fila"><span>Estás jugando la demo.</span><button class="boton chico" onclick={() => j.verCompleta()}>Qué trae el completo</button></div>{/if}
		<h3>Tu partida</h3>
		{#if j.sinGuardar}<p class="ojo">Este navegador no está dejando guardar. Puede ser una ventana privada o falta de espacio. Copia tu partida antes de cerrar.</p>{/if}
		{#if j.enNube === 'lista' || j.enNube === 'subiendo'}<p class="nota">Se guarda sola aquí y en tu cuenta{j.cuentaDe ? ` (${j.cuentaDe})` : ''}. Entra con ella en otro aparato y sigues donde ibas.</p>
		{:else if j.enNube === 'falla'}<p class="nota">Se guarda en este aparato. Tu cuenta no contesta ahora; se intenta otra vez sola.</p>
		{:else if j.enNube === 'sin'}<p class="nota">Se guarda sola en este aparato. <a href={ENTRAR}>Entra a tu cuenta</a> para seguirla en cualquier otro.</p>
		{:else}<p class="nota">Se guarda sola en este aparato. Para llevarla a otro, cópiala y pégala allá.</p>{/if}
		<div class="fila"><button class="boton chico" onclick={copiar}><Icono n="copiar" t={20} />Copiar mi partida</button></div>{#if copiado}<p class="nota">{copiado}</p>{/if}{#if verCodigo}<textarea readonly rows="3" value={verCodigo} onfocus={(e) => e.currentTarget.select()}></textarea>{/if}
		<div class="fila pegar"><input id="pegar" type="text" placeholder="Pega aquí una partida" bind:value={pega} /><button class="boton chico" disabled={pega.length < 40} onclick={() => { if (j.pegarPartida(pega)) { pega = ''; j.cerrar(); j.decir('Partida cargada'); } else copiado = 'Ese texto no es una partida.'; }}>Cargar</button></div>
		<div class="fila borrar">{#if seguro}<span>Empiezas de cero. La de ahora queda apartada, por si te arrepientes.</span><button class="boton chico peligro" onclick={() => { seguro = false; j.empezarDeNuevo(); }}>Sí, empezar de nuevo</button><button class="boton chico" onclick={() => (seguro = false)}>No</button>{:else}<button class="boton chico" onclick={() => (seguro = true)}>Empezar de nuevo</button>{#if apartada}<button class="boton chico" onclick={() => j.volverALaApartada()}>Volver a la partida de antes</button>{/if}{/if}</div>
		<details><summary>Qué se guarda y qué se ve</summary><p>Tu partida vive en este aparato. Si entras a tu cuenta de NiniDev20, también se guarda ahí. Para jugar no pedimos correo. Contamos cuánta gente juega, <a href="https://ninidev20.dev/privacidad" target="_blank">sin saber quién eres</a>, y ahí mismo puedes salirte.</p><p>Con amigos, viajan tu nombre, cómo te ves y tu casa, y no se guardan en ningún lado. Con gente al azar solo se ven tu apodo, tu ropa, dónde estás en el centro y las frases que escoges.</p><p>Mientras estás conectado, el servidor usa la dirección de tu internet para frenar a quien moleste. La olvida cuando la plaza se vacía.</p></details>
		<p class="nota">{NOMBRE} {VERSION} · NiniDev20 · código libre, AGPL</p>
	</div>
	<footer>{#if seVa}<p>{j.sinGuardar ? 'Tu partida no se está guardando. Cópiala antes de irte.' : j.sala?.soyDueno ? 'Se cierra la sala para tus visitas. Tu partida queda guardada.' : 'Sales de la sala. Tu partida queda guardada.'}</p><div class="fila"><Recreo {j} t="Sí, salir" /><button class="boton chico va" bind:this={queda} onclick={() => (seVa = false)}>Quedarme</button></div>
		{:else if j.sala || j.sinGuardar}<button class="boton chico" onclick={() => (seVa = true)}>Salir a NiniDev20</button>{:else}<Recreo {j} t="Salir a NiniDev20" />{/if}</footer>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(500px, 100%); display: flex; flex-direction: column; padding: 14px; }
	.cuenta { flex-wrap: nowrap; } .cuenta > :global(a) { flex: none; max-width: 60%; } .cuenta-n { margin-top: 6px; }
	footer { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; padding-top: 10px; } footer p { flex: 1 1 200px; margin: 0; font-weight: 800; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 25px; margin: 14px 0 4px; } .cuerpo { padding-right: 8px; min-height: 0; }
	label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 44px; font-weight: 800; } input[type='range'] { width: 100%; accent-color: var(--mar2); height: 40px; touch-action: none; }
	.cuenta { flex-wrap: nowrap; align-items: center; font-size: 15px; line-height: 1.2; margin-bottom: 6px; }
	.ojo { background: #ffe1d6; padding: 8px 10px; font-weight: 800; margin: 0 0 8px; } .nota a { color: inherit; font-weight: 800; }
	summary { min-height: 44px; display: flex; align-items: center; font-weight: 800; cursor: pointer; } details p { margin: 0 0 8px; }
	ul { list-style: none; margin: 6px 0; padding: 0; display: grid; gap: 2px; } li { display: flex; align-items: center; gap: 8px; } li span { flex: 1; } li .boton { min-width: 52px; }
	textarea, input[type='text'] { width: 100%; border: 3px solid var(--linea); border-radius: 0; background: #fff; padding: 8px; font-size: 16px; user-select: text; -webkit-user-select: text; } .pegar { flex-wrap: nowrap; margin-top: 6px; } .pegar button { flex: none; } .borrar { margin: 12px 0; }
</style>
