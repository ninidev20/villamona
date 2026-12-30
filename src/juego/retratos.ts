// Fotitos de cada mueble y prenda, tomadas con el mismo motor. Salen de a poquitas para no trabar el juego.
import { entero } from '../motor/vehiculos';
import type { Vehiculo } from '../nucleo/vehiculos';
import { tintas, type Aire, type Escena, type Figura, type Luz, type Malla, type Pintor } from '../motor/pintor';
import { Quads } from '../motor/pintor';
import { uno } from '../motor/mates';
import { T } from '../motor/losas';
import { MUEBLE } from '../nucleo/muebles';
import type { Casa, Objeto, Vivienda } from '../nucleo/casa';
import { PARTES, PRENDA, type Aspecto, type Parte } from '../nucleo/ropa';
import { faltaRopa } from '../motor/prendas';
import { huesosNuevos, posar } from '../motor/animar';
import { mascota, MOLDES, posarMascota, tintasDeMascota, type GestoMascota } from '../motor/mascotas';
import { faltaAdorno } from '../motor/percha';
import { cuentaMascota, VAS, type Mascota } from '../nucleo/mascotas';
import { caras, tintasDe } from '../motor/persona';
import type { Vestidor } from './actor';

const LUZ: Aire = { sol: [0.42, 0.72, 0.55], solColor: [0.85, 0.8, 0.7], arriba: [0.62, 0.62, 0.66], abajo: [0.5, 0.45, 0.44], cielo: [0.6, 0.85, 1], horizonte: [1, 1, 1], niebla: 0, noche: 0 };
const NADA = new Quads(1);
export const tintasMueble = (o: Pick<Objeto, 'id' | 'a' | 'b' | 'd'>, cielo = 0xaee4f7) => tintas([undefined, { a: o.a, b: o.b, losa: o.d !== 'liso' ? T[o.d] : -1, den: 32 }, { a: o.b, b: o.a, losa: -1, den: 32 }, { a: cielo, b: 0xffffff, losa: -1, den: 32 }]);
const caraDeQuien = (q: Aspecto) => [q.ojos, q.ojo2, q.cejas, q.boca, q.mirada, q.labios, q.sombra, q.carita].join();
export class Retratos {
	private hechos = new Map<string, string>();
	private cola: { k: string; f: () => string; oye: ((u: string) => void)[] }[] = [];
	private lienzo = document.createElement('canvas');
	private capa: number;
	readonly lado = 128;
	constructor(private pintor: Pintor, private ropero: Vestidor, private malla: (id: string) => Malla, private fachada: (t: Vivienda) => Malla, /** Si el molde aún viene en camino, la promesa de que llegue. */ private falta: (id: string) => Promise<unknown> | null) { this.capa = ropero.capa(); this.lienzo.width = this.lienzo.height = this.lado; }
	get pendientes() { return this.cola.length; }
	private pedir(k: string, f: () => string): Promise<string> {
		const ya = this.hechos.get(k); if (ya) return Promise.resolve(ya);
		return new Promise((r) => { const q = this.cola.find((e) => e.k === k); if (q) q.oye.push(r); else this.cola.push({ k, f, oye: [r] }); });
	}
	private rodados = new Map<string, Malla>();
	/** Un vehículo entero, con sus colores. */
	vehiculo(v: Vehiculo, a: number, b: number): Promise<string> { return this.pedir(`g|${v}|${a}|${b}`, () => { let m = this.rodados.get(v); if (!m) { m = this.pintor.malla(entero(v)); this.rodados.set(v, m); } const c = m.caja, h = [(c[0] + c[3]) / 2, (c[1] + c[4]) / 2, (c[2] + c[5]) / 2] as [number, number, number]; return this.foto([{ malla: m, huesos: uno(), tintas: tintas([undefined, { a, b: a, losa: -1, den: 32 }, { a: b, b, losa: -1, den: 32 }]) }], h, Math.max(0.4, Math.hypot(c[3] - c[0], c[4] - c[1], c[5] - c[2])) * 1.75, 0.95, 0.24); }); }
	/** Toma las fotos que quepan en `ms`. Lo último que se pidió va primero: es lo que se está mirando. */
	paso(ms: number) { const t = performance.now(); while (this.cola.length && performance.now() - t < ms) { const q = this.cola.shift()!, u = q.f(); this.hechos.set(q.k, u); if (this.hechos.size > 400) this.hechos.delete(this.hechos.keys().next().value!); q.oye.forEach((e) => e(u)); } }
	private foto(figuras: Figura[], mira: [number, number, number], dist: number, giro: number, alza: number, luces: Luz[] = []): string {
		const ojo: [number, number, number] = [mira[0] + Math.sin(giro) * Math.cos(alza) * dist, mira[1] + Math.sin(alza) * dist, mira[2] + Math.cos(giro) * Math.cos(alza) * dist];
		const e: Escena = { ojo, mira, fov: 0.5, t: 0, figuras, luces, aire: LUZ, foco: mira, radio: Math.max(0.8, dist * 0.4), mar: false, manchas: NADA, chispas: NADA };
		const d = this.pintor.retrato(e, this.lado), c = this.lienzo.getContext('2d')!;
		c.putImageData(new ImageData(d, this.lado, this.lado), 0, 0);
		return this.lienzo.toDataURL();
	}
	mueble(o: Pick<Objeto, 'id' | 'a' | 'b' | 'd'>): Promise<string> {
		const q = this.falta(o.id); if (q) return q.then((si) => (si ? this.mueble(o) : ''));
		return this.pedir(`m|${o.id}|${o.a}|${o.b}|${o.d}`, () => {
			const m = this.malla(o.id), [a, b, c, x, y, z] = m.caja, r = Math.hypot(x - a, y - b, z - c) / 2, plano = MUEBLE.get(o.id)?.va === 'plano';
			return this.foto([{ malla: m, huesos: uno(), tintas: tintasMueble(o) }], [(a + x) / 2, (b + y) / 2, (c + z) / 2], r / Math.sin(0.25) * 0.93, MUEBLE.get(o.id)?.va === 'pared' ? 0.35 : 0.55, plano ? 0.95 : 0.42);
		});
	}
	/** Cualquier cosa hecha de una o más piezas. */
	cosa(k: string, figuras: () => Figura[]): Promise<string> { return this.pedir(k, () => { const l = figuras(), c = [9, 9, 9, -9, -9, -9]; for (const f of l) for (let e = 0; e < 3; e++) { c[e] = Math.min(c[e], f.malla.caja[e] + f.huesos[12 + e]); c[3 + e] = Math.max(c[3 + e], f.malla.caja[3 + e] + f.huesos[12 + e]); } const r = Math.hypot(c[3] - c[0], c[4] - c[1], c[5] - c[2]) / 2; return this.foto(l, [(c[0] + c[3]) / 2, (c[1] + c[4]) / 2, (c[2] + c[5]) / 2], (r / Math.sin(0.25)) * 0.9, 0.6, 0.36); }); }
	/** Una vivienda por fuera, con sus colores. */
	casa(t: Vivienda, f: Casa['fachada']): Promise<string> {
		const q = this.falta(''); if (q) return q.then((si) => (si ? this.casa(t, f) : ''));
		return this.pedir(`v|${t}|${f.pared}|${f.techo}|${f.puerta}`, () => { const u = (c: number) => ({ a: c, b: c, losa: -1, den: 32 }), alto = t === 'altos'; return this.foto([{ malla: this.fachada(t), huesos: uno(), tintas: tintas([undefined, u(f.pared), u(f.techo), u(f.puerta), undefined, undefined, undefined, u(0xaee4f7)]) }], [0, t === 'apto' ? 4.7 : alto ? 2.9 : 2.0, -1.2], t === 'apto' ? 25 : alto ? 17 : 14.5, 0.5, 0.16); });
	}
	private persona(a: Aspecto, mira: [number, number, number], dist: number, giro = 0.35, alza = 0.12, marcha = 0, fase = 0): string {
		const h = huesosNuevos(); posar({ x: 0, y: 0, z: 0, giro: 0, marcha, fase, gesto: '', tg: 0, t: 0, lleva: !!a.puesto.mano }, h);
		this.pintor.ponerCaras(this.capa, caras(a));
		return this.foto([{ malla: this.ropero.malla(a), huesos: h, tintas: tintasDe(a), cara: this.capa }], mira, dist, giro, alza);
	}
	/** Si le falta una prenda que viene en camino, espera a que llegue: una foto se guarda y no se vuelve a tomar. */
	private espera(ids: (string | undefined)[], f: () => Promise<string>): Promise<string> { const q = faltaRopa(ids) ? this.falta('') : null; return q ? q.then((si) => (si ? f() : '')) : f(); }
	/** La prenda sobre alguien de color neutro, de cerca. */
	prenda(id: string, a: number, b: number, d: Objeto['d'], quien: Aspecto): Promise<string> {
		if (faltaRopa([id])) return this.espera([id], () => this.prenda(id, a, b, d, quien));
		const p = PRENDA.get(id)!, cab = p.parte === 'cabeza' || p.parte === 'lentes';
		return this.pedir(`p|${id}|${a}|${b}|${d}|${cab ? [quien.pelo, quien.tinte, quien.tinte2, quien.modo, quien.piel, caraDeQuien(quien)] : quien.piel}`, () => {
			const puesto: Aspecto['puesto'] = { [p.parte]: { id, a, b, d } };
			if (p.parte !== 'abajo' && !p.entero) puesto.abajo = { id: p.parte === 'zapatos' ? 'corto' : 'largo', a: 0xe9e2f2, b: 0xe9e2f2, d: 'liso' };
			if (p.parte !== 'arriba') puesto.arriba = { id: 'camiseta', a: 0xe9e2f2, b: 0xe9e2f2, d: 'liso' };
			const V: Record<Parte, [[number, number, number], number, number, number]> = { arriba: [[0, p.entero ? 0.4 : 0.52, 0], p.entero ? 1.75 : 1.2, 0.35, 0.1], abajo: [[0, 0.26, 0], 1.25, 0.35, 0.12], zapatos: [[0, 0.1, 0.02], 0.82, 0.6, 0.32], cabeza: [[0, 0.98, 0], 1.75, 0.4, 0.12], lentes: [[0, 0.83, 0.1], 1.25, 0.3, 0.05], espalda: [[0, 0.5, 0], 1.6, Math.PI - 0.5, 0.15], mano: id === 'globo' || id === 'sombrilla' ? [[0.2, 0.85, 0], 2.6, 0.2, 0.06] : [[0.2, id === 'varita' ? 0.57 : 0.47, 0.1], id === 'varita' ? 1.2 : 0.98, 0.25, 0.1] };
			return this.persona({ ...quien, pelo: cab ? quien.pelo : 'rapado', tinte: cab ? quien.tinte : quien.piel, modo: cab ? quien.modo : 'uno', puesto }, ...V[p.parte]);
		});
	}
	peinado(id: string, quien: Aspecto) { return this.espera([`pelo:${id}`], () => this.pedir(`h|${id}|${quien.tinte}|${quien.tinte2}|${quien.modo}|${quien.piel}|${caraDeQuien(quien)}`, () => this.persona({ ...quien, pelo: id, puesto: { arriba: { id: 'camiseta', a: 0xfff6e6, b: 0xe9e2f2, d: 'liso' } } }, [0, 0.86, -0.04], 2.15, 0.5, 0.1))); }
	/** Una mascota con lo que lleva puesto. */
	mascota(m: Mascota, gesto: GestoMascota = '', giro = 0.55): Promise<string> { const falta = faltaAdorno(VAS.map((v) => m.lleva[v.id]?.id)) && this.falta(''); if (falta) return falta.then(() => this.mascota(m, gesto, giro)); return this.pedir(`a|${cuentaMascota(m)}|${gesto}|${giro}`, () => { const h = huesosNuevos(), q = MOLDES[m.especie], malla = this.pintor.malla(mascota(m)); posarMascota(m.especie, { x: 0, y: 0, z: 0, giro: 0, marcha: 0, fase: 0, gesto, tg: 0, t: 0 }, h); const u = this.foto([{ malla, huesos: h, tintas: tintasDeMascota(m) }], [0, (q.alto + q.cab[0] + q.corona[0]) * 0.52 + 0.02, 0.05], 1.55, giro, 0.2); this.pintor.soltar(malla); return u; }); }
	/** Un barrio entero visto desde arriba, para el mapa, y con qué cuentas cae cada punto en la foto. */
	vista(k: string, l: { x0: number; x1: number; z0: number; z1: number }, figuras: () => Figura[]): Promise<{ u: string; donde: (x: number, y: number, z: number) => [number, number] }> {
		const mx = (l.x0 + l.x1) / 2, mz = (l.z0 + l.z1) / 2 - 1.2, alza = 1.02, w = Math.max(l.x1 - l.x0, (l.z1 - l.z0 + 6) * Math.sin(alza)) + 1.5, d = w / 2 / Math.tan(0.09), ojo: [number, number, number] = [mx, Math.sin(alza) * d, mz + Math.cos(alza) * d];
		const e = (f: Figura[]): Escena => ({ ojo, mira: [mx, 0, mz], fov: 0.18, t: 0, figuras: f, luces: [], aire: LUZ, foco: [mx, 0, mz], radio: w * 0.62, mar: false, manchas: NADA, chispas: NADA });
		return this.pedir(k, () => { const L = 640, q = document.createElement('canvas'); q.width = q.height = L; q.getContext('2d')!.putImageData(new ImageData(this.pintor.retrato(e(figuras()), L), L, L), 0, 0); return q.toDataURL(); }).then((u) => ({ u, donde: (x, y, z) => this.pintor.puntoDe(e([]), x, y, z) }));
	}
	cara(q: Aspecto) { return this.espera([`pelo:${q.pelo}`, ...PARTES.map((e) => q.puesto[e]?.id)], () => this.pedir(`c|${JSON.stringify(q)}`, () => this.persona(q, [0, 0.8, 0], 1.75, 0.25, 0.06))); }
	entero(q: Aspecto) { return this.espera([`pelo:${q.pelo}`, ...PARTES.map((e) => q.puesto[e]?.id)], () => this.pedir(`e|${JSON.stringify(q)}`, () => this.persona(q, [0, 0.58, 0], 2.75, 0.3, 0.08))); }
}
