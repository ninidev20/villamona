import { createRequire } from 'node:module';
const [, , cual, url] = process.argv, pw = createRequire(process.env.PLAYWRIGHT_EN)('playwright');
const b = await pw[cual].launch(cual === 'chromium' ? { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } : cual === 'firefox' ? { firefoxUserPrefs: { 'webgl.force-enabled': true, 'webgl.disabled': false } } : {});
const PUNTO = () => { const w = villa.trabajo, n = w.piezas.findIndex((p) => !p.en), v = w.ver[n], busca = (X, Z) => { let m = [0, 0], d = 1e9; for (let x = 4; x < innerWidth; x += 6) for (let y = 4; y < innerHeight; y += 6) { const p = w.enPiso(x, y); if (!p) continue; const e = Math.hypot(p[0] - X, p[1] - Z); if (e < d) { d = e; m = [x, y]; } } return m; }; let s = busca(v.x, v.z); for (let k = 0; k < 900 && w.cual(...s) !== n; k++) s = [s[0] + (k % 30) * 3 - 45, s[1] + Math.floor(k / 30) * 3 - 45]; return [n, ...s, ...busca(0, 0)]; };
for (const modo of ['normal', 'ctrl+a', 'todo escogido', 'doble clic', 'triple clic', 'desde un boton', 'desde un texto']) {
	const p = await (await b.newContext({ viewport: { width: 1280, height: 720 }, locale: 'es-PA' })).newPage();
	await p.route('**/cuenta/api/**', (r) => r.fulfill({ json: { cuenta: null } }));
	await p.goto(url); await p.locator('.jugar').waitFor({ timeout: 45000 }); await p.locator('.jugar').click(); await p.locator('#nombre').fill('Rosa'); await p.getByRole('button', { name: 'Mudarme' }).click(); await p.getByRole('button', { name: 'Decorar' }).first().waitFor({ timeout: 30000 }); await p.waitForTimeout(1500);
	await p.evaluate(() => { villa.completa = true; villa.p.guia = 4; villa.ofrecer('mudanza'); window.ev = {}; for (const t of ['pointercancel', 'dragstart', 'pointermove', 'selectstart', 'lostpointercapture']) addEventListener(t, (e) => { ev[t] = (ev[t] ?? 0) + 1; if (t === 'dragstart') ev.que = e.target.nodeName + (e.defaultPrevented ? ' frenado' : ''); }, true); });
	await p.getByRole('button', { name: 'Empezar' }).click({ timeout: 20000 }); await p.waitForFunction(() => villa.trabajo?.fase === 'juega', null, { timeout: 20000 }); await p.waitForTimeout(1200);
	const [n, x, y, a, c] = await p.evaluate(PUNTO);
	if (modo === 'ctrl+a') await p.keyboard.press('Control+a'); if (modo === 'todo escogido') await p.evaluate(() => getSelection().selectAllChildren(document.body)); if (modo === 'doble clic') await p.mouse.dblclick(30, 690); if (modo === 'triple clic') await p.mouse.click(30, 690, { clickCount: 3 });
	if (modo === 'desde un texto') { await p.mouse.move(640, 90); await p.mouse.down(); await p.mouse.move(700, 400, { steps: 5 }); await p.mouse.up(); }
	if (modo === 'desde un boton') { const q = await p.getByRole('button', { name: 'Bajar todo' }).boundingBox(); await p.mouse.move(q.x + 20, q.y + 10); await p.mouse.down(); await p.mouse.move(300, 300, { steps: 6 }); await p.mouse.up(); }
	const sel = await p.evaluate(() => { const s = getSelection(); return `${s.type} ${s.toString().length} canvas:${s.rangeCount ? s.containsNode(document.querySelector('canvas'), true) : '-'}`; }); await p.evaluate(() => { for (const k in ev) delete ev[k]; });
	const giro = await p.evaluate((n) => villa.trabajo.piezas[n].g, n);
	await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move((x + a) / 2, (y + c) / 2, { steps: 12 }); const medio = await p.evaluate(() => !!villa.trabajo.agarre?.movio); await p.mouse.move(a, c, { steps: 12 }); await p.waitForTimeout(500); await p.mouse.up(); await p.waitForTimeout(500);
	const r = await p.evaluate(([n, g]) => ({ quedo: !!villa.trabajo.piezas[n].en, giro: villa.trabajo.piezas[n].g !== g, ev }), [n, giro]);
	console.log(`::notice title=${cual}::${modo}: selección ${sel}; a medio camino lo llevaba: ${medio}; ${JSON.stringify(r)}`); await p.context().close();
}
await b.close();
