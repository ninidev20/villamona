import { expect, test } from 'bun:test';
import { muebleEnDemo, ropaEnDemo } from '../src/nucleo/demo';
import { MUEBLE } from '../src/nucleo/muebles';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
import { abrirRegalo, calendario, diaDeHoy, hayRegalo, PAGINA, pagina, prepararRegalos } from '../src/nucleo/regalos';
import { PRENDA } from '../src/nucleo/ropa';

test('cada calendario trae 30 regalos sin repetir cosas, y la demo solo da lo que trae', () => {
	for (const yo of ['abcdefgh', 'zzzzzzzz', 'k3k3k3k3']) for (const cual of [0, 1, 5]) for (const completa of [true, false]) {
		const l = pagina(yo, cual, completa), ids = l.flatMap((r) => (r.t === 'monedas' ? [] : [r.id])); expect(l.length).toBe(PAGINA); expect(new Set(ids).size).toBe(ids.length); expect(l).toEqual(pagina(yo, cual, completa));
		for (const r of l) if (r.t === 'mueble') { const m = MUEBLE.get(r.id)!; expect(m.fijo || m.regalo || m.col).toBeFalsy(); if (!completa) expect(muebleEnDemo(m)).toBe(true); } else if (r.t === 'ropa') { expect(PRENDA.get(r.id)!.precio).toBeGreaterThan(0); if (!completa) expect(ropaEnDemo(r.id)).toBe(true); }
		for (const k of [6, 13, 20, 27, 29]) { const r = l[k]; expect(r.t === 'mueble' && MUEBLE.get(r.id)!.precio).toBeGreaterThanOrEqual(130); }
	}
	expect(pagina('abcdefgh', 0, true)).not.toEqual(pagina('abcdefgh', 1, true)); expect(pagina('abcdefgh', 0, true)).not.toEqual(pagina('zzzzzzzz', 0, true));
});
test('uno por día, y faltar no quita nada', () => {
	const p = nuevaPartida('abcdefgh'), d0 = p.dinero; expect(hayRegalo(p, '2027-01-01')).toBe(true); expect(abrirRegalo(p, '2027-01-01', false)!.r.t).toBe('monedas'); expect(p.dinero).toBeGreaterThan(d0); expect(abrirRegalo(p, '2027-01-01', false)).toBeNull();
	const antes = p.casa.almacen.length; expect(abrirRegalo(p, '2027-03-15', false)!.r.t).toBe('mueble'); expect(p.casa.almacen.length).toBe(antes + 1); expect(p.regalos).toMatchObject({ n: 2, dia: '2027-03-15', cual: 0 });
	const q = pagina(p.yo, 0, false)[2], id = q.t === 'ropa' ? q.id : ''; p.ropa.push(id); const d1 = p.dinero, r = abrirRegalo(p, '2027-03-16', false)!; expect(r.cambio).toBe(PRENDA.get(id)!.precio); expect(p.dinero).toBe(d1 + r.cambio); expect(p.ropa.filter((e) => e === id).length).toBe(1);
	for (let k = 0; k < 60; k++) expect(abrirRegalo(p, `2028-01-${k}`, true)).not.toBeNull(); expect(p.regalos.n).toBe(63);
});
test('se guarda, y lo dañado empieza de cero sin romper nada', () => {
	const p = nuevaPartida('abcdefgh'); abrirRegalo(p, diaDeHoy(), true); expect(leerPartida(JSON.parse(JSON.stringify(p)), 'x').regalos).toEqual(p.regalos);
	for (const m of [undefined, null, 5, { n: -3, dia: 'ayer' }, { n: 'x' }]) expect(leerPartida({ ...p, regalos: m }, 'x').regalos).toEqual({ n: 0, dia: '', cual: -1, l: [] }); expect(diaDeHoy(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05');
});
test('quien ya empezó sigue en su día con los mismos regalos, y los treinta quedan escritos', () => {
	const p = leerPartida({ ...nuevaPartida('abcdefgh'), regalos: { n: 2, dia: '2026-12-29' } }, 'x'); prepararRegalos(p, true); const l = calendario(p);
	expect(l).toEqual(pagina('abcdefgh', 0, true)); expect(l.length).toBe(30); expect(p.regalos).toMatchObject({ n: 2, dia: '2026-12-29' });
	// Lo que se vio es lo que toca, aunque cambie la demo por la completa o se vuelva a leer.
	const q = leerPartida(JSON.parse(JSON.stringify(p)), 'x'); prepararRegalos(q, false); expect(calendario(q)).toEqual(l); expect(abrirRegalo(q, '2026-12-30', false)!.r).toEqual(l[2]);
	for (const malo of [['m:nada'], Array(30).fill('m:nada'), Array(30).fill(5), 'x']) expect(leerPartida({ ...p, regalos: { ...p.regalos, l: malo as string[] } }, 'x').regalos.l).toEqual([]);
});
test('al abrir el último aparece otro calendario, con premios que no se tienen', () => {
	for (const completa of [true, false]) {
		const p = nuevaPartida('abcdefgh'); let l: ReturnType<typeof calendario> = [];
		for (let k = 0; k < PAGINA; k++) { prepararRegalos(p, completa); if (!k) l = calendario(p); expect(calendario(p)).toEqual(l); expect(abrirRegalo(p, `d${k}`, completa)).toMatchObject({ r: l[k], ultimo: k === PAGINA - 1 }); }
		const nuevo = calendario(p), ids = new Set(l.flatMap((r) => (r.t === 'monedas' ? [] : [r.id]))); expect(p.regalos).toMatchObject({ n: 30, cual: 1 }); expect(nuevo.length).toBe(30);
		const repite = nuevo.filter((r) => r.t !== 'monedas' && ids.has(r.id)); expect(repite).toEqual([]);
	}
});
