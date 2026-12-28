<script lang="ts">
	import type { Juego } from '../../juego/juego.svelte';
	import type { Pintura } from '../../juego/oficios/pintura.svelte';
	import { hex } from '../../nucleo/colores';
	import { AL, AN, COLORES, LIENZOS } from '../../nucleo/oficios/pintura';
	let { w, j }: { w: Pintura; j: Juego } = $props();
	const S = 20; let grande: HTMLCanvasElement | undefined = $state(), chico: HTMLCanvasElement | undefined = $state();
	const VACIO = 0xe9e1ee;
	function pinta(c: HTMLCanvasElement, ve: (z: number) => number | null, marca: number) {
		const x = c.getContext('2d')!, e = w.e; x.imageSmoothingEnabled = false;
		for (let k = 0; k < AN * AL; k++) { const z = e.celdas[k], X = (k % AN) * S, Y = Math.floor(k / AN) * S, v = z < 0 ? e.fijas.get(k)! : ve(z); x.fillStyle = hex(v ?? VACIO); x.fillRect(X, Y, S, S); if (v === null) { x.fillStyle = '#d3c6dc'; if ((k + Math.floor(k / AN)) % 2) x.fillRect(X + S / 2 - 2, Y + S / 2 - 2, 4, 4); } else if (z >= 0) { const h = ((k * 7919) % 13) / 13; x.fillStyle = h > 0.72 ? 'rgb(255 255 255 / .16)' : h < 0.2 ? 'rgb(51 33 79 / .07)' : 'transparent'; x.fillRect(X, Y, S, S); } }
		// La línea de tinta va entre una zona y otra.
		x.fillStyle = '#33214f'; for (let k = 0; k < AN * AL; k++) { const a = k % AN, b = Math.floor(k / AN), z = e.celdas[k]; if (a < AN - 1 && e.celdas[k + 1] !== z && z >= 0 && e.celdas[k + 1] >= 0) x.fillRect((a + 1) * S - 2, b * S - 2, 4, S + 4); if (b < AL - 1 && e.celdas[k + AN] !== z && z >= 0 && e.celdas[k + AN] >= 0) x.fillRect(a * S - 2, (b + 1) * S - 2, S + 4, 4); }
		if (marca >= 0) { x.fillStyle = '#19b7b0'; for (let k = 0; k < AN * AL; k++) if (e.celdas[k] === marca) { const a = k % AN, b = Math.floor(k / AN), q = (i: number, l: number) => a + i < 0 || a + i >= AN || b + l < 0 || b + l >= AL || e.celdas[k + i + l * AN] !== marca; if (q(-1, 0)) x.fillRect(a * S, b * S, 5, S); if (q(1, 0)) x.fillRect(a * S + S - 5, b * S, 5, S); if (q(0, -1)) x.fillRect(a * S, b * S, S, 5); if (q(0, 1)) x.fillRect(a * S, b * S + S - 5, S, 5); } }
	}
	$effect(() => { if (grande) { void w.puesto.map((q) => q); pinta(grande, (z) => w.ve(z), w.fase === 'pinta' && !j.tactil ? w.zona : -1); } });
	$effect(() => { if (chico && w.fase === 'final') pinta(chico, (z) => COLORES[w.e.colores[z]][1], -1); });
	const toca = (e: PointerEvent) => { const c = e.currentTarget as HTMLCanvasElement, r = c.getBoundingClientRect(), x = Math.floor(((e.clientX - r.left) / r.width) * AN), y = Math.floor(((e.clientY - r.top) / r.height) * AL); if (x < 0 || y < 0 || x >= AN || y >= AL) return; let z = w.e.celdas[x + y * AN]; if (z < 0 || !w.e.faltan.includes(z)) { let d0 = 9; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= AN || Y >= AL) continue; const q = w.e.celdas[X + Y * AN], d = a * a + b * b; if (q >= 0 && w.e.faltan.includes(q) && d < d0) { d0 = d; z = q; } } } w.pintar(z); };
	const lista = $derived(w.pintadas >= w.e.faltan.length);
</script>
<section class="taller cuadro">
	<header><h3>{w.e.cuadro.nombre}</h3><span>{w.lienzo} de {LIENZOS}</span></header>
	<div class="marco"><canvas bind:this={grande} width={AN * S} height={AL * S} onpointerdown={toca} class:libre={w.fase === 'pinta'} aria-label="{w.e.cuadro.nombre}: {w.pintadas} de {w.e.faltan.length} zonas pintadas"></canvas>
		{#if w.fase === 'mira' || w.fase === 'repasa'}<b class="cuenta">{Math.max(1, Math.ceil(w.resta))}</b>{/if}
		{#if w.fase === 'final'}<div class="modelo"><canvas bind:this={chico} width={AN * S} height={AL * S}></canvas><small>Así era</small></div>{/if}</div>
	<p class="pista" role="status">{w.fase === 'mira' ? '¡Guárdate los colores!' : w.fase === 'repasa' ? 'Una miradita más…' : w.fase === 'final' ? (w.ultimo.bien === w.ultimo.de ? '¡Igualito! No le cambies nada.' : `${w.ultimo.bien} de ${w.ultimo.de} en su lugar`) : lista ? '¿Seguro? Puedes cambiar lo que quieras.' : j.tactil ? 'Escoge un color y toca dónde va.' : 'Escoge un color y haz clic dónde va.'}</p>
	<div class="paleta" role="radiogroup" aria-label="Colores">{#each w.e.paleta as c, k (c)}<button role="radio" aria-checked={w.color === c} aria-label={COLORES[c][0]} class:es={w.color === c} style:background={hex(COLORES[c][1])} disabled={w.fase !== 'pinta'} onclick={() => w.escoger(c)}>{#if !j.tactil}<kbd>{k + 1}</kbd>{/if}</button>{/each}</div>
	<div class="fila pie">{#if w.fase === 'mira'}<button class="boton va ancho" onclick={() => w.mirar()}>Ya me los sé</button>{:else}<button class="boton" disabled={w.repaso || w.fase !== 'pinta'} onclick={() => w.mirar()}>Mirar otra vez</button><button class="boton va ancho" disabled={w.fase === 'repasa' || (w.fase === 'pinta' && !lista)} onclick={() => w.terminar()}>{w.fase === 'final' ? 'Seguir' : 'Terminar'}</button>{/if}</div>
</section>
<style>
	.taller { position: absolute; right: calc(24px + var(--d)); top: calc(50% + 20px); transform: translateY(-50%); margin: 0; padding: 11px 13px 12px; display: grid; gap: 8px; width: min(560px, 56vw, calc((100dvh - 268px) * 1.2)); min-width: 300px; }
	header { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; } h3 { font: 400 29px/1 Jersey, monospace; margin: 0; } header span { font: 400 23px/1 Jersey, monospace; color: var(--suave); }
	.marco { position: relative; box-shadow: 0 0 0 3px var(--linea), 0 0 0 9px #b97a45, 0 0 0 12px var(--linea); margin: 12px; } .marco canvas { display: block; position: static; inset: auto; width: 100%; height: auto; aspect-ratio: 24 / 20; image-rendering: pixelated; touch-action: none; } .marco .libre { cursor: pointer; }
	.cuenta { position: absolute; right: 8px; top: 4px; font: 400 54px/1 Jersey, monospace; color: #fff; -webkit-text-stroke: 8px var(--linea); paint-order: stroke fill; } .modelo { position: absolute; right: -4px; bottom: -4px; width: 34%; box-shadow: 0 0 0 3px var(--linea); background: var(--papel); animation: sale 0.3s cubic-bezier(0.2, 1.6, 0.4, 1); } .modelo small { display: block; text-align: center; font: 400 18px/1.1 Jersey, monospace; padding-bottom: 3px; } @keyframes sale { from { transform: scale(0.3); } }
	.pista { font: 400 24px/1.05 Jersey, monospace; text-align: center; min-height: 25px; } .paleta { display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; } .paleta button { position: relative; width: 46px; height: 46px; box-shadow: 0 0 0 3px var(--linea); } .paleta button:disabled { opacity: 0.4; } .paleta .es { box-shadow: 0 0 0 3px var(--linea), 0 0 0 7px var(--mango), 0 0 0 10px var(--linea); transform: translateY(-3px); z-index: 1; } kbd { position: absolute; right: 3px; bottom: 1px; font: 400 15px/1 Jersey, monospace; color: #33214f; background: rgb(255 255 255 / 0.75); padding: 0 3px 1px; }
	.pie { flex-wrap: nowrap; } .ancho { flex: 1; font-size: 27px; }
	@media (orientation: portrait) { .taller { left: 50%; right: auto; top: auto; bottom: calc(8px + var(--b)); transform: translateX(-50%); width: min(520px, calc(100vw - 14px), calc((100dvh - 290px) * 1.2)); padding: 9px 8px; min-width: 290px; } }
	@media (max-width: 400px) { .paleta { gap: 7px; } .paleta button { width: 42px; height: 42px; } .pie .boton { font-size: 20px; padding-inline: 9px; } h3 { font-size: 25px; } .pista { font-size: 21px; } }
	@media (max-height: 480px) and (orientation: landscape) { .taller { grid-template-columns: calc((100dvh - 88px) * 1.2) minmax(150px, 1fr); grid-template-rows: auto 1fr auto auto; width: auto; right: calc(10px + var(--d)); top: calc(50% + 22px); gap: 5px 10px; padding: 6px; } .marco { grid-row: 1 / 5; margin: 11px; } header { grid-column: 2; flex-direction: column; gap: 2px; } h3 { font-size: 22px; } .pista { grid-column: 2; font-size: 18px; align-self: center; } .paleta { grid-column: 2; } .paleta button { width: 40px; height: 40px; } .pie { grid-column: 2; flex-direction: column; } .pie .boton { width: calc(100% - 6px); font-size: 19px; min-height: 40px; } }
</style>
