<script lang="ts">
	import { onMount } from 'svelte';
	import { entradas } from '../juego/entrada';
	import { Juego } from '../juego/juego.svelte';
	import { HAY_IDIOMAS, INGLES, otroIdioma } from '../idioma';
	import { miSala, oirAmigos } from '../juego/amigos';
	import { cuantaGente } from '../juego/latido';
	import { FRASES } from '../nucleo/linea';
	import { horaEscrita } from '../juego/aire';
	import { VECINO } from '../nucleo/vecinos';
	import { OFICIO } from '../nucleo/oficios/comun';
	import { VIVIENDAS } from '../nucleo/casa';
	import { NOMBRE } from '../nombre';
	import { PRENDA } from '../nucleo/ropa';
	import { MUEBLE } from '../nucleo/muebles';
	import type { Gesto } from '../motor/animar';
	import Corazones from './Corazones.svelte';
	import Persona from './Persona.svelte';
	import Fiesta from './Fiesta.svelte';
	import { hacia } from '../nucleo/amistad';
	import { lluvia } from '../nucleo/calendario';
	import Cuenta from './Cuenta.svelte';
	import Recreo from './Recreo.svelte';
	import Icono from './Icono.svelte';
	import { ES_DEMO } from '../juego/completa';
	import Vestir from './Vestir.svelte';
	import type { Ventana } from './paneles';
	const j = new Juego(), ES_VENTANA = new Set<string>(['ajustes', 'amigos', 'casas', 'decorar', 'diario', 'edificio', 'foto', 'garaje', 'granja', 'mapa', 'mascotas', 'muebleria', 'pasarela', 'dupla', 'musica', 'regalo', 'regalos'] satisfies Ventana[]);
	// Para probar desde la consola en la propia máquina.
	if (/^(localhost|127\.)/.test(location.hostname)) { (window as unknown as { villa: Juego }).villa = j; Object.assign(j, { PRENDA, MUEBLE }); }
	let c: HTMLCanvasElement, falla = $state(''), listo = $state(false), aviso = $state(''), gente = $state('');
	onMount(async () => { gente = await cuantaGente(INGLES ? 'en' : 'es'); });
	onMount(() => void oirAmigos());
	// Tus amigos de NiniDev20 pueden entrar mientras tu casa esté abierta.
	$effect(() => { const s = j.sala; miSala(s?.soyDueno && !s.anonima && s.estado === 'lista' ? { codigo: s.codigo, gente: s.gente.length + 1, caben: 8 } : null); });
	onMount(() => { try { j.montar(c); listo = true; return entradas(c, j); } catch (e) { falla = e instanceof Error ? e.message : String(e); } });
	$effect(() => { if (!j.ventanas && (ES_VENTANA.has(j.panel) || j.vende || j.dos)) void j.traerVentanas(); });
	$effect(() => { const r = document.documentElement, a = j.p.ajustes; r.style.setProperty('--z', String(j.ancho < 345 ? Math.min(1.15, a.letra) : a.letra)); r.classList.toggle('quieto', j.quieto); r.classList.toggle('nombres', a.nombres); r.classList.toggle('zurdo', a.zurdo && j.tactil); });
	$effect(() => { if (!j.aviso) return; aviso = j.aviso.t; const t = setTimeout(() => (aviso = ''), 3200); return () => clearTimeout(t); });
	const NOTAS = $derived(['Sigue la flecha hasta el ropero y ponte algo que te guste.', 'Toca Decorar y pon algo de lo que tienes guardado.', 'Sal a la calle por la puerta.', `Habla con ${VECINO.get(j.primero)?.nombre ?? 'un vecino'}: siempre hay algo que hacer.`]);
	const GESTOS: [Gesto, string][] = [['saluda', 'Saludar'], ['baila', 'Bailar'], ['corazon', 'Corazón'], ['risa', 'Reír'], ['feliz', 'Celebrar']];
	const jugando = $derived(j.pantalla === 'jugando'), libre = $derived(jugando && (j.panel === '' || j.panel === 'gestos')), hora = $derived(horaEscrita(j.hora)), llueve = $derived(lluvia(j.hoy, j.hora) > 0.2), noche = $derived(j.hora < 6 || j.hora > 18.6);
</script>
<svelte:window onclick={(e) => { const b = (e.target as Element | null)?.closest?.('button'); if (b && listo && performance.now() - j.sonido.ultimo > 60) j.sonido.son('toque'); }} />
<canvas bind:this={c} tabindex="-1" aria-label={NOMBRE}></canvas>
{#if falla}<div class="falla"><div class="cuadro"><h2>No se pudo abrir</h2><p>{falla}</p></div></div>{/if}
{#if listo}
	{#if j.pantalla === 'titulo'}
		<main class="titulo"><h1>{#each [...NOMBRE] as l, k (k)}<span style:--k={k}>{l}</span>{/each}</h1><p>Tu ropa, tu casa y el mar enfrente.</p>{#if ES_DEMO}<div class="demo">{#if j.completa}<span>Juego completo</span>{:else}<span>Demo gratis</span><button class="boton chico" onclick={() => j.verCompleta()}>Qué trae el completo</button>{/if}</div>{/if}<button class="boton va jugar" onclick={() => j.jugar()}>{j.invitacion ? 'Entrar a la casa de tu amigo' : j.paraAmigos ? 'Abrir mi casa a mis amigos' : j.p.nombre ? 'Seguir' : 'Jugar'}</button>{#if j.p.nombre && !j.invitacion && !j.paraAmigos && (j.puedeInvitar || j.puedePlaza)}<div class="modos">{#if j.puedeInvitar}<button class="boton" onclick={() => j.jugar('amigos')}><Icono n="amigos" t={24} a="#35cfc4" />Con amigos</button>{/if}{#if j.puedePlaza}<button class="boton" onclick={() => j.jugar('plaza')}><Icono n="estrella" t={24} a="#ffbf3c" />Con gente al azar</button>{/if}</div>{/if}{#if j.p.nombre && !j.invitacion}<p class="hola">Hola, {j.p.nombre}. Tu casa está como la dejaste.</p>{/if}{#if gente}<p class="hola">{gente}</p>{/if}</main><div class="arriba"><Recreo {j} t="Más juegos" corta /><i></i><Cuenta {j} />{#if HAY_IDIOMAS}<button class="boton chico" lang={INGLES ? 'es' : 'en'} aria-label="English" onclick={() => otroIdioma()}><span class="largo">English</span><span class="corto">{'English'.slice(0, 2).toUpperCase()}</span></button>{/if}</div>
	{:else if j.pantalla === 'crear' || j.panel === 'vestir'}<Vestir {j} />{/if}
	{#if jugando}
		{#each j.trabajo || j.panel === 'foto' ? [] : j.burbujas as b (b.id)}<div class="burbuja" class:llama={b.texto === '!'} class:casa={b.id[0] === 'h'} style:left="clamp(64px, {b.x}px, calc(100vw - 64px))" style:top="{b.y}px">{b.texto}</div>{/each}
		{#if libre}
			<div class="esquina izq"><span class="plata cuadro">{#key j.premio}<b><Icono n="moneda" t={26} />{j.p.dinero}</b>{/key}</span><button class="hora boton" aria-label="Abrir el diario. Son las {hora}" title="Diario ({j.letraDe('KeyT')})" onclick={() => (j.panel = 'diario')}><Icono n={llueve ? 'gota' : noche ? 'luna' : 'sol'} a={llueve ? '#57a8f0' : '#ffbf3c'} t={20} /><span>{hora}</span></button>{#if j.regaloHoy}<button class="boton icono va cam" aria-label="Tu regalo de hoy" onclick={() => j.verRegalos()}><Icono n="regalo" t={26} a="#ff5f86" /></button>{/if}</div>
			<div class="esquina der"><button class="boton icono cam" aria-label="Abrir el mapa" title="Mapa ({j.letraDe('KeyM')})" onclick={() => j.abrirMapa()}><Icono n="mapa" t={26} a="#7fcf6a" /></button><button class="boton icono cam" aria-label="Tomar una foto" title="Tomar una foto ({j.letraDe('KeyF')})" onclick={() => j.abrirFoto()}><Icono n="camara" t={26} a="#57a8f0" /></button><button class="boton icono" aria-label="Gestos y frases" onclick={() => (j.panel = j.panel === 'gestos' ? '' : 'gestos')}><Icono n="corazon" t={26} a="#ff86ad" /></button><button class="boton icono" class:puesto={!!j.sala} aria-label="Jugar con más gente" onclick={() => (j.panel = 'amigos')}><Icono n="amigos" t={26} a="#35cfc4" /></button><button class="boton icono" aria-label="Ajustes" onclick={() => (j.panel = 'ajustes')}><Icono n="ajustes" t={26} /></button></div>
			{#if j.panel === 'gestos'}<div class="gestos cuadro"><div class="fila">{#each GESTOS as [g, n] (g)}<button class="boton chico" onclick={() => { j.gestoDe(g); j.panel = ''; }}>{n}</button>{/each}<button class="boton chico" onclick={() => (j.panel = 'musica')}><Icono n="musica" t={18} a="#ff86ad" />Música</button></div>{#if j.sala}<div class="fila frases">{#each FRASES as f (f)}<button class="boton chico mar" onclick={() => j.frase(f)}>{f}</button>{/each}</div>{/if}</div>{/if}
			{#if j.p.guia < 4 && !j.ajena}<div class="tarea cuadro"><Icono n="nota" t={22} /><p>{NOTAS[j.p.guia]}</p></div>
			{:else if j.encargo?.dice && !j.ajena}{@const e = j.encargo}<div class="tarea cuadro"><Icono n="nota" t={22} /><p><b>{VECINO.get(e.de)!.nombre}:</b> {e.pide.t === 've' ? e.pide.que : e.pide.t === 'mascota' ? (e.pide.viste ? 'sal con tu mascota, con algo puesto' : 'sal a pasear con tu mascota') : e.pide.t === 'islita' ? 've en lancha hasta la islita' : e.pide.t === 'gana' ? `saca ${e.pide.n === 1 ? '1 estrella' : `${e.pide.n} estrellas`} en ${OFICIO.get(e.pide.o)!.nombre.toLowerCase()}` : e.pide.t === 'lleva' ? `llévaselo a ${VECINO.get(e.pide.a)!.nombre}` : e.dice}{#if e.pide.t !== 'lleva'}<span class="van">{j.avance![0] >= j.avance![1] ? 'Listo: ve a contarle' : j.avance![1] > 1 ? `${j.avance![0]} de ${j.avance![1]}` : ''}</span>{/if}</p></div>
			{:else if j.lugar !== 'pueblito' && !j.ajena && !j.p.otras.length && j.vendeCasa('patio') && j.p.dinero >= VIVIENDAS.patio.precio}<div class="tarea cuadro"><Icono n="casa" t={22} a="#ff6b57" /><p>Ya te alcanza para la casa con patio. Mira el letrero al lado de tu casa.</p></div>{/if}
			{#if j.flecha}<button class="flecha" aria-label="Seguir la flecha" onclick={() => j.sigueFlecha()} style:transform="translate({j.flecha.x}px, {j.flecha.y}px) rotate({j.flecha.giro}deg)"><i></i></button>{/if}
			<div class="acciones">
				<div class="cerca">{#if j.cerca}<button class="boton va usar" onclick={() => j.usar()}>{#if !j.tactil}<kbd>{j.letraDe('KeyE')}</kbd>{/if}{j.cerca.texto}</button>{/if}{#if j.regaloHoy}<button class="boton icono va camb" aria-label="Tu regalo de hoy" onclick={() => j.verRegalos()}><Icono n="regalo" t={26} a="#ff5f86" /></button>{/if}<button class="boton icono diab" aria-label="Abrir el diario" onclick={() => (j.panel = 'diario')}><Icono n="nota" t={26} /></button><button class="boton icono camb" aria-label="Abrir el mapa" onclick={() => j.abrirMapa()}><Icono n="mapa" t={26} a="#7fcf6a" /></button><button class="boton icono camb" aria-label="Tomar una foto" onclick={() => j.abrirFoto()}><Icono n="camara" t={26} a="#57a8f0" /></button></div>
				<div class="fila fin">{#if j.p.mascotas.length && !j.navega}<button class="boton icono" class:puesto={j.p.conmigo >= 0} aria-label="Mis mascotas" title="Mascotas ({j.letraDe('KeyG')})" onclick={() => j.abrirMascotas()}><Icono n="huella" t={26} a="#ff86ad" /></button>{/if}{#if j.calle && !j.navega && Object.keys(j.p.garaje).some((v) => v !== 'lancha')}<button class="boton icono" class:puesto={!!j.p.monta} aria-label={j.p.monta ? 'Bajarme o cambiar de ruedas' : 'Subirme a mis ruedas'} title="Ruedas ({j.letraDe('KeyR')})" onclick={() => j.rueda()}><Icono n="rueda" t={26} a="#35cfc4" /></button>{/if}{#if j.lugar === 'granja' && j.finca}<button class="boton mar" onclick={() => j.verGranja()}><Icono n="sol" t={26} a="#ffbf3c" />Mi granja</button>{/if}{#if !j.navega}<button class="boton" class:pulsa={j.pulsa === 'vestir'} onclick={() => j.vestir()}><Icono n="percha" t={26} />Vestirme</button>{/if}{#if j.enCasa && (!j.ajena || j.decoran)}<button class="boton mar" class:pulsa={j.pulsa === 'decorar'} onclick={() => j.decorar()}><Icono n="casa" t={26} a="#ff6b57" />Decorar</button>{/if}</div>
			</div>
			{#if j.tactil}<div class="palanca" class:viva={!!j.palanca} style:left={j.palanca ? `${j.palanca.x}px` : ''} style:top={j.palanca ? `${j.palanca.y}px` : ''}><i style:transform="translate({j.palanca?.dx ?? 0}px, {j.palanca?.dy ?? 0}px)"></i></div>{/if}
		{/if}
		{#if j.panel === 'trabajo' && j.turno}{#if j.oficios}<j.oficios.Turno {j} />{:else}<p class="espera">Preparando el trabajo…</p>{/if}{:else if ES_VENTANA.has(j.panel)}{#if j.ventanas}{@const V = j.ventanas.VENTANA[j.panel as Ventana]}<V {j} />{:else}<p class="espera">Un momento…</p>{/if}
		{:else if j.panel === 'charla' && j.charla}{@const q = j.charla}<div class="charla cuadro" role="dialog" aria-label={q.nombre}><b class="quien">{q.nombre}</b>{#if q.cap}<small class="cap">Capítulo {q.cap.n}: {q.cap.titulo}</small>{/if}<div class="quiere"><Corazones n={j.corazonesDe(q.quien)} falta={hacia(j.p.amistad[q.quien])} /></div><p>{q.texto}</p><div class="fila">{#each q.botones as b (b.t)}<button class="boton" class:va={b.principal} onclick={() => b.hace()}>{b.t}</button>{/each}</div></div>{/if}
	{/if}
	{#if libre || j.panel === 'persona'}<Persona {j} />{/if}
	<Fiesta {j} />
	{#if j.vende && j.ventanas}<j.ventanas.Completa {j} />{/if}
	{#if j.dos && j.ventanas}<j.ventanas.DosPartidas {j} />{/if}
	{#if aviso}<div class="aviso" class:alto={!!j.panel} role="status">{aviso}</div>{/if}
{/if}
<div class="negro" class:si={j.negro}></div>
<style>
	.titulo { position: absolute; left: clamp(20px, 7vw, 110px); top: calc(62px + var(--a)); bottom: 10px; display: flex; flex-direction: column; align-items: flex-start; justify-content: safe center; max-width: 560px; pointer-events: none; } .titulo > * { pointer-events: auto; }
	.arriba { display: flex; gap: 6px; position: absolute; pointer-events: none; left: calc(10px + var(--i)); right: calc(10px + var(--d)); top: calc(10px + var(--a)); } .arriba > i { flex: 1; } .arriba button { flex: none; pointer-events: auto; } .corto { display: none; }
	.demo { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; margin: 0 0 14px; } .demo span { font: 400 26px/1 Jersey, monospace; background: var(--mango); color: var(--tinta); padding: 5px 12px 7px; box-shadow: 0 0 0 3px var(--linea); }
	@media (max-width: 345px) { .hola { display: none; } }
	.modos { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
	.espera { position: absolute; left: 50%; top: 44%; transform: translateX(-50%); background: var(--papel); padding: 12px 20px; margin: 0; font-weight: 800; }
	h1 { font-size: clamp(72px, 13vw, 168px); line-height: 0.78; color: #fff7e6; white-space: nowrap; text-shadow: 0 0.035em 0 #ff6b57, 0 0.07em 0 #c93a34, 0.028em 0 0 var(--tinta), -0.028em 0 0 var(--tinta), 0 -0.028em 0 var(--tinta), 0.028em 0.07em 0 var(--tinta), -0.028em 0.07em 0 var(--tinta), 0 0.105em 0 var(--tinta); }
	h1 span { display: inline-block; animation: sube 0.5s calc(var(--k) * 0.045s) cubic-bezier(0.2, 1.6, 0.4, 1) backwards; } @keyframes sube { from { transform: translateY(0.4em); opacity: 0; } }
	.titulo p { font-size: clamp(18px, 2.2vw, 25px); font-weight: 800; color: #fff; text-shadow: 0 2px 0 var(--tinta), 2px 0 0 var(--tinta), -2px 0 0 var(--tinta), 0 -2px 0 var(--tinta), 0 3px 0 var(--tinta); margin: 26px 0 18px 4px; }
	.titulo .hola { font-size: 17px; margin-top: 14px; } .jugar { font-size: 38px; min-height: 68px; padding: 8px 40px 12px; margin-left: 4px; }
	.esquina { position: absolute; top: calc(10px + var(--a)); display: flex; gap: 5px; align-items: flex-start; } .izq { left: calc(10px + var(--i)); } .der { right: calc(10px + var(--d)); }
	.plata b { display: flex; align-items: center; gap: 7px; font: 400 30px/1 Jersey, monospace; animation: salto 0.35s; } .plata { padding: 7px 13px 8px 9px; } .hora { padding: 9px 11px 11px; min-height: 46px; font: 400 23px/1 Jersey, monospace; display: flex; gap: 7px; align-items: center; } @keyframes salto { 40% { transform: scale(1.22); } }
	.tarea { position: absolute; left: calc(10px + var(--i)); top: calc(70px + var(--a)); max-width: min(330px, calc(100vw - 32px)); padding: 9px 12px; display: flex; gap: 9px; font-size: 15px; line-height: 1.25; } .van { display: block; color: var(--mar2); font-weight: 900; }
	.gestos { position: absolute; z-index: 2; right: calc(10px + var(--d)); top: calc(70px + var(--a)); width: min(400px, calc(100vw - 26px)); padding: 9px; } .frases { margin-top: 6px; }
	.acciones { position: absolute; right: calc(12px + var(--d)); bottom: calc(12px + var(--b)); display: flex; flex-direction: column; align-items: flex-end; gap: 8px; } .fin { justify-content: flex-end; } .usar { font-size: 27px; min-height: 58px; animation: salto 0.25s; } .usar kbd { font: inherit; background: var(--tinta); color: var(--mango); padding: 0 8px 3px; }
	.cerca { display: flex; align-items: flex-end; gap: 4px; } @media (max-width: 400px) { .cerca { max-width: calc(100vw - 24px); } .usar { font-size: 22px; line-height: 1; padding-inline: 9px; min-width: 0; white-space: normal; text-align: left; } } .camb, .diab { display: none; }
	.charla { position: absolute; left: 50%; bottom: calc(18px + var(--b)); transform: translateX(-50%); width: min(640px, calc(100vw - 24px)); padding: 26px 18px 12px; font-size: 19px; margin: 0; } .charla p { margin-bottom: 12px; } .quien { position: absolute; left: 14px; top: -19px; background: var(--coral); color: #fff; font: 400 27px/1 Jersey, monospace; padding: 5px 13px 7px; box-shadow: 0 0 0 3px var(--linea); }
	.cap { display: block; font: 400 21px/1 Jersey, monospace; color: var(--mar2); margin-bottom: 5px; }
	.quiere { position: absolute; right: 14px; top: -15px; background: var(--papel); padding: 5px 9px 6px; box-shadow: 0 0 0 3px var(--linea); }
	.burbuja { position: absolute; transform: translate(-50%, -100%); background: #fff; padding: 2px 9px 3px; font-weight: 800; font-size: 15px; white-space: nowrap; box-shadow: 0 0 0 2px var(--linea); pointer-events: none; } .casa { background: #35c3b8; color: #14333a; } .llama { background: var(--mango); font: 400 34px/0.9 Jersey, monospace; padding: 2px 12px 5px; }
	.flecha { position: absolute; left: 0; top: 0; width: 56px; height: 62px; margin: -62px 0 0 -28px; transform-origin: 50% 100%; } .flecha i { position: absolute; left: 7px; top: 14px; width: 42px; height: 42px; background: var(--tinta); clip-path: var(--punta); animation: bota 0.9s ease-in-out infinite; } .flecha i::after { content: ''; position: absolute; inset: 5px 5px 7px; background: var(--mango); clip-path: inherit; }
	:global(.zurdo) .acciones { right: auto; left: calc(12px + var(--i)); align-items: flex-start; } :global(.zurdo) .fin { justify-content: flex-start; } :global(.zurdo) .palanca { left: calc(100% - 86px - var(--d)); }
	@keyframes bota { 50% { transform: translateY(-11px); } } .pulsa { position: relative; } .pulsa::before, .pulsa::after { content: ''; position: absolute; left: calc(50% - 21px); top: -54px; width: 42px; height: 42px; background: var(--tinta); clip-path: var(--punta); animation: bota 0.9s ease-in-out infinite; pointer-events: none; } .pulsa::after { left: calc(50% - 16px); top: -49px; width: 32px; height: 30px; background: var(--mango); }
	.palanca { position: absolute; width: 104px; height: 104px; left: calc(86px + var(--i)); top: calc(100% - 94px - var(--b)); transform: translate(-50%, -50%); border-radius: 50%; background: rgb(255 247 230 / 0.28); box-shadow: 0 0 0 3px rgb(51 33 79 / 0.4); opacity: 0.75; pointer-events: none; } .palanca i { position: absolute; inset: 27px; border-radius: 50%; background: var(--papel); box-shadow: 0 0 0 3px var(--linea); } .viva { opacity: 1; }
	.aviso { position: absolute; left: 50%; top: calc(140px + var(--a)); transform: translateX(-50%); background: var(--tinta); color: #fff; font: 400 25px/1.05 Jersey, monospace; padding: 9px 18px 12px; width: max-content; max-width: calc(100vw - 30px); text-align: center; pointer-events: none; animation: baja 0.25s; z-index: 5; } @keyframes baja { from { transform: translate(-50%, -20px); opacity: 0; } }
	.aviso.alto { top: calc(8px + var(--a)); }
	.negro { position: absolute; inset: 0; background: var(--tinta); opacity: 0; pointer-events: none; transition: opacity 0.2s; } .negro.si { opacity: 1; }
	.falla { position: absolute; inset: 0; display: grid; place-items: center; padding: 20px; } .falla div { padding: 20px; }
	@media (orientation: portrait) { .modos, .demo { justify-content: center; } .titulo { left: 0; right: 0; top: calc(max(6vh, 66px) + var(--a)); display: block; text-align: center; max-width: none; padding: 0 10px; } h1 { font-size: min(25vw, 150px); } .titulo p { margin: 24px 0 14px; } .jugar { margin: 0; } .tarea { top: calc(74px + var(--a)); } .aviso { top: calc(140px + var(--a)); } }
	@media (max-height: 480px) { .aviso { top: calc(132px + var(--a)); } }
	@media (max-width: 480px) { .palanca { top: calc(100% - 134px - var(--b)); } .cam { display: none; } .camb { display: inline-flex; } }
	@media (max-width: 440px) { .hora span { display: none; } .hora { padding: 11px; } .palanca { left: calc(66px + var(--i)); } }
	@media (max-width: 345px) { .izq .hora { display: none; } .diab { display: inline-flex; } }
	@media (max-width: 380px) { .hora { padding-inline: 7px; font-size: 20px; } .plata b { font-size: 26px; } .fin .boton { font-size: 20px; padding-inline: 10px; } }
	@media (max-width: 420px) { .largo { display: none; } .corto { display: inline; } .arriba { gap: 4px; left: calc(8px + var(--i)); right: calc(8px + var(--d)); } }
	@media (max-height: 480px) { h1 { font-size: 24vh; } .titulo p { margin: 12px 0 8px 4px; } .titulo > p { display: none; } h1 { margin-bottom: 14px; } .jugar { font-size: 30px; min-height: 52px; padding: 4px 32px 8px; } .charla { font-size: 17px; } .tarea { font-size: 14px; } }
</style>
