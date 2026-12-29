// Los trabajos: lo que tienen en común. Un turno corto, un puntaje de 0 a 1, estrellas y paga.
export type Oficio = 'raspados' | 'pesca' | 'mudanza' | 'estilo' | 'pintura' | 'cafe' | 'reparto' | 'bano';
export interface FichaOficio { id: Oficio; nombre: string; /** Con quién se pide. */ de: string; que: string; pasos: string[]; teclas: string[]; dedos: string[] }
export const OFICIOS: FichaOficio[] = [
	{ id: 'raspados', nombre: 'Raspados', de: 'nube', que: 'Atiende la fila antes de que se cansen de esperar.', pasos: ['Raspa hielo hasta la marca.', 'Echa los siropes en el orden que piden.', 'Ponle lo de encima y entrega.'], teclas: ['Espacio: raspar', '1 a 9: siropes y lo de encima', 'Enter: entregar'], dedos: ['Deja el dedo en Hielo para raspar.'] },
	{ id: 'pesca', nombre: 'Pesca', de: 'chelo', que: 'Seis carnadas y todo el mar. Sin apuro.', pasos: ['Lanza cerca de una sombra.', 'Cuando el corcho se hunda, toca.', 'Deja apretado para traerlo. Si el pez tira, suelta.'], teclas: ['Flechas: apuntar', 'Espacio: lanzar, jalar y recoger'], dedos: ['Toca el agua para lanzar.', 'Deja el dedo para recoger y suelta para aflojar.'] },
	{ id: 'mudanza', nombre: 'Mudanza', de: 'maruja', que: 'Todo tiene que caber en el camión. Todo cabe.', pasos: ['Arrastra cada cosa al camión.', 'Tócala para girarla.', 'Llena tres camiones.'], teclas: ['Flechas: mover', 'Espacio: agarrar y soltar', 'R: girar'], dedos: ['Arrastra para mover y toca para girar.'] },
	{ id: 'estilo', nombre: 'Estilista', de: 'fito', que: 'Cada persona llega con un antojo distinto.', pasos: ['Lee lo que te piden.', 'Cambia la ropa hasta que cumpla todo.', 'Muéstrasela y mira qué cara pone.'], teclas: ['Flechas: escoger y cambiar', 'Enter: mostrar'], dedos: ['Toca las flechas de cada prenda.'] },
	{ id: 'pintura', nombre: 'Pintura', de: 'abril', que: 'Mira el cuadro, guárdalo en la cabeza y píntalo otra vez.', pasos: ['Memoriza los colores.', 'Escoge un color y toca dónde va.', 'Puedes volver a mirar una vez, y cuesta un poquito.'], teclas: ['1 a 8: escoger color', 'Flechas y Espacio: pintar', 'Enter: terminar'], dedos: ['Toca un color y después el dibujo.'] },
	{ id: 'cafe', nombre: 'Cafetería', de: 'berta', que: 'Cuatro mesas, dos manos y una bandeja.', pasos: ['Mira qué pide cada mesa.', 'Prepáralo en la barra y recógelo.', 'Llévalo a su mesa antes de que se cansen.'], teclas: ['1 a 4: la barra', 'Q W E R: las mesas', 'X: vaciar la bandeja'], dedos: ['Toca la barra para preparar y recoger.', 'Toca la mesa para entregar.'] },
	{ id: 'reparto', nombre: 'Reparto', de: 'gael', que: 'La moto, los paquetes y todo el vecindario.', pasos: ['Sigue la flecha hasta la casa que brilla.', 'Frena adentro del círculo para entregar.', 'Los golpes maltratan el paquete.'], teclas: ['Flechas o WASD: manejar'], dedos: ['Arrastra el dedo hacia donde quieres ir.'] },
	{ id: 'bano', nombre: 'Baño de mascotas', de: 'iris', que: 'Llegan llenas de lodo y muy orgullosas.', pasos: ['Frota cada mancha hasta que haga espuma.', 'Quita la espuma con agua.', 'Si se va a sacudir, suelta. Al final, ponle lo que pidieron.'], teclas: ['Ratón: frotar', 'o flechas y Espacio', '1 a 5: el adorno'], dedos: ['Frota con el dedo.', 'Levántalo cuando se sacuda.'] }
];
export const OFICIO = new Map(OFICIOS.map((o) => [o.id, o]));
/** Lo que se recuerda de cada trabajo. */
export interface Marca { veces: number; estrellas: number; mejor: number; /** Último día en que se cobró el estreno. */ dia: number }
export const marcaVacia = (): Marca => ({ veces: 0, estrellas: 0, mejor: 0, dia: -1 });
/** Estrellas juntadas que hacen falta para cada nivel. */
export const NIVELES = [0, 4, 9, 16, 25];
export const nivelDe = (estrellas: number) => NIVELES.filter((n) => estrellas >= n).length;
export const estrellasDe = (p: number) => (p >= 0.9 ? 3 : p >= 0.62 ? 2 : p >= 0.3 ? 1 : 0);
/** El primer turno del día en cada trabajo trae propina: conviene variar. */
export const PROPINA = 25;
/** Cuánto sube la paga con cada nivel: en el 5 se gana el doble que en el 1. Sale de `herramientas/horas.ts`. */
export const SUBE = 0.25;
/** De 0 a 75 en el nivel 1 y hasta 150 en el 5. Al principio paga lo mismo que un encargo; después, cuando ya casi no quedan, alcanza para las casas grandes. */
export const pagaDe = (p: number, nivel: number, estreno: boolean) => { const q = Math.max(0, Math.min(1, p)); return Math.round(((q * 65 + (q >= 0.3 ? 10 : 0)) * (1 + (nivel - 1) * SUBE)) / 5) * 5 + (estreno && q >= 0.3 ? PROPINA : 0); };
/** Si se sale a la mitad se paga lo hecho, hacia abajo y sin el premio por terminar: entrar y salir nunca rinde más que quedarse. */
export const pagaAlSalir = (p: number, nivel: number, estreno: boolean) => { const q = Math.max(0, Math.min(1, p)); return q >= 0.9 ? pagaDe(q, nivel, estreno) : Math.floor((q * 65 * (1 + (nivel - 1) * SUBE)) / 5) * 5 + (estreno && q >= 0.3 ? PROPINA : 0); };
/** Azar que se puede repetir en las pruebas. */
export const azarDe = (s: number) => { s = (Math.abs(Math.floor(s)) % 2147483646) + 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; };
export const uno = <T>(l: readonly T[], r: () => number): T => l[Math.min(l.length - 1, Math.floor(r() * l.length))];
export const barajar = <T>(l: readonly T[], r: () => number): T[] => { const q = [...l]; for (let i = q.length - 1; i > 0; i--) { const k = Math.floor(r() * (i + 1)); [q[i], q[k]] = [q[k], q[i]]; } return q; };

/** Los trabajos que ya están terminados y se ofrecen en el barrio. */
export const LISTOS: Oficio[] = ['raspados', 'pesca', 'mudanza', 'estilo', 'pintura', 'cafe', 'reparto', 'bano'];
