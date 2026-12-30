// El juego: junta el mundo, la gente, la cámara y lo que hace quien juega. La interfaz solo mira estos datos
// y llama a estos métodos.
import { conAmigos } from './amigos';
import { empezoPartida } from './latido';
import { untrack } from 'svelte';
import { barrio, espuma, mata, miCasa } from '../motor/barrio';
import { ALTO3, FOGATA, TELESCOPIO, TRONCOS } from '../motor/plano3';
import { Forma } from '../motor/forma';
import { entero, PUESTO } from '../motor/vehiculos';
import { AGUAS, BOYAS, FONDO_BAHIA, navegable, NIVEL } from './bahia';
import { Manada } from './manada';
import { acariciar, ADORNO, CARINO, cuentaMascota, ESPECIE, hallazgo, leerMascotas, nombreDeMascota, oyeMascota, type Especie, type Mascota, type Va } from '../nucleo/mascotas';
import { AL_PUEBLITO, alturaDePuesto, BARRIOS, esFuera, poblar, SITIOS_MAPA, solarDe, type FichaBarrio, type Fuera } from './barrios';
import { Rodado } from './rodado';
import { VEHICULO, type Vehiculo } from '../nucleo/vehiculos';
import { MONTADO, type Gesto } from '../motor/animar';
import { interior, type Pieza } from '../motor/interior';
import { T } from '../motor/losas';
import { giroCorto, giroXYZ, hacia, topar, uno } from '../motor/mates';
import { bulto, hayMolde, mueble } from '../motor/muebles';
import { FOTOS, LISA, Pintor, Quads, rgb, tintas, type Escena, type Figura, type Luz, type Malla } from '../motor/pintor';
import { leerFoto, LADO_FOTO, revelar, type Filtro } from './foto';
import { Desfile } from './desfile.svelte';
import { juzgar, PREMIO, temaDe } from '../nucleo/pasarela';
import { acomodar, ALTOS, alturaDe, aplicar, ARRIBA, arrastrar, cabe, casaInicial, construir, cuartoDe, cuartosDe, enEscalera, ES_FOTO, escaleraDe, estorbosDe, libreEn, lugaresDeEscalera, nuevoObjeto, fotoColgada, huella, leerCasa, leerObjeto, paraVisita, plantaDe, sitioDe, SUBE, subido, TOPE_FOTOS, VIVIENDAS, type Cambio, type Casa, type Cuarto, type Objeto, type Sitio, type Vivienda } from '../nucleo/casa';
import { COLECCIONES, MUEBLE, MUEBLES, RECUERDO, VENTA, type Clase } from '../nucleo/muebles';
import { abierto, acercarse, apuntar, corazones, PUNTOS } from '../nucleo/amistad';
import { adoptar, cobrarTurno, comprarAdorno, botarFoto, codigoNuevo, comprarCasa, comprarMueble, comprarRopa, comprarVehiculo, desempacar, empacar, enmarcar, leerPartida, mudarse, nombreCorto, nombreLimpio, nuevaPartida, tieneCasa, tieneRopa, valeUsado, vender, type Partida } from '../nucleo/partida';
import { alAzar, conLoSuyo, leerAspecto, llevaDe, nombreDe, precioDe, sinEso, type Aspecto } from '../nucleo/ropa';
import { MANIQUIES, SITIOS, TIENDAS } from '../nucleo/tiendas';
import { ENTRADA, ENTRADAS, esInterior, muestraDe, nombreDe as nombreAdentro, PREMIO_CONOCER, type Interior } from '../nucleo/adentro';
import type { Cosa } from '../nucleo/interiores';
import type { Orilla } from './orilla';
import { accionDe, nombreTecla, teclaDe } from '../nucleo/teclas';
import { piezaDe } from './canciones';
import { Juntos } from './juntos.svelte';
import { flechaPara, type Flecha } from './senda';
import { avance, ENCARGO, MATAS, siguiente, VECINO, VECINOS, type Encargo } from '../nucleo/vecinos';
import { LLAVE } from '../nombre';
import { ANCHO, aparta, type Bulto } from './apartar';
import { deEntrada, revisarCuenta } from './completa';
import { nube, quienSoy } from './cuenta';
import { Guardado, type EstadoNube } from './guardado';
import { comprarConjunto, conConjunto, cuestaDe, faltaDe, type Conjunto } from '../nucleo/conjuntos';
import { DEMO, encargoEnDemo, encargosEnDemo, muebleEnDemo, ropaEnDemo } from '../nucleo/demo';
import { Actor, Vestidor } from './actor';
import { aireDe, nublar } from './aire';
import { Ajuste, calidadInicial, resolucion, TOPES } from './calidad';
import { alcanza, camino } from './caminos';
import { nombreLibre, apodoNuevo, type Apodo, escribeApodo, FRASES, GESTOS_EN_LINEA, horaDePlaza, leerApodo, limpiarEstado, TOPE_CASA, TOPE_PLAZA } from '../nucleo/linea';
import { anuncio, LOTES, Vecindario } from '../nucleo/pueblito';
import { enLote, HUELLA, LOTES4 } from '../motor/plano4';
import { abrirGrupo, leerInvitacion } from './grupo';
import { abrirCanal, abrirPlaza, hayCanal, hayPlaza, huellaDe, Juntador, trozos, type Canal } from './red';
import { Retratos, tintasMueble } from './retratos';
import { Sonido } from './sonido';
import { LISTOS, nivelDe, OFICIO, OFICIOS, pagaAlSalir, type Oficio } from '../nucleo/oficios/comun';
import type { Base } from './oficios/base.svelte';
import { capituloDe, CAPITULO, type Capitulo } from '../nucleo/historias';
import { barrioDeFiesta, enHora, GUSTO, HORAS_FIESTA, puestoDe, type Puesto } from '../nucleo/horarios';
import type { Finca, HojaGranja } from './finca';
import { entregar, pasar, porRecoger } from '../nucleo/granja';
import { abrirRegalo, diaDeHoy, hayRegalo, nombreDeRegalo, prepararRegalos } from '../nucleo/regalos';
import { climaDe, FIESTA, type FiestaId, fiestaDe, hayEstrellas, hayMercado, lluvia, nocheDe, semana, suerte } from '../nucleo/calendario';
import { BAILE, decorado } from '../motor/fiestas';

/** `arriba` es el segundo piso de la casa donde se está. */
export type Lugar = Fuera | 'casa' | 'arriba' | 'muebleria' | 'ropa' | Interior;
/** Un sitio de la casa para una visita: x, z, giro, altura del asiento, si se sienta y en qué piso. */
type Rincon = [number, number, number, number, boolean, number];
/** Lo que hace falta de una casa para verla por fuera. */
type PorDentroOFuera = { tipo: Vivienda; arriba?: unknown };
const esHogar = (l: string) => l === 'casa' || l === 'arriba';
/** Un vecino en su día: dónde está, a dónde va y por dónde. */
interface Vive { a: Actor; ruta: number; espera: number; lugar: Lugar; p: Puesto; camino: [number, number][]; sale: boolean; seco: boolean }
/** Algo que sale en el mapa. */
export interface Senal { id: string; tipo: 'yo' | 'amigo' | 'vecino' | 'sitio'; nombre: string; dice: string; b: Fuera; x: number; z: number; icono?: string; aspecto?: Aspecto; /** Tiene algo para ti. */ llama: boolean }
export type Panel = 'edificio' | 'trabajo' | '' | 'vestir' | 'decorar' | 'muebleria' | 'charla' | 'ajustes' | 'amigos' | 'persona' | 'gestos' | 'casas' | 'foto' | 'pasarela' | 'garaje' | 'diario' | 'mascotas' | 'mapa' | 'regalo' | 'regalos' | 'dupla' | 'granja' | 'musica';
export interface Cerca { id: string; texto: string; x: number; y: number; z: number; r: number; hace: () => void; /** Se toca con el dedo, pero no sale en el botón. */ callado?: boolean }
/** Los trabajos que pasan en un barrio de verdad: si estás en otro lado, te llevan. */
const LUGAR_DE: Partial<Record<Oficio, Fuera>> = { raspados: 'calle', pesca: 'calle', pintura: 'calle', cafe: 'centro', bano: 'cerro' };
export interface Charla { quien: string; nombre: string; texto: string; botones: { t: string; hace: () => void; principal?: boolean }[]; /** Si es un capítulo de su historia. */ cap?: { n: number; titulo: string } }
interface Chispa { x: number; y: number; z: number; vx: number; vy: number; vz: number; losa: number; c: [number, number, number]; vida: number; v0: number; tam: number }
interface Visita { actor: Actor; /** Dónde está. `casa` es la casa donde estoy yo; las demás llevan de quién son. */ lugar: string; /** De quién es la casa donde está, si está en una del pueblito. */ en: string; /** Está en el piso de arriba. */ alto?: boolean; x: number; y: number; z: number; giro: number; marcha: number; gesto: Gesto; nombre: string; aspecto: string; dice: string; hasta: number; pa?: unknown }
/** El guardado del navegador, si deja usarlo. */
const cajon = () => { try { return localStorage; } catch { return null; } };
/** Lo que se cuenta de una partida para saber cuál es cuál. */
export interface Resumen { nombre: string; dinero: number; dias: number; muebles: number; ropa: number; mascotas: number; aspecto: Aspecto; fecha: number }

/** Segundos de verdad, para la red: el reloj del juego se frena si el aparato va lento. */
const reloj = () => performance.now() / 1000;
const aqui3 = (l: string) => l === 'cerro';
const pideCalma = matchMedia('(prefers-reduced-motion: reduce)');
export class Juego {
	private guardado: Guardado = new Guardado({
		saca: () => $state.snapshot(this.p), pone: (q) => this.ponerPartida(q), estado: (e) => { this.enNube = e; }, pregunta: (a, b) => { this.dos = { aqui: this.resumen(a), alla: b ? this.resumen(b) : null }; },
		falla: () => { this.sinGuardar = true; this.decir('Este navegador no deja guardar tu partida'); }
	}, cajon(), nube);
	p: Partida = $state(leerPartida(this.guardado.leer(), codigoNuevo(12)));
	pantalla: 'titulo' | 'crear' | 'jugando' = $state('titulo');
	panel: Panel = $state('');
	lugar: Lugar = $state('calle');
	cerca: { id: string; texto: string } | null = $state(null);
	charla: Charla | null = $state(null);
	/** Lo que hay que celebrar en grande: un corazón nuevo o una colección completa. */
	fiesta: { titulo: string; texto: string; ids: string[] } | null = $state(null);
	aviso: { t: string; n: number } | null = $state(null);
	premio: number = $state(0);
	negro = $state(false);
	// ── La demo y el juego completo ──
	/** Si se tiene el juego completo. En la demo se cierra solo lo que falta por conseguir: lo ganado se sigue usando. */
	completa = $state(deEntrada());
	/** La ventana que cuenta qué trae el completo, y por qué salió. */
	vende: { por: string } | null = $state(null);
	verCompleta(por = '') { this.vende = { por }; this.aviso = null; this.charla = null; if (this.panel === 'charla') this.panel = ''; this.sonido.son('toque'); }
	/** Se puede ir a un barrio: el de siempre, el de la casa donde se vive o se visita, y el centro si es la plaza. */
	abre(b: string): boolean { return this.completa || (b !== 'centro' && b !== 'cerro' && b !== 'playa') || [this.p.casa, this.hogar].some((c) => VIVIENDAS[c.tipo].barrio === b) || (b === 'centro' && !!this.sala?.plaza); }
	vendeRopa(id: string) { return this.completa || ropaEnDemo(id); }
	vendeMueble(id: string) { return this.completa || muebleEnDemo(MUEBLE.get(id)!); }
	vendeCasa(t: Vivienda) { return this.completa || t === DEMO.casa; }
	daTrabajo(o: Oficio) { return this.completa || DEMO.trabajos.includes(o); }
	/** El capítulo que un vecino tiene para contar, si se puede contar aquí. */
	private cuento(id: string): Capitulo | null { const c = capituloDe(id, this.p.historias, this.p.amistad[id] ?? 0); return c && (this.completa || encargoEnDemo(c)) ? c : null; }
	/** Tiene cosas del juego completo, de cuando estaba abierto. */
	get guardaMas() { const p = this.p; return p.otras.length > 0 || p.casa.tipo !== DEMO.casa || p.mascotas.length > 0 || Object.keys(p.garaje).length > 0 || p.ropa.some((id) => !ropaEnDemo(id)) || p.tuvo.some((id) => { const m = MUEBLE.get(id); return !!m && !muebleEnDemo(m); }) || p.historias.length > DEMO.vecinos.length; }
	private async verCuenta() {
		const q = await revisarCuenta(); if (q.si) this.completa = true; if (q.recien) this.decir('Listo: tu cuenta abre el juego completo');
		// A quien ya jugaba se le dice una sola vez que lo suyo sigue ahí.
		if (!q.si && this.guardaMas) try { if (!localStorage.getItem(`${LLAVE}.demo`)) { localStorage.setItem(`${LLAVE}.demo`, '1'); this.verCompleta('Ahora esto es la demo. Lo tuyo sigue aquí.'); } } catch { /* sin permiso para guardar */ }
	}
	tactil = $state(false);
	ancho = $state(1); alto = $state(1);
	palanca: { x: number; y: number; dx: number; dy: number } | null = $state(null);
	fps = $state(0);
	listo = 0;
	// ── Decorar ──
	sel: number | null = $state(null);
	malPuesto = $state(false);
	libre = $state(false);
	pintando = $state(false);
	deshacerN = $state(0);
	/** Dónde queda en pantalla lo escogido, para poner sus botones al lado. */
	marca: { x: number; y: number } | null = $state(null);
	// ── Vestir ──
	prueba: Aspecto | null = $state(null);
	vengoDe: 'vestir' | 'tienda' | 'salon' = $state('vestir');
	// ── Cámara ──
	foto: { pose: Gesto; cara: number; filtro: Filtro; marco: string; lista: { grande: string; chica: string } | null } = $state({ pose: '', cara: 0, filtro: 'nada', marco: 'fotoP', lista: null });
	// ── Pasarela ──
	desfile: Desfile | null = $state.raw(null);
	fallo: { bien: boolean[]; paga: number; mejoro: boolean } | null = $state(null);
	// ── Amigos ──
	/** Con quién se está: en una casa, o en la plaza con gente al azar. */
	sala: { plaza: boolean; /** Se llegó aquí por la plaza: en vez de nombres se ven apodos. */ anonima: boolean; codigo: string; soyDueno: boolean; estado: 'abriendo' | 'lista' | 'buscando'; gente: { id: string; nombre: string; lugar: string }[]; dueno: string } | null = $state(null);
	/** Alguien de la plaza que te invita a su casa. */
	convite: { id: string; nombre: string; codigo: string } | null = $state(null);
	/** Con quién se abrió el menú, en la plaza. */
	persona: { id: string; nombre: string } | null = $state(null);
	apodo: Apodo = $state(apodoNuevo());
	ajena: Casa | null = $state(null);
	decoran = $state(true);
	/** Quién más está en el grupo y en qué lote vive. */
	pueblo = new Vecindario();
	/** De quién es la casa donde estoy, si no es la mía. */
	anfitrion = $state('');
	/** Cerré mi puerta: mi casa se ve en el pueblito, pero nadie entra. */
	cerrada = $state(false);
	// ── Trabajar ──
	/** El turno: primero se explica, luego se juega y al final se cobra. */
	turno: { oficio: Oficio; fase: 'antes' | 'juego' | 'fin'; nivel: number; estreno: boolean; paga: number; estrellas: number; record: boolean; subio: boolean; cuenta: string[]; /** Se está preguntando si quiere salir: el reloj espera. */ sale: boolean; /** Lo que cobraría si saliera ahora. */ lleva: number; /** Terminó, o salió a la mitad. */ entero: boolean } | null = $state(null);
	trabajo: Base | null = $state.raw(null);
	burbujas: { id: string; texto: string; x: number; y: number }[] = $state([]);

	pintor!: Pintor; ropero!: Vestidor; retratos!: Retratos;
	sonido = new Sonido();
	yo!: Actor;
	rodado!: Rodado;
	private mallas = new Map<string, Malla>();
	private fPlaya: Figura | null = null; private fGranja: Figura | null = null; private fEspuma5: Figura | null = null;
	private suelos = new Map<Fuera, Figura>(); private fEspuma!: Figura; private fCasas = new Map<number, Figura>(); private fachadas = new Map<string, Malla>(); private fMatas: Figura[] = []; private mMata!: [Malla, Malla];
	private vecinos = new Map<string, Vive>();
	private maniquies: Actor[] = [];
	private piezas = new Map<string, { p: Pieza; f: Figura }[]>();
	private objetos = new Map<string, { firma: string; f: Figura }>();
	private chispas: Chispa[] = [];
	manchas = new Quads(400); qChispas = new Quads(500);
	private lienzo!: HTMLCanvasElement;
	private t = 0; private antes = 0; private cuadro = 0; private vivo = true;
	private giroCam = 0; private alBorde = 0; private alzaCam = 0.4; private lejos = 5.2; private camX = 0; private camY = 0.8; private camZ = 3; private distCam = 5.2; private alzaVe = 0.4; private corre: [number, number] = [0, 0];
	escena: Escena | null = null;
	private ruta: [number, number][] = []; private alLlegar: (() => void) | null = null; private atasco = 0;
	private sentado: { x: number; z: number } | null = null;
	private teclas = new Set<string>();
	/** Mayúscula apretada: arrastrar corre la vista al decorar. */
	mayus = false;
	private fuerza: [number, number] = [0, 0];
	/** Cambiar el tamaño borra el lienzo: se hace justo antes de dibujar para que nunca se vea en negro. */
	private porMedir = false;
	private cambioLugar = 0; private guardarEn = 0; private pasoSon = 0;
	private pila: Cambio[] = [];
	private agarre: { n: number; dx: number; dz: number; dy: number; antes: Objeto; bueno: Objeto; movio: boolean } | null = null;
	private ajuste = new Ajuste(); private nivel: 'alta' | 'media' | 'baja' = 'media';
	private canal: Canal | null = null; private visitas = new Map<string, Visita>(); private junta = new Juntador(); private mandoEstado = 0; private revisoCasa = 0; private pidio = 0; private dijo = { f: -1, n: 0 };

	/** La casa donde estoy: la mía o la de quien me invitó. */
	get hogar(): Casa { return this.ajena ?? this.p.casa; }
	get sitio(): Sitio { return this.sitioEn(this.lugar, this.hogar); }
	private sitioEn(l: Lugar, casa: Casa): Sitio { return l === 'muebleria' || l === 'ropa' ? SITIOS[l] : esInterior(l) && this.mundo ? this.mundo.adentroDe(l).sitio : l === 'arriba' && casa.arriba ? ALTOS[casa.tipo]!.sitio : sitioDe(casa); }
	/** La vivienda por dentro, aunque uno esté en la calle. */
	get dentro(): Sitio { return this.sitioEn(this.piso ? 'arriba' : 'casa', this.hogar); }
	/** En qué piso de la casa estoy. */
	get piso(): 0 | 1 { return this.lugar === 'arriba' ? 1 : 0; }
	get enCasa() { return esHogar(this.lugar); }
	/** El piso de la casa donde estoy, con lo que tiene puesto. */
	get planta() { return plantaDe(this.hogar, this.piso); }
	/** Cómo se llaman los cuartos de este piso. */
	get cuartos() { return cuartosDe(this.planta); }
	private get escalera(): Objeto | undefined { return this.enCasa && this.hogar.arriba ? escaleraDe(this.hogar) : undefined; }
	mallaCasa({ tipo: t, arriba }: PorDentroOFuera): Malla { const alta = !!arriba && (t === 'mar' || t === 'patio' || t === 'bote'), k = alta ? `${t}+` : t; let m = this.fachadas.get(k); if (!m) { m = t === 'apto' ? this.moldear((q) => q.torre()) : t === 'cabana' ? this.moldear((q) => q.cabana()) : t === 'bote' ? this.moldear((q) => q.boteCasa(alta)) : this.pintor.malla(miCasa(t, alta)); this.fachadas.set(k, m); } return m; }
	/** El barrio donde estoy, o al que da la puerta de donde estoy. */
	get afuera(): Fuera { return esFuera(this.lugar) ? this.lugar : esInterior(this.lugar) ? this.barrioDe(this.lugar) : !this.enCasa ? 'calle' : this.anfitrion || (this.enGrupo && !this.delBarrio && this.pueblo.otros.size) ? 'pueblito' : VIVIENDAS[this.hogar.tipo].barrio; }
	/** Entré a mi casa por su barrio de siempre, y por ahí salgo. */
	private delBarrio = false;
	private pasosDe(b: Fuera) { return b === 'calle' && this.enGrupo ? [...BARRIOS.calle.pasos, AL_PUEBLITO] : BARRIOS[b].pasos; }
	/** Dónde se para uno frente a una casa del pueblito, y hacia dónde mira el frente. */
	private frente(k: number): [number, number, number] { const [x, z] = enLote(k, 0, 1.95); return [x, z, LOTES4[k][2]]; }
	/** Lo que hay al aire libre donde estoy; nada si estoy adentro. */
	get calle(): FichaBarrio | null { return esFuera(this.lugar) ? BARRIOS[this.lugar] : null; }
	private suelo(x: number, z: number) { const F = this.calle; if (F) return F.suelo(x, z); const e = this.escalera, v = e ? subido(e, x, z) : null; return v === null ? 0 : (v - this.piso) * SUBE; }
	private mallaBarrio(b: Fuera): Figura { let q = this.suelos.get(b); if (!q) { q = { malla: b === 'centro' ? this.moldear((m) => m.centro()) : b === 'cerro' ? this.moldear((m) => m.cerro()) : b === 'playa' ? this.moldear((m) => m.playa()) : b === 'granja' ? this.moldear((m) => m.granja()) : b === 'pueblito' ? this.moldear((m) => m.pueblito()) : this.pintor.malla(barrio()), huesos: uno(), tintas: tintas([]) }; this.suelos.set(b, q); } return q; }
	/** En qué voy montado, si voy. */
	get montado(): Vehiculo | '' { if (this.navega) return 'lancha'; return this.calle && this.p.monta && !this.sentado && !this.trabajo && MONTADO.has(this.yo.gesto) ? this.p.monta : ''; }
	get casaAqui(): Casa { return this.lugar === 'muebleria' || this.lugar === 'ropa' ? TIENDAS[this.lugar] : esInterior(this.lugar) && this.mundo ? this.mundo.adentroDe(this.lugar).casa : this.enCasa ? this.planta : this.hogar; }
	private barrioDe(l: Interior): Fuera { return ENTRADA.get(l)?.barrio ?? VIVIENDAS[muestraDe(l)!].barrio; }
	get aspecto(): Aspecto { return this.prueba ?? this.p.aspecto; }
	get elegido(): Objeto | null { return this.sel === null ? null : (this.hogar.objetos.find((o) => o.n === this.sel) ?? null); }
	get puedoDecorar() { return !this.ajena || this.decoran; }
	/** Ya llegó lo que cuentan los vecinos en sus historias. */
	cuentos = $state(false);
	get encargo(): Encargo | null { void this.cuentos; const e = this.p.encargo ? (ENCARGO.get(this.p.encargo.id) ?? null) : null; return e && (this.completa || encargoEnDemo(e)) ? e : null; }
	get avance(): [number, number] | null { const e = this.encargo; return e ? avance(e.pide, this.p.aspecto, this.p.casa, this.p.encargo!.regadas.length, !!this.montado) : null; }
	/** Los moldes que llegan después. Quien pide uno antes de tiempo recibe una malla vacía, que se llena sola al llegar. */
	private mundo: typeof import('../motor/mundo') | null = null;
	private porMoldear: [Malla, (m: typeof import('../motor/mundo')) => Forma][] = [];
	private traeM: Promise<boolean> | null = null;
	traerMundo(): Promise<boolean> { return (this.traeM ??= import('../motor/mundo').then((m) => { this.mundo = m; for (const [q, f] of this.porMoldear) Object.assign(q, this.pintor.malla(f(m))); this.porMoldear = []; this.ropero?.llegoRopa(); this.manada?.llegaron(); this.cuentos = true; return true; }, () => { this.traeM = null; return false; })); }
	private moldear(f: (m: typeof import('../motor/mundo')) => Forma): Malla { if (this.mundo) return this.pintor.malla(f(this.mundo)); const n = new Forma(), q = (n.caja(0, 0, 0, 0, 0, 0, 0), this.pintor.malla(n)); this.porMoldear.push([q, f]); void this.traerMundo(); return q; }
	get mallaDe() { return (id: string) => { let m = this.mallas.get(id); if (!m) { m = hayMolde(id) ? this.pintor.malla(mueble(id)) : this.moldear(() => mueble(id)); this.mallas.set(id, m); } return m; }; }

	montar(c: HTMLCanvasElement) {
		const yo = this;
		this.lienzo = c;
		const gl = c.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
		if (!gl) throw new Error('Tu navegador no tiene WebGL 2. Actualízalo o prueba con otro.');
		this.pintor = new Pintor(gl);
		const q = gl.getExtension('WEBGL_debug_renderer_info'), gpu = String(gl.getParameter(q ? q.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
		this.tactil = matchMedia('(pointer: coarse)').matches;
		this.nivel = this.p.ajustes.calidad === 'auto' ? calidadInicial(gpu, this.tactil, navigator.hardwareConcurrency || 4) : this.p.ajustes.calidad;
		this.pintor.sombras(this.nivel === 'alta' ? 2048 : this.nivel === 'media' ? 1536 : 1024);
		this.sonido.volumen = this.p.ajustes.sonido; this.sonido.musica = this.p.ajustes.musica; this.sonido.elige = this.p.ajustes.disco; this.decoran = this.p.ajustes.decoran;
		this.ropero = new Vestidor(this.pintor);
		this.yo = new Actor(this.ropero, $state.snapshot(this.p.aspecto), this.p.nombre);
		const fig = (m: Malla, t: (Parameters<typeof tintas>[0])[number][] = []): Figura => ({ malla: m, huesos: uno(), tintas: tintas(t) });
		this.mallaBarrio('calle'); this.rodado = new Rodado(this.pintor); this.fEspuma = { ...fig(this.pintor.malla(espuma())), sinSombra: true }; this.manada = new Manada(this.pintor, { alto: (x, z) => this.suelo(x, z), pisable: (x, z, r) => this.pisable(x, z, r), get lugar() { return yo.lugar; }, get ajena() { return yo.ajena; }, get hogar() { return yo.casaAqui; }, get enCasa() { return yo.enCasa; }, get piso() { return yo.piso; }, get escalera() { const e = yo.escalera; return e ? { medio: enEscalera(e, 0.5), llega: enEscalera(e, yo.piso ? 1.14 : -0.14) } : null; }, get p() { return yo.p; }, get yo() { return yo.yo; }, get gente() { return yo.presentes().map(yo.bulto); }, get dentro() { return yo.dentro; } });
		this.mMata = [this.pintor.malla(mata(false)), this.pintor.malla(mata(true))];
		this.fMatas = MATAS.map(([x, z]) => ({ malla: this.mMata[1], huesos: giroXYZ(x, 0, z, 0, x, 0), tintas: tintas([]) }));
		for (const v of VECINOS) { const a = new Actor(this.ropero, v.aspecto, v.nombre), p = puestoDe(v.id, this.hoy, this.hora), q: Vive = { a, ruta: 0, espera: 3 + Math.random() * 5, lugar: p.lugar, p, camino: [], sale: false, seco: true }; this.vecinos.set(v.id, q); this.asentar(q); }
		this.retratos = new Retratos(this.pintor, this.ropero, this.mallaDe, (t) => this.mallaCasa(this.casaDe(t)), (id) => (this.mundo || (id && hayMolde(id)) ? null : this.traerMundo()));
		this.yo.x = 0.6; this.yo.z = 2.5; this.yo.giro = this.yo.meta = 0.75;
		this.medir();
		const lazo = (ms: number) => { if (!this.vivo) return; requestAnimationFrame(lazo); const dt = Math.min(0.05, (ms - this.antes) / 1000 || 0.016); this.cambioLugar = Math.max(0, this.cambioLugar - Math.min(0.5, (ms - this.antes) / 1000 || 0)); this.antes = ms; this.paso(dt, ms); };
		requestAnimationFrame(lazo); void this.traerVentanas(); void this.traerMundo();
		// El otro barrio se moldea cuando ya se está jugando: así cruzar no espera.
		setTimeout(() => { if (this.vivo) this.mallaBarrio('centro'); }, 2500);
		setTimeout(() => { if (this.vivo) this.mallaBarrio('cerro'); }, 5000);
		setTimeout(() => { if (this.vivo) this.mallaBarrio('playa'); }, 7000);
		setTimeout(() => { if (this.vivo) this.mallaBarrio('granja'); }, 9000);
		setTimeout(() => { if (this.vivo) void this.traerOficios(); }, 1500);
		addEventListener('resize', () => { this.porMedir = true; });
		// Un enlace de invitación pegado con el juego ya abierto.
		void this.verCuenta(); void quienSoy().then((q) => { this.cuentaDe = q?.nombre ?? ''; this.nombreCuenta = q?.escogido ? nombreCorto(q.nombre) : ''; this.sesion = q ? 'con' : q === null ? 'sin' : ''; return this.guardado.conectar(q); }).then(() => this.nombreDeLaCuenta()); addEventListener('hashchange', () => { const c = location.hash.match(/casa-([a-z0-9]{8})/)?.[1]; if (!c || c === this.sala?.codigo) return; if (this.pantalla === 'jugando') { this.salirDeSala(); void this.entrarASala(c); } else this.invitacion = c; });
		document.addEventListener('visibilitychange', () => { this.sonido.callar(document.hidden); clearTimeout(this.ausente); if (document.hidden) { this.guardar(); this.guardado.ya(); if (this.sala?.plaza) this.ausente = setTimeout(() => { if (this.sala?.plaza) { this.salirDeSala(); this.decir('Saliste de la plaza por estar un rato sin jugar'); } }, 90000); } });
		addEventListener('pagehide', () => this.guardar());
		window.addEventListener('storage', (e) => { if (e.key === LLAVE && e.newValue) { this.hayOtra = true; this.toco = false; this.guardado.otra(); } });
		for (const e of ['pointerdown', 'pointermove', 'keydown']) addEventListener(e, () => { if (this.guardado.vieja && this.guardado.alDia()) this.decir('Seguimos donde quedaste en la otra pestaña'); this.toco = true; }, { capture: true, passive: true });
		const m = location.hash.match(/^#casa-([a-z0-9]{8})$/); if (m) this.invitacion = m[1]; else if (conAmigos()) this.paraAmigos = this.puedeInvitar;
	}
	/** Código que venía en el enlace. */
	invitacion = $state('');
	/** Llegó desde su lista de amigos: al entrar se abre la casa. */
	paraAmigos = $state(false);
	private abrirSiToca() { if (!this.paraAmigos) return; this.paraAmigos = false; void this.invitar(); }
	medir() { const w = this.lienzo.clientWidth || innerWidth, h = this.lienzo.clientHeight || innerHeight, k = resolucion(devicePixelRatio, w, h, TOPES[this.nivel], ESC[this.ajuste.paso]); this.ancho = w; this.alto = h; this.lienzo.width = this.pintor.ancho = Math.max(1, Math.round(w * k)); this.lienzo.height = this.pintor.alto = Math.max(1, Math.round(h * k)); }
	ponerCalidad(c: Partida['ajustes']['calidad']) { this.p.ajustes.calidad = c; if (c !== 'auto') this.nivel = c; this.ajuste = new Ajuste(); this.pintor.sombras(this.nivel === 'alta' ? 2048 : this.nivel === 'media' ? 1536 : 1024); this.porMedir = true; this.guardarPronto(); }

	// ── Guardar ──
	guardarPronto() { this.guardarEn = this.t + 0.8; }
	/** Con el juego abierto en dos pestañas, solo guarda la que se está usando. */
	private hayOtra = false; private toco = true;
	/** Cómo va la partida en la cuenta de ninidev20.dev, y de quién es la cuenta. */
	enNube = $state<EstadoNube>(''); cuentaDe = $state(''); /** Si entró a su cuenta. Vacío: aquí no hay cuenta, o todavía no se sabe. */ sesion = $state<'' | 'con' | 'sin'>(''); sinGuardar = $state(false);
	/** Dos partidas distintas, la de aquí y la de la cuenta: se escoge una. Sin `alla`, la de aquí es de otra cuenta. */
	dos = $state<{ aqui: Resumen; alla: Resumen | null } | null>(null);
	guardar() { this.guardarEn = 0; if (this.hayOtra && !this.toco) return; this.toco = false; this.guardado.guardar(); }
	get hayApartada() { return !!this.guardado.apartada; }
	volverALaApartada() { this.guardado.volver(); this.panel = ''; this.decir('Volviste a la partida de antes'); }
	escogerPartida(cual: 'aqui' | 'alla' | 'nueva') { this.dos = null; void this.guardado.escoger(cual).then(() => this.nombreDeLaCuenta()); }
	/** El nombre de la cuenta, corto. Vacío si nadie entró o si no lo ha escogido. */
	nombreCuenta = $state('');
	/** Quien entró a su cuenta se llama aquí como allá, menos si ya se puso otro nombre a propósito. */
	private nombreDeLaCuenta() { const n = this.nombreCuenta; if (!n || this.dos || !this.p.nombre || this.p.nombrePropio || this.p.nombre === n) return; this.llamarse(n, false); if (this.pantalla === 'jugando') this.decir(`Ahora te llamas ${n}, como en tu cuenta`); }
	/** Cambia el nombre. Quien esté de visita lo ve enseguida. */
	llamarse(nombre: string, propio = true): boolean { const n = nombreLimpio(nombre); if (!n) return false; this.p.nombre = this.yo.nombre = n; this.p.nombrePropio = propio && n !== this.nombreCuenta; this.guardar(); return true; }
	private resumen(q: unknown): Resumen { const p = leerPartida(q, 'resumen'), casas = [p.casa, ...p.otras]; return { nombre: p.nombre, dinero: p.dinero, dias: p.dia + 1, muebles: casas.reduce((n, c) => n + c.objetos.length + c.almacen.length, 0), ropa: p.ropa.length, mascotas: p.mascotas.length, aspecto: p.aspecto, fecha: Number((q as { fecha?: unknown })?.fecha) || 0 }; }
	/** Cambia la partida entera por otra, o por una nueva. */
	private ponerPartida(q: unknown) { const a = this.p.ajustes, jugando = this.pantalla === 'jugando'; this.salirDeSala(); this.p = q ? leerPartida(q, codigoNuevo(12)) : nuevaPartida(codigoNuevo(12)); if (!q) this.p.ajustes = a; this.vestirme(); this.yo.nombre = this.p.nombre; this.objetos.clear(); this.pila = []; this.deshacerN = 0; this.version++; if (!jugando) return; this.panel = ''; if (!this.p.nombre) this.pantalla = 'crear'; else this.ir('casa', true); }
	copiarPartida() { return empacar($state.snapshot(this.p) as Partida); }
	pegarPartida(t: string) { const q = desempacar(t, codigoNuevo(12)); if (!q) return false; this.guardado.apartar(); this.ponerPartida(q); this.toco = true; this.guardar(); return true; }
	empezarDeNuevo() { const a = this.p.ajustes; this.guardado.apartar(); this.toco = true; this.salirDeSala(); this.p = nuevaPartida(codigoNuevo(12)); this.p.ajustes = a; this.panel = ''; this.objetos.clear(); this.pila = []; this.deshacerN = 0; this.guardar(); this.vestirme(); this.pantalla = 'crear'; this.ir('calle', true); this.yo.x = 0; this.yo.z = 2.5; }

	// ── Empezar ──
	jugar(con: '' | 'amigos' | 'plaza' = '') {
		this.sonido.despertar(); this.sonido.son('puerta');
		if (!this.p.nombre) { this.pantalla = 'crear'; return; }
		this.pantalla = 'jugando'; this.turnoPendiente();
		empezoPartida();
		if (this.invitacion) { const c = this.invitacion; this.invitacion = ''; void this.entrarASala(c); } else if (con === 'plaza') void this.irAPlaza().then(() => { if (this.lugar === 'calle' && !this.sala) this.ir('casa'); }); else { this.ir('casa'); this.abrirSiToca(); if (con) setTimeout(() => { this.panel = 'amigos'; }, 700); }
	}
	crear(nombre: string) { if (!this.llamarse(nombre, this.sesion === 'con')) this.llamarse(this.nombreCuenta || nombreLibre(), false); this.pantalla = 'jugando'; empezoPartida(); this.yo.hacer('feliz'); this.sonido.son('logro'); this.guardar(); if (this.invitacion) { const c = this.invitacion; this.invitacion = ''; void this.entrarASala(c); } else { this.ir('casa'); this.abrirSiToca(); } }
	decir(t: string) { this.aviso = { t, n: (this.aviso?.n ?? 0) + 1 }; }

	// ── Ir de un lugar a otro ──
	ir(l: Lugar, yaMismo = false, donde: [number, number] | null = null) { if (this.turno) this.dejarTurno();
		if (this.cambioLugar > 0) return; if (!esInterior(l) && !this.abre(l)) { this.verCompleta(`${BARRIOS[l as Fuera].nombre} viene en el juego completo.`); return; }
		if (!this.mundo && (!yaMismo || esInterior(l)) && (esInterior(l) || (esFuera(l) && l !== 'calle'))) { void this.traerMundo().then((si) => (si ? this.ir(l, false, donde) : this.decir('No llegó el barrio. Revisa tu conexión'))); return; }
		const vuelve: [Fuera, number, number] | null = !esInterior(l) ? null : this.calle ? [this.lugar as Fuera, this.yo.x, this.yo.z] : this.volver;
		const hace = () => {
			this.volver = vuelve;
			const de = this.lugar, lote = this.anfitrion ? this.loteAjeno : Math.max(0, this.pueblo.mio); if (l !== 'casa') this.dejarAjena(); else { this.delBarrio = esFuera(de) && de !== 'pueblito'; this.alEntrar?.(); } this.alEntrar = null; this.lugar = l; this.ubicar(); this.ruta = []; this.alLlegar = null; this.pararse(); this.cerca = null; this.panel = ''; this.sel = null; this.charla = null;
			this.vel = [0, 0]; const naveg = this.navega && AGUAS[l as Fuera]; this.navega = !!naveg;
			if (naveg) { this.yo.x = naveg.cruza.x + (naveg.cruza.x > 0 ? -2.6 : 2.6); this.yo.z = naveg.cruza.z; this.yo.meta = this.yo.giro = naveg.cruza.x > 0 ? -Math.PI / 2 : Math.PI / 2; }
			else if (esFuera(l)) {
				const b = BARRIOS[l], c = this.pasosDe(l).find((q) => q.a === de); if (l === 'pueblito' && !c) { const [x, z, g] = this.frente(lote); this.yo.x = x; this.yo.z = z; this.yo.meta = this.yo.giro = g; this.giroCam = g; } else if (c) { [this.yo.x, this.yo.z] = c.llega; this.yo.meta = this.yo.giro = c.llega[2]; this.giroCam = 0; }
				else { const p = b.puertas.find((q) => q.a === de), [x, z] = p ? [p.x, p.z] : solarDe(l, this.hogar.tipo).puerta; this.yo.x = x; this.yo.z = z + (z > 15 ? 0.6 : 1.05); this.yo.meta = this.yo.giro = 0; this.giroCam = 0; }
			}
			else { const s = this.sitio; this.yo.x = s.puerta; this.yo.z = s.z1 - 0.95; this.yo.meta = this.yo.giro = Math.PI; this.giroCam = 0; }
			if (donde) { [this.yo.x, this.yo.z] = this.pisable(donde[0], donde[1], 0.2) ? donde : this.hueco(...donde); this.yo.meta = this.yo.giro = 0; }
			this.yo.y = this.navega ? NIVEL : this.suelo(this.yo.x, this.yo.z); this.lejos = esFuera(l) ? 5.4 : 6.4; this.alzaCam = esFuera(l) ? 0.36 : 0.62;
			this.camX = this.yo.x; this.camZ = this.yo.z; this.distCam = this.lejos; this.alzaVe = this.alzaCam;
			if (esFuera(l) && this.p.guia < 3) this.guia(3); if (l === 'calle' && this.p.guia === 3) this.porMirar = true; if (ENTRADA.has(l)) this.conocer(l); this.bienvenida(l);
			for (const q of this.vecinos.values()) if (q.camino.length || q.sale || q.p.lugar !== q.lugar) this.asentar(q);
		};
		if (yaMismo) { hace(); return; }
		this.sonido.son('puerta'); this.negro = true; this.cambioLugar = 0.5;
		setTimeout(() => { hace(); this.negro = false; }, 230);
	}
	// ── Adentro de los locales y las casas de los vecinos ──
	/** Por dónde entré a donde estoy: por ahí se sale. */
	private volver: [Fuera, number, number] | null = null;
	salir() { const v = this.volver; if (v) this.ir(v[0], false, [v[1], v[2]]); else this.ir(this.afuera); }
	/** ¿Este vecino está ahora mismo en ese sitio? */
	estaEn(id: string, l: Lugar) { return this.vecinos.get(id)?.lugar === l; }
	abrirEdificio() { this.panel = 'edificio'; this.sonido.son('timbre'); }
	/** Ver por dentro una casa que está en venta. */
	verMuestra(t: Vivienda) { this.panel = ''; this.ir(`muestra:${t}`); }
	/** La primera vez que se entra a un sitio se gana algo. */
	private conocer(l: string) {
		if (l in this.p.conoce) return; this.p.conoce[l] = -1; const n = Object.keys(this.p.conoce).length; this.pagar(PREMIO_CONOCER); this.lluvia(this.yo.x, 1.4, this.yo.z, T.pEstrella, [0xffd35c, 0xffffff], 10);
		setTimeout(() => this.decir(n === ENTRADAS.length ? `${nombreAdentro(l as Interior)}. ¡Ya conoces todo por dentro!` : `Conociste ${nombreAdentro(l as Interior).replace(/^(El|La|The) /, (q) => q.toLowerCase()).replace(/^Casa/, 'la casa')}: ${n} de ${ENTRADAS.length}`), 500);
	}
	private vez = 0;
	private tocarCosa(q: Cosa, o: Objeto) {
		const y = this.yo, l = this.lugar as Interior, de = ENTRADA.get(l)!.de; if (q.vale) { if (this.p.dinero < q.vale) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return; } this.p.dinero -= q.vale; this.sonido.son('moneda'); }
		this.ruta = []; y.meta = Math.atan2(o.x - y.x, o.z - y.z); const brilla = (losa: number, c: number[], n = 9) => this.lluvia(o.x, alturaDe(o, this.casaAqui) + 0.6, o.z, losa, c, n);
		switch (q.efecto) {
			case 'garaje': this.abrirGaraje(true); break; case 'matas': this.verMuebles('plantas'); break; case 'casas': this.panel = 'casas'; break; case 'peina': this.vestir('salon'); break; case 'adopta': this.abrirMascotas(true); break;
			case 'come': y.hacer('feliz'); this.sonido.son('pica'); this.lluvia(y.x, 1.2, y.z, T.pCorazon, [0xff7fa4, 0xffb52e], 8); break;
			case 'musica': y.hacer('baila'); o.on = true; this.sonido.son('cuerda', this.vez); brilla(T.pNota, [0xff7fa4, 0x35c3b8, 0xffb52e], 12); break;
			case 'brinca': this.pararse(); this.sentado = { x: y.x, z: y.z }; this.brinca = 2.4; y.x = o.x; y.z = o.z + 0.3; y.meta = 0; y.marcha = 0; y.hacer('feliz'); this.sonido.son('llega'); break;
			case 'pinta': { const c = [0xef3f6b, 0xffb52e, 0x35c3b8, 0xa57be8, 0x86cf5b, 0x57a8f0]; o.a = c[(c.indexOf(o.a) + 1) % c.length]; y.hacer('riega'); this.sonido.son('pinta', this.vez % 5); brilla(T.pBrillo, [o.a, 0xffffff]); break; }
			case 'agua': y.hacer('riega'); this.sonido.son('agua'); brilla(T.pBrillo, [0x9fdcf5, 0xffffff], 14); break;
			case 'bocina': y.hacer('risa'); this.sonido.son('bocina'); break;
			case 'modela': y.meta = Math.random() * 1.2 - 0.6; y.hacer((['cintura', 'paz', 'brazos', 'heroe', 'modela'] as const)[this.vez % 5]); this.sonido.son('foto'); break;
			case 'corazon': y.hacer('saluda'); this.sonido.son('habla', 0.8); brilla(T.pCorazon, [0xff7fa4, 0xef3f6b], 7); break;
			default: this.sonido.son('toque');
		}
		// La primera cosa del día en casa de alguien se nota.
		if (this.p.conoce[l] !== this.p.dia) { this.p.conoce[l] = this.p.dia; this.querer(de, PUNTOS.visita); } if (q.dice.length) this.decir(q.dice[this.vez % q.dice.length]); this.vez++; this.guardarPronto();
	}
	/** Lo que falta de estar brincando en una cama. */
	private brinca = 0;
	private brincar(dt: number) { this.brinca -= dt; const antes = this.yo.y, k = Math.abs(Math.sin(this.brinca * 4.2)); this.yo.y = 0.42 + k * 0.55; if (k < 0.12 && antes > this.yo.y) this.sonido.son('pon'); if (this.yo.gesto !== 'feliz') this.yo.hacer('feliz'); if (this.brinca <= 0 || !this.sentado) { this.brinca = 0; this.pararse(); this.yo.hacer(''); } }
	// ── El mapa ──
	abrirMapa() { this.panel = 'mapa'; this.sonido.son('toque'); }
	/** En qué punto del barrio queda alguien: los de adentro de una casa o una tienda salen en su puerta. */
	private enElMapa(l: string, x: number, z: number, casa: Casa = this.hogar): [Fuera, number, number] | null { if (l === 'arriba') l = 'casa';
		if (esFuera(l)) return [l, x, z]; if (this.enGrupo && l.startsWith('casa')) { const id = l === 'casa' ? this.anfitrion : l.slice(5), k = id && id !== this.canal?.yo ? this.pueblo.otros.get(id)?.lote ?? -1 : this.pueblo.mio; if (k < 0) return null; const [a, b] = this.frente(k); return ['pueblito', a, b]; } if (l === 'casa') { const b = VIVIENDAS[casa.tipo].barrio, s = solarDe(b, casa.tipo); return [b, s.puerta[0], s.puerta[1] + 0.8]; }
		const e = ENTRADA.get(l); if (e) return [e.barrio, e.x, e.z + 0.8]; const m = muestraDe(l); if (m) { const s = solarDe(VIVIENDAS[m].barrio, m); return [VIVIENDAS[m].barrio, s.puerta[0], s.puerta[1] + 0.8]; }
		const p = BARRIOS.calle.puertas.find((q) => q.a === l); return p ? ['calle', p.x, p.z + 0.8] : null;
	}
	/** Lo que un vecino tiene para ti ahora mismo, si tiene algo. */
	private pendienteDe(id: string): string {
		const e = this.encargo; if (e) return e.pide.t === 'lleva' ? (e.pide.a === id ? 'Espera lo que le llevas' : '') : e.de !== id ? '' : this.avance![0] >= this.avance![1] ? 'Ya está lo que pidió: ve a contarle' : ''; if (this.ajena) return '';
		return this.cuento(id) ? 'Quiere contarte algo' : '';
	}
	senales(): Senal[] {
		const l: Senal[] = [], pon = (id: string, tipo: Senal['tipo'], nombre: string, dice: string, q: [Fuera, number, number] | null, mas: Partial<Senal> = {}) => { if (q) l.push({ id, tipo, nombre, dice, b: q[0], x: q[1], z: q[2], llama: false, ...mas }); };
		for (const b of Object.keys(SITIOS_MAPA) as Fuera[]) if (b !== 'pueblito' || this.enGrupo) for (const s of SITIOS_MAPA[b]) pon(`s:${s.id}`, 'sitio', s.nombre, '', [b, s.x, s.z], { icono: s.icono });
		if (this.enGrupo) { pon('s:casa', 'sitio', 'Mi casa', '', this.enElMapa(`casa:${this.canal?.yo}`, 0, 0), { icono: 'casa' }); for (const v of this.pueblo.otros.values()) pon(`h:${v.id}`, 'sitio', `Casa de ${v.nombre}`, v.cerrada ? 'Cerrada' : '', this.enElMapa(`casa:${v.id}`, 0, 0), { icono: 'casa' }); }
		else pon('s:casa', 'sitio', this.ajena ? 'Su casa' : 'Mi casa', '', this.enElMapa('casa', 0, 0), { icono: 'casa' });
		for (const v of VECINOS) { const q = this.vecinos.get(v.id)!, d = this.pendienteDe(v.id); pon(`v:${v.id}`, 'vecino', v.nombre, d || (esHogar(q.lugar) ? 'De visita' : q.p.hace), this.enElMapa(q.lugar, q.a.x, q.a.z), { aspecto: v.aspecto, llama: !!d }); }
		for (const [id, v] of this.visitas) pon(`a:${id}`, 'amigo', v.nombre, this.dondeAnda(id) || 'Anda por aquí', this.enElMapa(v.lugar, v.x, v.z), { aspecto: v.actor.aspecto });
		pon('yo', 'yo', 'Tú', '', this.enElMapa(this.lugar, this.yo.x, this.yo.z), { aspecto: this.yo.aspecto });
		return l;
	}
	/** En qué casa o tienda está alguien del grupo. Vacío si anda afuera. */
	dondeAnda(id: string): string {
		const v = this.visitas.get(id); if (!v) return ''; if (v.lugar === 'ropa') return 'En La Percha'; if (v.lugar === 'muebleria') return 'En la mueblería'; if (esInterior(v.lugar)) return muestraDe(v.lugar) ? 'Viendo una casa en venta' : `En ${nombreAdentro(v.lugar).replace(/^(El|La|The) /, (q) => q.toLowerCase()).replace(/^Casa/, 'casa')}`; if (!v.lugar.startsWith('casa')) return '';
		if (!this.enGrupo) return 'En la casa'; if (v.en === id) return 'En su casa'; if (v.en === this.canal?.yo) return 'En tu casa'; const q = this.pueblo.otros.get(v.en); return q ? `En casa de ${q.nombre}` : 'En una casa';
	}
	/** Por dónde se llega a un barrio desde el mapa. */
	entradaDe(b: Fuera): [number, number] { if (b === 'pueblito') { const [x, z] = this.frente(Math.max(0, this.pueblo.mio)); return [x, z]; } const s = BARRIOS[b].solares[0]; if (!s) { const [x, z] = BARRIOS[b].pasos[0].llega; return [x, z]; } return [s.puerta[0], s.puerta[1] + 1.05]; }
	/** Lo que hay en cada lote del pueblito: una casa, o su letrero si está libre. */
	private fLotes: Figura[] = []; private mLibre: Malla | null = null; private fSenal: Figura | null = null;
	private lotes(noche: number, cielo: number, cede: boolean): Figura[] {
		return LOTES4.map(([x, z, g], k) => { const q = this.pueblo.enLote(k), por = q === 'yo' ? this.p.casa : q?.por, malla = por ? this.mallaCasa(por) : (this.mLibre ??= this.moldear((m) => m.loteLibre())), f = (this.fLotes[k] ??= { malla, huesos: giroXYZ(x, 0, z, 0, g, 0), tintas: tintas([]) }); f.malla = malla; f.tintas = this.tintasFachada(por?.fachada ?? null, noche, cielo); f.cede = cede; return f; });
	}
	/** Un barrio visto desde arriba, con la vivienda que toca. */
	vistaDe(b: Fuera) {
		if (b === 'pueblito') { const k = LOTES4.map((_, n) => { const q = this.pueblo.enLote(n), c = q === 'yo' ? this.p.casa : q?.por; return c ? [c.tipo, c.fachada.pared, c.fachada.techo, c.fachada.puerta].join('.') : ''; }).join('|'), hazla = () => this.retratos.vista(`mapa|${b}|${k}`, BARRIOS[b].limite, () => [this.mallaBarrio(b), ...this.lotes(0, 0xaee4f7, false)].map((q) => ({ ...q, cede: false }))); return this.mundo ? hazla() : this.traerMundo().then((si) => (si ? hazla() : null)); }
		if (b === 'playa' || b === 'granja') { const hazla = () => this.retratos.vista(`mapa|${b}`, BARRIOS[b].limite, () => [{ ...this.mallaBarrio(b), cede: false }]); return this.mundo ? hazla() : this.traerMundo().then((si) => (si ? hazla() : null)); }
		const s = solarDe(b, this.hogar.tipo), casa = s.tipos.includes(this.hogar.tipo) ? this.hogar : this.casaDe(s.tipos[0]), hazla = () => this.retratos.vista(`mapa|${b}|${casa.tipo}${casa.arriba ? '+' : ''}|${JSON.stringify(casa.fachada)}`, BARRIOS[b].limite, () => [this.mallaBarrio(b), ...BARRIOS[b].solares.map((q) => { const c = q.tipos.includes(this.hogar.tipo) ? this.hogar : this.casaDe(q.tipos[0]); return { malla: this.mallaCasa(c), huesos: giroXYZ(q.x, q.y, q.z, 0, 0, 0), tintas: this.tintasFachada(c.fachada, 0, 0xaee4f7) }; }), ...(b === 'calle' ? this.fMatas : [])].map((q) => ({ ...q, cede: false })));
		return b === 'calle' || this.mundo ? hazla() : this.traerMundo().then((si) => (si ? hazla() : null));
	}
	/** Ir a un punto del mapa: caminando si es aquí mismo, o de una vez si queda en otra parte. */
	viajar(b: Fuera, x: number, z: number) {
		if (this.navega) { this.decir('Primero amarra la lancha'); return; } this.panel = '';
		if (this.lugar === b) { const [a, c] = this.pisable(x, z, 0.2) ? [x, z] : this.hueco(x, z); this.caminarA(a, c); return; }
		this.ir(b, false, [x, z]);
	}
	guia(n: number) { if (n > this.p.guia) { this.p.guia = n; this.sonido.son('logro'); if (n === 4) this.pagar(100); this.guardarPronto(); } }
	pagar(n: number) { this.p.dinero += n; this.premio++; this.sonido.son('moneda'); this.guardarPronto(); }

	// ── Lo que estorba ──
	private obst: number[][] = []; private obstDe = '';
	private estorbos() {
		const k = this.lugar + (this.enCasa ? this.version + this.hogar.tipo + (this.ajena ? 'a' : '') : ''); if (k === this.obstDe) return this.obst; this.obstDe = k;
		const l = estorbosDe(this.casaAqui, this.sitio);
		if (this.lugar === 'ropa') for (const q of MANIQUIES) l.push([q.x, q.z, 0.4, 0.4, 1, 0]);
		return (this.obst = l);
	}
	/** Sube cada vez que cambia la casa: lo que se calcula de ella se rehace. */
	version = $state(0);
	pisable = (x: number, z: number, r = 0.2): boolean => {
		const F = this.calle; if (this.navega) return navegable(this.lugar as Fuera, x, z);
		if (F) {
			const L = F.limite; if (x < L.x0 + r || x > L.x1 - r || z < L.z0 + r || z > L.z1 - r) return false;
			for (const [a, b, c, d] of F.cajas) if (x > a - r && x < c + r && z > b - r && z < d + r) return false;
			for (const [a, b, d] of F.redondos) if (Math.hypot(x - a, z - b) < d + r) return false;
			const ba = BAILE[this.lugar as Fuera]; if (ba && fiestaDe(this.hoy)) { const [a, b, d] = ba.grande; if (Math.hypot(x - a, z - b) < d + r) return false; }
			return true;
		}
		return libreEn(this.estorbos(), this.sitio, x, z, r);
	};
	// ── El cerro y la bahía ──
	manada!: Manada;
	/** Voy en la lancha. */
	navega = $state(false);
	private enElCerro(c: (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void) {
		const y = ALTO3.y; c('telescopio', 'Mirar por el telescopio', TELESCOPIO.x, y + 0.9, TELESCOPIO.z, 1.0, () => this.telescopio());
		TRONCOS.forEach(([x, z, g], i) => { if (!this.sentadoAhi(x, z)) c(`k:${i}`, 'Sentarme en el tronco', x, y + 0.4, z, 0.95, () => this.sentarse(x, y + 0.34, z, g)); });
		c('fogata', 'Asar un masmelo', FOGATA.x, y + 0.4, FOGATA.z, 1.15, () => { this.yo.meta = Math.atan2(FOGATA.x - this.yo.x, FOGATA.z - this.yo.z); this.yo.hacer('riega'); this.lluvia(FOGATA.x, y + 0.6, FOGATA.z, T.pBrillo, [0xffc23c, 0xff8a3c], 12); this.sonido.son('logro'); this.decir('Quedó doradito por fuera y nube por dentro'); });
		c('corral', 'Ver mascotas', -5.1, 0.5, 1.7, 1.5, () => this.abrirMascotas(true)); if (!this.p.garaje.lancha) c('verlancha', 'Ver la lancha', AGUAS.cerro!.sube[0], 0.5, AGUAS.cerro!.sube[1], 1.1, () => this.abrirGaraje(true));
	}
	/** Mira al cielo si es de noche, y si no, a la bahía. */
	private telescopio() { this.yo.meta = 0; this.sonido.son('foto'); if (this.hora > 18.6 || this.hora < 5.5) { this.alCielo = 5; this.decir(hayEstrellas(this.hoy, this.hora) ? 'Hoy el cielo está botando estrellas' : ['Esa de allá parece un pez', 'Tres en fila, como en la parada del bus', 'La luna tiene cara de que sabe algo'][this.hoy % 3]); } else { this.anteojo = 5.5; this.decir(['Un pelícano. Te vio primero', 'Allá va un barco, sin apuro', 'La islita tiene una sola palma y no presta'][this.hoy % 3]); } }
	embarcar() { const A = AGUAS[this.lugar as Fuera]; if (!A || !this.p.garaje.lancha) return; this.pararse(); this.ruta = []; this.p.monta = ''; this.navega = true; this.vel = [0, 0]; [this.yo.x, this.yo.z] = A.amarra; this.yo.y = NIVEL; this.yo.meta = this.yo.giro = A.amarra[2]; this.yo.hacer(''); this.lejos = 7.4; this.alzaCam = 0.42; this.giroCam = Math.PI; this.boyas = []; this.sonido.son('timbre'); if (this.lugar === 'cerro' && this.p.vuelta !== this.p.dia) this.decir('Pasa por las ocho boyas y ganas 80'); }
	desembarcar() { const A = AGUAS[this.lugar as Fuera]; if (!A) return; this.navega = false; this.vel = [0, 0]; [this.yo.x, this.yo.z] = A.sube; this.yo.y = this.suelo(...A.sube); this.yo.meta = Math.PI; this.lejos = 5.4; this.alzaCam = 0.36; this.giroCam = 0; this.sonido.son('quita'); }
	private enElAgua(c: (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void) { const A = AGUAS[this.lugar as Fuera]; if (!A) return; c('bajar', 'Amarrar la lancha', A.amarra[0], 0.2, A.amarra[1], 2.6, () => this.desembarcar()); c('cruza', A.cruza.texto, A.cruza.x, 0.6, A.cruza.z, 3, () => this.ir(A.cruza.a)); }
	/** Boyas por las que ya pasé en esta vuelta. */
	private boyas: number[] = [];
	private mBoya: Malla | null = null; private mPase: Malla | null = null;
	private vuelta() {
		if (!this.navega || this.lugar !== 'cerro' || this.p.vuelta === this.p.dia) return;
		BOYAS.forEach(([x, z], k) => { if (this.boyas.includes(k) || Math.hypot(this.yo.x - x, this.yo.z - z) > 1.7) return; this.boyas.push(k); this.sonido.son(this.boyas.length === BOYAS.length ? 'logro' : 'moneda'); this.lluvia(x, 0.4, z, T.pEstrella, [0xffd35c, 0xffffff], 8); if (this.boyas.length === BOYAS.length) { this.p.vuelta = this.p.dia; this.pagar(80); this.querer('coral', PUNTOS.visita * 2); if (!this.fiesta) this.decir('¡Las ocho boyas! Ganaste 80'); } });
	}
	/** Lo que flota: la lancha amarrada, las boyas y la que lleva al otro muelle. */
	private flota(l: Figura[], b: Fuera) {
		const A = AGUAS[b]; if (!A) return; const t = this.t, n = tintas([]);
		if (this.p.garaje.lancha && !this.navega) { const g = this.p.garaje.lancha, [x, z, r] = A.amarra; this.mLancha ??= this.pintor.malla(entero('lancha')); l.push({ malla: this.mLancha, huesos: giroXYZ(x, NIVEL + 0.02 + Math.sin(t * 1.3) * 0.025, z, Math.sin(t * 0.9) * 0.02, r, Math.sin(t * 1.1) * 0.035), tintas: tintas([undefined, { a: g.a, b: g.a, losa: -1, den: 32 }, { a: g.b, b: g.b, losa: -1, den: 32 }]) }); }
		if (!this.navega) return; this.mPase ??= this.moldear((m) => m.boyaGrande()); this.mBoya ??= this.moldear((m) => m.boya());
		l.push({ malla: this.mPase, huesos: giroXYZ(A.cruza.x, NIVEL + Math.sin(t) * 0.05, A.cruza.z, 0, t * 0.3, Math.sin(t * 0.8) * 0.05), tintas: n }); if (b === 'cerro' && this.p.vuelta !== this.p.dia) BOYAS.forEach(([x, z], k) => { if (!this.boyas.includes(k)) l.push({ malla: this.mBoya!, huesos: giroXYZ(x, NIVEL + Math.sin(t * 1.4 + k) * 0.05, z, 0, t * 0.6 + k, Math.sin(t + k) * 0.08), tintas: n }); });
	}
	private mLancha: Malla | null = null;

	// ── Mascotas ──
	/** El panel de mascotas: en el refugio también se adopta. */
	enRefugio = $state(false);
	abrirMascotas(refugio = false) { this.charla = null; this.enRefugio = refugio; this.panel = 'mascotas'; this.sonido.son('puerta'); }
	adoptar(e: Especie, nombre: string): Mascota | null {
		if (!this.completa) { this.verCompleta('Las mascotas vienen en el juego completo.'); return null; }
		const m = adoptar(this.p, e, nombre); if (!m) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return null; }
		this.premio++; this.sonido.son('logro'); this.querer('iris', PUNTOS.encargo); this.lluvia(this.yo.x, 1.4, this.yo.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 14); this.yo.hacer('corazon'); this.decir(`${m.nombre} ya es de tu familia`); this.guardar(); return m;
	}
	llevar(n: number) { this.p.conmigo = this.p.conmigo === n ? -1 : n; this.sonido.son('timbre'); this.guardarPronto(); }
	pintarMascota(m: Mascota, q: Partial<Pick<Mascota, 'a' | 'b' | 'd'>>) { Object.assign(m, q); this.sonido.son('pinta', Math.random() * 5); this.guardarPronto(); }
	llamarla(m: Mascota, n: string) { const q = nombreDeMascota(n); if (q) { m.nombre = q; this.guardarPronto(); } }
	/** Le pone un adorno, o se lo quita si ya lo tenía. Si falta comprarlo, lo compra. */
	adornar(m: Mascota, id: string) {
		const a = ADORNO.get(id)!; if (m.lleva[a.va]?.id === id) { delete m.lleva[a.va]; this.sonido.son('quita'); this.guardarPronto(); return; }
		if (!this.p.adornos.includes(id)) { if (!comprarAdorno(this.p, id)) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return; } this.premio++; }
		m.lleva[a.va] = { id, a: a.a, b: a.b }; this.sonido.son('viste'); this.manada.mias.get(m.n)?.hacer('feliz'); this.guardarPronto();
	}
	pintarAdorno(m: Mascota, v: Va, q: { a?: number; b?: number }) { const p = m.lleva[v]; if (p) { Object.assign(p, q); this.sonido.son('pinta', Math.random() * 5); this.guardarPronto(); } }
	mimar(n: number) {
		const m = this.p.mascotas.find((q) => q.n === n), b = this.manada.mias.get(n); if (!m || !b) return; this.pararse(); this.yo.meta = Math.atan2(b.x - this.yo.x, b.z - this.yo.z); b.meta = this.yo.meta + Math.PI; b.hacer('feliz'); this.yo.hacer('riega'); this.sonido.son('habla', 0.9); this.lluvia(b.x, b.y + 0.5, b.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 7);
		if (acariciar(m, this.p.dia)) { if (m.carino >= CARINO.trae && m.trajo !== this.p.dia) { m.trajo = this.p.dia; const v = hallazgo(m, this.p.dia); this.pagar(v); this.decir(`${m.nombre} te trajo ${v} monedas. No preguntes de dónde`); } else this.decir(m.carino < CARINO.trae ? `${m.nombre} te está tomando cariño` : `${m.nombre} está feliz`); this.guardarPronto(); }
	}
	/** Dónde va sentada la mascota cuando uno va en carrito o en lancha. */
	private asientoMascota = (monta: string, a: { x: number; y: number; z: number; giro: number }): [number, number, number] | null => { const q = PUESTO[monta as Vehiculo]; if (!q) return null; const c = Math.cos(a.giro), s = Math.sin(a.giro); return [a.x + q[0] * c + q[2] * s, a.y + q[1], a.z - q[0] * s + q[2] * c]; };

	private pararse() { if (this.sentado) { const { x, z } = this.sentado; this.sentado = null; this.yo.x = x; this.yo.z = z; } if (this.yo.gesto === 'sentado' || this.yo.gesto === 'acostado') this.yo.hacer(''); this.yo.y = this.suelo(this.yo.x, this.yo.z); }
	private sentarse(x: number, y: number, z: number, giro: number, acostado = false) { const s = { x: this.yo.x, z: this.yo.z }; this.ruta = []; this.sentado = s; this.yo.x = x; this.yo.y = y; this.yo.z = z; this.yo.meta = this.yo.giro = giro; this.yo.marcha = 0; this.yo.hacer(acostado ? 'acostado' : 'sentado'); this.sonido.son('pon'); }
	caminarA(x: number, z: number, luego: (() => void) | null = null) { this.pararse(); const r = camino(this.yo.x, this.yo.z, x, z, (a, b) => this.pisable(a, b, 0.2)); if (!r?.length) { if (luego) luego(); return; } this.ruta = r; this.alLlegar = luego; this.atasco = 0; if (!luego) { const [a, b] = r[r.length - 1]; this.destino = { x: a, z: b, n: 0.6 }; } }
	private destino: { x: number; z: number; n: number } | null = null;

	// ── Con qué se puede hacer algo aquí ──
	private cosas(): Cerca[] {
		const l = this.cosasDe(); if (!this.trabajo && !this.navega) for (const b of this.manada.mias.values()) if (this.manada.aqui.includes(b)) l.push({ id: `a:${b.m.n}`, texto: `Acariciar a ${b.m.nombre}`, x: b.x, y: b.y + 0.25, z: b.z, r: 1.1, hace: () => this.mimar(b.m.n), callado: b.m.mimo === this.p.dia });
		return l;
	}
	private cosasDe(): Cerca[] {
		const l: Cerca[] = [], c = (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => l.push({ id, texto, x, y, z, r, hace });
		for (const v of VECINOS) { const q = this.vecinos.get(v.id)!, a = q.a; if (q.lugar === this.lugar) c(`v:${v.id}`, `Hablar con ${v.nombre}`, a.x, 0.75, a.z, esFuera(q.lugar) || esHogar(q.lugar) ? 1.35 : 1.9, () => this.hablar(v.id)); }
		if (this.sala?.plaza) for (const [id, v] of this.visitas) if (v.lugar === this.lugar) c(`n:${id}`, `Saludar a ${v.nombre}`, v.actor.x, 0.75, v.actor.z, 1.2, () => { this.persona = { id, nombre: v.nombre }; this.yo.meta = Math.atan2(v.actor.x - this.yo.x, v.actor.z - this.yo.z); this.panel = 'persona'; this.sonido.son('toque'); });
		else if (this.enGrupo && !this.sentado) for (const [id, v] of this.visitas) if (v.lugar === this.lugar) c(`n:${id}`, `Saludar a ${v.nombre}`, v.actor.x, 0.75, v.actor.z, 1.05, () => this.amigo(id));
		if (this.lugar === 'casa' && this.juntos.aqui && this.juntos.aqui.quedan > 0) { const [x, z] = this.dePinata; c('pinata', 'Pegarle a la piñata', x, 1.5, z, 1.7, () => { const y = this.yo; y.meta = Math.atan2(x - y.x, z - y.z); if (y.gesto !== 'feliz') y.hacer('feliz'); this.juntos.pegar(); this.lluvia(x, 1.7, z, T.pBrillo, [0xff7fa4, 0xffd98a, 0x35c3b8], 5); }); }
		const F = this.calle;
		if (F) {
			if (this.navega) { this.enElAgua(c); return l; }
			const casas = () => { this.panel = 'casas'; this.sonido.son('toque'); };
			F.solares.forEach((s, k) => { const [x, z] = s.puerta, y = s.y + 0.95; if (this.lugar === 'centro' && !this.ajena) c('p:edificio', 'Entrar al edificio', x, y, z - 0.45, 1.3, () => this.abrirEdificio()); else if (s.tipos.includes(this.hogar.tipo)) c('p:casa', this.ajena ? 'Entrar a su casa' : 'Entrar a mi casa', x, y, z - 0.45, 1.3, () => this.ir('casa')); else if (!this.ajena) { const t = s.tipos[0]; if (tieneCasa(this.p, t)) c(`p:casas${k}`, 'Ver esta casa', x, y, z - 0.45, 1.3, casas); else c(`p:casas${k}`, 'Entrar a verla', x, y, z - 0.45, 1.3, () => this.verMuestra(t)); } });
			for (const p of F.puertas) c(`p:${p.a}`, p.texto, p.x, F.suelo(p.x, p.z) + 0.95, p.z - 0.45, 1.3, () => this.ir(p.a));
			for (const p of this.pasosDe(this.lugar as Fuera)) c(`p:${p.a}`, p.texto, p.x, 1.1, p.z, p.r, () => this.ir(p.a));
			const A = AGUAS[this.lugar as Fuera]; if (A && this.p.garaje.lancha) c('lancha', 'Subirme a la lancha', A.sube[0], 0.5, A.sube[1], 1.1, () => this.embarcar());
			if (!this.ajena) c('casas', 'Ver casas', F.letrero[0], 0.9, F.letrero[1], 0.85, casas);
			if (this.lugar === 'calle') { c('buzon', 'Jugar con más gente', 3.35, 0.8, 1.45, 0.8, () => { this.panel = 'amigos'; }); }
			else if (this.lugar === 'cerro') this.enElCerro(c);
			else if (this.lugar === 'pueblito') this.enElPueblito(c);
			else if (this.lugar === 'playa') this.playa?.cosas(c, '');
			else if (this.lugar === 'granja') this.finca?.cosas(c);
			else { c('taller', 'Ver vehículos', 13.4, 0.6, 1.9, 1.3, () => this.abrirGaraje(true)); }
			F.bancas.forEach(([x, z, g], i) => !this.sentadoAhi(x, z + Math.cos(g) * 0.05) && c(`b:${i}`, 'Sentarme', x, F.suelo(x, z) + 0.4, z, 0.95, () => this.sentarse(x, F.suelo(x, z) + 0.33 + (this.lugar === 'cerro' && z < -2 ? 0.06 : 0), z + Math.cos(g) * 0.05, g)));
			const fi = this.fiestaAqui; if (fi && this.yo.gesto !== 'baila') { const b = BAILE[this.lugar as Fuera]!; c('baile', 'Bailar', b.x, 0.8, b.z, 1.9, () => { this.p.monta = ''; this.pararse(); this.yo.hacer('baila'); this.sonido.son('logro'); }); }
			if (this.puedePedir) { const [x, z] = this.lugar === 'pueblito' ? [0, 14.6] : this.lugar === 'calle' ? [-9.1, 18.4] : this.lugar === 'cerro' ? [4.7, -2.4] : this.lugar === 'playa' ? [-3.6, 1.4] : this.lugar === 'granja' ? [6.75, 3.1] : [3.2, 14.8]; c('deseo', 'Pedir un deseo', x, F.suelo(x, z) + 0.9, z, this.lugar === 'cerro' ? 1.9 : 1.5, () => this.pedirDeseo()); }
			if (this.encargo?.pide.t === 'riega' && this.lugar === 'calle') MATAS.forEach(([x, z], i) => { if (!this.p.encargo!.regadas.includes(i)) c(`r:${i}`, 'Regar', x, 0.5, z, 1.1, () => this.regar(i)); });
			return l;
		}
		if (this.piso !== 1) c('salir', 'Salir', this.sitio.puerta, 0.9, this.sitio.z1, 0.85, () => this.salir());
		const es = this.escalera; if (es) { const [x, z] = enEscalera(es, this.piso ? 1.02 : -0.02); c('escalera', this.piso ? 'Bajar' : 'Subir', x, 0.7, z, 0.95, () => this.subir()); }
		if (esInterior(this.lugar)) { this.enInterior(this.lugar, c); return l; }
		if (this.lugar === 'ropa') { c('ropa', 'Probarme ropa', 4.1, 0.9, -0.6, 1.5, () => this.vestir('tienda')); for (const [i, q] of MANIQUIES.entries()) c(`m:${i}`, 'Probarme ropa', q.x, 0.8, q.z, 1.0, () => this.vestir('tienda')); return l; }
		if (this.lugar === 'muebleria') { for (const o of TIENDAS.muebleria.objetos) if (!MUEBLE.get(o.id)!.fijo) c(`t:${o.n}`, `Ver ${MUEBLE.get(o.id)!.nombre}`, o.x, alturaDe(o, TIENDAS.muebleria) + MUEBLE.get(o.id)!.h / 2, o.z, 0.35 + Math.max(MUEBLE.get(o.id)!.w, MUEBLE.get(o.id)!.d) / 2, () => { this.enTienda = o.id; this.panel = 'muebleria'; }); return l; }
		for (const o of this.planta.objetos) {
			const m = MUEBLE.get(o.id)!, y = alturaDe(o, this.hogar), r = 0.45 + Math.max(m.w, m.d) / 2, g = (o.g * Math.PI) / 4, giro = (x: number, z: number): [number, number] => [o.x + x * Math.cos(g) + z * Math.sin(g), o.z - x * Math.sin(g) + z * Math.cos(g)];
			// Lo grande se usa desde cualquier orilla: cuenta su punto más cercano, no el centro. Si no, una cama ancha pierde contra lo que tenga al lado.
			const dx = this.yo.x - o.x, dz = this.yo.z - o.z, [px, pz] = m.va === 'pared' ? [o.x, o.z] : giro(topar(dx * Math.cos(g) - dz * Math.sin(g), -m.w / 2, m.w / 2), topar(dx * Math.sin(g) + dz * Math.cos(g), -m.d / 2, m.d / 2));
			if (m.usa === 'ropero' || m.usa === 'espejo') c(`o:${o.n}`, 'Vestirme', o.x, m.h * 0.6, o.z, r, () => this.vestir('vestir'));
			else if (m.asientos) m.asientos.forEach(([ax, az, ay, ag], i) => { const [x, z] = giro(ax, az); if (!this.sentadoAhi(x, z)) c(`o:${o.n}:${i}`, 'Sentarme', x, ay + 0.2, z, 0.75, () => this.sentarse(x, ay - 0.0, z, g + ag)); });
			else if (m.cama && !this.deVisitaFuera) { const [x, z] = giro(0, m.almohada ?? -0.53); c(`o:${o.n}`, 'Dormir hasta mañana', px, 0.5, pz, 0.8, () => { this.sentarse(x, m.cama!, z, g, true); setTimeout(() => { this.negro = true; setTimeout(() => { if (this.p.hora > 7.2) this.p.dia++; this.p.hora = 7.2; this.negro = false; for (const q of this.vecinos.values()) { q.p = this.puesto(q); this.asentar(q); } this.amanece(); }, 700); }, 900); }); }
			else if (m.usa === 'musica') c(`o:${o.n}`, o.on ? 'Apagar' : 'Poner música', o.x, y + m.h * 0.6, o.z, r + 0.15, () => { if (!this.puedoDecorar) return; const on = !o.on; this.cambiar({ t: 'pon', o: { ...$state.snapshot(o), on } }, false); this.sonido.son('toque'); if (on) this.panel = 'musica'; });
			else if (m.luz || m.usa) c(`o:${o.n}`, o.on ? 'Apagar' : 'Encender', o.x, y + m.h * 0.6, o.z, r + 0.15, () => { if (this.puedoDecorar) { this.cambiar({ t: 'pon', o: { ...$state.snapshot(o), on: !o.on } }, false); this.sonido.son('toque'); } });
		}
		return l;
	}
	private asientosDe(casa: Casa, c: (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void) {
		for (const o of casa.objetos) MUEBLE.get(o.id)!.asientos?.forEach(([ax, az, ay, ag], i) => { const g = (o.g * Math.PI) / 4, x = o.x + ax * Math.cos(g) + az * Math.sin(g), z = o.z - ax * Math.sin(g) + az * Math.cos(g); if (!this.sentadoAhi(x, z)) c(`o:${o.n}:${i}`, 'Sentarme', x, ay + 0.2, z, 0.75, () => this.sentarse(x, ay, z, g + ag)); });
	}
	private enInterior(l: Interior, c: (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void) {
		const a = this.mundo!.adentroDe(l), m = muestraDe(l); this.asientosDe(a.casa, c); if (m) { const s = a.sitio; c('compra', 'Ver el precio', s.puerta + 1.5, 0.9, s.z1 - 0.7, 1, () => { this.panel = 'casas'; this.sonido.son('toque'); }); return; }
		a.cosas.forEach((q, k) => { const o = a.casa.objetos.find((w) => w.id === q.en)!, t = MUEBLE.get(o.id)!, b = o.en === undefined ? t : MUEBLE.get(a.casa.objetos.find((w) => w.n === o.en)!.id)!; c(`q:${k}`, q.vale ? `${q.texto} (${q.vale})` : q.texto, o.x, (t.va === 'pared' ? o.y! : alturaDe(o, a.casa) + t.h * 0.6), o.z, 0.5 + Math.max(t.w, t.d, b.w, b.d) / 2, () => this.tocarCosa(q, o)); });
	}
	enTienda: string = $state('');
	/** Qué clase de mueble enseñar al abrir la mueblería desde afuera. */
	deClase: Clase | '' = $state('');
	verMuebles(c: Clase) { this.enTienda = ''; this.deClase = c; this.charla = null; this.panel = 'muebleria'; this.sonido.son('puerta'); }
	// ── Vehículos ──
	enTaller = $state(false);
	abrirGaraje(taller = false) { this.charla = null; this.enTaller = taller; this.panel = 'garaje'; this.sonido.son('puerta'); }
	subirse(v: Vehiculo | '') { this.p.monta = v; this.vel = [0, 0]; if (this.yo.gesto && !MONTADO.has(this.yo.gesto)) this.pararse(); if (v && !MONTADO.has(this.yo.gesto)) this.yo.hacer(''); this.sonido.son(v ? 'timbre' : 'quita'); this.guardarPronto(); }
	comprarRueda(v: Vehiculo) { if (!this.completa) { this.verCompleta('Los vehículos vienen en el juego completo.'); return; } const barca = v === 'lancha'; if (!comprarVehiculo(this.p, v)) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return; } this.premio++; this.sonido.son('logro'); this.yo.hacer(''); if (barca) this.p.monta = ''; this.querer(barca ? 'coral' : 'gael', PUNTOS.encargo); this.decir(barca ? '¡Lancha! Está amarrada en el muelle' : `¡${VEHICULO.get(v)!.nombre}! Ya puedes salir a rodar`); this.guardar(); }
	pintarRueda(v: Vehiculo, q: { a?: number; b?: number }) { const g = this.p.garaje[v]; if (!g) return; Object.assign(g, q); this.sonido.son('pinta', Math.random() * 5); this.guardarPronto(); }
	/** El botón de la rueda: con uno solo se sube y se baja; con varios se escoge. */
	rueda() { const l = (Object.keys(this.p.garaje) as Vehiculo[]).filter((v) => v !== 'lancha'); if (!l.length || !this.calle || this.navega) return; if (l.length === 1) this.subirse(this.p.monta ? '' : l[0]); else this.abrirGaraje(); }
	/** A qué velocidad voy, en metros por segundo, por eje. */
	private vel: [number, number] = [0, 0];
	usar() { if (this.sentado) { this.pararse(); return; } const c = this.cercaDe; if (c) c.hace(); }
	private cercaDe: Cerca | null = null;

	// ── Vecinos y encargos ──
	hablar(id: string, sinCuento = false) {
		const v = VECINO.get(id)!, vq = this.vecinos.get(id)!, a = vq.a, e = this.encargo, di = (dice: string, botones: Charla['botones']) => { const texto = dice || 'Se me fue la idea. Dame un momentito y me preguntas otra vez.'; this.charla = { quien: id, nombre: v.nombre, texto, botones }; this.panel = 'charla'; a.habla = Math.min(2.6, texto.length * 0.035); for (let k = 0; k < 6; k++) setTimeout(() => this.sonido.son('habla', (id.charCodeAt(0) % 5) / 5), k * 85); };
		this.ruta = []; a.meta = Math.atan2(this.yo.x - a.x, this.yo.z - a.z); this.yo.meta = a.meta + Math.PI; if (a.gesto !== 'sentado') a.hacer('saluda'); vq.espera = 2;
		if (this.p.saludo[id] !== this.p.dia) { this.p.saludo[id] = this.p.dia; this.querer(id, PUNTOS.visita); }
		const cerrar = { t: 'Chao', hace: () => this.cerrar() };
		// En la demo, los vecinos de otros barrios saludan pero no dan encargos.
		if (!this.completa && !DEMO.vecinos.includes(id)) { di(v.saludos[Math.floor(Math.random() * v.saludos.length)], [{ t: 'Conocer su historia', principal: true, hace: () => this.verCompleta(`${v.nombre} y su historia vienen en el juego completo.`) }, cerrar]); return; }
		if (esHogar(vq.lugar) && !e) { this.deVisita(id, di, cerrar); return; }
		const pasa = id === 'fito' ? [{ t: 'La pasarela de hoy', hace: () => this.abrirPasarela() }] : id === 'gael' ? [{ t: 'Ver vehículos', hace: () => this.abrirGaraje(true) }] : id === 'coral' ? [{ t: 'Ver la lancha', hace: () => this.abrirGaraje(true) }] : id === 'simon' ? [{ t: 'Ver casas del cerro', hace: () => { this.charla = null; this.panel = 'casas'; } }] : [], tienda = id === 'iris' ? { t: 'Adoptar una mascota', principal: true, hace: () => this.abrirMascotas(true) } : id === 'ofelia' ? { t: 'Ver matas', principal: true, hace: () => this.verMuebles('plantas') } : v.lugar === 'muebleria' ? { t: 'Ver muebles', principal: true, hace: () => { this.enTienda = ''; this.charla = null; this.panel = 'muebleria' as Panel; } } : v.lugar === 'ropa' ? { t: 'Probarme ropa', principal: true, hace: () => { this.charla = null; this.vestir('tienda'); } } : null;
		const of = OFICIOS.find((o) => o.de === id), ganga = id === 'tono' && hayMercado(this.hoy) && this.p.ganga !== this.p.dia ? [{ t: 'La ganga de hoy', hace: () => this.verGanga() }] : [], ven = this.puedeVenir(id) ? [{ t: 'Ven a mi casa', hace: () => this.traer(id) }] : [], curro: Charla['botones'] = [...ganga, ...pasa, ...(of && LISTOS.includes(of.id) ? [{ t: this.daTrabajo(of.id) ? `Trabajar: ${of.nombre.toLowerCase()}` : `${of.nombre}: en el completo`, hace: () => this.ofrecer(of.id) }] : []), ...ven], sigue: Charla['botones'] = !this.completa && !this.cuento(id) && this.p.historias.includes(`h-${id}-1`) ? [{ t: 'Que me cuente más', hace: () => this.verCompleta(`La historia de ${v.nombre} sigue en el juego completo.`) }] : [];
		if (e?.pide.t === 'lleva' && e.pide.a === id) { this.cumplir(e, a); di(e.gracias, [cerrar]); return; }
		if (e?.de === id) {
			const [n, de] = this.avance!;
			if (n >= de) { this.cumplir(e, a); di(e.gracias, [cerrar]); } else di(`${e.dice}${de > 1 ? ` Vas ${n} de ${de}.` : ''}`, [...(tienda ? [tienda] : []), ...curro, { t: CAPITULO.has(e.id) ? 'Dejarlo para después' : 'Mejor otro encargo', hace: () => { if (CAPITULO.has(e.id)) { this.p.encargo = null; this.guardarPronto(); this.cerrar(); return; } this.p.hechos.push(e.id); this.p.encargo = null; this.guardarPronto(); this.hablar(id); } }, cerrar]);
			if (this.p.guia === 3) this.guia(4);
			return;
		}
		const dichos = v.saludos.filter((s) => !/\b(sol|sun)\b/.test(s) || (!this.moja && enHora(this.hora, [7, 18]))), saludo = dichos[Math.floor(Math.random() * dichos.length)];
		if (e) { di(`${saludo} Veo que ya tienes un encargo de ${VECINO.get(e.de)!.nombre}.`, [...(tienda ? [tienda] : []), ...curro.map((c) => ({ ...c, principal: !tienda })), cerrar]); return; }
		const cap = this.cuento(id); if (cap && !sinCuento) { this.contar(cap, 0, di); return; }
		const s = siguiente(id, this.p.hechos, this.completa ? undefined : encargosEnDemo(id));
		di(`${saludo} ${s.dice}`, [{ t: `Lo hago por ${s.paga}`, principal: !tienda, hace: () => { this.p.encargo = { id: s.id, regadas: [] }; this.sonido.son('logro'); this.guardarPronto(); this.cerrar(); if (this.p.guia === 3) this.guia(4); } }, ...curro, ...(tienda ? [tienda] : []), ...sigue, cerrar]);
	}
	/** Un capítulo: se conversa página por página y al final viene lo que hay que hacer. */
	private contar(c: Capitulo, k: number, di: (t: string, b: Charla['botones']) => void) {
		const luego = { t: 'Ahora no', hace: () => this.hablar(c.de, true) };
		if (k < c.antes.length) { const [t, r] = c.antes[k]; di(t, [{ t: r, principal: true, hace: () => this.contar(c, k + 1, di) }, ...(k ? [] : [luego])]); if (this.charla) this.charla.cap = { n: c.cap, titulo: c.titulo }; return; }
		di(c.dice, [{ t: 'Cuenta conmigo', principal: true, hace: () => { this.p.encargo = { id: c.id, regadas: [] }; this.sonido.son('logro'); this.guardarPronto(); this.cerrar(); if (this.p.guia === 3) this.guia(4); } }, luego]); if (this.charla) this.charla.cap = { n: c.cap, titulo: c.titulo };
	}
	// ── Visitas a tu casa ──
	/** Quién está invitado hoy, hasta qué hora, y en qué rincón anda. */
	invitado: { id: string; hasta: number; rincon: number; cambia: number; sitio: Rincon | null } | null = $state.raw(null);
	/** El día del barrio: el mío, o el de quien me invitó. */
	diaAjeno = 0; private horaAjena = $state(12);
	/** Se vive el día de otra parte: la casa de un amigo o la plaza. */
	get deVisitaFuera() { return this.enGrupo ? this.sala!.estado === 'lista' && this.pueblo.reloj !== '' : !!this.ajena || (!!this.sala?.plaza && this.sala.estado === 'lista'); }
	get hoy() { return this.deVisitaFuera ? this.diaAjeno : this.p.dia; }
	get hora() { return this.deVisitaFuera ? this.horaAjena : this.p.hora; }
	private get ahora() { return this.p.dia * 24 + this.p.hora; }
	puedeVenir(id: string) { return !this.ajena && !this.invitado && corazones(this.p.amistad[id] ?? 0) >= 1 && !fiestaDe(this.hoy); }
	traer(id: string) { this.invitado = { id, hasta: this.ahora + 4.5, rincon: 0, cambia: 0, sitio: null }; this.cerrar(); this.sonido.son('logro'); this.decir(`${VECINO.get(id)!.nombre} va para tu casa`); }
	/** Un asiento libre, o un rincón donde quepa parado. */
	private rinconDe(): Rincon | null {
		const c = this.p.casa, alto = c.arriba && Math.random() < 0.4 ? 1 : 0, P = plantaDe(c, alto), S = sitioDe(P), l: Rincon[] = []; for (const o of P.objetos) { const m = MUEBLE.get(o.id)!; if (!m.asientos || o.en !== undefined) continue; const g = (o.g * Math.PI) / 4; for (const [ax, az, ay, ag] of m.asientos) { const x = o.x + ax * Math.cos(g) + az * Math.sin(g), z = o.z - ax * Math.sin(g) + az * Math.cos(g); if (![this.yo, ...[...this.visitas.values()].map((v) => v.actor)].some((q) => Math.hypot(x - q.x, z - q.z) < 0.5)) l.push([x, z, g + ag, ay, true, alto]); } }
		if (l.length && Math.random() < 0.6) return l[Math.floor(Math.random() * l.length)]; const q = estorbosDe(P, S), e = c.arriba && escaleraDe(c); for (let k = 0; k < 40; k++) { const x = S.x0 + 0.5 + Math.random() * (S.x1 - S.x0 - 1), z = S.z0 + 0.5 + Math.random() * (S.z1 - S.z0 - 1); if (libreEn(q, S, x, z, 0.28) && !(e && subido(e, x, z) !== null)) return [x, z, Math.random() * 6, 0, false, alto]; } return l[0] ?? null;
	}
	private deVisita(id: string, di: (t: string, b: Charla['botones']) => void, cerrar: Charla['botones'][number]) {
		const g = GUSTO[id], n = this.p.casa.objetos.filter((o) => MUEBLE.get(o.id)!.clase === g.clase).length, primera = this.p.visitas[id] !== this.p.dia; if (primera) { this.p.visitas[id] = this.p.dia; this.querer(id, PUNTOS.visita * 3); this.lluvia(this.yo.x, 1.4, this.yo.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 6); }
		di(n >= 3 ? g.mucho : g.poco, [{ t: 'Quédate un rato más', principal: true, hace: () => { if (this.invitado) this.invitado = { ...this.invitado, hasta: this.ahora + 4.5 }; this.cerrar(); } }, { t: 'Gracias por venir', hace: () => { this.invitado = null; this.cerrar(); } }, cerrar]);
	}
	// ── Mercado, fiestas y deseos ──
	/** Lo que Toño trae hoy a mitad de precio: algo que ya se pueda comprar. */
	get ganga() { const l = VENTA.filter((m) => m.precio >= 60 && abierto(this.p, m)); return l[Math.floor(suerte(this.p.dia, 5) * l.length)]; }
	verGanga() { const m = this.ganga, n = Math.ceil(m.precio / 10) * 5; this.charla = { quien: 'tono', nombre: 'Toño', texto: `¡Solo hoy! ${m.nombre} a ${n}. En la mueblería vale ${m.precio}. No preguntes de dónde lo saqué: de la mueblería.`, botones: [{ t: `Me lo llevo por ${n}`, principal: true, hace: () => this.comprarGanga(m.id, n) }, { t: 'Hoy no', hace: () => this.cerrar() }] }; }
	private comprarGanga(id: string, n: number) { if (this.p.dinero < n || this.p.ganga === this.p.dia) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return; } this.p.dinero -= n; this.p.ganga = this.p.dia; this.premio++; const m = MUEBLE.get(id)!; this.p.casa.almacen.unshift(nuevoObjeto(this.p.casa, id)); this.version++; const c = apuntar(this.p, m); this.sonido.son('logro'); this.decir(c ? `¡Completaste la ${c.nombre.toLowerCase()}!` : 'Ya está con tus cosas guardadas'); this.cerrar(); this.guardar(); }
	/** La fiesta de hoy, si es en este barrio y ya empezó. */
	get fiestaAqui() { const f = fiestaDe(this.hoy); return f && this.calle && this.lugar === barrioDeFiesta(f.id) && enHora(this.hora, HORAS_FIESTA) ? f : null; }
	private baile = 0;
	private bailar(dt: number) {
		const f = this.fiestaAqui, b = f ? BAILE[this.lugar as Fuera] : null; if (!f || !b || this.yo.gesto !== 'baila' || Math.hypot(this.yo.x - b.x, this.yo.z - b.z) > 4) { this.baile = 0; return; }
		this.baile += dt; const q = this.p.fiestas[f.id]; if (this.baile < 5 || q?.dia === this.hoy) return; this.p.fiestas[f.id] = { veces: (q?.veces ?? 0) + 1, dia: this.hoy }; for (const v of VECINOS) this.querer(v.id, PUNTOS.visita); this.pagar(60); this.lluvia(this.yo.x, 1.5, this.yo.z, T.pEstrella, f.colores, 26); this.sonido.son('logro');
		if (!q) { this.p.casa.almacen.unshift(nuevoObjeto(this.p.casa, f.regalo)); this.version++; this.fiesta = { titulo: f.nombre, texto: 'Bailaste con todo el barrio. Esto es para tu casa, y ya está guardado.', ids: [f.regalo] }; } else this.decir('¡Otra vez en la fiesta! Ganaste 60'); this.guardar();
	}
	/** Segundos que la cámara se queda mirando al cielo después de pedir un deseo. */
	private alCielo = 0;
	/** Lo que le queda a la mirada por el telescopio. */
	private anteojo = 0;
	get puedePedir() { return !!this.calle && hayEstrellas(this.hoy, this.hora) && this.p.deseos.noche !== nocheDe(this.hoy, this.hora); }
	pedirDeseo() {
		if (!this.puedePedir) return; const n = nocheDe(this.hoy, this.hora), q = suerte(n, 9); this.p.deseos = { n: this.p.deseos.n + 1, noche: n }; this.alCielo = 4.5; this.yo.hacer('corazon'); this.lluvia(this.yo.x, 1.7, this.yo.z, T.pEstrella, [0xffffff, 0xffd98a, 0xbfe6ff], 22); this.sonido.son('logro');
		if (q < 0.45) { this.pagar(50 + Math.floor(suerte(n, 11) * 7) * 10); this.decir('Pediste un deseo y cayeron monedas'); } else { const v = VECINOS[Math.floor(suerte(n, 13) * VECINOS.length)]; this.querer(v.id, PUNTOS.encargo); if (!this.fiesta) this.decir(`Pediste un deseo y ${v.nombre} pensó en ti`); } this.guardar();
	}
	/** Dónde está cada quien ahora, para el diario. */
	donde(id: string): { lugar: string; hace: string } { const q = this.vecinos.get(id)!; return { lugar: q.p.lugar, hace: q.p.hace }; }
	/** Al empezar un día: qué día es y qué trae. */
	// ── El regalo de cada día ──
	/** El día de verdad. Se mira cada tanto, por si pasa la medianoche jugando. */
	private diaReal = $state(diaDeHoy()); private miraDia = 0; private yaMostro = '';
	regaloHoy = $derived.by(() => hayRegalo(this.p, this.diaReal));
	/** Qué salió, para decirlo en la misma ventana. */
	regaloDicho = $state('');
	verRegalos() { this.diaReal = this.yaMostro = diaDeHoy(); this.regaloDicho = ''; prepararRegalos(this.p, this.completa); this.guardarPronto(); this.panel = 'regalos'; }
	abrirRegalo() {
		const q = abrirRegalo(this.p, this.diaReal, this.completa); if (!q) return; const n = nombreDeRegalo(q.r);
		if (q.r.t === 'monedas') this.regaloDicho = `Te llevas ${n}.`; else if (q.r.t === 'mueble') this.regaloDicho = `${n}: ya está guardado en tu casa. Toca Decorar para ponerlo.`; else this.regaloDicho = q.cambio ? `${n}: ya lo tenías, así que te llevas ${q.cambio} monedas.` : `${n}: ya está en tu ropero.`;
		if (q.ultimo) { this.regaloDicho = ''; this.fiesta = { titulo: '¡Calendario completo!', texto: 'Abriste los 30 regalos, y este ya está guardado en tu casa. Mañana empieza otro con premios nuevos, y ya puedes ver cuáles son.', ids: q.r.t === 'mueble' ? [q.r.id] : [] }; }
		this.version++; this.premio++; this.sonido.son('logro'); this.yo.hacer('feliz'); this.guardar();
	}
	/** Una vez al día, al llegar a casa, el calendario se abre solo. A quien recién empieza lo espera hasta terminar la guía. */
	private ofreceRegalo() {
		if (this.t < this.miraDia) return; this.miraDia = this.t + 2; const d = diaDeHoy(); if (d !== this.diaReal) this.diaReal = d;
		if (this.regaloHoy && this.yaMostro !== d && this.pantalla === 'jugando' && this.panel === '' && this.enCasa && this.p.guia >= 4 && !this.sala && !this.fiesta && !this.charla && !this.dos && !this.vende && !this.trabajo && this.cambioLugar <= 0) this.verRegalos();
	}
	private amanece() { const d = this.p.dia, f = fiestaDe(d); this.decir(f ? `¡Hoy es ${f.nombre}!` : `${semana(d)}. ${hayMercado(d) ? 'Hoy hay mercado con Toño' : climaDe(d) === 'lluvia' ? 'Hoy va a llover un rato' : climaDe(d) === 'estrellas' ? 'Esta noche caen estrellas' : 'Buenos días, Villamona'}`); this.guardarPronto(); }
	private cumplir(e: Encargo, a: Actor) {
		const c = CAPITULO.get(e.id); if (c) { this.p.historias.push(c.id); if (c.cap === 5) { const r = RECUERDO[c.de]; this.p.casa.almacen.unshift(nuevoObjeto(this.p.casa, r)); this.version++; setTimeout(() => { this.fiesta = { titulo: 'Fin de la historia', texto: `${VECINO.get(c.de)!.nombre} te dejó un recuerdo. Está con tus cosas guardadas.`, ids: [r] }; }, 2600); } } else this.p.hechos.push(e.id);
		this.p.encargo = null; this.pagar(e.paga); this.querer(e.de, PUNTOS.encargo); a.hacer('feliz'); this.yo.hacer('feliz'); this.lluvia(a.x, 1.2, a.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 10); this.decir(c ? `Capítulo terminado: ganaste ${e.paga}` : `Encargo cumplido: ganaste ${e.paga}`);
	}
	/** Suma amistad y, si sale un corazón nuevo, lo celebra con lo que abre. */
	private querer(id: string, n: number) {
		const k = acercarse(this.p, id, n); this.guardarPronto(); if (!k) return;
		const c = COLECCIONES.find((q) => q.de === id)!, ids = MUEBLES.filter((m) => m.col === c.id && m.pide === k).map((m) => m.id);
		this.fiesta = { titulo: `${VECINO.get(id)!.nombre} te quiere más`, texto: `Se abrió algo nuevo de la ${c.nombre.toLowerCase()}. Está en la mueblería.`, ids };
	}
	private regar(i: number) { const [x, z] = MATAS[i]; this.yo.meta = Math.atan2(x - this.yo.x, z - this.yo.z); this.yo.hacer('riega'); this.sonido.son('agua'); for (let k = 0; k < 14; k++) this.chispa(x + (Math.random() - 0.5) * 0.4, 1 + Math.random() * 0.3, z + (Math.random() - 0.5) * 0.4, 0, -1.2, 0, T.pBrillo, 0x8fdcf0, 0.6, 0.07); this.p.encargo!.regadas.push(i); this.guardarPronto(); const [n, de] = this.avance!; this.decir(n >= de ? '¡Listas! Vuelve con Nube' : `Van ${n} de ${de}`); }
	cerrar() { if (this.vende) { this.vende = null; return; } if (this.panel === 'trabajo') { this.salirTurno(); return; } if (this.panel === 'vestir') { this.salirDeVestir(false); return; } if (this.panel === 'foto') { this.salirDeFoto(); return; } if (this.panel === 'pasarela') { this.dejarPasarela(); return; } if (this.panel === 'decorar') { this.salirDeDecorar(); return; } this.panel = ''; this.charla = null; this.persona = null; }

	// ── Trabajos ──
	ofrecer(id: Oficio) { if (!this.daTrabajo(id)) { this.verCompleta(`${OFICIO.get(id)!.nombre}: ese trabajo viene en el juego completo.`); return; } void this.traerOficios(); const m = this.p.trabajos[id]; this.charla = null; this.turno = { oficio: id, fase: 'antes', nivel: this.completa ? nivelDe(m.estrellas) : Math.min(DEMO.nivel, nivelDe(m.estrellas)), estreno: m.dia !== this.p.dia, paga: 0, estrellas: 0, record: false, subio: false, cuenta: [], sale: false, lleva: 0, entero: true }; this.panel = 'trabajo'; this.sonido.son('puerta'); }
	private vista = { giro: 0, alza: 0, lejos: 0 };
	empezarTurno() {
		const t = this.turno; if (!t || t.fase === 'juego' || !this.oficios) return;
		if (t.fase === 'fin') { this.juntos.soltar(); this.ofrecer(t.oficio); }
		this.trabajo?.irse(); this.pararse(); this.ruta = []; this.teclas.clear(); this.fuerza = [0, 0]; this.yo.hacer('');
		if (!this.trabajo) this.vista = { giro: this.giroCam, alza: this.alzaCam, lejos: this.lejos };
		const donde = LUGAR_DE[t.oficio]; if (donde && this.lugar !== donde) { const q = this.turno; this.turno = null; this.cambioLugar = 0; this.ir(donde, true); this.turno = q; this.panel = 'trabajo'; }
		this.trabajo = this.oficios.contratar(this, t.oficio, this.turno!.nivel); this.turno!.fase = 'juego'; this.saltar = true; this.sonido.son('logro');
	}
	/** Las ventanas (mapa, tienda, decorar…), cuando ya llegaron. */
	ventanas: typeof import('../interfaz/paneles') | null = $state.raw(null);
	private traeV: Promise<void> | null = null;
	traerVentanas(): Promise<void> { return (this.traeV ??= import('../interfaz/paneles').then((m) => { this.ventanas = m; this.sonido.discos = m.discos; }, () => { this.traeV = null; this.sonido.discos ??= false; if (this.panel || this.vende) { this.panel = ''; this.vende = null; this.decir('No llegó esa ventana. Revisa tu conexión'); } })); }
	/** Los trabajos, cuando ya llegaron. */
	oficios: typeof import('./oficios/todos') | null = $state.raw(null);
	private trae: Promise<void> | null = null;
	traerOficios(): Promise<void> { return (this.trae ??= import('./oficios/todos').then((m) => { this.oficios = m; }, () => { this.trae = null; if (this.panel === 'trabajo') { this.dejarTurno(); this.decir('No llegó el trabajo. Revisa tu conexión'); } })); }
	/** La cámara cae en su sitio de una vez, sin viajar. */
	private saltar = false;
	private cobrar(entero = true) {
		const t = this.turno!, w = this.trabajo!; Object.assign(t, cobrarTurno(this.p, t.oficio, w.puntaje, t.nivel, t.estreno, entero), { cuenta: w.cuenta, fase: 'fin', sale: false, entero }); if (!this.completa && t.nivel >= DEMO.nivel) t.subio = false;
		const eg = this.encargo; if (eg?.pide.t === 'gana' && eg.pide.o === t.oficio && t.estrellas >= eg.pide.n && !this.p.encargo!.regadas.length) { this.p.encargo!.regadas.push(1); t.cuenta.push(`Lo que pidió ${VECINO.get(eg.de)!.nombre} ya está: ve a contarle`); }
		if (t.paga) { this.premio++; this.sonido.son('moneda'); } if (t.estrellas) { this.sonido.son('logro'); this.querer(OFICIO.get(t.oficio)!.de, t.estrellas * PUNTOS.estrella); } this.juntos.acabe(t.paga, entero ? t.estrellas : 0); this.guardar();
	}
	/** La X y Escape: a mitad del turno primero preguntan, y el reloj espera. */
	salirTurno() { const t = this.turno; if (t?.fase !== 'juego') { this.dejarTurno(); return; } if (t.sale) { t.sale = false; return; } this.anotarTurno(); this.soltarTodo(); t.sale = true; this.sonido.son('toque'); }
	seguirTurno() { if (this.turno) this.turno.sale = false; }
	/** Se paga lo hecho y se enseña el mismo resumen de siempre; si no hay nada, se vuelve al barrio. */
	cobrarYSalir() { const t = this.turno; if (t?.fase !== 'juego') return; this.anotarTurno(); if (t.lleva) this.cobrar(false); else this.dejarTurno(); }
	private soltarTodo() { this.trabajo?.sube?.(0, 0); for (const c of this.teclas) this.trabajo?.tecla?.(c, false); this.teclas.clear(); }
	/** Lo ganado hasta ahora queda guardado: si se cierra la página, no se pierde. */
	private anotarTurno() { const t = this.turno!, q = Math.max(0, Math.min(1, this.trabajo!.puntaje)); this.juntos.voy(q); const lleva = pagaAlSalir(q, t.nivel, t.estreno); if (lleva === t.lleva) return; t.lleva = lleva; this.p.turno = lleva ? { o: t.oficio, q, nivel: t.nivel, estreno: t.estreno } : null; this.guardar(); }
	/** Al volver a entrar, se cobra el turno que quedó a medias. */
	private turnoPendiente() { const w = this.p.turno; if (!w) return; const r = cobrarTurno(this.p, w.o, w.q, w.nivel, w.estreno, false); this.guardar(); if (r.paga) { this.premio++; this.decir(`Se cortó tu turno de ${OFICIO.get(w.o)!.nombre.toLowerCase()}: aquí están tus ${r.paga} monedas`); } }
	/** Cierra el trabajo. Si iba por la mitad, lo hecho se paga igual. */
	dejarTurno() { if (this.trabajo && this.turno?.fase === 'juego') { this.anotarTurno(); const q = this.turno.lleva; this.cobrar(false); if (q) this.decir(`Te pagaron ${q} por lo que hiciste`); } if (!this.juntos.pareja?.mia) this.juntos.soltar(); this.trabajo?.irse(); const habia = !!this.trabajo; this.trabajo = null; this.turno = null; this.panel = ''; this.teclas.clear(); if (habia) { this.giroCam = this.vista.giro; this.alzaCam = this.vista.alza; this.lejos = this.vista.lejos; this.saltar = true; } }

	// ── Vestirse ──
	private giroModelo = 0;
	/** A dónde se vuelve al terminar de vestirse. */
	private vuelve: Panel = '';
	vestir(de: 'vestir' | 'tienda' | 'salon' = 'vestir', vuelve: Panel = '') { this.vuelve = vuelve; this.pararse(); this.ruta = []; this.vengoDe = de; this.prueba = $state.snapshot(this.p.aspecto) as Aspecto; this.panel = 'vestir'; this.giroModelo = 0.25; this.sonido.son('puerta'); }
	probar(a: Aspecto, alegre = true) { this.prueba = a; this.yo.vestir($state.snapshot(a) as Aspecto); this.sonido.son(this.vengoDe === 'salon' && this.panel === 'vestir' ? 'tijera' : 'viste'); if (alegre && this.yo.gesto !== 'modela') this.yo.hacer('modela'); }
	sorpresa() { this.probar(alAzar(Math.random, (id) => tieneRopa(this.p, id))); }
	/** Lo que lleva puesto y todavía no es suyo. */
	get porPagar(): string[] { return this.prueba ? llevaDe(this.prueba).filter((id) => !tieneRopa(this.p, id)) : []; }
	/** Compra una sola cosa de las que se está probando; lo demás sigue siendo prueba. */
	comprarUna(id: string): boolean {
		if (!this.prueba || !this.porPagar.includes(id)) return false; if (!this.vendeRopa(id)) { this.verCompleta(`${nombreDe(id)} viene en el juego completo.`); return false; } const n = precioDe(id); if (!comprarRopa(this.p, id)) { this.sonido.son('no'); this.decir(`Te faltan ${n - this.p.dinero} monedas`); return false; }
		// Lo comprado se queda puesto aunque después salga sin comprar el resto.
		this.p.aspecto = conLoSuyo($state.snapshot(this.p.aspecto) as Aspecto, $state.snapshot(this.prueba) as Aspecto, id); this.sonido.son('moneda'); this.premio++; this.guardarPronto(); return true;
	}
	/** Se quita algo que se estaba probando: vuelve lo que llevaba antes. */
	quitarPrueba(id: string) { if (this.prueba) this.probar(sinEso($state.snapshot(this.prueba) as Aspecto, $state.snapshot(this.p.aspecto) as Aspecto, id), false); }
	/** Se pone un conjunto entero para verlo; lo de abajo sigue siendo lo suyo si el conjunto no lo trae. */
	probarConjunto(q: Conjunto) { const u = $state.snapshot(this.p.aspecto) as Aspecto; this.probar(conConjunto(this.prueba ? { ...($state.snapshot(this.prueba) as Aspecto), puesto: u.puesto } : u, q)); }
	/** Compra de una vez lo que falta del conjunto, y se queda puesto. */
	comprarElConjunto(q: Conjunto): boolean {
		if (!faltaDe(this.p, q).every((id) => this.vendeRopa(id))) { this.verCompleta(`El conjunto ${q.nombre} viene en el juego completo.`); return false; }
		const n = cuestaDe(this.p, q); if (!comprarConjunto(this.p, q)) { if (n) { this.sonido.son('no'); this.decir(`Te faltan ${n - this.p.dinero} monedas`); } return false; }
		if (this.prueba) { const v = $state.snapshot(this.prueba) as Aspecto; this.p.aspecto = this.porPagar.length ? q.lleva.reduce((u, e) => conLoSuyo(u, v, e.id), $state.snapshot(this.p.aspecto) as Aspecto) : v; }
		this.sonido.son('moneda'); this.premio++; this.guardarPronto(); return true;
	}
	get cuesta(): number { return this.porPagar.filter((id) => this.vendeRopa(id)).reduce((n, id) => n + precioDe(id), 0); }
	comprarPuesto(): boolean { if (this.cuesta > this.p.dinero) { this.sonido.son('no'); this.decir(`Te faltan ${this.cuesta - this.p.dinero} monedas`); return false; } for (const id of this.porPagar.filter((q) => this.vendeRopa(q))) comprarRopa(this.p, id); this.sonido.son('moneda'); this.premio++; this.guardarPronto(); return true; }
	salirDeVestir(quedarse: boolean) {
		if (quedarse && this.prueba) { if (this.porPagar.length) return; this.p.aspecto = $state.snapshot(this.prueba) as Aspecto; if (this.p.guia === 0) this.guia(1); this.guardarPronto(); }
		const n = quedarse ? 0 : this.porPagar.length; if (n) this.decir(n === 1 ? 'Devolviste lo que no compraste' : `Devolviste las ${n} cosas que no compraste`);
		this.prueba = null; this.panel = this.vuelve; this.vuelve = ''; this.vestirme(); this.yo.hacer(quedarse ? 'feliz' : '');
	}
	// ── Cámara ──
	abrirFoto() { this.ruta = []; this.foto = { ...this.foto, pose: this.sentado ? this.yo.gesto : '', lista: null }; this.panel = 'foto'; this.antesDeFoto = { alza: this.alzaCam, lejos: this.lejos }; this.lejos = 2.5; this.alzaCam = 0.14; if (!this.sentado) this.yo.meta = this.giroCam + 0.2; this.yo.cara = this.foto.cara; this.sonido.son('puerta'); }
	private antesDeFoto = { alza: 0.4, lejos: 5.4 };
	get puedoPosar() { return !this.sentado; }
	posar(g: Gesto) { if (this.sentado) return; this.foto.pose = g; this.yo.hacer(g); this.yo.meta = this.giroCam + 0.2; this.sonido.son('toque'); }
	ponerCara(k: number) { this.foto.cara = k; this.yo.cara = k; this.sonido.son('toque'); }
	/** El cuadrado de pantalla que sale en la foto: centro y lado, en píxeles. */
	get visor() { const h = this.ancho > this.alto, bajo = this.alto <= 480, panel = h ? Math.min(340, this.ancho * 0.42) : 0, l = h ? Math.min(this.alto - (bajo ? 24 : 90), this.ancho - panel - 50) : Math.min(this.ancho - 28, this.alto * 0.5 - 60); return { l, x: h ? (this.ancho - panel - 10) / 2 : this.ancho / 2, y: h ? this.alto / 2 : this.alto * 0.27 + 14 }; }
	/** Aprieta el botón: la foto sale de la misma escena que se está viendo. */
	tomar() {
		const e = this.escena; if (!e || this.panel !== 'foto') return;
		const d = this.pintor.retrato({ ...e, corre: [0, 0], fov: 2 * Math.atan(Math.tan(e.fov / 2) * (this.visor.l / this.alto)) }, LADO_FOTO, false);
		this.foto.lista = revelar(d, this.foto.filtro, this.p.nombre, 'Villamona'); this.sonido.son('foto');
	}
	get fotosQueCaben() { return TOPE_FOTOS - Object.keys(this.p.casa.fotos ?? {}).length; }
	enmarcarFoto() {
		const f = this.foto.lista; if (!f) return; if (!this.completa) { this.verCompleta('Colgar tus fotos en la casa viene en el juego completo.'); return; }
		if (!enmarcar(this.p, this.foto.marco, codigoNuevo(6), f.chica)) { this.sonido.son('no'); this.decir('Tu casa ya tiene doce fotos: bota una para guardar esta'); return; }
		this.version++; this.foto.lista = null; this.sonido.son('logro'); this.decir('Lista para colgar: está en Decorar, con tus muebles'); this.guardarPronto();
	}
	botar(n: number) { if (this.ajena) return; if (botarFoto(this.p, n)) { this.version++; this.sonido.son('quita'); this.guardarPronto(); } }
	private salirDeFoto() { this.panel = ''; this.foto.lista = null; this.yo.cara = -1; if (!this.sentado) this.yo.hacer(''); this.alzaCam = this.antesDeFoto.alza; this.lejos = this.antesDeFoto.lejos; }
	/** En qué capa está colgada cada foto. Se van cargando de a una. */
	private capasFoto = new Map<string, number>();
	private capaDeFoto(f: string): number {
		const ya = this.capasFoto.get(f); if (ya !== undefined) { this.capasFoto.delete(f); this.capasFoto.set(f, ya); return ya; }
		const u = this.hogar.fotos?.[f]; if (!u) { this.pedirFoto(f); return 0; }
		let c = this.capasFoto.size; if (c >= FOTOS) { const [v, k] = this.capasFoto.entries().next().value!; this.capasFoto.delete(v); c = k; }
		this.capasFoto.set(f, c); void leerFoto(u).then((d) => { if (d && this.capasFoto.get(f) === c) this.pintor.ponerFoto(c, d); }); return c;
	}

	/** De visita, las fotos se piden de a una y se insiste un par de veces si no llegan. */
	private pideFoto = { hasta: 0, veces: new Map<string, number>() };
	private pedirFoto(f: string) { const q = this.pideFoto, v = q.veces.get(f) ?? 0; if (!this.ajena || !this.canal || reloj() < q.hasta || v >= 5) return; q.veces.set(f, v + 1); q.hasta = reloj() + 1.6; this.canal.enviar({ t: 'damefoto', f }, this.anfitrion || undefined); }

	// ── La pasarela de Fito ──
	get tema() { return temaDe(this.p.dia); }
	get gustos(): boolean[] { return juzgar(this.tema, this.p.aspecto); }
	/** Lo mejor que ha hecho hoy, de 0 a 3; −1 si no ha ido. */
	get hoyPasarela() { return this.p.pasarela.dia === this.p.dia ? this.p.pasarela.mejor : -1; }
	abrirPasarela() { this.charla = null; this.fallo = null; this.panel = 'pasarela'; this.sonido.son('puerta'); }
	desfilar() { if (this.desfile) return; this.fallo = null; this.desfile = new Desfile(this, this.gustos); this.sonido.son('logro'); }
	private veredicto() {
		const bien = this.gustos, n = bien.filter(Boolean).length, antes = this.hoyPasarela, paga = Math.max(0, PREMIO[n] - (antes < 0 ? 0 : PREMIO[antes]));
		this.fallo = { bien, paga, mejoro: antes >= 0 && n > antes }; this.p.pasarela = { dia: this.p.dia, mejor: Math.max(n, antes), veces: this.p.pasarela.veces + 1 };
		if (paga) this.pagar(paga); if (antes < 0 && n) this.querer('fito', n * PUNTOS.estrella); this.guardar();
	}
	dejarPasarela() { this.desfile?.irse(); this.desfile = null; this.fallo = null; this.panel = ''; this.saltar = true; }

	private vestirme() { this.yo.vestir($state.snapshot(this.p.aspecto) as Aspecto); }
	guardarConjunto(k: number) { this.p.conjuntos[k] = $state.snapshot(this.prueba ?? this.p.aspecto) as Aspecto; this.sonido.son('pon'); this.guardarPronto(); }

	// ── Decorar ──
	decorar() { if (!this.enCasa) return; if (!this.puedoDecorar) { this.decir('Aquí solo decora quien vive en la casa'); return; } this.pararse(); this.ruta = []; this.panel = 'decorar'; this.sel = null; this.pintando = false; this.lejos = 9.4; this.alzaCam = 0.86; this.sonido.son('puerta'); }
	salirDeDecorar() { this.sel = null; this.pintando = false; this.panel = ''; this.lejos = 6.4; this.alzaCam = 0.62; if (!this.pisable(this.yo.x, this.yo.z, 0.18)) { const r = this.hueco(this.yo.x, this.yo.z); this.yo.x = r[0]; this.yo.z = r[1]; } this.desencerrar(); this.guardarPronto(); }
	/** Si un mueble recién puesto deja a alguien sin salida, pasa al lado libre más cercano. */
	private desencerrar() { if (!this.enCasa) return; const y = this.yo, libre = (a: number, b: number) => this.pisable(a, b, 0.2), puerta = this.porDonde(); if (camino(y.x, y.z, ...puerta, libre)) return; const p = alcanza(...puerta, y.x, y.z, libre); if (p) [y.x, y.z] = p; }
	hueco(x: number, z: number): [number, number] { for (let r = 0.2; r < 9; r += 0.2) for (let k = 0; k < 16; k++) { const a = x + Math.cos((k / 16) * 6.283) * r, b = z + Math.sin((k / 16) * 6.283) * r; if (this.pisable(a, b, 0.2)) return [a, b]; } return this.porDonde(0.9); }
	/** Por dónde se sale de este piso: la puerta de la calle, o la cima de la escalera. */
	private porDonde(d = 0.75): [number, number] { const s = this.dentro, e = this.piso ? this.escalera : undefined; return e ? enEscalera(e, 1.1) : [s.puerta, s.z1 - d]; }
	/** Aplica un cambio, lo apunta para deshacer y se lo cuenta a los amigos. */
	cambiar(c: Cambio, recordar = true) { const d = aplicar(this.hogar, c); if (!d) return false; if (recordar) { this.pila.push(d); if (this.pila.length > 60) this.pila.shift(); this.deshacerN = this.pila.length; } this.version++; this.cuentaCambio(c); if (!this.ajena) this.guardarPronto(); return true; }
	/** Un cambio en la casa se les cuenta a quienes están en ella, diciendo de quién es. */
	private cuentaCambio(c: Cambio) { if (!this.enGrupo) this.canal?.enviar({ t: 'c', c: $state.snapshot(c) }); else if ([...this.visitas.values()].some((v) => esHogar(v.lugar)) || this.anfitrion) this.canal?.enviar({ t: 'c', c: $state.snapshot(c), v: this.anfitrion || this.canal.yo }); }
	deshacer() { const c = this.pila.pop(); this.deshacerN = this.pila.length; if (!c) return; this.sel = null; aplicar(this.hogar, c); this.version++; this.cuentaCambio(c); this.sonido.son('quita'); this.guardarPronto(); }
	/** Saca un mueble guardado y lo pone donde quepa, cerca de lo que se está mirando. */
	sacar(n: number) {
		const o = this.hogar.almacen.find((q) => q.n === n); if (!o) return;
		const m = MUEBLE.get(o.id)!, base = { ...$state.snapshot(o) } as Objeto, H = this.planta; delete base.en; if (this.piso) base.p = 1; else delete base.p; let r: Objeto | null = null, lejos = true;
		const S = this.dentro, cx = topar(this.camX, S.x0 + 1, S.x1 - 1), cz = m.va === 'pared' ? S.z0 : topar(this.camZ, S.z0 + 1, S.z1 - 1), prueba = (x: number, z: number, g = base.g) => { const q = acomodar({ ...base, g }, x, z, m.alto ?? 1.4, H, S); if (lejos && !m.va && Math.hypot(q.x - this.yo.x, q.z - this.yo.z) < Math.max(m.w, m.d) / 2 + 0.7) return null; return cabe(q, H) ? q : null; };
		if (m.va === 'pared') for (let d = 0; d < 18 && !r; d += 0.25) r = prueba(cx + d, S.z0) ?? prueba(cx - d, S.z0) ?? prueba(S.x0, cz + d) ?? prueba(S.x1, cz + d);
		else { if (m.va === 'encima') for (const t of H.objetos) if (!r && MUEBLE.get(t.id)!.tapa !== undefined) r = prueba(t.x, t.z); for (const l of [true, false]) { lejos = l; for (let d = 0; d < 14 && !r; d += 0.25) for (let k = 0; k < 14 && !r; k++) r = prueba(cx + Math.cos(k * 0.45) * d, cz + Math.sin(k * 0.45) * d); } }
		if (!r) { this.sonido.son('no'); this.decir('No queda sitio: guarda o mueve algo primero'); return; }
		this.cambiar({ t: 'pon', o: r }); this.sel = n; this.pintando = false; this.malPuesto = false; this.sonido.son('pon'); this.brillos(r);
		if (this.p.guia === 1) this.guia(2);
	}
	guardarMueble() { const o = this.elegido; if (!o || o.id === 'gradas') return; const [x, z] = [o.x, o.z]; this.cambiar({ t: 'guarda', n: o.n }); this.sel = null; this.pintando = false; this.sonido.son('quita'); for (let k = 0; k < 8; k++) this.chispa(x, 0.3, z, Math.cos(k * 0.8) * 0.9, 0.8, Math.sin(k * 0.8) * 0.9, T.pBrillo, 0xfff6e6, 0.45, 0.08); }
	girar(d = 1) {
		const o = this.elegido; if (!o) return; const m = MUEBLE.get(o.id)!;
		if (m.va === 'pared') return;
		const s = $state.snapshot(o) as Objeto, S = this.dentro;
		for (let k = 1; k <= 8; k++) { const g = (((s.g + d * k) % 8) + 8) % 8, [w, f] = huella(m, g), r: Objeto = { ...s, g, x: o.en === undefined ? topar(s.x, S.x0 + w, S.x1 - w) : s.x, z: o.en === undefined ? topar(s.z, S.z0 + f, S.z1 - f) : s.z }; if ((this.libre && s.id !== 'gradas') || cabe(r, this.planta)) { this.cambiar({ t: 'pon', o: r }); this.sonido.son('gira'); return; } }
		this.sonido.son('no');
	}
	pintar(q: Partial<Pick<Objeto, 'a' | 'b' | 'd'>>) { const o = this.elegido; if (!o) return; this.cambiar({ t: 'pon', o: { ...($state.snapshot(o) as Objeto), ...q } }); this.sonido.son('pinta', Math.random() * 5); }
	pintarCuarto(k: number, q: Partial<Cuarto>) { this.cambiar({ t: 'cuarto', k: k + this.piso * ARRIBA, c: { ...($state.snapshot(this.planta.cuartos[k]) as Cuarto), ...q } }); this.sonido.son('pinta', Math.random() * 5); }
	pintarFachada(q: Partial<Casa['fachada']>) { this.cambiar({ t: 'fachada', f: { ...$state.snapshot(this.hogar.fachada), ...q } }); this.sonido.son('pinta', Math.random() * 5); }
	comprar(id: string) { const m = MUEBLE.get(id)!; if (!this.vendeMueble(id)) { this.verCompleta(`${m.nombre} viene en el juego completo.`); return false; } if (!abierto(this.p, m)) { this.sonido.son('no'); return false; } if (!comprarMueble(this.p, id)) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return false; } this.premio++; this.sonido.son('moneda'); this.decir(`${m.nombre}: ya está en tu casa, guardado`); const c = apuntar(this.p, m); if (c) { this.sonido.son('logro'); this.fiesta = { titulo: `¡${c.nombre} completa!`, texto: 'Tienes las ocho piezas. Tu trofeo está guardado en casa.', ids: ['trofeo'] }; } this.guardarPronto(); return true; }
	corazonesDe(id: string) { return corazones(this.p.amistad[id] ?? 0); }
	// ── Mudarse ──
	/** Compra o cambia de vivienda. Con visitas adentro no se puede. */
	mudarme(t: Vivienda) {
		if (this.ajena || this.p.casa.tipo === t) return;
		if (this.enGrupo ? [...this.visitas.values()].some((v) => v.en === this.canal?.yo) : this.sala) { this.decir(this.enGrupo ? 'Espera a que salgan tus visitas para mudarte' : 'Cierra tu casa a las visitas antes de mudarte'); this.sonido.son('no'); return; }
		const nueva = !tieneCasa(this.p, t); if (nueva && !this.vendeCasa(t)) { this.verCompleta(`${VIVIENDAS[t].nombre} viene en el juego completo.`); return; }
		if (!(nueva ? comprarCasa(this.p, t) : mudarse(this.p, t))) { this.sonido.son('no'); this.decir('No te alcanzan las monedas'); return; }
		this.pila = []; this.deshacerN = 0; this.sel = null; this.objetos.clear(); this.version++; this.cuartoFirma = ''; this.guardar(); this.repoblar();
		if (nueva) this.premio++; this.sonido.son('logro'); this.decir(nueva ? `¡Llaves nuevas! ${VIVIENDAS[t].nombre}` : `Te mudaste: ${VIVIENDAS[t].nombre.toLowerCase()}`); this.panel = ''; this.ir('casa');
	}
	/** Construye el segundo piso de mi casa, sin mover nada de abajo. La escalera va donde quepa y se pueda llegar. */
	async construirAltos() {
		const c = this.p.casa, alto = ALTOS[c.tipo]; if (this.ajena || !alto || c.arriba) return; await this.traerMundo(); if (!this.mundo) { this.decir('No llegó la escalera. Revisa tu conexión'); return; }
		if (this.p.dinero < alto.precio) { this.sonido.son('no'); this.decir(`Te faltan ${alto.precio - this.p.dinero} monedas`); return; }
		const s = VIVIENDAS[c.tipo].sitio, casa = $state.snapshot(c) as Casa, donde = lugaresDeEscalera(casa).slice(0, 90).find((e, k) => { if (k > 12 && k % 6) return false; const l = estorbosDe(plantaDe({ ...casa, arriba: [], objetos: [...casa.objetos, e] }, 0), s), libre = (x: number, z: number) => libreEn(l, s, x, z, 0.2), p = enEscalera(e, -0.1), r = camino(s.puerta, s.z1 - 0.75, ...p, libre); return !!r?.length && Math.hypot(r.at(-1)![0] - p[0], r.at(-1)![1] - p[1]) < 0.3; });
		if (!donde) { this.sonido.son('no'); this.decir('Falta espacio para la escalera: despeja un rincón de tres pasos de largo'); return; }
		this.p.dinero -= alto.precio; construir(c, donde); this.pila = []; this.deshacerN = 0; this.sel = null; this.version++; this.premio++; if (this.canal) this.darCasa(); this.mandar(true); this.guardar(); this.sonido.son('logro'); this.panel = '';
		this.fiesta = { titulo: '¡Tu casa tiene segundo piso!', texto: 'La escalera ya está puesta, y tus cosas siguen donde estaban. Si la quieres en otro lado, muévela en Decorar.', ids: ['gradas'] }; if (!this.enCasa) this.ir('casa');
	}
	/** Se pasó la mitad de la escalera: ahora se ve el otro piso, y todo se mide desde su suelo. */
	private cambiarPiso(n: 0 | 1) { const h = n ? -SUBE : SUBE; this.lugar = n ? 'arriba' : 'casa'; this.yo.y += h; this.camY += h; this.cerca = null; for (const q of this.vecinos.values()) if (q.camino.length || q.sale) this.asentar(q); this.mandar(true); }
	/** Sube o baja la escalera caminando. */
	private subir() { const e = this.escalera; if (!e) return; const v = this.piso ? [1.06, -0.12] : [-0.06, 1.12]; const [a, b] = v.map((q) => enEscalera(e, q)); this.alLlegar = null; this.ruta = [...(camino(this.yo.x, this.yo.z, ...a, (x, z) => this.pisable(x, z, 0.2)) ?? []), a, b]; }
	/** Mientras se decora, pasa al otro piso de una vez. */
	otroPiso() { const e = this.escalera; if (!e) return; const n = this.piso ? 0 : 1; this.sel = null; this.pintando = false; this.cambiarPiso(n); [this.yo.x, this.yo.z] = enEscalera(e, n ? 1.1 : -0.1); this.yo.y = 0; this.camX = this.yo.x; this.camZ = this.yo.z; this.sonido.son('puerta'); }
	vender(n: number) { if (this.ajena) return; const o = this.p.casa.almacen.find((q) => q.n === n); if (!o) return; const v = valeUsado(o.id); if (vender(this.p, n)) { this.version++; this.premio++; this.sonido.son('moneda'); this.decir(`Vendido por ${v}`); this.guardarPronto(); } }
	private brillos(o: Objeto) { const m = MUEBLE.get(o.id)!, y = alturaDe(o, this.hogar); for (let k = 0; k < 9; k++) { const g = (k / 9) * 6.283; this.chispa(o.x + Math.cos(g) * m.w * 0.5, y + 0.1, o.z + Math.sin(g) * m.d * 0.5, Math.cos(g) * 0.5, 0.9, Math.sin(g) * 0.5, T.pBrillo, 0xffd98a, 0.5, 0.08); } }

	// ── Dedo y ratón sobre el mundo ──
	rayoEn(px: number, py: number) { return this.pintor.rayo(this.escena!, px / this.ancho, py / this.alto); }
	/** Dónde cae el rayo a una altura. */
	enPlano(r: { o: number[]; d: number[] }, y: number): [number, number] | null { if (Math.abs(r.d[1]) < 1e-4) return null; const t = (y - r.o[1]) / r.d[1]; return t > 0 ? [r.o[0] + r.d[0] * t, r.o[2] + r.d[2] * t] : null; }
	/** Dónde cae el rayo en el piso, que en el cerro tiene dos niveles y una escalera. */
	private enElSuelo(r: { o: number[]; d: number[] }): [number, number] | null { if (this.navega) return this.enPlano(r, NIVEL); if (this.lugar !== 'cerro' && this.lugar !== 'playa') return this.enPlano(r, this.lugar === 'calle' ? -0.05 : 0); const alto = this.lugar === 'cerro' ? ALTO3.y : 1.35; for (let y = alto; y > (this.lugar === 'cerro' ? -0.01 : -1.5); y -= alto / 10) { const p = this.enPlano(r, y); if (p && Math.abs(this.suelo(p[0], p[1]) - y) < 0.12) return p; } return this.enPlano(r, 0); }
	private tocado(r: { o: number[]; d: number[] }, casa: Casa): { o: Objeto; t: number } | null {
		let m: { o: Objeto; t: number } | null = null;
		for (const o of casa.objetos) {
			if (this.escondido(o)) continue;
			const g = (o.g * Math.PI) / 4, c = Math.cos(g), s = Math.sin(g), dx = r.o[0] - o.x, dz = r.o[2] - o.z, O = [dx * c - dz * s, r.o[1] - alturaDe(o, casa), dx * s + dz * c], D = [r.d[0] * c - r.d[2] * s, r.d[1], r.d[0] * s + r.d[2] * c], q = this.mallaDe(o.id).caja, aire = MUEBLE.get(o.id)!.va ? 0.05 : 0;
			let a = 0, b = 1e9; for (let k = 0; k < 3; k++) { const u = (q[k] - aire - O[k]) / D[k], v = (q[k + 3] + aire - O[k]) / D[k]; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); }
			// Las alfombras solo ganan si no hay nada encima.
			if (a <= b && a > 0) { const t = a + (MUEBLE.get(o.id)!.va === 'plano' ? 0.4 : 0); if (!m || t < m.t) m = { o, t }; }
		}
		return m;
	}
	private escondido(o: Objeto): boolean { if (MUEBLE.get(o.id)!.va !== 'pared') return false; const [nx, nz] = [[0, -1], [0, 0], [-1, 0], [0, 0], [0, 1], [0, 0], [1, 0]][o.g] ?? [0, 0]; return this.tapa(nx, nz); }
	/** Si la pared que da la espalda hacia (nx, nz) se atraviesa. */
	private tapa(nx: number, nz: number): boolean { if (!nx && !nz) return false; const s = this.sitio, [x, , z] = this.escena?.ojo ?? [0, 0, 9]; return nx > 0 ? x > s.x1 - 0.3 : nx < 0 ? x < s.x0 + 0.3 : nz > 0 ? z > s.z1 - 0.3 : z < s.z0 + 0.3; }

	/** Baja el dedo. Devuelve si agarró algo (y entonces el arrastre lo mueve). */
	agarrar(px: number, py: number): boolean {
		if (this.panel !== 'decorar' || !this.escena) return false;
		const r = this.rayoEn(px, py), q = this.tocado(r, this.planta);
		if (!q || (q.o.n !== this.sel && MUEBLE.get(q.o.id)!.va === 'plano')) return false;
		if (q.o.n !== this.sel) { this.sel = q.o.n; this.malPuesto = false; this.sonido.son('toque'); }
		const o = $state.snapshot(q.o) as Objeto, m = MUEBLE.get(o.id)!, y = alturaDe(o, this.hogar), p = m.va === 'pared' ? this.enPared(r) : this.enPlano(r, y);
		this.agarre = { n: o.n, dx: p ? o.x - p[0] : 0, dz: p ? o.z - p[p.length - 1] : 0, dy: m.va === 'pared' && p ? o.y! - p[1] : 0, antes: o, bueno: o, movio: false };
		if (m.va !== 'pared' && Math.hypot(this.agarre.dx, this.agarre.dz) > 1.2) this.agarre.dx = this.agarre.dz = 0;
		return true;
	}
	private enPared(r: { o: number[]; d: number[] }): [number, number, number] | null {
		let m: [number, number, number] | null = null, t0 = 1e9; const s = this.dentro;
		for (const [e, v, nx, nz] of [[2, s.z0, 0, -1], [2, s.z1, 0, 1], [0, s.x0, -1, 0], ...(s.fuera ? [] : [[0, s.x1, 1, 0]])]) { if (this.tapa(nx, nz)) continue; const t = (v - r.o[e]) / r.d[e]; if (!(t > 0) || t > t0) continue; const x = r.o[0] + r.d[0] * t, z = r.o[2] + r.d[2] * t; if (x < s.x0 - 0.6 || x > s.x1 + 0.6 || z < s.z0 - 0.6 || z > s.z1 + 0.6) continue; t0 = t; m = [e === 0 ? v : x, r.o[1] + r.d[1] * t, e === 2 ? v : z]; }
		return m;
	}
	arrastrarMueble(px: number, py: number) {
		const a = this.agarre; if (!a) return;
		const S = this.dentro, H = this.planta, r = this.rayoEn(px, py), m = MUEBLE.get(a.antes.id)!; let q: Objeto | null = null;
		if (m.va === 'pared') { const p = this.enPared(r); if (p) { const misma = (a.bueno.g === 0 || a.bueno.g === 4) === (Math.abs(p[2] - S.z0) < 0.01 || Math.abs(p[2] - S.z1) < 0.01); q = acomodar(a.antes, p[0] + (misma ? a.dx * (a.antes.g % 4 === 0 ? 1 : 0) : 0), p[2] + (misma ? a.dz * (a.antes.g % 4 === 0 ? 0 : 1) : 0), p[1] + a.dy, H, S, this.libre); } }
		else {
			// Primero las mesas, luego el piso.
			if (m.va === 'encima') for (const t of H.objetos) { const tm = MUEBLE.get(t.id)!; if (q || tm.tapa === undefined || t.n === a.n || t.en !== undefined) continue; const p = this.enPlano(r, tm.tapa); if (p) { const e = acomodar(a.antes, p[0], p[1], 0, H, S, true); if (e.en === t.n) q = e; } }
			if (!q) { const p = this.enPlano(r, 0); if (p) { const fuera = a.antes.en !== undefined; q = acomodar(a.antes, p[0] + (fuera ? 0 : a.dx), p[1] + (fuera ? 0 : a.dz), 0, H, S, this.libre); } }
		}
		if (!q) return;
		const o = this.hogar.objetos.find((e) => e.n === a.n); if (!o) { this.agarre = null; return; }
		q.a = o.a; q.b = o.b; q.d = o.d; q.on = o.on; if (q.on === undefined) delete q.on;
		if (Math.abs(q.x - o.x) + Math.abs(q.z - o.z) > 0.001 || q.g !== o.g || q.y !== o.y || q.en !== o.en) {
			const ok = this.libre && m.va !== 'pared' && q.id !== 'gradas' ? true : cabe(q, H);
			a.movio = true; const antes = $state.snapshot(o) as Objeto; Object.assign(o, q); if (q.en === undefined) delete o.en; arrastrar(this.hogar, antes, o); this.version++;
			this.malPuesto = !ok; if (ok) a.bueno = q;
		}
	}
	soltarMueble() {
		const a = this.agarre; this.agarre = null; if (!a?.movio) return;
		const o = this.hogar.objetos.find((e) => e.n === a.n); if (!o) return;
		const fin = a.bueno, antes = $state.snapshot(o) as Objeto; Object.assign(o, a.antes); if (a.antes.en === undefined) delete o.en; arrastrar(this.hogar, antes, o);
		this.cambiar({ t: 'pon', o: fin }); this.sonido.son(this.malPuesto ? 'no' : 'pon'); this.malPuesto = false;
	}
	/** Un toque corto en el mundo. */
	tocar(px: number, py: number) {
		if (!this.escena || this.pantalla !== 'jugando') return;
		const r = this.rayoEn(px, py);
		if (this.panel === 'decorar') { const q = this.tocado(r, this.planta); this.sel = q ? q.o.n : null; if (!q) this.pintando = false; this.malPuesto = false; if (q) this.sonido.son('toque'); return; }
		if (this.panel && this.panel !== 'gestos') { if (this.panel !== 'vestir') this.cerrar(); return; }
		// Lo más cerca del dedo entre lo que hace algo.
		let m: Cerca | null = null, d0 = 1e9;
		const ob = this.calle ? null : this.tocado(r, this.casaAqui);
		for (const c of this.cosas()) { const [sx, sy, de] = this.pintor.pantalla(c.x, c.y, c.z); if (!de) continue; const d = Math.hypot(sx * this.ancho - px, sy * this.alto - py), suyo = ob && (c.id === `o:${ob.o.n}` || c.id.startsWith(`o:${ob.o.n}:`) || c.id === `t:${ob.o.n}`), tope = suyo ? 400 : c.id[0] === 'p' ? 0.75 * this.porMetro(c) : c.id[0] === 'v' || c.id[0] === 'm' ? 0.6 * this.porMetro(c) : 0.45 * this.porMetro(c); if (d < tope && d - (suyo ? 300 : 0) < d0) { d0 = d - (suyo ? 300 : 0); m = c; } }
		if (m) { const c = m, dx = c.x - this.yo.x, dz = c.z - this.yo.z, d = Math.hypot(dx, dz); if (d < c.r) c.hace(); else { const k = Math.max(0, d - c.r * 0.72) / d; this.caminarA(this.yo.x + dx * k, this.yo.z + dz * k, () => { const e = this.cosas().find((q) => q.id === c.id); if (e && Math.hypot(e.x - this.yo.x, e.z - this.yo.z) < e.r + 0.45) e.hace(); }); } return; }
		const p = this.enElSuelo(r); if (p && Math.hypot(p[0] - this.yo.x, p[1] - this.yo.z) < 40) this.caminarA(p[0], p[1]);
	}
	private porMetro(c: { x: number; y: number; z: number }) { const d = Math.hypot(c.x - this.escena!.ojo[0], c.y - this.escena!.ojo[1], c.z - this.escena!.ojo[2]); return this.alto / (2 * Math.tan(this.escena!.fov / 2) * d); }
	orbitar(dx: number, dy: number) { if (this.panel === 'foto') { if (this.foto.lista) return; this.giroCam -= dx * 0.006; this.alzaCam = topar(this.alzaCam + dy * 0.005, -0.06, 1.2); return; } if (this.panel === 'vestir' || this.pantalla === 'crear') { this.giroModelo += dx * 0.012; return; } this.giroCam -= dx * 0.006; const de = this.panel === 'decorar'; this.alzaCam = topar(this.alzaCam + dy * 0.005, de ? 0.35 : this.calle ? 0.12 : 0.28, de ? 1.45 : 1.15); }
	acercar(k: number) { if (this.panel === 'foto') { this.lejos = topar(this.lejos * k, 1.5, 6.5); return; } this.lejos = topar(this.lejos * k, this.calle ? 2.6 : 3, this.panel === 'decorar' ? (this.dentro.x1 - this.dentro.x0) * 1.4 : this.calle ? 9.5 : 10); }
	/** Corre la vista al decorar, con dos dedos o con el botón del medio. */
	correrVista(dx: number, dy: number) { if (this.panel !== 'decorar') return; const S = this.dentro, k = this.distCam / this.alto, c = Math.cos(this.giroCam), s = Math.sin(this.giroCam); this.camX = topar(this.camX - (dx * c + dy * s) * k, S.x0, S.x1); this.camZ = topar(this.camZ - (dy * c - dx * s) * k, S.z0, S.z1); }
	mover(x: number, z: number) { this.fuerza = [x, z]; }
	/** Qué hace esta tecla para quien cambió las suyas. Al decorar y en los trabajos con botones propios, cada una es la de siempre. */
	accion(c: string) { return this.panel === 'decorar' || (this.turno && this.turno.oficio !== 'reparto' && this.turno.oficio !== 'pesca') ? c : accionDe(c, this.p.ajustes.teclas); }
	letraDe(a: string) { return nombreTecla(teclaDe(a, this.p.ajustes.teclas)); }
	/** Menos movimiento: lo que se escogió, o lo que pide el aparato. */
	get quieto() { return this.p.ajustes.quieto ?? pideCalma.matches; }
	tecla(c: string, abajo: boolean) {
		if (abajo) this.teclas.add(c); else { this.teclas.delete(c); this.trabajo?.tecla?.(c, false); return; }
		if (this.pantalla !== 'jugando') return;
		if (this.turno) { if (c === 'Escape') this.salirTurno(); else if (this.turno.sale) return; else if (this.turno.fase === 'juego') this.trabajo?.tecla?.(c, true); else if (c === 'Enter' || c === 'KeyE') this.empezarTurno(); return; }
		if (this.fiesta) { if (c === 'Escape' || c === 'Enter' || c === 'KeyE') this.fiesta = null; return; }
		if (this.panel === 'foto' && !this.foto.lista && (c === 'Space' || c === 'Enter')) { this.tomar(); return; }
		if (this.desfile && !this.desfile.fin && (c === 'Space' || c === 'Enter' || c === 'KeyE')) { this.desfile.saltar(); return; }
		if (c === 'Escape') { if (this.panel) this.cerrar(); else this.panel = 'ajustes'; return; }
		if (this.panel === 'decorar') { if (c === 'KeyR' || c === 'KeyE') this.girar(); else if (c === 'KeyQ') this.girar(-1); else if (c === 'Delete' || c === 'Backspace') this.guardarMueble(); else if (c === 'KeyZ') this.deshacer(); else if (c === 'KeyP' && this.sel !== null) this.pintando = !this.pintando; return; }
		if (this.panel === 'charla' && (c === 'KeyE' || c === 'Enter')) { (this.charla?.botones.find((b) => b.principal) ?? this.charla?.botones.at(-1))?.hace(); return; }
		if (this.panel) return;
		if (c === 'KeyE' || c === 'Space' || c === 'Enter') this.usar(); else if (c === 'KeyT') this.panel = 'diario'; else if (c === 'KeyC') this.decorar(); else if (c === 'KeyV') this.vestir(); else if (c === 'KeyB') this.gestoDe('baila'); else if (c === 'KeyH') this.gestoDe('saluda'); else if (c === 'KeyF') this.abrirFoto(); else if (c === 'KeyM') this.abrirMapa(); else if (c === 'KeyR') this.rueda(); else if (c === 'KeyG' && this.p.mascotas.length && !this.navega) this.abrirMascotas();
	}
	soltarTeclas() { this.trabajo?.tecla?.('Space', false); this.teclas.clear(); this.fuerza = [0, 0]; this.palanca = null; }
	gestoDe(g: Gesto) { this.pararse(); this.ruta = []; this.yo.hacer(this.yo.gesto === g && g === 'baila' ? '' : g); if (g === 'corazon') this.lluvia(this.yo.x, 1.3, this.yo.z, T.pCorazon, [0xff7fa4, 0xef3f6b], 7); this.sonido.son('viste'); }
	frase(t: string) { this.dijo = { f: FRASES.indexOf(t), n: this.dijo.n + 1 }; this.miBurbuja = { t, hasta: this.t + 3.5 }; this.sonido.son('habla', 0.6); this.panel = ''; }
	private miBurbuja = { t: '', hasta: 0 };

	// ── Amigos ──
	get puedeInvitar() { return hayCanal() !== ''; }
	get puedePlaza() { return hayPlaza(); }
	/** A quiénes no quiero ver: solo mientras esté abierto el juego. */
	private ocultos = new Set<string>();
	private duenoId = ''; private ausente: ReturnType<typeof setTimeout> | undefined;
	/** La casa que ofrecí a alguien de la plaza, mientras contesta. */
	private oferta: { id: string; codigo: string; clave: string; hasta: number } | null = null;
	/** Somos un grupo de amigos, cada quien con su casa. Con alguien de la plaza no: ahí solo se presta la mía. */
	get enGrupo() { return !!this.sala && !this.sala.plaza && !this.sala.anonima; }
	async invitar() { const { codigo, clave } = await abrirGrupo(); await this.abrirSala(codigo, true, clave); }
	async entrarASala(t: string) { const codigo = leerInvitacion(t); if (!codigo) { this.decir('El código tiene 8 letras y números'); return; } await this.abrirSala(codigo, false); }
	private oidos() { return { estado: (id: string, e: unknown) => this.llegaEstado(id, e), mensaje: (id: string, m: unknown) => this.llegaMensaje(id, m), seFue: (id: string) => this.seFue(id), cayo: (m: string) => { this.decir(m); this.salirDeSala(); }, apodo: (a: unknown) => { if (this.sala?.plaza) this.apodo = leerApodo(a); } }; }
	private async abrirSala(codigo: string, soyDueno: boolean, clave = '', anonima = false) {
		this.salirDeSala(); this.juntos.fiesta = null;
		this.sala = { plaza: false, anonima, codigo, soyDueno, estado: 'abriendo', gente: [], dueno: soyDueno ? '' : '?' };
		// A quien se conoce en la plaza se le abre la puerta, pero no se le prestan los muebles.
		if (soyDueno && anonima) this.decoran = false;
		if (!anonima) { this.pueblo = new Vecindario(soyDueno ? 0 : -1); this.escogeEn = 0; this.cerrada = false; this.delBarrio = false; this.repoblar(); void this.traerMundo(); }
		try {
			const c = await abrirCanal(codigo, this.oidos(), clave);
			if (!this.sala || this.sala.codigo !== codigo) { c.cerrar(); return; }
			this.canal = c; this.sala.estado = soyDueno ? 'lista' : 'buscando'; this.mandar(true);
			if (!soyDueno) { this.pidio = -9; if (anonima) this.pedirCasa(); setTimeout(() => { if (this.sala?.codigo === codigo && this.sala.estado === 'buscando') { this.decir(anonima ? 'Al final no abrió su casa' : 'Nadie abrió esa casa. Revisa el código con tu amigo.'); this.salirDeSala(); } }, 20000); }
		} catch (e) { if (this.sala?.codigo === codigo) { this.sala = null; this.decir(e instanceof Error ? e.message : 'No se pudo abrir la sala'); } }
	}
	/** A la plaza del centro, con quien esté. */
	async irAPlaza() {
		if (this.sala?.plaza) { this.panel = ''; this.ir('centro'); return; }
		this.salirDeSala(); this.sala = { plaza: true, anonima: true, codigo: 'plaza', soyDueno: false, estado: 'abriendo', gente: [], dueno: '' }; const sigue = () => this.sala?.plaza && this.sala.estado === 'abriendo';
		try {
			const c = await abrirPlaza(this.oidos()); if (!sigue()) { c.cerrar(); return; }
			this.canal = c; { const S = this.sala as Juego['sala']; if (S) S.estado = 'lista'; } this.panel = ''; this.mandar(true); if (this.lugar !== 'centro') { this.cambioLugar = 0; this.ir('centro'); } this.decir(`Aquí te llamas ${escribeApodo(this.apodo)}`);
		} catch (e) { if (this.sala?.plaza) { this.sala = null; this.decir(e instanceof Error && e.message !== 'puerta' ? e.message : 'No se pudo llegar a la plaza'); } }
	}
	otroApodo() { const a = escribeApodo(this.apodo); do this.apodo = apodoNuevo(); while (escribeApodo(this.apodo) === a); this.mandar(true); }
	/** Invitar a alguien de la plaza a mi casa. Solo entra si acepta, y solo esa persona. */
	async convidar(id: string) {
		const v = this.visitas.get(id); if (!v || !this.sala?.plaza) return; if (this.oferta && this.oferta.hasta > this.t) { this.decir('Espera a que te conteste'); return; }
		const { codigo, clave } = await abrirGrupo(); this.oferta = { id, codigo, clave, hasta: this.t + 25 }; this.canal?.enviar({ t: 'invita', c: codigo }, id); this.panel = ''; this.persona = null; this.decir(`Le dijiste a ${v.nombre} que venga a tu casa`);
	}
	responder(si: boolean) { const q = this.convite; this.convite = null; if (!q || !this.sala?.plaza) return; this.canal?.enviar({ t: 'responde', si }, q.id); if (si) setTimeout(() => void this.abrirSala(q.codigo, false, '', true), 150); }
	/** Dejar de ver a alguien. No se entera. */
	ocultar(id: string) { this.ocultos.add(id); this.quitar(id); this.persona = null; if (this.panel === 'persona') this.panel = ''; if (this.convite?.id === id) this.convite = null; this.decir('Ya no le vas a ver'); }
	echar(id: string) {
		const v = this.visitas.get(id); if (!v || !this.sala) return; this.canal?.sacar(id); this.ocultos.add(id); this.quitar(id); this.persona = null; if (this.panel === 'persona') this.panel = '';
		this.decir(this.sala.plaza ? 'Listo. Si más personas lo piden, sale de la plaza' : `${v.nombre} salió de tu casa`);
	}
	private quitar(id: string) { this.visitas.get(id)?.actor.irse(); this.visitas.delete(id); if (this.sala) this.sala.gente = this.sala.gente.filter((q) => q.id !== id); }
	salirDeSala() { if (!this.sala && !this.canal) return; this.juntos.todosFuera(); this.juntos.fiesta = null; if (this.panel === 'regalo' || this.panel === 'dupla') this.panel = ''; this.canal?.cerrar(); this.canal = null; for (const v of this.visitas.values()) v.actor.irse(); this.visitas.clear(); this.burbujas = []; const era = !!this.ajena, grupo = this.enGrupo; this.yendo = null; this.sala = null; this.ajena = null; this.convite = null; this.persona = null; this.oferta = null; this.duenoId = ''; if (this.panel === 'persona') this.panel = ''; this.decoran = this.p.ajustes.decoran; this.pila = []; this.deshacerN = 0; if (grupo && (era || this.lugar === 'pueblito')) { this.anfitrion = ''; this.cambioLugar = 0; this.version++; this.objetos.clear(); const b = VIVIENDAS[this.p.casa.tipo].barrio; this.ir(b, true, this.entradaDe(b)); } else if (era) { this.version++; this.objetos.clear(); this.ir('casa', true); } else if (esFuera(this.lugar) && !this.abre(this.lugar)) { this.cambioLugar = 0; this.ir('calle', true, [0, 5.2]); } }
	ponerDecoran(si: boolean) { if (!this.anfitrion) this.decoran = si; if (!this.sala?.anonima) this.p.ajustes.decoran = si; this.mandar(true); this.guardarPronto(); }
	private pedirCasa(id = this.anfitrion) { if (reloj() - this.pidio < 2) return; this.pidio = reloj(); if (id) this.canal?.enviar({ t: 'dame', v: id }, id); else this.canal?.enviar({ t: 'dame' }); }
	// ── El pueblito ──
	/** A quién le toqué la puerta, y hasta cuándo espero. */
	private yendo: { id: string; hasta: number } | null = null; private alEntrar: (() => void) | null = null; private loteAjeno = 0; private escogeEn = 0;
	/** Pone en el plano las casas que hay. Si una me cae encima, me aparto. */
	private repoblar() { poblar(Array.from({ length: LOTES }, (_, k) => { const q = this.pueblo.enLote(k); return q === 'yo' ? this.p.casa : (q?.por ?? null); })); if (this.lugar === 'pueblito' && !this.pisable(this.yo.x, this.yo.z, 0.18)) [this.yo.x, this.yo.z] = this.hueco(this.yo.x, this.yo.z); }
	/** Dónde está cada quien, visto desde la casa donde estoy. */
	private ubicar() { const mia = this.anfitrion || this.canal?.yo; for (const v of this.visitas.values()) if (v.en) v.lugar = v.en === mia ? (v.alto ? 'arriba' : 'casa') : `casa:${v.en}`; }
	cerrarPuerta(si: boolean) { this.cerrada = si; this.sonido.son(si ? 'puerta' : 'toque'); this.mandar(true); }
	private enElPueblito(c: (id: string, texto: string, x: number, y: number, z: number, r: number, hace: () => void) => void) {
		for (let k = 0; k < LOTES; k++) { const q = this.pueblo.enLote(k), [x, z] = enLote(k, 0, q ? 0.55 : 0.2); if (q === 'yo') c('p:casa', 'Entrar a mi casa', x, 0.95, z, 1.5, () => this.ir('casa')); else if (q) c(`h:${q.id}`, q.cerrada ? `${q.nombre} cerró su puerta` : `Entrar a casa de ${q.nombre}`, x, 0.95, z, 1.5, () => this.tocarPuerta(q.id)); else c(`l:${k}`, 'Invitar a alguien a este lote', x, 0.7, z, 1.1, () => { this.panel = 'amigos'; this.sonido.son('toque'); }); }
	}
	/** Tocar la puerta de alguien: su casa llega en ese momento, tal como la tiene. */
	tocarPuerta(id: string) { const v = this.pueblo.otros.get(id); if (!v || this.yendo) return; if (v.cerrada) { this.sonido.son('no'); this.decir(`${v.nombre} tiene la puerta cerrada por ahora`); return; } this.yendo = { id, hasta: reloj() + 9 }; this.pidio = -9; this.pedirCasa(id); this.sonido.son('toque'); }
	private entrarA(id: string, casa: Casa, viven: Mascota[]) {
		const v = this.pueblo.otros.get(id); this.yendo = null; if (!v || v.cerrada || this.lugar !== 'pueblito' || this.cambioLugar > 0) return;
		this.alEntrar = () => { this.anfitrion = id; this.loteAjeno = v.lote; this.ajena = casa; this.decoran = v.decoran; this.pideFoto = { hasta: 0, veces: new Map() }; this.manada.recibir(viven); this.pila = []; this.deshacerN = 0; this.version++; this.objetos.clear(); this.decir(`Estás en casa de ${v.nombre}`); };
		this.ir('casa');
	}
	private dejarAjena() { if (!this.anfitrion) return; this.anfitrion = ''; this.ajena = null; this.decoran = this.p.ajustes.decoran; this.pila = []; this.deshacerN = 0; this.version++; this.objetos.clear(); }
	/** Lo que hay que atender en cada cuadro mientras hay grupo. */
	private pasoGrupo() {
		if (!this.enGrupo || !this.canal) return; const t = reloj();
		if (this.pueblo.mio < 0 && this.escogeEn && t > this.escogeEn) {
			this.pueblo.elige(); this.repoblar(); this.mandar(true); this.sala!.estado = 'lista'; const de = [...this.pueblo.otros.values()].sort((a, b) => a.lote - b.lote)[0];
			this.decir(de ? `Llegaste al pueblito de ${de.nombre}. Tu casa ya está ahí` : 'Llegaste al pueblito'); if (this.pantalla === 'jugando') this.ir('pueblito');
		}
		if (this.yendo) { const v = this.pueblo.otros.get(this.yendo.id); if (t > this.yendo.hasta) { this.yendo = null; this.decir(`${v?.nombre ?? 'Nadie'} no abrió. Prueba otra vez`); } else if (reloj() - this.pidio > 3) this.pedirCasa(this.yendo.id); }
		// Se fue o cerró: a la calle, con cuidado.
		if (this.anfitrion && this.cambioLugar <= 0) { const v = this.pueblo.otros.get(this.anfitrion); if (!v || v.cerrada) { this.decir(v ? `${v.nombre} cerró su puerta` : 'Se fue quien vive aquí, y su casa se cerró'); this.ir('pueblito'); } }
	}
	/** Mi casa entera, para quien está en mi puerta o para que todos la tengan igual. */
	private darCasa(a?: string) { for (const q of trozos({ casa: paraVisita($state.snapshot(this.p.casa) as Casa), viven: this.p.mascotas.filter((m) => m.n !== this.p.conmigo).map(cuentaMascota) })) this.canal?.enviar(q, a); }
	/** Se comparan ya leídos: así da igual en qué orden se escribió cada mueble. */
	private huellaCasa(c: Casa) { return huellaDe(($state.snapshot(c.objetos) as Objeto[]).map(leerObjeto)); }
	private miHuella = { t: -9, h: 0 };
	private huellaMia() { if (reloj() - this.miHuella.t > 0.4) this.miHuella = { t: reloj(), h: this.huellaCasa(this.p.casa) }; return this.miHuella.h; }
	private mandado = { l: '', q: '', t: 0, ropa: '', tRopa: -99 };
	/** Cuenta cómo estoy. Si no cambió nada, casi no habla: la ropa va solo cuando cambia, cuando llega alguien y de vez en cuando. */
	private mandar(ya = false) {
		const S = this.sala; if (!this.canal || !S || (!ya && this.lugar === this.mandado.l && reloj() - this.mandoEstado < (!this.enGrupo ? (S.plaza ? 0.15 : 0.1) : [...this.visitas.values()].some((v) => v.lugar === this.lugar) ? 0.15 : 1))) return; this.mandado.l = this.lugar; const ahora = (this.mandoEstado = reloj()), r = (v: number) => Math.round(v * 100) / 100, a = this.yo, M = this.mandado;
		const aqui = !S.plaza || (this.lugar === 'centro' && !this.trabajo && this.panel !== 'vestir'), donde = aqui ? { l: this.lugar, ...(this.enGrupo && this.enCasa ? { en: this.anfitrion || this.canal.yo } : {}), x: r(a.x), y: r(a.y), z: r(a.z), g: r(a.meta), m: r(a.marcha), a: a.gesto, f: this.dijo.f, fn: this.dijo.n, mo: a.monta ? `${a.monta}|${a.pintura.a}|${a.pintura.b}` : '', pa: this.cuentaMia() } : { l: 'fuera' };
		const quien = S.plaza ? { nn: [...this.apodo] } : { ...(S.anonima ? { nn: [...this.apodo] } : { n: this.p.nombre === 'Vecino' || !this.p.nombre ? escribeApodo(this.apodo) : this.p.nombre }), d: S.soyDueno ? 1 : 0, ...(this.enGrupo ? anuncio(this.pueblo.mio, this.p.casa, this.cerrada, this.p.ajustes.decoran, this.huellaMia()) : { dc: this.decoran ? 1 : 0, h: S.soyDueno ? this.huellaMia() : 0 }) }, q = JSON.stringify([quien, donde]);
		if (!ya && q === M.q && ahora - M.t < 2) return; M.q = q; M.t = ahora;
		const ropa = JSON.stringify($state.snapshot(this.p.aspecto)), viste = ya || ropa !== M.ropa || ahora - M.tRopa > 5; if (viste) { M.ropa = ropa; M.tRopa = ahora; }
		this.canal.estado({ ...quien, ...donde, ...(viste ? { ap: ropa } : {}), ...((this.enGrupo ? this.pueblo.mio >= 0 && !this.pueblo.reloj : S.soyDueno) ? { du: this.p.dia, hr: r(this.p.hora) } : {}) });
	}
	private cuentaMia() { const m = this.p.mascotas.find((q) => q.n === this.p.conmigo); return m ? cuentaMascota(m) : ''; }
	private llegaEstado(id: string, q: unknown) {
		const S = this.sala, e = (S?.plaza ? limpiarEstado(q) : q) as Record<string, unknown> | null; if (!S || !e || typeof e !== 'object' || this.ocultos.has(id)) return;
		const n = (v: unknown, a: number, b: number) => topar(Number(v) || 0, a, b), nombre = S.anonima ? escribeApodo(leerApodo(e.nn)) : nombreLimpio(e.n) || 'Amigo', ap = typeof e.ap === 'string' && e.ap.length < 2600 ? e.ap : '';
		let v = this.visitas.get(id);
		if (!v) {
			if (this.visitas.size >= (S.plaza ? TOPE_PLAZA : TOPE_CASA) - 1 || (S.plaza && !ap)) return;
			let a: unknown = null; try { a = JSON.parse(ap); } catch { /* aspecto dañado */ }
			const actor = new Actor(this.ropero, leerAspecto(a), nombre); actor.x = n(e.x, -20, 20); actor.z = n(e.z, -20, 20);
			v = { actor, lugar: '', en: '', x: actor.x, y: 0, z: actor.z, giro: 0, marcha: 0, gesto: '', nombre, aspecto: ap, dice: '', hasta: 0 }; this.visitas.set(id, v); if (!S.plaza) { this.sonido.son('llega'); this.decir(`${nombre} llegó`); } this.mandar(true);
		}
		if (ap && ap !== v.aspecto) { v.aspecto = ap; try { v.actor.vestir(leerAspecto(JSON.parse(ap))); } catch { /* se queda como estaba */ } }
		v.nombre = v.actor.nombre = nombre; v.en = this.enGrupo && esHogar(String(e.l)) ? String(e.en ?? '').slice(0, 40) || id : ''; v.alto = e.l === 'arriba'; const l = v.en ? (v.en === (this.anfitrion || this.canal?.yo) ? (v.alto ? 'arriba' : 'casa') : `casa:${v.en}`) : String(e.l) === 'granja' ? 'fuera' : ['calle', 'centro', 'cerro', 'playa', 'pueblito', 'casa', 'arriba', 'muebleria', 'ropa', 'fuera'].includes(String(e.l)) || esInterior(String(e.l)) ? String(e.l) : 'calle'; if (l === 'fuera') { v.lugar = l; S.gente = this.genteAqui(); return; } if (l !== v.lugar) { v.lugar = l; v.actor.x = n(e.x, -40, 40); v.actor.z = n(e.z, -40, 40); if (esHogar(l)) v.actor.y = n(e.y, -2, 3); }
		v.x = n(e.x, -40, 40); v.y = n(e.y, -2, 3); v.z = n(e.z, -40, 40); if (v.pa !== e.pa) { v.pa = e.pa; this.manada.trae(id, oyeMascota(e.pa), v.x, v.z); } v.giro = n(e.g, -50, 50); v.marcha = n(e.m, 0, 1); { const [q, a, b] = String(e.mo ?? '').split('|'), f = VEHICULO.get(q as Vehiculo); v.actor.monta = f ? f.id : ''; if (f) { v.actor.pintura = { a: Math.floor(n(a, 0, 0xffffff)), b: Math.floor(n(b, 0, 0xffffff)) }; v.actor.rapidez = v.marcha * f.v; } }
		const g = GESTOS_EN_LINEA.includes(String(e.a)) ? (String(e.a) as Gesto) : ''; if (g !== v.gesto) { v.gesto = g; v.actor.hacer(g); }
		const fn = `${e.fn}|${e.f}`; if (fn !== v.dice) { const primera = v.dice === ''; v.dice = fn; if (!primera && FRASES[Number(e.f)]) { v.hasta = this.t + 3.5; this.sonido.son('habla', 0.3); } }
		if (this.enGrupo) {
			const cambia = this.pueblo.llega(id, nombre, e), P = this.pueblo.otros.get(id); if (this.pueblo.mio < 0) this.escogeEn ||= reloj() + 1.2; else if (this.pueblo.acomoda(this.canal?.yo ?? '')) { this.repoblar(); this.mandar(true); }
			if (cambia) this.repoblar(); if (e.d === 1) this.duenoId = id; if (P && this.pueblo.reloj === id && e.du !== undefined) { this.horaAjena = n(e.hr, 0, 24); this.diaAjeno = Math.floor(n(e.du, 0, 1e6)); }
			if (P && this.anfitrion === id) { this.decoran = P.decoran; this.compara(P.huella); }
		} else if (e.d === 1 && !S.soyDueno) {
			S.dueno = nombre; this.duenoId = id; this.decoran = e.dc === 1; this.horaAjena = n(e.hr, 0, 24); this.diaAjeno = Math.floor(n(e.du, 0, 1e6));
			if (!this.ajena) this.pedirCasa(); else this.compara(Number(e.h));
		}
		S.gente = this.genteAqui();
	}
	private genteAqui() { return [...this.visitas].map(([k, q]) => ({ id: k, nombre: q.nombre, lugar: q.lugar })); }
	private ultimaHuella = 0;
	/** Si mi copia de la casa ajena se quedó distinta, se pide otra vez. */
	private compara(h: number) { if (this.agarre || reloj() - this.revisoCasa <= 2.5) return; this.revisoCasa = reloj(); setTimeout(() => { if (this.ajena && !this.agarre && this.huellaCasa(this.ajena) !== h && this.ultimaHuella === h) this.pedirCasa(); this.ultimaHuella = h; }, 700); }
	private llegaMensaje(id: string, q: unknown) {
		const m = q as { t?: string; v?: string; c?: Cambio; id: string; k: number; n: number; d: string }; if (!this.sala || !m || typeof m !== 'object' || this.ocultos.has(id)) return;
		if (this.sala.plaza) {
			const v = this.visitas.get(id), w = q as { c?: unknown; si?: unknown }; if (!v) return;
			if (m.t === 'invita' && typeof w.c === 'string' && /^[a-z0-9]{8}$/.test(w.c) && !this.convite && !this.turno) { this.convite = { id, nombre: v.nombre, codigo: w.c }; this.sonido.son('llega'); }
			else if (m.t === 'responde' && this.oferta?.id === id && this.oferta.hasta > this.t) { const o = this.oferta; this.oferta = null; if (w.si !== true) { this.decir(`${v.nombre} no puede ir ahora`); return; } if (this.turno) return; void this.abrirSala(o.codigo, true, o.clave, true).then(() => { if (this.sala?.codigo === o.codigo) { this.panel = ''; this.ir('casa'); } }); }
			return;
		}
		if (m.t === 'fuera' && id === this.duenoId && (q as { a?: unknown }).a === this.canal?.yo) { this.decir('Quien vive en esa casa cerró la puerta.'); this.salirDeSala(); return; }
		if (this.enGrupo) { this.recadoDelGrupo(id, m); return; }
		if (m.t === 'dame' && this.sala.soyDueno) { for (const q of trozos({ casa: paraVisita($state.snapshot(this.p.casa) as Casa), viven: this.p.mascotas.filter((m) => m.n !== this.p.conmigo).map(cuentaMascota) })) this.canal?.enviar(q); return; }
		if (m.t === 'damefoto' && this.sala.soyDueno) { const f = (q as { f?: unknown }).f, u = fotoColgada(this.p.casa, f); if (u) for (const e of trozos({ foto: f, u })) this.canal?.enviar(e); return; }
		if (m.t === 'trozo' && !this.sala.soyDueno) {
			const r = this.junta.poner(id, m) as { casa?: unknown; viven?: unknown; foto?: unknown; u?: unknown } | null;
			if (typeof r?.foto === 'string' && typeof r.u === 'string' && this.ajena?.objetos.some((o) => o.f === r.foto) && ES_FOTO.test(r.u)) { (this.ajena.fotos ??= {})[r.foto] = r.u; this.pideFoto.hasta = 0; this.version++; return; }
			if (!r?.casa) return;
			const primera = !this.ajena, tenia = primera ? {} : this.ajena?.fotos ?? {}; if (primera) this.pideFoto = { hasta: 0, veces: new Map() };
			this.ajena = leerCasa(r.casa, 'amigo'); this.ajena.fotos = { ...tenia }; if (Array.isArray(r.viven)) this.manada.recibir(r.viven.slice(0, 6).map(oyeMascota).filter((q): q is Mascota => !!q)); this.version++; this.objetos.clear(); this.sel = null;
			if (primera) { this.pila = []; this.deshacerN = 0; this.sala.estado = 'lista'; this.decir(`Estás en casa de ${this.sala.dueno === '?' ? 'tu amigo' : this.sala.dueno}`); this.ir('casa'); }
			return;
		}
		if (m.t === 'c' && m.c && typeof m.c === 'object') {
			// Si aquí no decoran las visitas, el dueño no hace caso y manda la casa como es.
			if (this.sala.soyDueno && !this.decoran) { for (const q of trozos({ casa: paraVisita($state.snapshot(this.p.casa) as Casa) })) this.canal?.enviar(q); return; }
			const c = this.limpio(m.c); if (!c || (!this.sala.soyDueno && !this.ajena)) return;
			if (aplicar(this.hogar, c)) { this.version++; if (this.sel !== null && !this.elegido) this.sel = null; if (!this.ajena) this.guardarPronto(); }
			// Algo que aquí no existe, como un mueble recién comprado: se pide la casa otra vez.
			else if (this.ajena && c.t === 'pon') this.pedirCasa();
		}
	}
	/** Regalos, fiestas con piñata y trabajos en pareja. */
	readonly juntos = new Juntos(((yo: Juego) => ({
		get p() { return yo.p; }, get completa() { return yo.completa; }, get t() { return yo.t; }, get yo() { return yo.miId; }, get casaDe() { return !yo.enCasa ? '' : yo.anfitrion || (yo.ajena ? 'otra' : yo.miId); },
		nombre: (id: string) => yo.visitas.get(id)?.nombre ?? 'Tu amigo', enMiCasa: () => 1 + [...yo.visitas.values()].filter((v) => v.en === yo.miId).length, envia: (m: object, para?: string) => { if (yo.enGrupo) yo.canal?.enviar(m, para); },
		dice: (t: string) => yo.decir(t), suena: (q: 'logro' | 'moneda' | 'llega' | 'zas' | 'no') => { yo.sonido.son(q); if (q === 'moneda') yo.premio++; }, llego: (titulo: string, texto: string, id: string) => { yo.version++; if (yo.turno || yo.fiesta) yo.decir(titulo); else yo.fiesta = { titulo, texto, ids: [id] }; yo.sonido.son('logro'); },
		revienta: () => { const [x, z] = yo.dePinata; for (let k = 0; k < 3; k++) { yo.lluvia(x, 1.9, z, T.pBrillo, [0xff7fa4, 0xffd98a, 0x35c3b8, 0xa57be8, 0x86cf5b], 22); yo.lluvia(x, 1.7, z, T.pCorazon, [0xef3f6b, 0xffb52e], 6); } }, guarda: () => yo.guardarPronto()
	}))(this));
	private get miId() { return this.canal?.yo ?? 'yo'; }
	/** De dónde cuelga la piñata: frente a la puerta, igual para todos los que están en la casa. */
	private get dePinata(): [number, number] { const s = this.sitioEn('casa', this.hogar); return [topar(s.puerta, s.x0 + 1.2, s.x1 - 1.2), s.z1 - 2.6]; }
	private fPinata: Figura | null = null;
	/** Con qué amigo puedo hacer algo de cerca. */
	amigo(id: string) { const v = this.visitas.get(id); if (!v) return; this.persona = { id, nombre: v.nombre }; this.yo.meta = Math.atan2(v.actor.x - this.yo.x, v.actor.z - this.yo.z); this.panel = 'persona'; this.sonido.son('toque'); }
	/** Abre el trabajo que acordé con alguien. */
	enPareja(o: Oficio | null) { if (!o) return; this.persona = null; this.fiesta = null; const q = this.juntos.pareja; if (this.trabajo) this.dejarTurno(); this.juntos.pareja = q; this.panel = ''; this.ofrecer(o); }
	/** Un recado entre amigos del grupo: cada quien responde por su casa. */
	private recadoDelGrupo(id: string, m: { t?: string; v?: string; c?: Cambio; id: string; k: number; n: number; d: string; f?: unknown }) {
		const yo = this.canal?.yo ?? '', P = this.pueblo.otros.get(id);
		if (m.t === 'dame') { if (!this.cerrada && (m.v === yo || (m.v === undefined && this.sala!.soyDueno))) this.darCasa(id); return; }
		if (m.t === 'damefoto') { const u = fotoColgada(this.p.casa, m.f); if (u && !this.cerrada) for (const e of trozos({ foto: m.f, u })) this.canal?.enviar(e, id); return; }
		if (m.t === 'trozo') {
			const r = this.junta.poner(id, m) as { casa?: unknown; viven?: unknown; foto?: unknown; u?: unknown } | null; if (!r || !P) return;
			if (typeof r.foto === 'string' && typeof r.u === 'string') { if (this.anfitrion === id && this.ajena?.objetos.some((o) => o.f === r.foto) && ES_FOTO.test(r.u)) { (this.ajena.fotos ??= {})[r.foto] = r.u; this.pideFoto.hasta = 0; this.version++; } return; }
			if (!r.casa) return; const casa = leerCasa(r.casa, 'amigo'), viven = Array.isArray(r.viven) ? r.viven.slice(0, 6).map(oyeMascota).filter((q): q is Mascota => !!q) : [];
			if (this.yendo?.id === id) this.entrarA(id, casa, viven); else if (this.anfitrion === id) { casa.fotos = { ...this.ajena?.fotos }; this.ajena = casa; this.manada.recibir(viven); this.version++; this.objetos.clear(); this.sel = null; }
			return;
		}
		if (m.t !== 'c') { this.enPareja(this.juntos.oye(id, m, !!this.turno || this.panel === 'vestir' || !this.daTrabajo((m as { o?: Oficio }).o ?? 'raspados'))); return; }
		if (!m.c || typeof m.c !== 'object') return;
		// En mi casa mando yo: si aquí no decoran las visitas, o no está adentro, se le manda la casa como es.
		if (m.v === yo) { if (!this.p.ajustes.decoran || this.cerrada || this.visitas.get(id)?.en !== yo) { this.darCasa(); return; } const c = this.limpio(m.c, this.p.casa); if (c && aplicar(this.p.casa, c)) { this.version++; if (this.sel !== null && !this.elegido) this.sel = null; this.guardarPronto(); } return; }
		if (!this.ajena || m.v !== this.anfitrion || (id !== m.v && !this.pueblo.otros.get(m.v)?.decoran)) return;
		const c = this.limpio(m.c, this.ajena); if (c && aplicar(this.ajena, c)) { this.version++; if (this.sel !== null && !this.elegido) this.sel = null; } else if (c?.t === 'pon') this.pedirCasa();
	}
	/** Un cambio que viene de afuera se revisa antes de creerle. */
	private limpio(c: Cambio, casa: Casa = this.hogar): Cambio | null {
		if (c.t === 'pon') { const o = leerObjeto(c.o); return o ? { t: 'pon', o } : null; }
		if (c.t === 'guarda') return Number.isInteger(c.n) ? { t: 'guarda', n: c.n } : null;
		const base = $state.snapshot(casa) as Casa;
		if (c.t === 'cuarto' && Number.isInteger(c.k) && c.k >= 0) { const de = (q: Casa) => (c.k < ARRIBA ? q.cuartos : (q.arriba ?? [])), k = c.k % ARRIBA; if (!de(base)[k]) return null; de(base)[k] = c.c; const l = de(leerCasa(base, ''))[k]; return l ? { t: 'cuarto', k: c.k, c: l } : null; }
		if (c.t === 'fachada') { base.fachada = c.f; return { t: 'fachada', f: leerCasa(base, '').fachada }; }
		return null;
	}
	private seFue(id: string) { const v = this.visitas.get(id); if (!v || !this.sala) return; v.actor.irse(); this.visitas.delete(id); this.sala.gente = this.sala.gente.filter((q) => q.id !== id); if (this.persona?.id === id) { this.persona = null; if (this.panel === 'persona') this.panel = ''; } if (this.convite?.id === id) this.convite = null; if (this.sala.plaza) return; this.decir(`${v.nombre} se fue`); this.juntos.seFue(id); if (this.enGrupo) { this.pueblo.seFue(id); if (this.yendo?.id === id) this.yendo = null; this.repoblar(); return; } if (!this.sala.soyDueno && id === this.duenoId) { this.decir(`${v.nombre} cerró su casa`); this.salirDeSala(); } }

	// ── Chispas ──
	chispa(x: number, y: number, z: number, vx: number, vy: number, vz: number, losa: number, c: number, vida: number, tam: number) { if (this.chispas.length < (this.quieto ? 24 : 150)) this.chispas.push({ x, y, z, vx, vy, vz, losa, c: rgb(c), vida, v0: vida, tam }); }
	lluvia(x: number, y: number, z: number, losa: number, c: number[], n: number) { for (let k = 0; k < n; k++) this.chispa(x + (Math.random() - 0.5) * 0.6, y + Math.random() * 0.2, z + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.7, 0.9 + Math.random() * 0.7, (Math.random() - 0.5) * 0.7, losa, c[k % c.length], 1 + Math.random() * 0.5, 0.13); }

	// ── Cada cuadro ──
	private paso(dt: number, ms: number) {
		untrack(() => {
			this.t += dt; this.cuadro++;
			this.juntos.paso(); this.ofreceRegalo(); if (this.guardarEn && this.t > this.guardarEn) this.guardar();
			if (this.pantalla === 'jugando') { this.p.hora = this.p.hora + dt * (24 / 1200); if (this.p.hora >= 24) { this.p.hora -= 24; this.p.dia++; if (!this.deVisitaFuera) this.amanece(); } if (this.sala?.plaza) { const q = horaDePlaza(Date.now()); this.diaAjeno = q.dia; this.horaAjena = q.hora; } this.andar(dt); }
			if (this.trabajo && this.turno?.fase === 'juego' && !this.turno.sale) { this.trabajo.paso(dt); this.anotarTurno(); if (this.trabajo.acabo) this.cobrar(); }
			if (this.desfile) { this.desfile.paso(dt); if (this.desfile.fin && !this.fallo) this.veredicto(); }
			this.vecindad(dt); if (!this.trabajo) this.apartarse(dt); if (this.pantalla === 'jugando' && !this.trabajo) this.manada.paso(dt, this.t, this.visitas, this.muebleOcupado(), this.asientoMascota);
			if (this.brinca > 0) this.brincar(dt); if (this.lugar === 'playa' && this.pantalla === 'jugando') { if (this.p.monta && this.yo.y < -0.7) this.p.monta = ''; this.playa?.paso(dt, this.t); } if (this.lugar === 'granja' && this.pantalla === 'jugando') this.finca?.paso(dt, this.t); this.yo.ocupado = !!this.trabajo; this.yo.paso(dt, this.t);
			for (const v of this.visitas.values()) { v.actor.seguir(v.x, v.lugar === this.lugar && v.actor.monta !== 'lancha' ? Math.max(v.y, this.suelo(v.x, v.z)) : v.y, v.z, v.giro, dt); v.actor.marcha = v.marcha; v.actor.paso(dt, this.t); }
			if (this.lugar === 'arriba' && !this.escalera && this.cambioLugar <= 0) this.ir('casa', true); this.pasoGrupo(); this.mandar();
			if (this.porMedir) { this.porMedir = false; this.medir(); }
			this.dibujar(dt);
			if (this.retratos.pendientes) this.retratos.paso(this.nivel === 'baja' ? 5 : 9);
			if (!this.listo) { this.listo = ms; document.documentElement.dataset.listo = String(Math.round(ms)); }
			if (this.p.ajustes.calidad === 'auto' && !document.hidden && this.ajuste.cuadro(dt, 27)) this.porMedir = true;
			if (this.cuadro % 30 === 0) this.fps = Math.round(this.ajuste.fps);
		});
	}
	private andar(dt: number) {
		this.yo.monta = this.montado; if (this.yo.monta) this.yo.pintura = this.p.garaje[this.yo.monta]!; this.vuelta();
		const y = this.yo, tk = (a: string, b: string) => (this.teclas.has(a) || this.teclas.has(b) ? 1 : 0), quieto = (this.panel !== '' && this.panel !== 'gestos') || !!this.vende;
		let mx = tk('KeyD', 'ArrowRight') - tk('KeyA', 'ArrowLeft') + this.fuerza[0], mz = tk('KeyW', 'ArrowUp') - tk('KeyS', 'ArrowDown') + this.fuerza[1];
		if (this.panel === 'decorar' && (mx || mz)) { const c = Math.cos(this.giroCam), s = Math.sin(this.giroCam), S = this.dentro; this.camX = topar(this.camX + (mx * c - mz * s) * dt * 5, S.x0, S.x1); this.camZ = topar(this.camZ + (-mx * s - mz * c) * dt * 5, S.z0, S.z1); }
		if (quieto || this.cambioLugar > 0) { mx = mz = 0; }
		let l = Math.hypot(mx, mz), dx = 0, dz = 0;
		if (l > 0.05) { if (this.sentado) this.pararse(); this.ruta = []; this.alLlegar = null; this.destino = null; if (this.panel === 'gestos') this.panel = ''; const c = Math.cos(this.giroCam), s = Math.sin(this.giroCam); dx = (mx * c - mz * s) / l; dz = (-mx * s - mz * c) / l; l = Math.min(1, l); }
		else if (this.ruta.length && !quieto) { const [a, b] = this.ruta[0]; dx = a - y.x; dz = b - y.z; const d = Math.hypot(dx, dz); if (d < (this.yo.monta ? 0.28 : 0.09)) { this.ruta.shift(); if (!this.ruta.length) { const f = this.alLlegar; this.alLlegar = null; f?.(); } l = 1; dx = dz = 0; } else { dx /= d; dz /= d; l = 1; } }
		else l = 0;
		const ve = this.yo.monta ? VEHICULO.get(this.yo.monta)! : null;
		if (ve) { this.rodar(ve, dx, dz, l, dt); this.aMano(quieto); return; }
		this.vel = [0, 0]; y.rapidez = 0;
		const v = 2.75, meta = dx || dz ? l : this.ruta.length ? 1 : 0; y.marcha = hacia(y.marcha, meta, 12, dt);
		if (dx || dz) {
			if (y.gesto && y.gesto !== 'sentado') y.hacer('');
			y.meta = Math.atan2(dx, dz); const p = v * l * dt, x0 = y.x, z0 = y.z, ya = this.pisable(y.x, y.z, 0.17);
			if (!ya || this.pisable(y.x + dx * p, y.z, 0.18)) y.x += dx * p;
			if (!ya || this.pisable(y.x, y.z + dz * p, 0.18)) y.z += dz * p;
			if (this.ruta.length && Math.hypot(y.x - x0, y.z - z0) < p * 0.2) { this.atasco += dt; if (this.atasco > 0.4) { this.ruta = []; const f = this.alLlegar; this.alLlegar = null; f?.(); } }
			const e = this.escalera, sube = e ? subido(e, y.x, y.z) : null; if (sube !== null && (this.piso ? sube < 0.47 : sube > 0.53)) this.cambiarPiso(this.piso ? 0 : 1);
			y.y = this.suelo(y.x, y.z);
			this.pasoSon += p; if (this.pasoSon > 0.62) { this.pasoSon = 0; this.sonido.son('paso', this.calle ? 1 : 0); }
		}
		this.aMano(quieto);
	}
	/** Montado: la velocidad llega de a poquito y frena igual, según el vehículo. */
	private rodar(ve: { v: number; agarre: number }, dx: number, dz: number, l: number, dt: number) {
		const y = this.yo, V = this.vel, u = this.ruta.at(-1), llega = u ? Math.min(1, 0.22 + Math.hypot(u[0] - y.x, u[1] - y.z) * 0.6) : 1, k = 1 - Math.exp(-ve.agarre * (this.ruta.length ? 2.4 : 1) * dt);
		V[0] += (dx * l * ve.v * llega - V[0]) * k; V[1] += (dz * l * ve.v * llega - V[1]) * k;
		if (!dx && !dz && Math.hypot(V[0], V[1]) < 0.05) V[0] = V[1] = 0;
		const x0 = y.x, z0 = y.z, ya = this.pisable(y.x, y.z, 0.17), px = V[0] * dt, pz = V[1] * dt;
		if (!ya || this.pisable(y.x + px, y.z, 0.2)) y.x += px; else V[0] *= -0.15;
		if (!ya || this.pisable(y.x, y.z + pz, 0.2)) y.z += pz; else V[1] *= -0.15;
		const r = Math.hypot(V[0], V[1]); y.rapidez = r; y.marcha = hacia(y.marcha, Math.min(1, r / ve.v), 8, dt); if (r > 0.25) y.meta = Math.atan2(V[0], V[1]);
		if (this.ruta.length && Math.hypot(y.x - x0, y.z - z0) < l * dt * 0.3) { this.atasco += dt; if (this.atasco > 0.6) { this.atasco = 0; this.ruta = []; const f = this.alLlegar; this.alLlegar = null; f?.(); } }
		y.y = this.navega ? NIVEL + 0.03 + Math.sin(this.t * 1.3) * 0.025 + r * 0.006 : this.suelo(y.x, y.z); if (this.navega && r > 1.2 && this.cuadro % 2 === 0) for (const s of [-1, 1]) this.chispa(y.x - Math.sin(y.giro) * 0.9 + Math.cos(y.giro) * s * 0.3, NIVEL + 0.06, y.z - Math.cos(y.giro) * 0.9 - Math.sin(y.giro) * s * 0.3, Math.cos(y.giro) * s * 0.7, 0.5, -Math.sin(y.giro) * s * 0.7, T.pBrillo, 0xffffff, 0.7, 0.14);
	}
	/** Qué hay a mano. */
	private aMano(quieto: boolean) {
		const y = this.yo;
		if (this.cuadro % 6 === 0) {
			let m: Cerca | null = null, d0 = 1e9;
			if (!quieto && this.cambioLugar <= 0) for (const c of this.cosas()) { const a = c.x - y.x, b = c.z - y.z, d = Math.hypot(a, b); if (d > c.r || c.callado) continue; const mira = (a * Math.sin(y.meta) + b * Math.cos(y.meta)) / (d || 1), q = d - mira * 0.35 - (c.id[0] === 'v' ? 0.3 : c.id[0] === 'a' ? -0.7 : 0); if (q < d0) { d0 = q; m = c; } }
			this.cercaDe = m; const t = this.sentado ? { id: 'pie', texto: 'Levantarme' } : m ? { id: m.id, texto: m.texto } : null;
			if (t?.id !== this.cerca?.id || t?.texto !== this.cerca?.texto) this.cerca = t;
		}
	}
	/** Lo que pasa en la playa. Llega con los moldes de los otros barrios. */
	private laPlaya: Orilla | null = null;
	private get playa(): Orilla | null { const j = this; return (this.laPlaya ??= this.mundo && new this.mundo.Orilla({ get p() { return j.p; }, get yo() { return j.yo; }, get hoy() { return j.hoy; }, pisable: this.pisable, molde: (f) => this.pintor.malla(f), son: (q, k) => this.sonido.son(q, k), decir: (t) => this.decir(t), pagar: (n) => this.pagar(n), guardar: () => this.guardarPronto(), lluvia: (...a) => this.lluvia(...a), chispa: (...a) => this.chispa(...a), sentarse: (x, y, z, g) => this.sentarse(x, y, z, g), ocupado: (x, z) => this.sentadoAhi(x, z), sentado: () => !!this.sentado, caminando: () => { this.p.monta = ''; }, gente: () => this.presentes() })); }
	/** Lo que pasa en la granja. También llega con los barrios. */
	private laFinca: Finca | null = null;
	get finca(): Finca | null { const j = this; return (this.laFinca ??= this.mundo && new this.mundo.Finca({ get p() { return j.p; }, get yo() { return j.yo; }, get completa() { return j.completa; }, get hora() { return j.p.dia * 24 + j.p.hora; }, get hoy() { return j.p.dia; }, get llueve() { return j.moja > 0.3; }, get gente() { return j.completa ? VECINOS.map((v) => v.id) : DEMO.vecinos; }, molde: (f) => this.pintor.malla(f), son: (q, k) => this.sonido.son(q, k), decir: (t) => this.decir(t), guardar: () => this.guardarPronto(), lluvia: (...a) => this.lluvia(...a), abrir: (q) => this.verGranja(q), cobro: () => { this.premio++; } })); }
	/** Qué hoja de la granja está abierta. */
	hojaGranja: HojaGranja = $state('semillas');
	verGranja(q: HojaGranja = 'semillas') { this.finca?.alDia(); this.hojaGranja = q; this.panel = 'granja'; this.sonido.son('toque'); }
	entregarPedido(k: number) { const q = entregar(this.p, k); if (!q) { this.sonido.son('no'); return; } const v = VECINO.get(q.de)!; this.premio++; this.sonido.son('logro'); this.querer(q.de, PUNTOS.pedido); this.decir(`${v.nombre} te pagó ${q.paga} y te dio las gracias`); this.guardarPronto(); }
	pasarPedido(k: number) { pasar(this.p.granja, k); this.sonido.son('quita'); this.guardarPronto(); }
	/** La primera vez que se llega a la granja se explica qué es. Después, al salir a la calle se dice si algo la espera. */
	private bienvenida(l: Lugar) {
		if (this.ajena || this.sala?.plaza) return;
		if (l === 'granja' && !this.p.granja.vino) { this.p.granja.vino = true; this.fiesta = { titulo: 'Esta granja es tuya', texto: 'Siembra, riega y cosecha. Trae una gallina, vende en el puesto y mejora la granja con lo que ganes. Nada se marchita: si te vas, te espera.', ids: [] }; this.guardarPronto(); }
		else if (l === 'calle' && this.p.guia >= 4) { if (!this.p.granja.vino) { if (!this.dijoGranja) this.decir('¿Ya viste tu granja? El caminito está al lado del muelle'); this.dijoGranja = true; } else { this.finca?.alDia(); const n = porRecoger(this.p.granja); if (n > 2 && n !== this.dijoListas) this.decir(`En tu granja hay ${n} cosas listas para recoger`); this.dijoListas = n; } }
	}
	private dijoGranja = false; private dijoListas = 0;
	private vecindad(dt: number) {
		const viva = this.encargo?.pide.t !== 'riega';
		this.fMatas.forEach((f, i) => { f.malla = this.mMata[viva || this.p.encargo!.regadas.includes(i) ? 1 : 0]; });
		this.revisaGente -= dt; const toca = this.revisaGente <= 0; if (toca) this.revisaGente = 0.4;
		const moja = this.moja > 0.25; if (this.invitado) { const i = this.invitado; if (this.ahora > i.hasta) { this.invitado = null; if (this.enCasa) this.decir(`${VECINO.get(i.id)!.nombre} se despide. ¡Qué rica visita!`); } else if (toca && this.ahora > i.cambia && this.charla?.quien !== i.id) this.invitado = { ...i, rincon: i.rincon + 1, cambia: this.ahora + 0.4 + Math.random() * 0.5, sitio: this.rinconDe() }; }
		for (const v of VECINOS) {
			const q = this.vecinos.get(v.id)!, a = q.a;
			if (toca) { const p = this.puesto(q); if (p.clave !== q.p.clave || p.lugar !== q.p.lugar) this.mudar(q, p); }
			if (q.lugar !== this.lugar) continue;
			// Con lluvia, afuera sale todo el mundo con sombrilla.
			if (toca) { const seco = !(moja && this.calle); if (seco !== q.seco) { q.seco = seco; a.vestir(seco ? v.aspecto : { ...v.aspecto, puesto: { ...v.aspecto.puesto, mano: { id: 'sombrilla', a: v.aspecto.puesto.arriba?.a ?? 0xef3f6b, b: 0xfff6e6, d: 'liso' } } }); } }
			const cerca = Math.hypot(this.yo.x - a.x, this.yo.z - a.z) < 1.7, hablando = this.charla?.quien === v.id;
			if (q.camino.length) {
				if (hablando) a.marcha = hacia(a.marcha, 0, 8, dt);
				else { const [x, z] = q.camino[0], dx = x - a.x, dz = z - a.z, d = Math.hypot(dx, dz), p = 1.7 * dt; if (a.gesto) a.hacer(''); a.marcha = hacia(a.marcha, 0.7, 8, dt); a.meta = Math.atan2(dx, dz); if (d <= p) { a.x = x; a.z = z; q.camino.shift(); if (!q.camino.length) { if (q.sale) q.lugar = q.p.lugar; this.asentar(q); if (q.lugar !== this.lugar) continue; } } else { a.x += (dx / d) * p; a.z += (dz / d) * p; } a.y = this.suelo(a.x, a.z); }
			} else if (q.p.pasea && !cerca && !hablando) {
				q.espera -= dt;
				if (q.espera < 0) { const l = q.p.pasea, [x, z] = l[q.ruta % l.length], dx = x - a.x, dz = z - a.z, d = Math.hypot(dx, dz); if (d < 0.1) { q.ruta = (q.ruta + 1) % l.length; q.espera = 5 + Math.random() * 7; } else { a.marcha = hacia(a.marcha, 0.5, 8, dt); a.meta = Math.atan2(dx, dz); a.x += (dx / d) * dt * 1.15; a.z += (dz / d) * dt * 1.15; a.y = this.suelo(a.x, a.z); } } else a.marcha = hacia(a.marcha, 0, 8, dt);
			} else { a.marcha = hacia(a.marcha, 0, 8, dt); q.espera -= dt; if (q.p.gesto && !a.gesto && (q.p.gesto === 'sentado' || (!hablando && q.espera < 0))) a.hacer(q.p.gesto); if (q.p.gesto !== 'sentado' && cerca && a.gesto !== 'baila') a.meta = Math.atan2(this.yo.x - a.x, this.yo.z - a.z); else if (!q.p.pasea) a.meta = q.p.giro; }
			a.paso(dt, this.t);
		}
		this.bailar(dt); this.llegue();
	}
	/** Quiénes están aquí conmigo, sin contar a `menos`. */
	private presentes(menos?: Actor): Actor[] { return [this.yo, ...[...this.visitas.values()].filter((v) => v.lugar === this.lugar).map((v) => v.actor), ...[...this.vecinos.values()].filter((q) => q.lugar === this.lugar).map((q) => q.a)].filter((a) => a !== menos); }
	/** ¿Ya hay alguien en ese asiento? */
	private sentadoAhi(x: number, z: number, menos: Actor = this.yo): boolean { return this.presentes(menos).some((a) => Math.hypot(a.x - x, a.z - z) < 0.42); }
	private bulto = (a: Actor): Bulto => [a.x, a.z, a.monta && a.monta !== 'patines' ? ANCHO.montado : ANCHO.persona];
	/** Nadie se mete dentro de otro. Los vecinos dan el paso; entre jugadores, cada aparato mueve a su persona. */
	private apartarse(dt: number) {
		const y = this.yo, quieto = (a: Actor) => a.gesto === 'sentado' || a.gesto === 'acostado' || a.gesto === 'baila', libre = (x: number, z: number) => this.pisable(x, z, 0.18);
		if (this.pantalla !== 'jugando' || this.navega) return;
		if (!this.sentado && !quieto(y)) y.y = this.suelo(y.x, y.z);
		VECINOS.forEach((v, k) => {
			const q = this.vecinos.get(v.id)!, a = q.a; if (q.lugar !== this.lugar || quieto(a)) return;
			if (aparta(a, ANCHO.persona, this.presentes(a).map(this.bulto), dt, libre, k + 1)) a.y = this.suelo(a.x, a.z);
			// Lo corrieron de su sitio: cuando se desocupa, vuelve.
			else if (!q.camino.length && !q.p.pasea && !q.p.gesto) { const dx = q.p.x - a.x, dz = q.p.z - a.z, d = Math.hypot(dx, dz); if (d > 0.08 && d < 3 && !this.presentes(a).some((o) => Math.hypot(o.x - q.p.x, o.z - q.p.z) < 0.7)) { const p = Math.min(d, dt * 0.7); if (!libre(a.x, a.z) || libre(a.x + (dx / d) * p, a.z + (dz / d) * p)) { a.x += (dx / d) * p; a.z += (dz / d) * p; a.y = this.suelo(a.x, a.z); a.marcha = 0.3; } } }
		});
		if (this.sentado || quieto(y) || this.panel === 'foto') return;
		// A mí solo me corren otros jugadores y quien no se puede mover.
		const otros = [...[...this.visitas.values()].filter((v) => v.lugar === this.lugar).map((v) => v.actor), ...[...this.vecinos.values()].filter((q) => q.lugar === this.lugar && quieto(q.a)).map((q) => q.a)];
		if (aparta(y, this.bulto(y)[2], otros.map(this.bulto), dt, libre, this.apodo[0] + this.apodo[1] * 20)) y.y = this.suelo(y.x, y.z);
	}
	/** Los muebles donde ya hay alguien sentado: ahí no se sube una mascota. */
	private muebleOcupado(): Set<number> { const s = new Set<number>(); if (!this.enCasa) return s; const g = this.presentes().filter((a) => a.gesto === 'sentado' || a.gesto === 'acostado'); if (g.length) for (const o of this.planta.objetos) if (g.some((a) => Math.hypot(a.x - o.x, a.z - o.z) < 1)) s.add(o.n); return s; }
	private revisaGente = 0;
	/** Dónde le toca estar: su horario, o tu casa si está de visita. */
	private puesto(q: Vive): Puesto { const id = [...this.vecinos].find(([, w]) => w === q)![0], i = this.invitado, w = this.trabajo; if (w && OFICIO.get(w.id)!.de === id) { const v = VECINO.get(id)!; return { clave: 'trabajo', lugar: v.lugar, x: v.x, z: v.z, giro: v.giro, hace: v.oficio }; } if (i?.id === id && !this.ajena && i.sitio) { const [x, z, giro, y, s, alto] = i.sitio; return { clave: `casa${i.rincon}`, lugar: alto ? 'arriba' : 'casa', x, z, giro, y, gesto: s ? 'sentado' : undefined, hace: 'De visita en tu casa' }; } const p = puestoDe(id, this.hoy, this.hora); if (p.lugar !== 'playa' && !ENTRADA.has(p.lugar) || (this.mundo && this.abre(ENTRADA.get(p.lugar)?.barrio ?? p.lugar))) return p; const v = VECINO.get(id)!; return { clave: 'base', lugar: v.lugar, x: v.x, z: v.z, giro: v.giro, pasea: v.pasea, hace: v.oficio }; }
	/** Lo deja en su sitio, sin caminar. */
	private asentar(q: Vive) { const a = q.a, p = q.p; q.camino = []; q.sale = false; q.lugar = p.lugar; a.x = p.x; a.z = p.z; a.y = alturaDePuesto(p); a.giro = a.meta = p.giro; a.marcha = 0; a.hacer(p.gesto ?? ''); if (p.gesto === 'sentado' && q.lugar === this.lugar && this.sentadoAhi(p.x, p.z, a)) { const [x, z] = this.hueco(p.x + Math.sin(p.giro) * 0.7, p.z + Math.cos(p.giro) * 0.7); q.p = { ...p, x, z, y: undefined, gesto: undefined }; a.x = x; a.z = z; a.y = this.suelo(x, z); a.hacer(''); } q.ruta = 0; q.espera = 3 + Math.random() * 5; }
	/** Cambia de sitio: si lo estás viendo, camina hasta allá o hasta la salida. */
	private mudar(q: Vive, p: Puesto) {
		const a = q.a, L = this.lugar, sale = (de: Lugar, al: Lugar): [number, number] => { if (esHogar(de) && (de === 'arriba' || al === 'arriba')) { const e = this.hogar.arriba && escaleraDe(this.hogar); if (e) return enEscalera(e, 0.5); } if (esFuera(de) && esHogar(al)) { const [x, z] = solarDe(de, this.p.casa.tipo).puerta; return [x, z + 0.35]; } const S = this.sitioEn(de, this.p.casa); if (!esFuera(de)) return [S.puerta, S.z1 - 0.6]; const F = BARRIOS[de], pa = F.pasos.find((w) => w.a === al), pu = F.puertas.find((w) => w.a === al) ?? ENTRADA.get(al); if (pa) return [pa.x + (pa.x > 0 ? -0.4 : 0.6), pa.z]; if (pu) return [pu.x, pu.z + 0.35]; return [F.pasos[0].x + (F.pasos[0].x > 0 ? -0.4 : 0.6), F.pasos[0].z]; };
		const estaba = q.lugar; q.p = p; q.ruta = 0; if (this.trabajo || (estaba !== L && p.lugar !== L)) { this.asentar(q); return; }
		if (estaba !== L) { const [x, z] = sale(L, estaba); a.x = x; a.z = z; a.y = this.suelo(x, z); q.lugar = L; a.giro = a.meta = Math.atan2(p.x - x, p.z - z); } else if (a.gesto === 'sentado') { a.x += Math.sin(a.giro) * 0.45; a.z += Math.cos(a.giro) * 0.45; a.y = this.suelo(a.x, a.z); }
		a.hacer(''); q.sale = p.lugar !== L; const m = q.sale ? sale(L, p.lugar) : ([p.x, p.z] as [number, number]), c = camino(a.x, a.z, m[0], m[1], (x, z) => this.pisable(x, z, 0.18)); if (!c?.length) { this.asentar(q); return; } q.camino = c;
	}
	/** Los encargos de ir a un sitio, y los de andar en ruedas. */
	private llegue() {
		const e = this.encargo; if (!e || this.p.encargo!.regadas.length || !this.calle || this.panel) return; const p = e.pide;
		if (p.t === 'mascota' ? this.p.conmigo >= 0 && (!p.viste || Object.keys(this.p.mascotas.find((m) => m.n === this.p.conmigo)?.lleva ?? {}).length > 0) : p.t === 'islita' ? this.navega && this.lugar === 'cerro' && Math.hypot(this.yo.x - 12, this.yo.z - 31) < 6 : p.t === 've' ? p.l === this.lugar && Math.hypot(this.yo.x - p.x, this.yo.z - p.z) < p.r && enHora(this.hora, p.de) : p.t === 'monta' && !!this.montado && Math.hypot(...this.vel) > 2) { this.p.encargo!.regadas.push(1); this.sonido.son('logro'); this.lluvia(this.yo.x, 1.4, this.yo.z, T.pEstrella, [0xffd35c, 0xffffff], 10); this.decir(`Listo: vuelve con ${VECINO.get(e.de)!.nombre}`); this.guardarPronto(); }
	}
	/** Cuánto llueve ahora mismo afuera. */
	get moja() { return this.pantalla === 'jugando' && !this.trabajo ? lluvia(this.hoy, this.hora) : 0; }
	private figuraDe(o: Objeto, casa: Casa, llave: string, cielo: number): Figura {
		const y = alturaDe(o, casa), firma = `${o.id}|${o.x.toFixed(3)}|${y.toFixed(3)}|${o.z.toFixed(3)}|${o.g}|${o.a}|${o.b}|${o.d}|${o.f ?? ''}|${o.id === 'ventana' || o.id === 'tocador' ? cielo : 0}`;
		let q = this.objetos.get(llave);
		if (!q || q.firma !== firma) { q = { firma, f: { malla: this.mallaDe(o.id), huesos: giroXYZ(o.x, y, o.z, 0, (o.g * Math.PI) / 4, 0), tintas: tintasMueble(o, cielo), sinSombra: MUEBLE.get(o.id)!.va === 'plano' } }; this.objetos.set(llave, q); }
		if (o.f) q.f.cara = this.capaDeFoto(o.f);
		return q.f;
	}
	private tintasFachada(f: Casa['fachada'] | null, noche: number, cielo: number) { const u = (c: number) => ({ a: c, b: c, losa: -1, den: 32 }); return tintas([undefined, u(f?.pared ?? 0xffffff), u(f?.techo ?? 0xffffff), u(f?.puerta ?? 0xffffff), undefined, undefined, undefined, { a: noche > 0.4 ? 0xffd27a : cielo, b: 0xffffff, losa: -1, den: 32 }]); }
	private cuartoFirma = '';
	/** Una vivienda como la dejó, o recién pintada si todavía no es suya. */
	private casaDe(t: Vivienda): Casa { if (this.p.casa.tipo === t) return this.p.casa; let c = this.p.otras.find((q) => q.tipo === t) ?? this.nuevas.get(t); if (!c) { c = casaInicial('', t); this.nuevas.set(t, c); } return c; }
	private nuevas = new Map<Vivienda, Casa>();
	/** De noche se trabaja con luz de tarde: hay que ver bien. */
	private get horaDeTrabajo() { const h = this.hora; return h > 17.4 ? 17.4 : h < 8 ? 8 : h; }
	private dibujar(dt: number) {
		const F = this.calle, adentro = !F, aire = aireDe(this.pantalla === 'titulo' ? 9.4 : this.trabajo ? this.horaDeTrabajo : this.hora, adentro), figuras: Figura[] = [], luces: Luz[] = [];
		this.manchas.n = this.qChispas.n = 0; const moja = this.moja; this.sonido.llover(moja * (F ? 1 : 0.35)); if (this.pantalla === 'jugando') this.sonido.poner(piezaDe(this.lugar, this.hora, !!this.fiestaAqui || !!this.juntos.aqui, !!this.trabajo)); if (F && moja > 0) nublar(aire, moja); if (F && this.pantalla !== 'titulo' && hayEstrellas(this.hoy, this.hora)) aire.limpio = aire.noche;
		const horizontal = this.ancho > this.alto, lado = (q: number, k: number) => -(Math.min(q, this.ancho * k) + 10) / 2 / this.ancho, mancha = (x: number, y: number, z: number, w: number, d: number, g: number, a: number) => { const c = Math.cos(g), s = Math.sin(g), q = (u: number, v: number) => [x + u * c + v * s, y, z - u * s + v * c]; this.manchas.pon([q(-w, -d), q(-w, d), q(w, d), q(w, -d)], -1, 0.13, 0.07, 0.2, a); };
		if (this.panel === 'vestir' || this.pantalla === 'crear') { this.probador(dt, horizontal, lado(430, this.alto <= 480 ? 0.52 : 0.44)); return; }
		if (this.desfile) { const e = this.desfile.escena(dt, horizontal); this.escena = e; this.volar(dt, e.ojo); this.pintor.cuadro(e); this.burbujas = []; return; }
		const w = this.trabajo; if (w?.escena) { const e = w.escena(dt, horizontal); this.escena = e; this.volar(dt, e.ojo); this.pintor.cuadro(e); this.burbujas = []; return; }
		const cielo = aire.cielo.reduce((n, v, i) => n | (Math.round(v * 255) << (16 - i * 8)), 0);
		// Cámara.
		const de = this.panel === 'decorar', fo = this.panel === 'foto', tit = this.pantalla === 'titulo', y = this.yo, wc = w?.camara?.(horizontal) ?? null;
		if (tit) { this.giroCam = (this.quieto ? 0 : Math.sin(this.t * 0.12) * 0.07) + 0.6; this.alzaCam = 0.15; this.lejos = horizontal ? 5.4 : 7.2; }
		const mx = wc ? wc.mira[0] : tit ? (horizontal ? -0.4 : 0.2) : y.x, mz = wc ? wc.mira[2] : tit ? 1.6 : adentro && !fo ? topar(y.z, this.sitio.z0 + 1.6, this.sitio.z1 - 2.1) : y.z;
		// Al acostarse, la cámara se va para los pies de la cama: así se ve la cara.
		if (y.gesto === 'acostado' && y.tg < 1.4 && !fo) this.giroCam += giroCorto(y.giro + 0.3 - this.giroCam) * (1 - Math.exp(-4 * dt));
		if (wc) { this.giroCam = wc.giro; this.alzaCam = wc.alza; this.lejos = wc.lejos; }
		if (!de) { this.camX = hacia(this.camX, mx, 9, dt); this.camZ = hacia(this.camZ, mz, 9, dt); }
		this.camY = hacia(this.camY, wc ? wc.mira[1] : tit ? (horizontal ? 1.25 : 1.5) : de ? 0.35 : fo ? y.y + (y.gesto === 'piso' ? 0.42 : y.gesto === 'sentado' ? 0.5 : 0.66) : y.y + (adentro ? 0.62 : 0.85), 9, dt);
		const vi = this.visor, estrecha = fo ? (this.alto / vi.l) * 0.82 : de && !horizontal ? 1.28 : adentro && !horizontal ? 1.12 : 1; let dist = this.lejos * estrecha;
		this.alCielo = this.calle ? Math.max(0, this.alCielo - dt) : 0; this.alzaVe = this.alCielo ? hacia(this.alzaVe, -0.16, 2.5, dt) : hacia(this.alzaVe, this.alzaCam, 11, dt);
		if (!adentro && !wc) dist = this.sinPared(dist);
		this.distCam = dist < this.distCam - 0.4 && !adentro ? hacia(this.distCam, dist, 20, dt) : hacia(this.distCam, dist, 7, dt);
		if (this.saltar) { this.saltar = false; this.camX = mx; this.camZ = mz; this.camY = wc ? wc.mira[1] : y.y + 0.85; this.distCam = dist; this.alzaVe = this.alzaCam; this.corre = wc ? wc.corre : [0, 0]; }
		// Al borde de un nivel alto la cámara queda en el aire, sobre el de abajo: ahí mira más desde arriba.
		{ const fuera = this.calle && !fo && !de && !wc && !this.alCielo && !this.navega, k = Math.cos(this.alzaVe) * this.distCam; this.alBorde = hacia(this.alBorde, fuera && this.suelo(this.camX, this.camZ) - this.suelo(this.camX + Math.sin(this.giroCam) * k, this.camZ + Math.cos(this.giroCam) * k) > 0.8 ? 0.5 : 0, 4, dt); }
		const alza = this.alBorde > 0.02 ? Math.max(this.alzaVe, this.alBorde) : this.alzaVe, ca = Math.cos(alza), ojo: [number, number, number] = [this.camX + Math.sin(this.giroCam) * ca * this.distCam, Math.max(this.camY + Math.sin(alza) * this.distCam, fo ? 0.14 : adentro ? 0.5 : this.suelo(this.camX, this.camZ) + 0.3), this.camZ + Math.cos(this.giroCam) * ca * this.distCam];
		const cm: [number, number] = wc ? wc.corre : de ? (horizontal ? [lado(400, 0.4), 0.0] : [0, 0.12]) : tit ? (horizontal ? [0.2, 0] : [0, -0.14]) : fo ? [vi.x / this.ancho - 0.5, 0.5 - vi.y / this.alto] : this.panel === 'muebleria' ? (horizontal ? [lado(420, 0.44), 0] : [0, 0.2]) : [0, 0];
		this.corre = [hacia(this.corre[0], cm[0], 8, dt), hacia(this.corre[1], cm[1], 8, dt)];
		const escena: Escena = { ojo, mira: [this.camX, this.camY, this.camZ], fov: wc?.fov ?? (horizontal ? 0.72 : 0.86), corre: this.corre, t: this.t, figuras, luces, aire, foco: adentro ? [topar(this.camX, Math.min(-2.5, this.sitio.x0 + 2.5), Math.max(2.5, this.sitio.x1 - 2.5)), 0, topar(this.camZ, -2, 2)] : [this.camX - Math.sin(this.giroCam) * 3, 0.5, this.camZ - Math.cos(this.giroCam) * 3], radio: adentro ? 7.2 : 11, mar: !!F?.mar, manchas: this.manchas, chispas: this.qChispas };
		// Por el telescopio: la bahía de cerca, de la islita al muelle. Si caminas, se acaba.
		if (this.anteojo > 0) { this.anteojo = this.lugar === 'cerro' && !this.navega && y.marcha < 0.2 && !this.panel ? this.anteojo - dt : 0; const k = Math.min(1, Math.max(0, (5.5 - this.anteojo) / 5.5)), px = 13 - k * 17; escena.ojo = [TELESCOPIO.x, ALTO3.y + 2.9, TELESCOPIO.z + 0.5]; escena.mira = [px, 0.4, 31 - k * 6]; escena.fov = 0.3; }
		this.escena = escena;

		if (F) {
			const aqui = this.lugar as Fuera, piso = this.mallaBarrio(aqui); piso.tintas = this.tintasFachada(null, aire.noche, cielo); piso.cede = !tit && !wc && !this.anteojo;
			F.solares.forEach((s, k) => { const casa = s.tipos.includes(this.hogar.tipo) ? this.hogar : this.casaDe(s.tipos[0]), y = s.y + (s.y < 0 ? Math.sin(this.t * 0.9) * 0.02 : 0); let q = this.fCasas.get(k); if (!q) { q = { malla: this.mallaCasa(casa), huesos: uno(), tintas: piso.tintas }; this.fCasas.set(k, q); } q.malla = this.mallaCasa(casa); q.tintas = this.tintasFachada(casa.fachada, aire.noche, cielo); q.huesos = giroXYZ(s.x, y, s.z, 0, 0, s.y < 0 ? Math.sin(this.t * 0.7) * 0.008 : 0); q.cede = piso.cede; figuras.push(q); });
			this.flota(figuras, aqui); this.fEspuma.huesos[14] = Math.sin(this.t * 0.8) * 0.22 - 0.05; this.fEspuma.huesos[13] = Math.sin(this.t * 0.8) * -0.02;
			figuras.push(piso); if (aqui === 'calle') figuras.push(this.fEspuma, ...this.fMatas, (this.fPlaya ??= { malla: this.moldear((m) => m.letreroPlaya()), huesos: giroXYZ(13.5, -0.1, 11.0, 0, -0.35, 0), tintas: piso.tintas }), (this.fGranja ??= { malla: this.moldear((m) => m.letreroGranja()), huesos: giroXYZ(-13.55, 0, 8.75, 0, 0.35, 0), tintas: piso.tintas })); if (aqui === 'granja') this.finca?.figuras(figuras, this.manchas, this.t, mancha); if (aqui === 'playa') { this.playa?.figuras(figuras, luces, this.manchas, this.t, aire.noche, mancha); figuras.push((this.fEspuma5 ??= { malla: this.fEspuma.malla, huesos: uno(), tintas: this.fEspuma.tintas })); this.fEspuma5.huesos = giroXYZ(0, -0.1 + Math.sin(this.t * 0.8) * 0.035, 16.05 - Math.sin(this.t * 0.8) * 0.2, 0, Math.PI, 0); } if (aqui === 'pueblito') figuras.push(...this.lotes(aire.noche, cielo, !!piso.cede)); else if (aqui === 'calle' && this.enGrupo) figuras.push((this.fSenal ??= { malla: this.moldear((m) => m.letreroPueblito()), huesos: giroXYZ(AL_PUEBLITO.x - 0.75, 0, AL_PUEBLITO.z - 0.35, 0, 0.35, 0), tintas: piso.tintas }));
			const fi = fiestaDe(this.hoy), sb = BAILE[aqui]; if (fi && sb && !tit) { figuras.push(this.adorno(fi.id, aqui)); if (aire.noche > 0.3 && this.fiestaAqui) { const b = sb; luces.push({ x: b.x, y: 2.4, z: b.z, r: 3 * aire.noche, g: 2 * aire.noche, b: 1.4 * aire.noche, radio: 7 }); } if (this.fiestaAqui && this.cuadro % 5 === 0) { const b = sb; this.chispa(b.x + (Math.random() - 0.5) * 7, 3.1 + Math.random(), b.z + (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 0.7, -0.5, (Math.random() - 0.5) * 0.7, fi.id === 'carnaval' ? LISA : T.pBrillo, fi.colores[this.cuadro % fi.colores.length], 2.4, fi.id === 'carnaval' ? 0.035 : 0.07); } }
			for (const v of VECINOS) if (this.vecinos.get(v.id)!.lugar === aqui && !(wc && (v.id === OFICIO.get(w!.id)!.de ? !w!.conVecino : w!.id === 'cafe' && this.vecinos.get(v.id)!.a.z < 4))) { const a = this.vecinos.get(v.id)!.a; figuras.push(a.figura); mancha(a.x, a.y + 0.012, a.z, 0.3, 0.26, 0, 0.32); }
			if (aire.noche > 0.3) { const k = aire.noche; for (const [x, z] of F.faroles) luces.push({ x, y: 2.4 + F.suelo(x, z), z, r: 3.4 * k, g: 2.2 * k, b: 1.0 * k, radio: 7 }); for (const [x, z] of F.luces) luces.push({ x, y: 1.5, z, r: 2.2 * k, g: 1.5 * k, b: 0.7 * k, radio: 4.5 }); }
		} else {
			escena.fondo = aire.noche > 0.6 ? [0.17, 0.15, 0.3] : [0.62, 0.87, 0.85];
			this.adentro(figuras, luces, aire.noche, cielo, mancha);
		}
		w?.figuras?.(figuras, luces, mancha);
		if (adentro) for (const a of [y, ...[...this.visitas.values()].filter((v) => v.lugar === this.lugar).map((v) => v.actor)]) if (a.gesto === 'acostado') this.arropar(a, figuras);
		if (!de && (!w || w.conmigo)) { figuras.push(y.figura); this.rodado.poner(figuras, y); if (!this.sentado) mancha(y.x, y.y + 0.012, y.z, 0.3, 0.26, 0, 0.36); }
		if (!de && !w && !tit) for (const b of this.manada.todas(this.visitas)) { figuras.push(b.figura); if (!b.arriba) mancha(b.x, b.y + 0.011, b.z, 0.17, 0.22, b.giro, 0.3); }
		if (F && aqui3(this.lugar) && !tit) { const q = 0.8 + Math.sin(this.t * 9) * 0.08 + Math.sin(this.t * 23) * 0.05; luces.push({ x: FOGATA.x, y: ALTO3.y + 0.6, z: FOGATA.z, r: 4 * q * (0.25 + aire.noche), g: 2 * q * (0.25 + aire.noche), b: 0.7 * q * (0.25 + aire.noche), radio: 5.5 }); if (this.cuadro % 9 === 0) this.chispa(FOGATA.x + (Math.random() - 0.5) * 0.2, ALTO3.y + 0.5, FOGATA.z, 0, 0.9, 0, T.pBrillo, 0xffb03c, 0.9, 0.06); if (this.cuadro % 4 === 0) this.chispa(12.6 + Math.random(), 0.15, -1.2 + Math.random() * 0.4, (Math.random() - 0.5) * 0.5, 0.6, 0.3, T.pBrillo, 0xffffff, 0.6, 0.09); }
		for (const v of this.visitas.values()) if (v.lugar === this.lugar) { figuras.push(v.actor.figura); this.rodado.poner(figuras, v.actor); if (v.gesto !== 'sentado' && v.gesto !== 'acostado') mancha(v.actor.x, v.actor.y + 0.012, v.actor.z, 0.3, 0.26, 0, 0.34); }
		if (this.destino) { const d = this.destino; d.n -= dt; const k = 0.12 + (0.6 - d.n) * 0.3, yy = this.suelo(d.x, d.z) + 0.03; if (d.n > 0) this.manchas.pon([[d.x - k, yy, d.z - k], [d.x - k, yy, d.z + k], [d.x + k, yy, d.z + k], [d.x + k, yy, d.z - k]], T.pEstrella, 1, 0.95, 0.7, d.n * 1.6); else this.destino = null; }
		if (F && !tit) this.cielo(ojo, moja, w ? 0 : aire.noche);
		this.volar(dt, ojo);
		this.pintor.cuadro(escena);
		this.letreros();
	}
	/** Afuera: la cámara no atraviesa las casas. */
	private sinPared(d: number): number { const ca = Math.cos(this.alzaVe), sa = Math.sin(this.alzaVe), s = Math.sin(this.giroCam), c = Math.cos(this.giroCam); for (let k = 0.6; k <= d; k += 0.15) { const x = this.camX + s * ca * k, z = this.camZ + c * ca * k, h = this.camY + sa * k; if (this.calle!.altos.some(([a, b, m, n, q]) => x > a && x < b && z > m && z < n && h < (this.lugar === 'calle' && Math.abs(x) < 3 && (this.hogar.tipo === 'altos' || this.hogar.arriba) ? 6.4 : q))) return Math.max(1.3, k - 0.3); } return d; }
	private adentro(figuras: Figura[], luces: Luz[], noche: number, cielo: number, mancha: (x: number, y: number, z: number, w: number, d: number, g: number, a: number) => void) {
		const casa = this.casaAqui, s = this.sitio, es = this.piso ? this.escalera : undefined; const cual = this.lugar + casa.tipo + (es ? `${es.x}|${es.z}|${es.g}` : ''); let pz = this.piezas.get(cual);
		if (es) { const e = es; figuras.push({ malla: this.mallaDe('gradas'), huesos: giroXYZ(e.x, -SUBE, e.z, 0, (e.g * Math.PI) / 4, 0), tintas: tintasMueble(e) }); }
		if (!pz && es) for (const [k, l] of this.piezas) if (k.startsWith('arriba')) { this.piezas.delete(k); for (const { f } of l) this.pintor.soltar(f.malla); }
		if (!pz) { const [w, d] = es ? huella(MUEBLE.get('gradas')!, es.g) : [0, 0], [cx, cz] = es ? enEscalera(es, 1.5) : [0, 0]; pz = (es && this.mundo ? this.mundo.altos(s, [es.x - w, es.z - d, es.x + w, es.z + d], [Math.sign(Math.round(cx - es.x)), Math.sign(Math.round(cz - es.z))]) : interior(s)).map((p) => ({ p, f: { malla: this.pintor.malla(p.forma), huesos: uno(), tintas: tintas([]) } })); this.piezas.set(cual, pz); this.cuartoFirma = ''; }
		const deNoche = !!s.ventanal && noche > 0.4, firma = cual + deNoche + JSON.stringify(casa.cuartos);
		if (firma !== this.cuartoFirma) { this.cuartoFirma = firma; for (const { p, f } of pz) { const c = casa.cuartos[p.cuarto] ?? casa.cuartos[0]; f.tintas = tintas([undefined, { a: c.pared, b: c.pared2, losa: T[c.papel], den: 32 }, { a: c.tono, b: 0xfff6e6, losa: p.que === 'piso' ? T[c.piso] : -1, den: 32 }, undefined, undefined, undefined, undefined, { a: deNoche ? 0xffd27a : 0x9fdcf5, b: 0xffffff, losa: -1, den: 32 }]); } }
		for (const { p, f } of pz) { f.oculta = p.que === 'pared' && this.tapa(p.nx, p.nz); f.sinSombra = p.que === 'pared' || p.que === 'lejos'; figuras.push(f); }
		const encendidas: Luz[] = []; let radio = false;
		for (const o of casa.objetos) {
			const m = MUEBLE.get(o.id)!, f = this.figuraDe(o, casa, `${this.lugar}${o.n}`, cielo), esc = this.escondido(o), y = alturaDe(o, casa); f.oculta = esc;
			const elegido = this.panel === 'decorar' && o.n === this.sel; f.marca = elegido ? (this.malPuesto ? [1, 0.12, 0.12, 0.5] : [1, 0.9, 0.55, 0.13 + Math.sin(this.t * 5) * 0.07]) : undefined;
			figuras.push(f);
			if (m.va !== 'pared' && m.va !== 'plano') mancha(o.x, y + 0.02, o.z, m.w / 2 + 0.09, m.d / 2 + 0.09, (o.g * Math.PI) / 4, o.en === undefined ? 0.3 : 0.2);
			if (m.luz && o.on && (noche > 0.05 || m.usa !== 'tele')) { const c = rgb(m.luz[0]), k = (0.28 + noche * 1.35) * (m.usa === 'tele' ? 0.75 + Math.sin(this.t * 9) * 0.08 : 1), gx = m.va === 'pared' ? [[0, 1], 0, [1, 0], 0, [0, -1], 0, [-1, 0]][o.g] as number[] : [0, 0]; encendidas.push({ x: o.x + gx[0] * 0.4, y: m.va === 'pared' ? o.y! : y + m.luz[2], z: o.z + gx[1] * 0.4, r: c[0] * k, g: c[1] * k * 0.92, b: c[2] * k * 0.85, radio: m.luz[1] * 1.25 }); }
			if (m.usa === 'musica' && o.on !== false && o.on) { radio = true; if (Math.random() < 0.03) this.chispa(o.x, y + 0.4, o.z, (Math.random() - 0.5) * 0.4, 0.5, 0.1, T.pNota, [0xff7fa4, 0x35c3b8, 0xffd98a][this.cuadro % 3], 1.3, 0.11); }
		}
		encendidas.sort((a, b) => Math.hypot(a.x - this.camX, a.z - this.camZ) - Math.hypot(b.x - this.camX, b.z - this.camZ)); luces.push(...encendidas.slice(0, 8)); this.sonido.ponerRadio(radio); if (this.lugar === 'casa' && this.juntos.aqui) this.enFiesta(figuras, luces, mancha);
		if (this.lugar === 'ropa') { if (!this.maniquies.length) this.maniquies = MANIQUIES.map((q) => { const a = new Actor(this.ropero, q.aspecto); a.x = q.x; a.z = q.z; a.y = 0.155; a.giro = a.meta = q.giro; a.paso(0, 0); return a; }); for (const a of this.maniquies) figuras.push(a.figura); }
		for (const { a, lugar } of this.vecinos.values()) if (lugar === this.lugar) { figuras.push(a.figura); if (a.gesto !== 'sentado') mancha(a.x, 0.012, a.z, 0.3, 0.26, 0, 0.34); }
		// Lo escogido lleva un marco en el piso.
		const e = this.panel === 'decorar' ? this.elegido : null; if (e && MUEBLE.get(e.id)!.va !== 'pared') { const m = MUEBLE.get(e.id)!, g = (e.g * Math.PI) / 4, c = Math.cos(g), n = Math.sin(g), y = alturaDe(e, casa) + 0.024, w = m.w / 2 + 0.05, d = m.d / 2 + 0.05, q = (u: number, v: number) => [e.x + u * c + v * n, y, e.z - u * n + v * c], col = this.malPuesto ? [1, 0.25, 0.25] : [1, 1, 1]; for (const [a, b, h, k] of [[-w, -d, w, -d + 0.035], [-w, d - 0.035, w, d], [-w, -d, -w + 0.035, d], [w - 0.035, -d, w, d]]) this.manchas.pon([q(a, b), q(a, k), q(h, k), q(h, b)], LISA, col[0], col[1], col[2], 0.95); }
	}
	/** Luces de colores que dan vueltas, papelitos, y la piñata que se mece con cada golpe. */
	private enFiesta(figuras: Figura[], luces: Luz[], mancha: (x: number, y: number, z: number, a: number, b: number, g: number, k: number) => void) {
		const f = this.juntos.aqui!, [x, z] = this.dePinata, calma = this.quieto, g = calma ? 0.6 : this.t * 1.1; for (const [k, c] of [[0, [2.6, 0.5, 1.3]], [1, [0.4, 1.9, 2.3]], [2, [2.5, 1.7, 0.3]]] as const) luces.unshift({ x: x + Math.cos(g + k * 2.1) * 2.1, y: 1.8, z: z + Math.sin(g + k * 2.1) * 2.1, r: c[0], g: c[1], b: c[2], radio: 4 }); luces.length = Math.min(8, luces.length);
		if (this.cuadro % (calma ? 40 : 9) === 0) this.chispa(x + (Math.random() - 0.5) * 6, 2.7, z + (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 0.3, -0.7, (Math.random() - 0.5) * 0.3, T.pBrillo, [0xff7fa4, 0xffd98a, 0x35c3b8, 0xa57be8][this.cuadro % 4], 2.4, 0.09);
		if (f.quedan <= 0) return; const q = (this.fPinata ??= { malla: this.moldear((m) => m.pinata()), huesos: uno(), tintas: tintas([]) }), d = this.t - f.golpe, a = (calma ? 0 : Math.sin(this.t * 1.7) * 0.05) + (d < 2 ? Math.sin(d * 13) * 0.42 * Math.exp(-d * 2) : 0); q.huesos = giroXYZ(x, 3.0, z, a * 0.6, this.t * 0.2, a); figuras.push(q); mancha(x, 0.013, z, 0.34, 0.34, 0, 0.3);
	}
	/** La cobija sobre quien duerme, del color de su cama. */
	private bultos: Malla[] = [];
	private arropar(a: Actor, figuras: Figura[]) {
		const casa = this.casaAqui, lejos = (q: Objeto) => Math.hypot(q.x - a.x, q.z - a.z), o = casa.objetos.filter((q) => MUEBLE.get(q.id)!.cama !== undefined && lejos(q) < 1).sort((p, q) => lejos(p) - lejos(q))[0]; if (!o) return;
		if (!this.bultos.length) this.bultos = [this.pintor.malla(bulto(1)), this.pintor.malla(bulto(2))];
		const h = giroXYZ(a.x, a.y, a.z, 0, a.giro, 0), k = 1 + Math.sin(this.t * 1.9) * 0.025; for (const i of [4, 5, 6]) h[i] *= k;
		figuras.push({ malla: this.bultos[o.id === 'camaLuna' || o.id === 'camaCarro' ? 1 : 0], huesos: h, tintas: tintasMueble(o) });
	}
	private adornos = new Map<string, Figura>();
	private adorno(id: FiestaId, b: Fuera): Figura { const k = id + b; let q = this.adornos.get(k); if (!q) { for (const f of this.adornos.values()) this.pintor.soltar(f.malla); this.adornos.clear(); q = { malla: this.pintor.malla(decorado(id, b, FIESTA.get(id)!.colores)), huesos: uno(), tintas: tintas([]) }; this.adornos.set(k, q); } return q; }
	/** Gotas alrededor de la cámara, salpicaduras en el piso y estrellas que caen. */
	private cielo(ojo: number[], moja: number, noche: number) {
		const e = this.escena!, dx = e.mira[0] - ojo[0], dz = e.mira[2] - ojo[2], l = Math.hypot(dx, dz) || 1, rx = -dz / l, rz = dx / l, az = (k: number) => { const q = Math.sin(k * 127.1) * 43758.5453; return q - Math.floor(q); };
		if (moja > 0) {
			const n = Math.round(230 * moja), cx = this.camX - (dx / l) * 1.2, cz = this.camZ - (dz / l) * 1.2; for (let k = 0; k < n; k++) { const v = 7.5 + az(k) * 3, c = this.t * v / 6 + az(k + 500), y = 5.6 - (c - Math.floor(c)) * 6, s = Math.floor(c) * 7 + k, x = cx + (az(s) - 0.5) * 13, z = cz + (az(s + 99) - 0.5) * 11, g = 0.011; this.qChispas.pon([[x - rx * g, y, z - rz * g], [x + rx * g, y, z + rz * g], [x + rx * g + 0.03, y + 0.42, z + rz * g], [x - rx * g + 0.03, y + 0.42, z - rz * g]], LISA, 0.88, 0.95, 1, 0.62 * moja); }
			for (let k = 0; k < 46 * moja; k++) { const c = this.t * 1.7 + az(k + 40), f = c - Math.floor(c), s = Math.floor(c) * 13 + k, x = cx + (az(s + 7) - 0.5) * 11, z = cz + (az(s + 31) - 0.5) * 9, w = 0.03 + f * 0.13, y = this.suelo(x, z) + 0.03; for (let q = 0; q < 1; q++) this.manchas.pon([[x - w, y, z - w * 0.8], [x - w, y, z + w * 0.8], [x + w, y, z + w * 0.8], [x + w, y, z - w * 0.8]], -1, 0.86, 0.95, 1, (1 - f) * 0.55 * moja); }
		}
		if (noche > 0.5 && hayEstrellas(this.hoy, this.hora)) for (let k = 0; k < 5; k++) { const c = this.t * 0.23 + k * 0.37, f = c - Math.floor(c), s = Math.floor(c) * 5 + k; if (f > 0.34) continue; const q = f / 0.34, g = Math.atan2(dx, dz) + (az(s) - 0.5) * 1.5, R = 34, x = ojo[0] + Math.sin(g) * R + rx * q * 9, z = ojo[2] + Math.cos(g) * R + rz * q * 9, y = 9 + az(s + 3) * 9 - q * 4.5, a = Math.sin(q * Math.PI); for (let i = 0; i < 10; i++) { const w = 0.3 * (1 - i / 11), X = x - rx * i * 0.4, Z = z - rz * i * 0.4, Y = y + i * 0.22; this.qChispas.pon([[X - rx * w, Y - w, Z - rz * w], [X + rx * w, Y - w, Z + rz * w], [X + rx * w, Y + w, Z + rz * w], [X - rx * w, Y + w, Z - rz * w]], i ? LISA : T.pBrillo, 1, 0.97, 0.82, a * (i ? 0.5 : 1)); } }
	}
	volar(dt: number, ojo: number[]) {
		for (const c of this.chispas) { c.vida -= dt; c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt; c.vy -= dt * 0.8; }
		this.chispas = this.chispas.filter((c) => c.vida > 0);
		const e = this.escena!, dx = e.mira[0] - ojo[0], dz = e.mira[2] - ojo[2], l = Math.hypot(dx, dz) || 1, rx = -dz / l, rz = dx / l;
		for (const c of this.chispas) { const k = c.tam * Math.min(1, c.vida / c.v0 + 0.3); this.qChispas.pon([[c.x - rx * k, c.y - k, c.z - rz * k], [c.x + rx * k, c.y - k, c.z + rz * k], [c.x + rx * k, c.y + k, c.z + rz * k], [c.x - rx * k, c.y + k, c.z - rz * k]], c.losa, c.c[0], c.c[1], c.c[2], Math.min(1, c.vida * 3)); }
	}
	/** El probador: solo la persona, sobre una tarima, con fondo liso. */
	private probador(dt: number, horizontal: boolean, lado: number) {
		const y = this.yo, g: [number, number, number, number, number] = [y.x, y.y, y.z, y.giro, y.marcha]; y.x = y.y = y.z = 0; y.y = 0.155; y.marcha = 0; y.giro = y.meta = this.giroModelo; y.paso(0, this.t);
		const crear = this.pantalla === 'crear', zona = this.zona, C: Record<string, [number, number]> = { todo: [0.6, 3.15], cabeza: [0.98, 1.95], abajo: [0.42, 2.1] }, [alto, lejos] = C[zona];
		/* De pie, la ventana tapa abajo: el cuerpo entero se encuadra en lo que queda libre, del sombrero a los zapatos. */ const tapa = this.alto <= 700 ? 0.62 : 0.53, entero = !horizontal && zona === 'todo';
		this.verY = hacia(this.verY, entero ? 0.71 : alto, 9, dt); this.verD = hacia(this.verD, lejos * (horizontal ? Math.max(1, 0.95 / ((this.ancho * (1 + lado * 2)) / this.alto)) : entero ? 0.86 / (1 - tapa) : 1.42), 9, dt);
		const m: [number, number] = horizontal ? [lado, 0] : [0, entero ? tapa / 2 : 0.235]; this.corre = [hacia(this.corre[0], m[0], 9, dt), hacia(this.corre[1], m[1], 9, dt)];
		const aire = aireDe(10, true), f = this.panel === 'vestir' && this.vengoDe === 'tienda' ? [1, 0.79, 0.84] : crear ? [1, 0.85, 0.55] : [0.6, 0.88, 0.85]; aire.sol = [0.35, 0.72, 0.6]; aire.solColor = [0.86, 0.8, 0.7];
		const ta = (this.fTarima ??= { malla: this.mallaDe('tarima'), huesos: uno(), tintas: tintas([undefined, { a: 0xfff6e6, b: 0xffffff, losa: -1, den: 32 }, { a: 0xffb52e, b: 0xffffff, losa: -1, den: 32 }]) });
		this.manchas.pon([[-0.3, 0.165, -0.26], [-0.3, 0.165, 0.26], [0.3, 0.165, 0.26], [0.3, 0.165, -0.26]], -1, 0.13, 0.07, 0.2, 0.3); this.manchas.pon([[-0.75, -0.02, -0.75], [-0.75, -0.02, 0.75], [0.75, -0.02, 0.75], [0.75, -0.02, -0.75]], -1, 0.13, 0.07, 0.2, 0.28);
		const e: Escena = { ojo: [0, this.verY + 0.32, this.verD], mira: [0, this.verY, 0], fov: 0.6, corre: this.corre, t: this.t, figuras: [ta, y.figura], luces: [], aire, foco: [0, 0.6, 0], radio: 1.6, mar: false, manchas: this.manchas, chispas: this.qChispas, fondo: f };
		this.escena = e; this.volar(dt, e.ojo); this.pintor.cuadro(e); this.burbujas = [];
		[y.x, y.y, y.z, y.giro, y.marcha] = g; y.meta = y.giro;
	}
	private fTarima: Figura | null = null; private verY = 0.6; private verD = 3.2;
	/** Qué parte se mira en el probador. */
	zona: 'todo' | 'cabeza' | 'abajo' = 'todo';
	/** La flecha del principio: enseña adónde ir, qué botón tocar y con quién hablar, hasta cumplir los primeros encargos. */
	flecha: Flecha | null = $state.raw(null); private porMirar = false;
	pulsa: '' | 'vestir' | 'decorar' = $state('');
	/** Con quién hablar primero: el vecino que esté más cerca en la calle. */
	primero = $state('');
	private haciaDonde(): [number, number, number] | 'vestir' | 'decorar' | null {
		const g = this.p.guia, e = this.encargo, y = this.yo, cosa = (f: (c: Cerca) => boolean): [number, number, number] | null => { const c = this.cosas().filter(f).sort((a, b) => Math.hypot(a.x - y.x, a.z - y.z) - Math.hypot(b.x - y.x, b.z - y.z))[0]; return c ? [c.x, c.id === 'salir' ? 0.25 : c.y + 0.5, c.z] : null; }, salir = () => cosa((c) => c.id === (this.piso ? 'escalera' : 'salir'));
		const vecino = (id: string): [number, number, number] | null => { const q = this.vecinos.get(id); if (!q) return null; if (q.lugar === this.lugar) return [q.a.x, q.a.y + 1.75, q.a.z]; if (!esFuera(this.lugar)) return salir(); const d = this.enElMapa(q.lugar, q.a.x, q.a.z); return d && d[0] === this.lugar ? [d[1], 2.1, d[2]] : null; };
		if (g === 0) return this.enCasa ? (cosa((c) => c.texto === 'Vestirme') ?? 'vestir') : 'vestir';
		if (g === 1) return this.enCasa ? 'decorar' : null;
		if (g === 2) return salir();
		if (!e) { if (this.p.hechos.length + this.p.historias.length) return null; if (!esFuera(this.lugar)) return salir(); let d0 = 1e9; for (const [id, q] of this.vecinos) if (q.lugar === this.lugar) { const d = Math.hypot(q.a.x - y.x, q.a.z - y.z) - (id === this.primero ? 4 : 0); if (d < d0) { d0 = d; this.primero = id; } } return d0 < 1e9 ? vecino(this.primero) : null; }
		if (this.p.hechos.length + this.p.historias.length > 1) return null;
		const [n, de] = this.avance!, q = e.pide; if (n >= de) return vecino(e.de); if (q.t === 'lleva') return vecino(q.a);
		if (q.t === 'riega') return this.lugar === 'calle' ? cosa((c) => c.id.startsWith('r:')) : esFuera(this.lugar) ? null : salir();
		if (q.t === 've') return q.l === this.lugar ? [q.x, 1.4, q.z] : esFuera(this.lugar) ? null : salir();
		if (e.tipo === 'ropa') return 'vestir'; if (e.tipo === 'casa') { if (this.enCasa) return 'decorar'; const m = esFuera(this.lugar) ? this.enElMapa('casa', 0, 0) : null; return m && m[0] === this.lugar ? [m[1], 2.3, m[2]] : esFuera(this.lugar) ? null : salir(); }
		return null;
	}
	/** Tocar la flecha es decir «llévame»: se camina hasta lo que señala. */
	sigueFlecha() { const a = this.haciaDonde(); if (!a || typeof a === 'string') return; this.sonido.son('toque'); this.caminarA(a[0], a[2]); }
	/** Al salir a la calle por primera vez, la cámara ya mira hacia el vecino que toca. */
	private mirarAlPrimero() { const y = this.yo; for (let k = 0; k < 10 && this.pisable(y.x, y.z + 0.25, 0.3); k++) y.z += 0.25; y.y = this.suelo(y.x, y.z); this.camX = y.x; this.camZ = y.z; const a = this.haciaDonde(); if (a && typeof a !== 'string') { this.giroCam = Math.atan2(this.yo.x - a[0], this.yo.z - a[2]); this.yo.giro = this.yo.meta = this.giroCam + Math.PI; } }
	private senalar() {
		if (this.porMirar && this.lugar === 'calle') { this.porMirar = false; this.mirarAlPrimero(); }
		if (this.cuadro % 3) return;
		const si = this.pantalla === 'jugando' && (this.panel === '' || this.panel === 'gestos') && !this.ajena && !this.negro && !this.sala?.plaza, a = si ? this.haciaDonde() : null, b = typeof a === 'string' ? a : ''; if (b !== this.pulsa) this.pulsa = b;
		if (!a || typeof a === 'string') { if (this.flecha) this.flecha = null; return; }
		const [u, v, de] = this.pintor.pantalla(...a), f = flechaPara(u, v, de, this.ancho, this.alto), o = this.flecha; if (!o || o.x !== f.x || o.y !== f.y || o.giro !== f.giro) this.flecha = f;
	}
	private letreros() {
		const l: Juego['burbujas'] = [], pon = (id: string, texto: string, a: Actor, alto = 1.42) => { const [x, y, de] = this.pintor.pantalla(a.x, a.y + (a.gesto === 'sentado' ? alto - 0.3 : a.gesto === 'acostado' ? 0.6 : alto), a.z); if (de && x > -0.1 && x < 1.1 && y > -0.1 && y < 1.1) l.push({ id, texto, x: Math.round(x * this.ancho), y: Math.round(y * this.alto) }); };
		if (this.pantalla === 'jugando' && this.panel !== 'decorar') {
			for (const [id, v] of this.visitas) if (v.lugar === this.lugar && (!this.sala?.plaza || v.hasta > this.t || Math.hypot(v.actor.x - this.yo.x, v.actor.z - this.yo.z) < 3)) pon(`n${id}`, v.hasta > this.t ? FRASES[+v.dice.split('|')[1]] : v.nombre, v.actor);
			// De quién es cada casa.
			if (this.lugar === 'pueblito' && !this.panel) for (let k = 0; k < LOTES; k++) { const q = this.pueblo.enLote(k); if (!q) continue; const [x, z] = enLote(k, 0, Math.max(0.4, HUELLA[q === 'yo' ? this.p.casa.tipo : q.por.tipo][2])), d = Math.hypot(x - this.yo.x, z - this.yo.z), [a, b, de] = this.pintor.pantalla(x, 2.2, z); if (de && d < 13 && a > 0 && a < 1 && b > 0.02 && b < 1) l.push({ id: `h${k}`, texto: q === 'yo' ? 'Mi casa' : `Casa de ${q.nombre}${q.cerrada ? ' · cerrada' : ''}`, x: Math.round(a * this.ancho), y: Math.round(b * this.alto) }); }
			if (this.miBurbuja.hasta > this.t) pon('yo', this.miBurbuja.t, this.yo);
			// Solo el más cercano dice su nombre: en una fiesta no se amontonan los letreros.
			let junto = '', d0 = 3.2; for (const [id, q] of this.vecinos) if (q.lugar === this.lugar) { const d = Math.hypot(q.a.x - this.yo.x, q.a.z - this.yo.z); if (d < d0) { d0 = d; junto = id; } }
			const e = this.encargo; if (!this.panel) for (const v of VECINOS) if (this.vecinos.get(v.id)!.lugar === this.lugar) { const a = this.vecinos.get(v.id)!.a, d = Math.hypot(a.x - this.yo.x, a.z - this.yo.z), toca = e ? (e.pide.t === 'lleva' ? e.pide.a === v.id : e.de === v.id && this.avance![0] >= this.avance![1]) : false; if (toca) pon(`v${v.id}`, '!', a); else if (!e && d < (this.fiestaAqui ? 0 : 9) + (v.id === junto ? 9 : 0) && !this.enCasa && this.cuento(v.id)) pon(`v${v.id}`, v.id === junto ? `${v.nombre} quiere contarte algo` : 'Psst…', a); else if (v.id === junto) pon(`v${v.id}`, `${v.nombre} · ${(OFICIOS.find((o) => o.de === v.id)?.nombre ?? v.oficio)}`, a); }
		}
		if (l.length || this.burbujas.length) this.burbujas = l;
		this.senalar();
		const o = this.panel === 'decorar' ? this.elegido : null;
		if (o) { const m = MUEBLE.get(o.id)!, [x, y] = this.pintor.pantalla(o.x, alturaDe(o, this.hogar) + (m.va === 'pared' ? -m.h / 2 : 0), o.z + (m.va === 'pared' ? 0 : m.d / 2)); const q = { x: Math.round(x * this.ancho), y: Math.round(y * this.alto) }; if (q.x !== this.marca?.x || q.y !== this.marca?.y) this.marca = q; } else if (this.marca) this.marca = null;
	}
	cuartoVisto() { return cuartoDe(this.elegido?.x ?? this.camX, this.dentro); }
}
const ESC = [1, 0.82, 0.67, 0.55, 0.45];
