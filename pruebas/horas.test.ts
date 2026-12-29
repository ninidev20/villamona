import { expect, test } from 'bun:test';
import { horas } from '../herramientas/horas';
import { pagaDe } from '../src/nucleo/oficios/comun';
test('verlo todo toma lo que un juego de este precio, sin volverse trabajo', () => {
	const h = horas(); expect(h.historia).toBeGreaterThan(6); expect(h.verlo).toBeLessThan(16); expect(h.tenerlo).toBeLessThan(30); expect(h.verlo).toBeGreaterThan(h.historia);
	// El nivel 1 paga como un encargo, y el 5 el doble.
	expect(pagaDe(1, 1, false)).toBe(75); expect(pagaDe(1, 5, false)).toBe(150);
});
