// Juega Villamona como lo haría una persona, en un navegador de verdad: entra, se muda, pasea y se encuentra con otra.
// Corre en GitHub: `node herramientas/navegadores.mjs chromium|firefox|webkit DIRECCIÓN carpeta`. Con «sola» no prueba las salas.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
const [, , cual = 'chromium', url = 'http://localhost:4173/', sal = 'fotos', sola = ''] = process.argv, pw = createRequire(process.env.PLAYWRIGHT_EN ?? import.meta.url)('playwright'); mkdirSync(sal, { recursive: true });
const b = await pw[cual].launch(cual === 'chromium' ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } : cual === 'firefox' ? { firefoxUserPrefs: { 'webgl.force-enabled': true, 'webgl.disabled': false } } : {});
const enCasa = /localhost|127\./.test(url), completa = enCasa ? `${url}?completa` : url, mal = [], cuenta = (t) => console.log(`::notice title=${cual}::${t}`); let ultima;
const abre = async (o = {}, nombre = '', donde = url, juegos = null, nube = { datos: null, version: 0 }) => {
	const c = await b.newContext({ viewport: { width: 900, height: 560 }, locale: 'es-PA', ...o }), p = (ultima = await c.newPage());
	// En la propia máquina no hay cuentas: contesta una de mentira, con los juegos que se le pongan.
	if (enCasa) { await c.route('**/cuenta/api/yo', (r) => r.fulfill({ json: { cuenta: juegos && { juegos, correo: 'lola@ejemplo.com', nombre: 'Lola' } } })); await c.route('**/cuenta/api/partida*', (r) => { const q = r.request(); if (q.method() === 'GET') return r.fulfill({ json: nube }); const d = q.postDataJSON(); if (d.version !== nube.version) return r.fulfill({ status: 409, json: { error: 'x' } }); nube.datos = d.datos; nube.version++; return r.fulfill({ json: { version: nube.version } }); }); }
	p.on('pageerror', (e) => mal.push(e.message)); p.on('console', (m) => { if (m.type() === 'error' && !/favicon|GL Driver|GPU stall/.test(m.text())) mal.push(`consola: ${m.text().slice(0, 200)}`); });
	if (nombre) await p.addInitScript((n) => { if (!localStorage.getItem('nini.casas.partida')) localStorage.setItem('nini.casas.partida', JSON.stringify({ nombre: n, guia: 4 })); }, nombre);
	const t = Date.now(); await p.goto(donde); await p.locator('.jugar').waitFor({ timeout: 45000 }); return Object.assign(p, { tardo: Date.now() - t });
};
const foto = (p, n) => p.screenshot({ path: `${sal}/${cual}-${n}.png` }), boton = (p, n) => p.getByRole('button', { name: n, exact: true }).first();
/** Nada puede salirse de la pantalla. */
const cabe = async (p, d) => { const l = await p.evaluate(() => [...document.querySelectorAll('button, h2, input')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 1 && !e.closest('.rueda, .tira') && (r.right > innerWidth + 1 || r.left < -1 || r.bottom > innerHeight + 1 || r.top < -1); }).map((e) => e.textContent.trim().slice(0, 24))); if (l.length) mal.push(`${d}: se sale ${l.join(', ')}`); };
/** La foto tiene que traer un barrio dibujado, no una pantalla lisa. */
const colores = async (p) => { const f = (await p.screenshot()).toString('base64'), n = await p.evaluate(async (b) => { const i = new Image(); i.src = `data:image/png;base64,${b}`; await i.decode(); const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.drawImage(i, 0, 0, 64, 64); const q = x.getImageData(0, 0, 64, 64).data, s = new Set(); for (let k = 0; k < q.length; k += 4) s.add((q[k] >> 4) * 256 + (q[k + 1] >> 4) * 16 + (q[k + 2] >> 4)); return s.size; }, f); return n; };
/** Una máquina sin tarjeta gráfica puede tardar en el primer dibujo: se mira hasta diez segundos, y se dice cuánto tardó. */
const pintado = async (p, d) => { let n = 0; for (let k = 0; k < 10; k++) { n = await colores(p); if (n >= 60) { if (k) cuenta(`${d}: el dibujo tardó ${k} s de más`); return n; } await p.waitForTimeout(1000); } mal.push(`${d}: casi no hay dibujo, ${n} colores`); return n; };
try {
	// Alguien que llega por primera vez, en computadora y en teléfono.
	for (const [n, o] of [['compu', {}], ['tele', { viewport: { width: 390, height: 780 }, hasTouch: true, ...(cual === 'firefox' ? {} : { isMobile: true }) }], ['chico', { viewport: { width: 320, height: 568 }, hasTouch: true }]]) {
		const p = await abre(o, '', completa); await foto(p, `${n}-titulo`); await cabe(p, `${n} título`); await p.locator('.jugar').click(); await p.locator('#nombre').fill('Rosa'); await p.waitForTimeout(700); await foto(p, `${n}-crear`); await cabe(p, `${n} crear`);
		await boton(p, 'Mudarme').click(); if (enCasa) await p.getByRole('button', { name: 'Seguir la flecha' }).waitFor({ timeout: 20000 }); await boton(p, 'Decorar').waitFor({ timeout: 20000 }); await p.waitForFunction(() => !document.querySelector('.negro.si')); await p.waitForTimeout(900); const vistos = await pintado(p, `${n} casa`); await foto(p, `${n}-casa`); await cabe(p, `${n} casa`); await boton(p, 'Decorar').click(); await p.waitForTimeout(1200); await foto(p, `${n}-decorar`); await cabe(p, `${n} decorar`);
		// La tienda cobra una cosa a la vez, y salir de un trabajo a la mitad paga lo hecho. (`villa` solo existe en localhost.)
		if (n !== 'compu' && (await p.evaluate(() => 'villa' in window))) {
			await p.evaluate(() => { villa.p.guia = 4; villa.p.dinero = 500; villa.vestir('tienda'); }); await boton(p, 'Cabeza').click(); await p.locator('.casilla', { hasText: 'Gorra' }).first().click(); await boton(p, 'En la mano').click(); await p.locator('.casilla', { hasText: 'Raspado' }).click();
			await p.waitForTimeout(500); await foto(p, `${n}-tienda`); await cabe(p, `${n} tienda`); await p.getByRole('button', { name: /^Ver las 2 cosas/ }).click(); await p.waitForTimeout(400); await foto(p, `${n}-cuenta`); await cabe(p, `${n} cuenta de la tienda`);
			await p.getByRole('button', { name: 'Comprar Raspado por 25' }).click(); await boton(p, 'Salir sin comprar').click(); const q = await p.evaluate(() => [villa.p.dinero, villa.p.aspecto.puesto.mano?.id, villa.p.aspecto.puesto.cabeza?.id ?? null]); if (q.join() !== '475,paleta,') mal.push(`${n} tienda: quedó ${q}`);
			await p.evaluate(() => villa.ofrecer('raspados')); await boton(p, 'Empezar').click({ timeout: 20000 }); await p.waitForTimeout(800); await boton(p, 'Dejar el turno').click(); await p.getByText('Aún no has ganado monedas').waitFor(); await boton(p, 'Seguir').click();
			await p.evaluate(() => { villa.trabajo.suma = 1; }); await boton(p, 'Dejar el turno').click(); await cabe(p, `${n} salir del turno`); await foto(p, `${n}-salir`); await p.getByRole('button', { name: /^Salir y cobrar \d+$/ }).click(); await p.getByText('Cobraste lo que hiciste').waitFor(); const d = await p.evaluate(() => villa.p.dinero); if (!(d > 475)) mal.push(`${n} turno a la mitad: no pagó`); await boton(p, 'Volver al barrio').click();
		}
		// El mapa: se abre con su botón, enseña cada barrio y un toque lleva hasta allá.
		if (await p.evaluate(() => 'villa' in window)) {
			// Letra más grande: nada se sale. En computadora, además, una tecla se cambia y hace lo mismo.
			await p.evaluate(() => { villa.p.guia = 4; villa.fiesta = null; if (villa.panel) villa.cerrar(); }); await boton(p, 'Ajustes').click(); await boton(p, 'Más grande').click(); await p.waitForTimeout(300); await cabe(p, `${n} ajustes`); await foto(p, `${n}-ajustes`);
			if (n === 'compu') { await p.getByRole('button', { name: 'Mapa: M. Cambiar' }).click(); await p.keyboard.press('k'); await p.getByRole('button', { name: 'Mapa: K. Cambiar' }).waitFor(); await boton(p, 'Cerrar').click(); await p.keyboard.press('k'); await p.locator('nav').getByRole('button', { name: /^Calle/ }).waitFor(); await cabe(p, 'mapa con letra grande'); }
			else await boton(p, 'Normal').click(); await boton(p, 'Cerrar').click();
			await p.evaluate(() => { villa.p.guia = 4; villa.fiesta = null; if (villa.panel) villa.cerrar(); }); await p.locator('button[aria-label="Abrir el mapa"]:visible').first().click(); await p.locator('.plano > img').waitFor({ timeout: 30000 }); await cabe(p, `${n} mapa`); await foto(p, `${n}-mapa`); await p.locator('nav').getByRole('button', { name: /^Cerro/ }).click(); await p.locator('.plano > img').waitFor({ timeout: 30000 }); await foto(p, `${n}-mapa-cerro`);
			await p.locator('.fila').getByRole('button', { name: 'Mirador' }).click(); await p.waitForFunction(() => villa.lugar === 'cerro' && villa.yo.y > 1.9 && !villa.panel, null, { timeout: 20000 }).catch(() => mal.push(`${n} mapa: no llegó al mirador`));
			// Todas las puertas abren: un local desde la calle, y el edificio con su tablero hasta la casa de un vecino.
			const en = (l) => p.waitForFunction((q) => villa.lugar === q && villa.cambioLugar <= 0, l, { timeout: 20000 }).catch(() => mal.push(`${n} puertas: no llegó a ${l}`)), listo = () => p.waitForFunction(() => villa.cambioLugar <= 0, null, { timeout: 20000 });
			await listo(); await p.evaluate(() => { villa.p.hora = 11; villa.ir('refugio'); }); await en('refugio'); await foto(p, `${n}-refugio`); await p.evaluate(() => villa.salir()); await en('cerro');
			await p.evaluate(() => villa.ir('centro', false, [0, 1.3])); await en('centro'); await p.getByRole('button', { name: /Entrar al edificio/ }).click({ timeout: 20000 }); await p.waitForTimeout(500); await cabe(p, `${n} edificio`); await foto(p, `${n}-edificio`); await boton(p, 'Subir a la casa de Nube').click(); await en('piso:nube'); await foto(p, `${n}-nube`);
			await p.evaluate(() => { villa.cosas().find((c) => c.texto === 'Probar un sabor').hace(); }); const c = await p.evaluate(() => [Object.keys(villa.p.conoce).join(), villa.visitas.size]); if (c[0] !== 'refugio,piso:nube') mal.push(`${n} puertas: conoce ${c[0]}`); await p.evaluate(() => villa.salir()); await en('centro');
			// La playa: se hace el castillo, se nada y se sube a la dona.
			await p.evaluate(() => villa.ir('playa')); await en('playa'); await foto(p, `${n}-playa`); const o = await p.evaluate(() => { const d = villa.p.dinero, hace = (id) => villa.cosas().find((q) => q.id === id).hace(); for (let k = 0; k < 4; k++) hace('castillo'); hace('co:0'); hace('dona'); return [villa.p.orilla.castillo, villa.p.orilla.cogidas.length, villa.p.dinero > d + 20, Object.keys(villa.p.orilla.conchas).length]; }); if (o.join() !== '4,1,true,1') mal.push(`${n} playa: quedó ${o}`); await p.waitForTimeout(900); await foto(p, `${n}-dona`);
		}
		cuenta(`${n}: abrió en ${p.tardo} ms y se jugó a solas, con ${vistos} colores en pantalla`); await p.context().close();
	}
	// La demo: enseña lo que trae el completo y no deja pasar al centro. Con una cuenta que lo tiene, se abre.
	{
		const p = await abre({ viewport: { width: 390, height: 780 }, hasTouch: true }, 'Lola'), si = await p.getByText('Demo gratis').isVisible(); if (!si && enCasa) mal.push('la demo no se anuncia');
		if (si) {
			await boton(p, 'Qué trae el completo').click(); await p.waitForTimeout(1500); await cabe(p, 'demo'); await foto(p, 'demo'); await boton(p, 'Seguir jugando').click(); await p.locator('.jugar').click(); await boton(p, 'Decorar').waitFor({ timeout: 20000 });
			await p.locator('button[aria-label="Abrir el mapa"]:visible').first().click(); await p.locator('nav').getByRole('button', { name: /^Centro/ }).click(); await boton(p, 'Ir al centro').click({ timeout: 30000 }); await p.getByText('El centro viene en el juego completo.').waitFor({ timeout: 15000 }); await foto(p, 'demo-centro');
			cuenta('demo: el centro está cerrado');
			// Una cuenta invitada juega el completo, con la partida que ya tenía en ese navegador.
			if (enCasa) {
				const q = await abre({}, 'Lola', url, ['villamona']); await q.getByText('Juego completo', { exact: true }).waitFor({ timeout: 15000 }); await q.locator('.jugar').click(); await boton(q, 'Decorar').waitFor({ timeout: 20000 }); const v = await q.evaluate(() => [villa.completa, villa.abre('centro'), villa.p.nombre].join()); if (v !== 'true,true,Lola') mal.push(`cuenta invitada: ${v}`); await q.context().close();
				const z = await abre({}, 'Lola', url, ['zadkira']); await z.waitForTimeout(1500); if (!(await z.getByText('Demo gratis').isVisible())) mal.push('una cuenta sin el juego lo abrió'); await z.context().close(); cuenta('demo: la cuenta invitada abre el completo con su partida, y otra cuenta no');
				// La partida de la cuenta: sube desde un aparato, abre en otro vacío, y donde ya había otra distinta se escoge.
				const n = { datos: null, version: 0 }, k = ['villamona'], a1 = await abre({}, 'Lola', url, k, n); for (let i = 0; !n.version && i < 40; i++) await a1.waitForTimeout(250); if (n.datos?.nombre !== 'Lola') mal.push('la partida no subió a la cuenta'); await a1.context().close();
				const a2 = await abre({}, '', url, k, n); await a2.getByText('Hola, Lola').waitFor({ timeout: 15000 }); await a2.context().close(); const a3 = await abre({ viewport: { width: 320, height: 568 }, hasTouch: true }, 'Rosa', url, k, n); await a3.getByText('Hay dos partidas').waitFor({ timeout: 15000 }); await cabe(a3, 'dos partidas'); await a3.waitForTimeout(900); await foto(a3, 'dos-partidas');
				await a3.getByRole('button', { name: 'Seguir con esta' }).last().click(); await a3.waitForFunction(() => villa.p.nombre === 'Lola' && !villa.dos, null, { timeout: 15000 }); if (await a3.getByText('Hay dos partidas').isVisible()) mal.push('no se cerró la pregunta'); await a3.context().close(); cuenta('cuenta: la partida sube, abre en otro aparato, y si hay dos se escoge');
			}
		} else cuenta('demo: aquí todavía se juega completo'); await p.context().close();
	}
	if (sola !== 'sola') {
		// Dos personas que no se conocen, en la plaza.
		const a = await abre({}, 'Lola'), c = await abre({}, 'Beto'), oido = new Set(), dicho = new Set(); a.on('websocket', (w) => w.on('framesent', (f) => { try { const e = JSON.parse(f.payload).e; if (typeof e?.x === 'number') dicho.add(`${e.x},${e.z}`); } catch { /* no es una posición */ } })); c.on('websocket', (w) => w.on('framereceived', (f) => { try { const q = JSON.parse(f.payload), e = q.e ?? q; if (typeof e.x === 'number') oido.add(`${e.x},${e.z}`); } catch { /* no es una posición */ } })); for (const p of [a, c]) await p.getByRole('button', { name: 'Con gente al azar' }).click();
		const gente = async (p) => { await p.getByRole('button', { name: /amigos|gente/i }).last().click(); await p.getByText(/Hay \d+ de/).waitFor({ timeout: 40000 }); return (await p.getByText(/Hay \d+ de/).textContent()).trim(); };
		await a.waitForTimeout(6000); cuenta(`plaza: ${await gente(a)}`); await gente(c); await foto(a, 'plaza-lista'); await boton(a, 'Cerrar').click(); await a.waitForTimeout(1500); await pintado(a, 'plaza'); await foto(a, 'plaza');
		// Una camina y la otra la ve moverse.
		await boton(c, 'Cerrar').click().catch(() => {}); oido.clear(); dicho.clear(); // Sin tarjeta de video el juego va a pocos cuadros por segundo: se le da tiempo, yendo y viniendo.
		const t0 = Date.now(); for (let k = 0; oido.size < 4 && k < 12; k++) { const q = ['KeyS', 'KeyA', 'KeyD', 'KeyW'][k % 4]; await a.keyboard.down(q); await a.waitForTimeout(2500); await a.keyboard.up(q); } await a.waitForTimeout(1500); const s = ((Date.now() - t0) / 1000).toFixed(0), t = `Lola mandó ${dicho.size} posiciones y Beto oyó ${[...dicho].filter((q) => oido.has(q)).length}, en ${s} s`; if (oido.size < 4 || [...dicho].filter((q) => oido.has(q)).length < dicho.size * 0.8) mal.push(`plaza: ${t}`); else cuenta(`plaza: ${t}`); for (const p of [a, c]) await p.context().close();
		// Un amigo que entra con el enlace: llega al pueblito con su propia casa, y entra a la de quien le invitó.
		const abrir = (p) => p.getByRole('button', { name: /^Abrir (mi casa|el pueblito)$/ }).first();
		const d = await abre({}, 'Lola'); await d.getByRole('button', { name: 'Con amigos' }).click(); if (await abrir(d).isVisible().catch(() => false) || !(await d.locator('.codigo').isVisible().catch(() => false))) { await abrir(d).waitFor({ timeout: 15000 }); await abrir(d).click(); }
		const codigo = (await d.locator('.codigo').textContent({ timeout: 20000 })).trim(), v = await abre({}, 'Beto', `${url}#casa-${codigo}`); await v.locator('.jugar').click(); await d.locator('li', { hasText: 'Beto' }).waitFor({ timeout: 45000 }); await v.waitForTimeout(2500); await foto(v, 'visita'); await foto(d, 'casa-abierta'); cuenta('casa: Beto entró con el enlace y Lola lo ve en su lista');
		if (await v.evaluate(() => 'villa' in window)) {
			await v.waitForFunction(() => villa.lugar === 'pueblito' && villa.pueblo.otros.size === 1, null, { timeout: 30000 }); await v.waitForTimeout(1500); await foto(v, 'pueblito'); await v.evaluate(() => villa.tocarPuerta([...villa.pueblo.otros.keys()][0])); await v.waitForFunction(() => villa.lugar === 'casa' && villa.anfitrion, null, { timeout: 20000 }); await foto(v, 'pueblito-casa');
			await d.evaluate(() => villa.cerrarPuerta(true)); await v.waitForFunction(() => villa.lugar === 'pueblito' && !villa.ajena, null, { timeout: 20000 }); cuenta('pueblito: Beto entró a casa de Lola, y al cerrar ella la puerta salió');
		}
	}
} catch (e) { mal.push(e.message.split('\n').slice(0, 3).join(' ')); await foto(ultima, 'fallo').catch(() => {}); const t = await ultima.evaluate(() => document.body.innerText.slice(0, 400)).catch(() => ''); mal.push(`se veía: ${t.replace(/\s+/g, ' ')}`); }
await b.close(); for (const m of [...new Set(mal)].slice(0, 8)) console.log(`::error title=${cual}::${m}`); if (mal.length) process.exit(1); cuenta('todo bien');
