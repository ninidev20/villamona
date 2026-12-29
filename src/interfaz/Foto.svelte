<script lang="ts">
	import type { Juego } from '../juego/juego.svelte';
	import { bajar, CARAS_FOTO, FILTROS, MARCOS, matrizCss, POSES_FOTO } from '../juego/foto';
	import Icono from './Icono.svelte';
	let { j }: { j: Juego } = $props();
	let hoja: 'pose' | 'cara' | 'filtro' = $state('pose'), aviso = $state(''), rayo = $state(0), guardando = $state(false);
	const v = $derived(j.visor), f = $derived(j.foto);
	const dispara = () => { rayo++; aviso = ''; j.tomar(); };
	const baja = async () => { if (!f.lista || guardando) return; guardando = true; aviso = ''; const ok = await bajar(f.lista.grande, 'villamona.png'); guardando = false; aviso = ok ? '' : 'Aquí no se puede guardar sola. Deja el dedo sobre la foto, o usa el clic derecho, y guárdala.'; };
</script>
<svg width="0" height="0" class="filtro" aria-hidden="true"><filter id="revela" color-interpolation-filters="sRGB"><feColorMatrix values={matrizCss(f.filtro)} /></filter></svg>
{#if !f.lista}
	<div class="visor" class:tenido={f.filtro !== 'nada'} style:left="{v.x - v.l / 2}px" style:top="{v.y - v.l / 2}px" style:width="{v.l}px" style:height="{v.l}px"><i></i><i></i><i></i><i></i></div>
{/if}
{#key rayo}{#if rayo}<div class="rayo"></div>{/if}{/key}
<section class="panel cuadro" aria-label="Cámara">
	<header><h2>{f.lista ? '¡Salió!' : 'Cámara'}</h2><button class="boton icono" aria-label="Cerrar la cámara" onclick={() => j.cerrar()}><Icono n="cerrar" t={20} /></button></header>
	{#if f.lista}
		<div class="lista rueda"><img src={f.lista.grande} alt="Tu foto en Villamona" />
			<div class="lado"><b>Marco para colgarla</b><div class="fila">{#each MARCOS as m (m.id)}<button class="boton chico" class:puesto={f.marco === m.id} aria-pressed={f.marco === m.id} onclick={() => (j.foto.marco = m.id)}>{m.n}</button>{/each}</div>
				<button class="boton va" onclick={() => j.enmarcarFoto()}>{#if !j.completa}<Icono n="candado" t={20} o="#fff" />{/if}Guardar para mi casa</button>
				<div class="fila"><button class="boton chico" disabled={guardando} onclick={baja}>Descargar</button><button class="boton chico" onclick={() => (j.foto.lista = null)}>Tomar otra</button></div>
				<p class="nota" role="status">{aviso || (j.fotosQueCaben > 0 ? `Te caben ${j.fotosQueCaben} más en casa.` : 'Tu casa ya tiene doce fotos: bota una en Decorar.')}</p></div></div>
	{:else}
		<nav class="tira"><button class="boton chico" class:puesto={hoja === 'pose'} onclick={() => (hoja = 'pose')}>Pose</button><button class="boton chico" class:puesto={hoja === 'cara'} onclick={() => (hoja = 'cara')}>Cara</button><button class="boton chico" class:puesto={hoja === 'filtro'} onclick={() => (hoja = 'filtro')}>Filtro</button></nav>
		<div class="cuerpo rueda"><div class="fila">
			{#if hoja === 'pose'}{#if j.puedoPosar}{#each POSES_FOTO as p (p.id)}<button class="boton chico" class:puesto={f.pose === p.id} aria-pressed={f.pose === p.id} onclick={() => j.posar(p.id)}>{p.n}</button>{/each}{:else}<p class="nota">Sales como estás: sentadito. Para posar, levántate primero.</p>{/if}
			{:else if hoja === 'cara'}{#each CARAS_FOTO as c, k (c)}<button class="boton chico" class:puesto={f.cara === k} aria-pressed={f.cara === k} onclick={() => j.ponerCara(k)}>{c}</button>{/each}
			{:else}{#each FILTROS as q (q.id)}<button class="boton chico" class:puesto={f.filtro === q.id} aria-pressed={f.filtro === q.id} onclick={() => (j.foto.filtro = q.id)}>{q.n}</button>{/each}{/if}
		</div></div>
		<footer><button class="boton icono" aria-label="Acercar" onclick={() => j.acercar(0.86)}><b>+</b></button><button class="boton icono" aria-label="Alejar" onclick={() => j.acercar(1.16)}><b>−</b></button><button class="boton va dispara" onclick={dispara}><Icono n="camara" t={30} a="#ff86ad" />Foto</button></footer>
		<p class="nota pista">Arrastra el fondo para girar la cámara.</p>
	{/if}
</section>
<style>
	.filtro { position: absolute; }
	.visor { position: absolute; pointer-events: none; box-shadow: 0 0 0 200vmax rgb(51 33 79 / 0.42); } .tenido { -webkit-backdrop-filter: url(#revela); backdrop-filter: url(#revela); }
	.visor i { position: absolute; width: 34px; height: 34px; border: 0 solid #fff; } .visor i:nth-child(1) { left: 0; top: 0; border-width: 5px 0 0 5px; } .visor i:nth-child(2) { right: 0; top: 0; border-width: 5px 5px 0 0; } .visor i:nth-child(3) { left: 0; bottom: 0; border-width: 0 0 5px 5px; } .visor i:nth-child(4) { right: 0; bottom: 0; border-width: 0 5px 5px 0; }
	.rayo { position: absolute; inset: 0; background: #fff; pointer-events: none; animation: apaga 0.45s forwards; z-index: 4; } @keyframes apaga { to { opacity: 0; } } @media (prefers-reduced-motion: reduce) { .rayo { display: none; } }
	.panel { position: absolute; right: calc(10px + var(--d)); top: calc(10px + var(--a)); width: min(340px, 42vw); max-height: calc(100% - 26px - var(--a) - var(--b)); display: flex; flex-direction: column; padding: 12px 10px 10px 12px; gap: 6px; }
	header { display: flex; align-items: center; } h2 { font-size: 34px; flex: 1; }
	.cuerpo { min-height: 0; } .cuerpo .fila { gap: 5px; padding: 3px 0; }
	footer { display: flex; align-items: center; gap: 4px; padding-top: 4px; } footer b { font: 400 34px/1 Jersey, monospace; } .dispara { flex: 1; font-size: 32px; min-height: 58px; }
	.lista { display: flex; flex-direction: column; gap: 8px; min-height: 0; } .lista img { width: 100%; display: block; box-shadow: 0 0 0 3px var(--linea); -webkit-user-select: auto; user-select: auto; -webkit-touch-callout: default; } .lado { display: flex; flex-direction: column; gap: 6px; } .lado .fila { gap: 3px; } .lado > .boton { font-size: 26px; min-height: 52px; }
	.lista { padding: 4px 7px 4px 4px; overflow-x: hidden; } @media (orientation: landscape) and (min-height: 481px) { .lista img { width: 76%; margin: 0 auto; } }
	@media (orientation: portrait) {
		.panel { left: 0; right: 0; top: auto; bottom: 0; width: auto; margin: 0; max-height: none; height: 46%; padding: 8px 10px calc(8px + var(--b)); gap: 4px; } h2 { font-size: 28px; } .cuerpo { flex: 1; } .pista { text-align: center; }
		.panel:has(.lista) { height: auto; top: 12px; margin: 12px; bottom: auto; max-height: calc(100% - 24px); } .lista img { width: min(100%, 44vh); margin: 0 auto; }
	}
	@media (orientation: portrait) and (max-height: 700px) { .pista { display: none; } .lista img { width: min(100%, 36vh); } }
	@media (max-height: 480px) and (orientation: landscape) { h2 { font-size: 25px; } .panel { padding: 7px; gap: 2px; } .pista { display: none; } .dispara { min-height: 46px; font-size: 26px; } .panel:has(.lista) { width: min(620px, 76vw); } .lista { flex-direction: row; align-items: flex-start; } .lista img { width: 42%; flex: none; } }
</style>
