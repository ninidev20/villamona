<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { NOMBRE, VERSION } from '../nombre';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let copiado = $state(''), pega = $state(''), seguro = $state(false), verCodigo = $state(''); const apartada = j.hayApartada;
	const vol = (k: 'sonido' | 'musica', v: number) => { j.p.ajustes[k] = v; if (k === 'sonido') j.sonido.volumen = v; else j.sonido.musica = v; j.sonido.ajustar(); if (k === 'sonido') j.sonido.son('toque'); j.guardarPronto(); };
	async function copiar() { const t = j.copiarPartida(); try { await navigator.clipboard.writeText(t); copiado = 'Copiada. Pégala en el otro aparato.'; verCodigo = ''; } catch { verCodigo = t; copiado = 'Copia este texto:'; } }
</script>
<div class="telon"><section class="cuadro" aria-label="Ajustes">
	<header><h2>Ajustes</h2><button class="boton icono" aria-label="Cerrar" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	<div class="rueda cuerpo">
		<label>Sonidos<input type="range" min="0" max="1" step="0.05" value={j.p.ajustes.sonido} oninput={(e) => vol('sonido', +e.currentTarget.value)} /></label>
		<label>Música<input type="range" min="0" max="1" step="0.05" value={j.p.ajustes.musica} oninput={(e) => vol('musica', +e.currentTarget.value)} /></label>
		<h3>Dibujo</h3><div class="fila">{#each [['auto', 'Automático'], ['alta', 'Más bonito'], ['baja', 'Más liviano']] as const as [k, n] (k)}<button class="boton chico" class:puesto={j.p.ajustes.calidad === k} onclick={() => j.ponerCalidad(k)}>{n}</button>{/each}</div>
		<h3>Controles</h3>
		{#if j.tactil}<p>Arrastra a la izquierda para caminar y a la derecha para mirar. Toca a un vecino, una puerta o un mueble para usarlo. Pellizca para acercar.</p>
		{:else}<dl><dt>W A S D</dt><dd>Caminar. También puedes hacer clic en el piso</dd><dt>E</dt><dd>Usar lo que tengas al lado</dd><dt>C</dt><dd>Decorar, dentro de la casa</dd><dt>V</dt><dd>Vestirte</dd><dt>H y B</dt><dd>Saludar y bailar</dd><dt>R, P y Supr</dt><dd>Al decorar: girar, pintar y guardar</dd></dl>{/if}
		{#if !j.completa}<h3>El juego completo</h3><div class="fila"><span>Estás jugando la demo.</span><button class="boton chico" onclick={() => j.verCompleta()}>Qué trae el completo</button></div>{/if}
		<h3>Tu partida</h3>
		{#if j.sinGuardar}<p class="ojo">Este navegador no está dejando guardar. Puede ser una ventana privada o falta de espacio. Copia tu partida antes de cerrar.</p>{/if}
		{#if j.enNube === 'lista' || j.enNube === 'subiendo'}<p class="nota">Se guarda sola aquí y en tu cuenta{j.cuentaDe ? ` (${j.cuentaDe})` : ''}. Entra con ella en otro aparato y sigues donde ibas.</p>
		{:else if j.enNube === 'falla'}<p class="nota">Se guarda en este aparato. Tu cuenta no contesta ahora; se intenta otra vez sola.</p>
		{:else if j.enNube === 'sin'}<p class="nota">Se guarda sola en este aparato. <a href="/cuenta">Entra a tu cuenta</a> para seguirla en cualquier otro.</p>
		{:else}<p class="nota">Se guarda sola en este aparato. Para llevarla a otro, cópiala y pégala allá.</p>{/if}
		<div class="fila"><button class="boton chico" onclick={copiar}><Icono n="copiar" t={20} />Copiar mi partida</button></div>{#if copiado}<p class="nota">{copiado}</p>{/if}{#if verCodigo}<textarea readonly rows="3" value={verCodigo} onfocus={(e) => e.currentTarget.select()}></textarea>{/if}
		<div class="fila pegar"><input id="pegar" type="text" placeholder="Pega aquí una partida" bind:value={pega} /><button class="boton chico" disabled={pega.length < 40} onclick={() => { if (j.pegarPartida(pega)) { pega = ''; j.cerrar(); j.decir('Partida cargada'); } else copiado = 'Ese texto no es una partida.'; }}>Cargar</button></div>
		<div class="fila borrar">{#if seguro}<span>Empiezas de cero. La de ahora queda apartada, por si te arrepientes.</span><button class="boton chico peligro" onclick={() => { seguro = false; j.empezarDeNuevo(); }}>Sí, empezar de nuevo</button><button class="boton chico" onclick={() => (seguro = false)}>No</button>{:else}<button class="boton chico" onclick={() => (seguro = true)}>Empezar de nuevo</button>{#if apartada}<button class="boton chico" onclick={() => j.volverALaApartada()}>Volver a la partida de antes</button>{/if}{/if}</div>
		<details><summary>Qué se guarda y qué se ve</summary><p>Tu partida vive en este aparato. Si entras a tu cuenta de NiniDev20, también se guarda ahí. Para jugar no pedimos correo. Contamos cuánta gente juega, <a href="https://ninidev20.dev/privacidad" target="_blank">sin saber quién eres</a>, y ahí mismo puedes salirte.</p><p>Con amigos, viajan tu nombre, cómo te ves y tu casa, y no se guardan en ningún lado. Con gente al azar solo se ven tu apodo, tu ropa, dónde estás en el centro y las frases que escoges.</p><p>Mientras estás conectado, el servidor usa la dirección de tu internet para frenar a quien moleste. La olvida cuando la plaza se vacía.</p></details>
		<p class="nota">{NOMBRE} {VERSION} · NiniDev20 · código libre, AGPL</p>
	</div>
</section></div>
<style>
	.telon { position: absolute; inset: 0; background: rgb(51 33 79 / 0.45); display: flex; align-items: center; justify-content: center; padding: 12px; } section { max-height: 100%; width: min(500px, 100%); display: flex; flex-direction: column; padding: 14px; }
	header { display: flex; align-items: center; } h2 { font-size: 36px; flex: 1; } h3 { font-size: 25px; margin: 14px 0 4px; } .cuerpo { padding-right: 8px; min-height: 0; }
	label { display: grid; grid-template-columns: 90px 1fr; align-items: center; min-height: 44px; font-weight: 800; } input[type='range'] { width: 100%; accent-color: var(--mar2); height: 40px; touch-action: none; }
	.ojo { background: #ffe1d6; padding: 8px 10px; font-weight: 800; margin: 0 0 8px; } .nota a { color: inherit; font-weight: 800; }
	summary { min-height: 44px; display: flex; align-items: center; font-weight: 800; cursor: pointer; } details p { margin: 0 0 8px; }
	dl { display: grid; grid-template-columns: auto 1fr; gap: 5px 14px; margin: 0; } dt { font: 400 21px/1.1 Jersey, monospace; } dd { margin: 0; }
	textarea, input[type='text'] { width: 100%; border: 3px solid var(--linea); border-radius: 0; background: #fff; padding: 8px; font-size: 16px; user-select: text; -webkit-user-select: text; } .pegar { flex-wrap: nowrap; margin-top: 6px; } .borrar { margin: 12px 0; }
</style>
