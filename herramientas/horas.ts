// Cuántas horas toma ver Villamona entera y cuánto falta por ganar. No juega: suma lo que cuesta y lo que paga todo, con
// tiempos medidos o puestos a ojo aquí arriba. `bun herramientas/horas.ts`
import { TIPOS, VIVIENDAS } from '../src/nucleo/casa';
import { HISTORIAS } from '../src/nucleo/historias';
import { ADORNO } from '../src/nucleo/mascotas';
import { VENTA } from '../src/nucleo/muebles';
import { NIVELES, OFICIOS, pagaDe } from '../src/nucleo/oficios/comun';
import { PRENDAS, SERVICIOS } from '../src/nucleo/ropa';
import { ENCARGOS } from '../src/nucleo/vecinos';
import { VEHICULOS } from '../src/nucleo/vehiculos';
/** Minutos por cosa. El turno dura entre 80 y 150 segundos y se le suman la cuenta final y volver a pedir. */
const TURNO = 1.9, ENCARGO = 2.2, CAPITULO = 2.8;
/** Alguien que juega bien, sin ser perfecto: casi siempre dos estrellas, a veces tres. */
const BIEN = 0.8, ESTRELLAS = 2.4, TURNOS_AL_DIA = 4;
const suma = (l: Iterable<{ precio?: number }>) => [...l].reduce((a, q) => a + (q.precio ?? 0), 0);
export function horas() {
	const capitulos = Object.values(HISTORIAS).flat() as { paga: number }[], cuesta = { casas: suma(TIPOS.map((t) => VIVIENDAS[t])), vehiculos: suma(VEHICULOS), ropa: suma(PRENDAS) + suma(SERVICIOS.values()), muebles: suma(VENTA), adornos: suma(ADORNO.values()) };
	const pide = [...ENCARGOS, ...capitulos].reduce((a, e) => a + e.paga, 0); let min = ENCARGOS.length * ENCARGO + capitulos.length * CAPITULO, gana = 500 + pide;
	// Subir los ocho trabajos hasta el último nivel.
	for (const _ of OFICIOS) for (let e = 0; e < NIVELES.at(-1)!; e += ESTRELLAS) { gana += pagaDe(BIEN, NIVELES.filter((n) => e >= n).length, false) + 25 / TURNOS_AL_DIA; min += TURNO; }
	const turno = pagaDe(BIEN, 5, false) + 25 / TURNOS_AL_DIA, hasta = (n: number) => (min + (Math.max(0, n - gana) / turno) * TURNO) / 60;
	const grande = cuesta.casas + cuesta.vehiculos, todo = Object.values(cuesta).reduce((a, n) => a + n, 0);
	return { cuesta, todo, gana: Math.round(gana), historia: min / 60, verlo: hasta(grande), tenerlo: hasta(todo) };
}
if (import.meta.main) { const h = horas(), n = (q: number) => q.toFixed(1); console.log(h.cuesta, `\nTenerlo todo cuesta ${h.todo} monedas; historias, encargos y niveles dan ${h.gana}.\nHistorias, encargos y los ocho trabajos al máximo: ${n(h.historia)} h\nAdemás, las seis casas y los cinco vehículos: ${n(h.verlo)} h\nComprarlo absolutamente todo: ${n(h.tenerlo)} h`); }
