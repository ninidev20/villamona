import { expect, test } from 'bun:test';
import { CANCIONES, piezaDe } from '../src/juego/canciones';
import { armar, DISCOS } from '../src/juego/discos';
import { GRUPOS } from '../src/interfaz/musicas';
import { DISCOS_ID, leerMusica, musicaEnDemo, PIEZAS_ID, type Musica } from '../src/nucleo/musica';
import { leerPartida, nuevaPartida } from '../src/nucleo/partida';
test('cada canción tiene ocho compases, no se sale de su tono y no choca en los golpes fuertes', () => {
	const TONO: Record<string, number[]> = { calle: [5, 7, 9, 10, 0, 2, 4], casa: [5, 7, 9, 10, 0, 2, 4], cerro: [5, 7, 9, 10, 0, 2, 4], centro: [0, 2, 4, 5, 7, 9, 11], noche: [0, 2, 4, 5, 7, 9, 11], fiesta: [0, 2, 4, 5, 7, 9, 11], playa: [7, 9, 11, 0, 2, 4, 6] };
	for (const [id, c] of Object.entries(CANCIONES)) {
		expect(c.canta.length).toBe(64); expect(c.acordes.length).toBe(4); for (const n of [...c.canta.filter(Boolean), ...c.acordes.flat()]) expect(TONO[id]).toContain(n % 12);
		c.canta.forEach((n, p) => { if (!n) return; expect(n).toBeGreaterThan(59); expect(n).toBeLessThan(85); if (p % 8 === 0 && id !== 'calle') { const a = c.acordes[Math.floor(p / 8) % 4].map((q) => q % 12); expect({ id, p, si: a.includes(n % 12) }).toEqual({ id, p, si: true }); } });
		// Lo que suena a la vez que el acorde nunca queda a medio tono de él.
		c.canta.forEach((n, p) => { if (n && p % 4 === 2) for (const q of c.acordes[Math.floor(p / 8) % 4].slice(1)) expect({ id, p, d: Math.abs(n - q) }).not.toEqual({ id, p, d: 1 }); });
	}
	expect(new Set(Object.values(CANCIONES).map((c) => c.canta.join())).size).toBe(7);
});
test('la música sigue al barrio, a la hora y a la fiesta', () => { expect(piezaDe('playa', 12, false, false)).toBe('playa'); expect(piezaDe('playa', 22, false, false)).toBe('noche'); expect(piezaDe('centro', 22, true, false)).toBe('fiesta'); expect(piezaDe('casa', 22, false, false)).toBe('casa'); expect(piezaDe('casa', 22, true, false)).toBe('fiesta'); expect(piezaDe('pueblito', 9, false, false)).toBe('calle'); expect(piezaDe('calle', 9, false, true)).toBe('centro'); });
test('cada disco llena sus compases y no desafina con su acorde', () => {
	const huellas = new Set<string>();
	for (const q of DISCOS) {
		const a = armar(q), dura = a.pasos.length * a.N; expect({ id: q.id, bien: dura > 30 && dura < 110 }).toEqual({ id: q.id, bien: true }); expect(a.pasos.length % q.compas).toBe(0);
		// Lo que suena en el primer segundo y medio: con eso ya se tiene que notar cuál es.
		huellas.add(a.pasos.slice(0, Math.round(1.5 / a.N)).map((l, p) => l.map((g) => `${p}${g.i}${g.n}`).join()).join('|')); expect(a.pasos[0].some((g) => g.canta)).toBe(true);
		a.pasos.forEach((l, p) => { expect(l.length).toBeLessThan(13); for (const g of l) { if (!g.canta) continue; const ac = a.acordes[p].map((n) => n % 12), n = g.n % 12, donde = `${q.id} compás ${Math.floor(p / q.compas) + 1}, paso ${p % q.compas}`; expect(g.n).toBeGreaterThan(66); expect(g.n).toBeLessThan(93); if (p % q.compas === 0) expect({ donde, si: ac.includes(n) }).toEqual({ donde, si: true }); if (g.d > 3 && !ac.includes(n)) expect({ donde, choca: ac.some((e) => (n - e + 12) % 12 === 1) }).toEqual({ donde, choca: false }); } });
	}
	expect(huellas.size).toBe(DISCOS.length);
});
test('la música que se escoge se guarda, y lo que no existe vuelve a la del barrio', () => {
	expect(DISCOS.map((q) => q.id)).toEqual([...DISCOS_ID]); expect(new Set(PIEZAS_ID)).toEqual(new Set(Object.keys(CANCIONES)) as Set<never>);
	const p = nuevaPartida('a'); expect(p.ajustes.disco).toBe('auto'); p.ajustes.disco = 'vals'; expect(leerPartida(JSON.parse(JSON.stringify(p)), 'a').ajustes.disco).toBe('vals');
	const vieja = JSON.parse(JSON.stringify(p)); delete vieja.ajustes.disco; expect(leerPartida(vieja, 'a').ajustes.disco).toBe('auto'); for (const q of ['otra', 7, null, 'constructor']) expect(leerMusica(q)).toBe('auto');
	const todas = GRUPOS.flatMap((g) => g.l.map((q) => q.id)); expect(new Set(todas).size).toBe(DISCOS_ID.length + PIEZAS_ID.length + 2); expect(todas.length).toBe(18);
	for (const f of ['emocion', 'jardin', 'otros']) expect(DISCOS.filter((q) => q.familia === f && musicaEnDemo(q.id as Musica)).length).toBe(1);
});
