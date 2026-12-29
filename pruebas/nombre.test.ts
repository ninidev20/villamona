import { expect, test } from 'bun:test';
import { leerQuien } from '../src/juego/cuenta';
import { leerPartida, nombreCorto, nuevaPartida } from '../src/nucleo/partida';

test('el nombre de la cuenta entra con palabras enteras', () => {
	expect(nombreCorto('Ana')).toBe('Ana'); expect(nombreCorto('  María José   Pérez Ortega ')).toBe('María José'); expect(nombreCorto('Maximiliano Alejandro')).toBe('Maximiliano');
	expect(nombreCorto('Supercalifragilistico')).toBe('Supercalifragi'); expect(nombreCorto('<Beto> 🎉')).toBe('Beto'); expect(nombreCorto('🎉🎉')).toBe('');
});
test('el principio del correo no cuenta como nombre escogido', async () => {
	const sale = async (nombre: unknown, correo: unknown) => (await leerQuien({ cuenta: { nombre, correo, juegos: [] } }))!.escogido;
	expect(await sale('Ana', 'ana.perez@ejemplo.com')).toBe(true); expect(await sale('ana.perez', 'Ana.Perez@ejemplo.com')).toBe(false); expect(await sale('Ana Perez', 'ana.perez@ejemplo.com')).toBe(false);
	expect(await sale('un.correo.larguisimo.que.', 'un.correo.larguisimo.que.no.cabe@ejemplo.com')).toBe(false); expect(await sale('Jugador', 'x@ejemplo.com')).toBe(false); expect(await sale('', 'x@ejemplo.com')).toBe(false); expect(await sale(undefined, undefined)).toBe(false);
});
test('lo que se escribió a propósito queda marcado, y una partida vieja no', () => {
	const p = { ...nuevaPartida('abcdefgh'), nombre: 'Lu', nombrePropio: true }; expect(leerPartida(p, 'x').nombrePropio).toBe(true); expect(leerPartida({ ...p, nombrePropio: undefined }, 'x').nombrePropio).toBe(false);
});
