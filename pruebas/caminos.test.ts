import { expect, test } from 'bun:test';
import { alcanza, camino } from '../src/juego/caminos';
// Un cuarto de 6 por 6 con la puerta abajo, y alguien encerrado en una esquina por una mesa.
const cuarto = (x: number, z: number) => x > -3 && x < 3 && z > -3 && z < 3, mesa = (x: number, z: number) => cuarto(x, z) && !(z < -1 && z > -1.6 && x < -0.5) && !(x > -0.9 && x < -0.5 && z < -1);
test('quien queda encerrado por un mueble sale al punto libre más cercano', () => {
	expect(camino(-2, -2, 0, 2.5, cuarto)).not.toBeNull(); expect(camino(-2, -2, 0, 2.5, mesa)).toBeNull();
	const p = alcanza(0, 2.5, -2, -2, mesa)!; expect(p).not.toBeNull(); expect(mesa(...p)).toBe(true); expect(camino(p[0], p[1], 0, 2.5, mesa)).not.toBeNull(); expect(Math.hypot(p[0] + 2, p[1] + 2)).toBeLessThan(1.7);
});
test('si la puerta está tapada, no mueve a nadie', () => { expect(alcanza(0, 2.5, 0, 0, () => false)).toBeNull(); expect(alcanza(0, 2.5, 0, 0, (x, z) => Math.abs(x) < 0.3 && Math.abs(z - 2.5) < 0.3)).toBeNull(); });
