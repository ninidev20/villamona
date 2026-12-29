// La playa: arena que baja hasta el mar, malecón de tablas, faro, kiosko de pipas, torre del salvavidas y palmas.
import { arbusto, banca, farol, letrero, palma } from './barrio';
import { Forma, type Color } from './forma';
import { estrella } from './formitas';
import { T } from './losas';
import { BANCAS5, FARO5, FAROLES5, HAMACA5, KIOSKO5, ORILLA, PALMAS5, ROCAS5, SOMBRILLAS5, suelo5, TORRE5, TUMBONAS5 } from './plano5';
const CR = 0xfff6e6, MA = 0xb97a45, MO = 0x8a5233, HO = 0x3f9d57, RO = 0xef3f6b, AM = 0xffb52e, TU = 0x35c3b8, AR = 0xffe0a6;
const roca = (f: Forma, x: number, y: number, z: number, r: number, k: number) => f.tela(T.corcho, 20, () => f.en(x, y, z, k * 0.7, k * 1.9, k * 0.4, () => f.bola(0, 0, 0, r, [0xc9bccf, 0xd9cdd8, 0xb8a9bf][k % 3], 0.78, 1.1, 9)));
export function playa(): Forma {
	const f = new Forma(), losa = (x0: number, z0: number, x1: number, z1: number, y: number, c: Color) => { const i = f.v.length / 16; for (const [x, z] of [[x0, z0], [x0, z1], [x1, z1], [x1, z0]]) f.vert(x, y, z, 0, 1, 0, c); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); };
	// ── Arena: seca, mojada y la del fondo ──
	f.tela(T.arena, 24, () => { const N = 66, zs = [10.2, 6.2, 4.4, 2.6, 1.5, 0.2, -1.6, -3.6, -6, -9], cs = [AR, AR, AR, 0xffdb9c, 0xf0c988, 0xe0bb84, 0xb9c9a0, 0x8fd0b4, 0x7fd3c0, 0x74d2c4], X = (k: number) => -60 + (k / N) * 120, Z = (b: number, x: number) => zs[b] + (b > 2 && b < 7 ? Math.sin(x * 0.55) * 0.3 + Math.sin(x * 1.3) * 0.1 : 0), Y = (z: number) => (z > 6 ? 0 : Math.max(ORILLA.hondo - 0.02, -(6 - z) * 0.15));
		for (let a = 0; a < N; a++) for (let b = 0; b < zs.length - 1; b++) { const i = f.v.length / 16; for (const [k, q] of [[a, b + 1], [a, b], [a + 1, b], [a + 1, b + 1]]) { const x = X(k), z = Z(q, x); f.vert(x, Y(z), z, 0, 1, 0, cs[q]); } f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } });
	// ── Malecón ──
	f.tela(T.tablas, 24, () => losa(-60, 10.2, 60, 12.0, 0.06, 0xe0b377)); f.tela(T.madera, 32, () => { f.caja(0, 0.05, 10.2, 120, 0.12, 0.1, CR, 0.015); f.caja(0, 0.05, 12.0, 120, 0.12, 0.1, CR, 0.015); }); f.tela(T.grama, 16, () => losa(-60, 12.0, 60, 60, -0.01, 0x8fd46a));
	// ── El faro ──
	f.suelto([[FARO5.x, 0, FARO5.z, FARO5.x, 6, FARO5.z, 1.1]], () => f.en(FARO5.x, suelo5(FARO5.x, FARO5.z), FARO5.z, 0, 0, 0, () => {
		for (let k = 0; k < 11; k++) { const g = k * 0.571; roca(f, Math.cos(g) * 1.45, 0.05, Math.sin(g) * 1.45 - (Math.sin(g) > 0.8 ? 0.5 : 0), 0.42 + (k % 3) * 0.1, k); }
		f.tela(T.adoquin, 32, () => f.torno([[1.5, 0], [1.5, 0.34], [1.3, 0.4], [0, 0.4]], 0xe9e2f2, 28)); const h = [0.4, 1.45, 2.5, 3.55, 4.6]; f.tela(T.tablon, 24, () => { for (let k = 0; k < 4; k++) f.torno([[1.12 - k * 0.12, h[k]], [1.0 - k * 0.12, h[k + 1]]], k % 2 ? CR : RO, 28, false); });
		f.tela(T.madera, 32, () => { f.torno([[0.64, 4.55], [0.98, 4.62], [1.0, 4.72], [0, 4.74]], CR, 26); for (let k = 0; k < 14; k++) { const g = (k / 14) * Math.PI * 2; f.palo([Math.cos(g) * 0.92, 4.72, Math.sin(g) * 0.92], [Math.cos(g) * 0.92, 5.08, Math.sin(g) * 0.92], 0.018, 0x283a86, 5); } }); f.torno([[0.9, 5.06], [0.95, 5.09], [0.9, 5.12]], 0x283a86, 26);
		f.luce(0.8, () => f.torno([[0.5, 4.74], [0.52, 5.5], [0.46, 5.52]], 0xfff2b0, 18)); f.tela(T.teja, 24, () => f.torno([[0.72, 5.48], [0.66, 5.56], [0.3, 5.98], [0, 6.12]], RO, 24)); f.bola(0, 6.2, 0, 0.11, AM, 1, 1, 10);
		// Puerta al frente, con su escalón, y dos ventanitas.
		f.tela(T.madera, 32, () => { f.cojin(0, 1.12, 1.03, 0.92, 1.5, 0.16, CR, 0.05, 2); f.cojin(0, 1.08, 1.09, 0.72, 1.36, 0.12, TU, 0.04, 2); }); f.bola(0.24, 1.05, 1.18, 0.045, AM, 1, 1, 8); f.tela(T.vidrio, 24, () => f.cojin(0, 1.42, 1.155, 0.36, 0.34, 0.02, 0x9fdcf5, 0.02, 2)); f.tela(T.adoquin, 32, () => f.caja(0, 0.2, 1.55, 1.1, 0.4, 0.5, 0xe9e2f2, 0.02));
		for (const [y, r] of [[2.7, 0.86], [3.7, 0.74]] as const) { f.tela(T.madera, 32, () => f.cojin(0, y, r, 0.46, 0.56, 0.1, CR, 0.04, 2)); f.luce(0.4, () => f.cojin(0, y, r + 0.05, 0.32, 0.42, 0.04, 0xffe9b0, 0.03, 2)); }
	}));
	for (const [k, [x, z, r]] of ROCAS5.entries()) { roca(f, x, suelo5(x, z) + r * 0.2, z, r, k); if (k % 2) roca(f, x + r * 0.8, suelo5(x, z) + 0.05, z + r * 0.5, r * 0.5, k + 3); }
	// ── El kiosko de pipas: techo de penca y barra ──
	f.en(KIOSKO5.x, 0, KIOSKO5.z, 0, 0, 0, () => {
		f.tela(T.madera, 24, () => { for (const x of [-1.6, 1.6]) for (const z of [-1.3, 0.5]) f.palo([x, 0, z], [x, 2.2, z], 0.08, MO, 9); f.caja(0, 0.96, 0.42, 3.4, 0.09, 0.55, 0xdba869, 0.03); }); f.tela(T.listones, 24, () => { f.caja(0, 0.46, 0.4, 3.2, 0.92, 0.1, TU, 0.02); f.caja(0, 1.0, -1.32, 3.2, 2.0, 0.08, 0xffd98a, 0.02); f.caja(-1.6, 0.5, -0.45, 0.08, 1.0, 1.7, 0xffd98a, 0.02); f.caja(1.6, 0.5, -0.45, 0.08, 1.0, 1.7, 0xffd98a, 0.02); });
		for (let r = 0; r < 3; r++) f.en(0, 2.06 + r * 0.36, -0.4, 0, 0, 0, () => { const w = 2.3 - r * 0.72; for (let k = 0; k < 30; k++) { const g = (k / 30) * Math.PI * 2; f.en(Math.cos(g) * w * 0.55, 0.42, Math.sin(g) * w * 0.42, 0, -g + Math.PI / 2, 0, () => f.en(0, 0, 0, 1.0, 0, 0, () => f.hoja(0.95, 0.26, [0xd9b25f, 0xc99a48, 0xe8c677][k % 3], 0.1))); } }); f.tela(T.corcho, 16, () => f.en(0, 2.1, -0.4, 0, 0, 0, () => f.torno([[2.0, 0], [0.9, 0.72], [0, 1.25]], 0xc99a48, 20)));
		// Pipas en la barra, una con pitillo; y las del racimo.
		for (const [k, x] of [-1.2, -0.9, 0.95, 1.25].entries()) f.en(x, 1.0, 0.42, 0, 0, 0, () => { f.bola(0, 0.13, 0, 0.14, [0x6cbb58, 0x86cf5b][k % 2], 1.05, 1, 12); if (k % 3 === 0) { f.torno([[0.07, 0.25], [0, 0.26]], CR, 10); f.palo([0.02, 0.24, 0], [0.07, 0.44, 0.03], 0.012, RO, 5); } }); for (const [x, z] of [[-1.2, -0.9], [-0.95, -0.7], [-1.05, -1.0]]) f.bola(x, 0.14, z, 0.15, 0x6cbb58, 1.05, 1, 10);
		f.tela(T.madera, 32, () => f.cojin(0, 2.06, 0.85, 1.7, 0.46, 0.09, CR, 0.05, 2)); letrero(f, 'PIPAS', 0, 1.93, 0.91, 0.052, RO); for (const x of [-0.85, 0, 0.85]) f.en(x, 0, 1.05, 0, 0, 0, () => { f.torno([[0.17, 0], [0.17, 0.03], [0.035, 0.05], [0.035, 0.52]], MO, 12); f.torno([[0.2, 0.5], [0.21, 0.55], [0.19, 0.6], [0, 0.6]], [RO, AM, TU][Math.round(x + 1)], 16); });
	});
	// ── La torre del salvavidas ──
	{ const t = TORRE5, w = t.x1 - t.x0, cx = (t.x0 + t.x1) / 2, cz = (t.z0 + t.z1) / 2;
		f.tela(T.madera, 24, () => { for (const x of [t.x0 + 0.1, t.x1 - 0.1]) for (const z of [t.z0 + 0.1, t.z1 - 0.1]) f.palo([x, -0.4, z], [x, t.y, z], 0.085, MA, 8); f.palo([t.x0 + 0.1, 0, t.z0 + 0.1], [t.x1 - 0.1, t.y, t.z0 + 0.1], 0.05, MA, 7); f.palo([t.x1 - 0.1, 0, t.z1 - 0.1], [t.x1 - 0.1, t.y, t.z0 + 0.1], 0.05, MA, 7); });
		f.tela(T.tablas, 24, () => f.caja(cx, t.y - 0.06, cz, w, 0.12, t.z1 - t.z0, 0xe8c79a, 0.02)); f.tela(T.tablas, 24, () => { const l = Math.hypot(t.rampa - t.z1, t.y); f.en(t.x0 + 0.6, t.y / 2 - 0.05, (t.z1 + t.rampa) / 2, Math.atan2(t.y, t.rampa - t.z1), 0, 0, () => f.caja(0, 0, 0, 1.16, 0.09, l, 0xe8c79a, 0.02)); });
		f.tela(T.madera, 24, () => { for (const [a, b, c, d] of [[t.x0, t.z0, t.x1, t.z0], [t.x0, t.z0, t.x0, t.z1], [t.x1, t.z0, t.x1, t.z1], [t.x0 + 1.25, t.z1, t.x1, t.z1]]) { f.palo([a, t.y + 0.5, b], [c, t.y + 0.5, d], 0.04, CR, 7); f.palo([a, t.y + 0.26, b], [c, t.y + 0.26, d], 0.03, CR, 7); for (const [x, z] of [[a, b], [c, d]]) f.palo([x, t.y, z], [x, t.y + 0.54, z], 0.045, CR, 7); } for (const x of [t.x0 + 0.05, t.x0 + 1.18]) f.palo([x, 0.45, t.rampa], [x, t.y + 0.5, t.z1], 0.035, CR, 7); });
		f.suelto([[cx, t.y + 1.6, cz, cx, t.y + 1.8, cz, 1.2]], () => { for (const x of [t.x0 + 0.1, t.x1 - 0.1]) for (const z of [t.z0 + 0.1, t.z1 - 0.1]) f.palo([x, t.y, z], [x, t.y + 1.5, z], 0.045, CR, 7); f.tela(T.rayas, 12, () => f.en(cx, t.y + 1.62, cz, 0, Math.PI / 4, 0, () => f.torno([[1.75, -0.16], [1.7, -0.12], [0, 0.42]], RO, 4, false))); f.bola(cx, t.y + 2.06, cz, 0.08, AM, 1, 1, 8); });
		f.en(cx + 0.5, t.y + 0.3, t.z0 - 0.06, Math.PI / 2, 0, 0, () => f.torno([[0.17, -0.05], [0.29, -0.05], [0.29, 0.05], [0.17, 0.05]], RO, 20)); }
	// ── Sombrillas y tumbonas ──
	for (const [x, z, c] of SOMBRILLAS5) f.suelto([[x, 0, z, x, 2, z, 0.2]], () => f.en(x, suelo5(x, z), z, 0.08, 0, 0.05, () => { f.palo([0, 0, 0], [0, 2.15, 0], 0.035, CR, 8); f.tela(T.rayas, 14, () => f.torno([[1.3, 1.72], [1.22, 1.8], [0.7, 2.06], [0, 2.18]], c, 16, false)); f.torno([[0, 2.15], [0.7, 2.03], [1.29, 1.71]], CR, 16, false); f.bola(0, 2.2, 0, 0.06, AM, 1, 1, 8); }));
	for (const [k, [x, z]] of TUMBONAS5.entries()) f.en(x, suelo5(x, z), z, 0, 0, 0, () => { const c = [RO, AM, TU, 0xa57be8][k]; f.tela(T.madera, 32, () => { for (const s of [-1, 1]) { f.palo([s * 0.27, 0.26, 0.7], [s * 0.27, 0.26, -0.3], 0.03, CR, 7); f.palo([s * 0.27, 0.26, -0.3], [s * 0.27, 0.5, -0.72], 0.03, CR, 7); for (const q of [0.55, -0.3]) f.palo([s * 0.27, 0, q], [s * 0.27, 0.26, q], 0.03, CR, 7); } }); f.tela(T.rayas, 20, () => { f.cojin(0, 0.3, 0.2, 0.54, 0.06, 1.0, c, 0.03, 2); f.en(0, 0.41, -0.51, 0.52, 0, 0, () => f.cojin(0, 0, 0, 0.54, 0.06, 0.5, c, 0.03, 2)); }); f.cojin(0, 0.52, -0.62, 0.36, 0.09, 0.18, CR, 0.04, 2); });
	// ── Hamaca ──
	f.en(HAMACA5.x, 0, HAMACA5.z, 0, 0, 0, () => { const N = 12, q = (k: number, s: number): [number, number, number] => { const v = k / N; return [-1.0 + v * 2.0, 0.92 - Math.sin(v * Math.PI) * 0.5, s * (0.08 + Math.sin(v * Math.PI) * 0.26)]; }; f.tela(T.rayas, 14, () => { for (let k = 0; k < N; k++) for (const d of [1, -1]) { const i = f.v.length / 16; for (const p of d > 0 ? [q(k, -1), q(k, 1), q(k + 1, 1), q(k + 1, -1)] : [q(k + 1, -1), q(k + 1, 1), q(k, 1), q(k, -1)]) f.vert(p[0], p[1], p[2], 0, d, 0, TU); f.i.push(i, i + 1, i + 2, i, i + 2, i + 3); } }); for (const s of [-1, 1]) f.palo([s * 1.0, 0.92, 0], [s * 1.28, 1.15, 0], 0.018, CR, 5); });
	for (const [x, z] of FAROLES5) farol(f, x, z); for (const [k, [x, z, g]] of BANCAS5.entries()) banca(f, x, z, g, [RO, AM, TU][k]); for (const [x, z, h, g] of PALMAS5) palma(f, x, z, h, g, suelo5(x, z)); for (const [x, z, h, g] of [[-21, 7, 3.8, 1], [21, 8, 3.8, 4], [-19, 13.6, 3.6, 2], [19.4, 13.8, 3.6, 5]]) palma(f, x, z, h, g);
	for (const [x, z, r, c, fl] of [[-16.0, 12.9, 0.5, HO, RO], [15.9, 12.9, 0.55, HO, AM], [2.0, 13.4, 0.45, 0x5fb457, 0xff7fa4], [-11, 15, 0.6, HO, 0xa57be8], [-4, 15.6, 0.7, 0x5fb457, 0], [6, 15.8, 0.7, HO, AM], [12.6, 15.2, 0.6, 0x5fb457, RO]]) arbusto(f, x, z, r, c, fl || undefined);
	// Estrellitas, algas y huellas en la arena.
	for (let k = 0; k < 46; k++) { const x = -16 + ((k * 7.31) % 32), z = 2.4 + ((k * 3.17) % 7.2), y = suelo5(x, z); if (y > 0.2) continue; if (k % 9 === 0) f.en(x, y + 0.03, z, -Math.PI / 2, 0, k, () => estrella(f, 0, 0, 0, 0.1, 0.05, 0xffb98a)); else if (k % 3) f.bola(x, y, z, 0.05 + (k % 4) * 0.02, [0xe9d3a4, 0xd9cdd8, 0xf2e3c0][k % 3], 0.5, 1.2, 7); else for (const g of [0, 2, 4]) f.en(x, y, z, -1.0, g + k, 0, () => f.hoja(0.24, 0.05, 0x9fbf5a, 0.1)); }
	// ── De fondo: monte atrás, e islas en el agua ──
	f.tela(T.grama, 6, () => { for (const [x, z, r, c] of [[-34, 40, 14, 0x5fae5b], [-8, 46, 17, 0x4f9e63], [18, 44, 16, 0x67b75d], [42, 36, 13, 0x4f9e63]]) f.bola(x, -2, z, r, c, 0.55, 0.7, 22, 0); for (const [x, z, r] of [[-30, -62, 9], [-20, -68, 6], [27, -70, 11]]) f.bola(x, -1.3, z, r, 0x57a86a, 0.42, 0.6, 16, 0); });
	for (let k = 0; k < 20; k++) { const x = -34 + ((k * 13.7) % 68), z = 18 + ((k * 7.3) % 9), r = 1 + (k % 4) * 0.28; f.palo([x, 0, z], [x, r * 1.3, z], 0.16, 0x7d4c33, 7); f.tela(T.grama, 12, () => { f.bola(x, r * 1.7, z, r, [0x4f9e63, 0x6cbb58, HO][k % 3], 0.95, 1, 11); }); }
	f.tela(T.madera, 32, () => { f.palo([-15.9, 0, 7.4], [-15.9, 1.5, 7.4], 0.06, MA, 8); f.caja(-15.9, 1.25, 7.46, 1.0, 0.5, 0.06, CR, 0.02); f.caja(-16.5, 1.25, 7.46, 0.3, 0.3, 0.06, CR, 0.02); }); letrero(f, 'CALLE', -15.9, 1.13, 7.5, 0.034, RO);
	return f;
}
/** El letrero con flecha que lleva a la playa desde la calle. */
export function letreroPlaya(): Forma { const f = new Forma(); f.tela(T.madera, 32, () => { f.palo([0, -0.4, 0], [0, 1.45, 0], 0.06, MA, 8); f.caja(0, 1.2, 0.06, 1.0, 0.5, 0.06, CR, 0.02); f.caja(0.6, 1.2, 0.06, 0.3, 0.3, 0.06, CR, 0.02); }); letrero(f, 'PLAYA', 0, 1.08, 0.1, 0.034, 0x148a94); f.bola(0, 1.5, 0, 0.08, AM, 1, 1, 10); return f; }
/** Lo que deja el mar, por clase. */
export function concha(id: string): Forma {
	const f = new Forma();
	if (id === 'abanico') for (let k = 0; k < 7; k++) f.en(0, 0.02, 0.06, -1.25, 0, (k - 3) * 0.27, () => f.hoja(0.2, 0.07, k % 2 ? 0xffc2cf : 0xff9db8, 0.02));
	else if (id === 'caracol') f.en(0, 0.07, 0, 0, 0, 1.2, () => f.torno([[0, -0.1], [0.08, -0.06], [0.1, 0], [0.07, 0.04], [0.075, 0.07], [0.045, 0.11], [0.05, 0.13], [0, 0.2]], [0xffd98a, 0xffd98a, 0xe8a04a, 0xffd98a, 0xe8a04a, 0xffd98a, 0xe8a04a, 0xffd98a], 14));
	else if (id === 'vidrio') { f.bola(0, 0.04, 0, 0.09, 0x7fe0cf, 0.5, 1.2, 6); f.bola(0.1, 0.03, 0.05, 0.05, 0x9fdcf5, 0.6, 1, 6); }
	else if (id === 'estrella') f.en(0, 0.05, 0, -Math.PI / 2, 0, 0, () => estrella(f, 0, 0, 0, 0.16, 0.06, 0xff8a5c));
	else if (id === 'erizo') { f.torno([[0.13, 0], [0.13, 0.03], [0, 0.06]], CR, 18); for (let k = 0; k < 5; k++) { const g = (k / 5) * Math.PI * 2; f.bola(Math.cos(g) * 0.065, 0.05, Math.sin(g) * 0.065, 0.02, 0xd9c7ae, 0.5, 1.4, 6); } }
	else if (id === 'coral') for (const [a, b, h] of [[0, 0, 0.24], [0.5, 0.6, 0.18], [-0.5, -0.4, 0.2], [0.2, -0.7, 0.15]]) f.palo([0, 0, 0], [a * 0.18, h, b * 0.14], 0.024, RO, 6, 0.014);
	else { for (const s of [-1, 1]) f.en(0, 0.03, 0, s > 0 ? -0.9 : 0, 0, 0, () => f.bola(0, 0, s > 0 ? 0.02 : 0, 0.13, 0xc9bccf, 0.3, 1, 12)); f.luce(0.4, () => f.bola(0, 0.08, 0.05, 0.05, 0xffffff, 1, 1, 10)); }
	return f;
}
/** El castillo de arena, según cuántas paladas lleva. */
export function castillo(n: number): Forma {
	const f = new Forma(), a = 0xf2cf8f, b = 0xe8bf78; f.tela(T.arena, 24, () => {
		f.torno([[0.62, 0], [0.55, 0.06 + n * 0.02], [0, 0.08 + n * 0.02]], b, 18); if (n < 1) return; f.torno([[0.32, 0.05], [0.28, 0.34], [0, 0.34]], a, 14); if (n < 2) return;
		for (const [x, z] of [[-0.36, 0.2], [0.36, 0.2], [0, -0.36]]) f.en(x, 0.05, z, 0, 0, 0, () => { f.torno([[0.14, 0], [0.11, 0.32], [0.14, 0.33], [0.14, 0.39], [0, 0.39]], a, 10); if (n > 2) f.torno([[0.15, 0.39], [0, 0.6]], b, 10); });
		if (n > 2) { f.torno([[0.19, 0.34], [0.16, 0.62], [0.2, 0.63], [0.2, 0.7], [0, 0.7]], a, 12); for (let k = 0; k < 6; k++) { const g = (k / 6) * Math.PI * 2; f.caja(Math.cos(g) * 0.17, 0.73, Math.sin(g) * 0.17, 0.06, 0.07, 0.06, a, 0.01); } }
	});
	if (n > 2) f.cojin(0, 0.18, 0.29, 0.13, 0.2, 0.04, 0xb98a4a, 0.03, 2); if (n > 3) { f.palo([0, 0.7, 0], [0, 1.08, 0], 0.012, CR, 5); f.tabla(0.1, 1.0, 0, 0.2, 0.13, 0.01, RO); for (const [x, z] of [[-0.24, 0.42], [0.24, 0.44], [0.5, -0.1], [-0.5, -0.1]]) f.bola(x, 0.1, z, 0.045, [0xffc2cf, CR, 0x7fe0cf][Math.round(Math.abs(x * 10)) % 3], 0.7, 1, 7); }
	return f;
}
export function pelota(): Forma { const f = new Forma(); for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2, b = ((k + 1) / 6) * Math.PI * 2, N = 8, c = [RO, CR, 0x57a8f0, CR, AM, CR][k]; for (let n = 0; n < N; n++) { const t0 = (n / N) * Math.PI, t1 = ((n + 1) / N) * Math.PI, i = f.v.length / 16; for (const [t, g] of [[t0, a], [t1, a], [t1, b], [t0, b]]) { const x = Math.sin(t) * Math.cos(g), y = Math.cos(t), z = Math.sin(t) * Math.sin(g); f.vert(x * 0.24, y * 0.24, z * 0.24, x, y, z, c); } f.i.push(i, i + 2, i + 1, i, i + 3, i + 2); } } return f; }
export function dona(): Forma { const f = new Forma(), p: [number, number][] = []; for (let k = 0; k <= 10; k++) { const g = (k / 10) * Math.PI * 2; p.push([0.42 + Math.cos(g) * 0.17, Math.sin(g) * 0.15]); } f.torno(p, 0xff9dc4, 26, false); for (let k = 0; k < 18; k++) { const g = k * 2.4, r = 0.36 + (k % 4) * 0.045; f.en(Math.cos(g) * r, 0.145, Math.sin(g) * r, 0, g * 3, 0, () => f.cojin(0, 0, 0, 0.07, 0.025, 0.025, [CR, AM, TU, 0xa57be8][k % 4], 0.01, 1)); } return f; }
