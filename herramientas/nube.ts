// Prueba las casas y las plazas en el motor real de Cloudflare (workerd), en esta máquina, con gente simulada.
// bun run nube
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { codigoDe } from '../src/nucleo/linea';
const puerto = 8798, base = `localhost:${puerto}/villamona`, s = Bun.spawn(['bunx', 'vite', 'preview', '--mode', 'cloudflare', '--port', String(puerto), '--strictPort'], { stdout: 'ignore', stderr: 'inherit' });
/** workerd es nieto de vite: se busca bajando por el árbol. */
const hijos = (p: number): number[] => readdirSync('/proc').filter((d) => /^\d+$/.test(d)).map(Number).filter((q) => { try { return Number(readFileSync(`/proc/${q}/stat`, 'utf8').split(') ')[1].split(' ')[1]) === p; } catch { return false; } }).flatMap((q) => [q, ...hijos(q)]);
process.on('exit', () => { for (const p of hijos(s.pid)) try { process.kill(p); } catch { /* ya */ } s.kill(); });
for (let i = 0; ; i++) { try { if ((await fetch(`http://${base}/`)).ok) break; } catch { /* aún no abre */ } if (i > 100) throw new Error('No abrió'); await Bun.sleep(250); }
const paso = (t: string) => console.log('✓', t), espera = async (f: () => boolean, que: string) => { for (let k = 0; !f(); k++) { if (k > 160) throw new Error(`No pasó: ${que}`); await Bun.sleep(30); } };
interface Gente { w: WebSocket; id: string; oye: { de?: string; e?: Record<string, unknown>; m?: Record<string, unknown>; adios?: 1 }[]; cerro: number }
const entra = (ruta: string, ip = '10.0.0.1', origin = `http://localhost:${puerto}`): Promise<Gente> => new Promise((r) => { const g: Gente = { w: new WebSocket(`ws://${base}${ruta}`, { headers: { origin, 'cf-connecting-ip': ip } } as never), id: '', oye: [], cerro: 0 }; g.w.onmessage = (m) => { const q = JSON.parse(String(m.data)); if (q.yo) { g.id = q.yo; r(g); } else g.oye.push(q); }; g.w.onclose = (e) => { g.cerro = e.code; r(g); }; });
const dice = (g: Gente, q: object) => g.w.send(JSON.stringify(q)), plaza = async (no = '') => ((await (await fetch(`http://${base}/plaza${no && `?no=${no}`}`)).json()) as { codigo: string }).codigo;

const pagina = await (await fetch(`http://${base}/`)).text(); assert.ok(pagina.includes('/villamona') && pagina.length > 5e5); paso('la página abre en /villamona/');
assert.equal((await fetch(`http://${base}/sala/abcdefgh`, { headers: { upgrade: 'websocket', connection: 'Upgrade', 'sec-websocket-version': '13', 'sec-websocket-key': 'AAAAAAAAAAAAAAAAAAAAAA==', origin: 'https://otra.com' } })).status, 403); assert.equal((await fetch(`http://${base}/sala/abcdefgh`)).status, 403); assert.equal((await fetch(`http://${base}/plaza`, { headers: { origin: 'https://otra.com' } })).status, 403); paso('no entra quien viene de otra página');
const c = await plaza(), l: Gente[] = []; for (let k = 0; k < 10; k++) l.push(await entra(`/plaza/${c}`, `10.0.1.${k}`)); const once = await entra(`/plaza/${c}`, '10.0.2.1'); assert.equal(once.cerro, 4000); paso('caben diez en una plaza, y el once busca otra');
await Bun.sleep(200); assert.notEqual(await plaza(), c); l[9].w.close(); await Bun.sleep(300); assert.equal(await plaza(), c); paso('el portero llena primero la plaza que ya tiene gente');
for (const g of l.slice(0, 9)) dice(g, { e: { nn: [1, 1], n: 'mi teléfono', l: 'centro', x: 1, z: 2, f: 'algo escrito' } }); await espera(() => l[0].oye.filter((q) => q.e).length >= 8, 'se ven'); const vistos = new Set(l[0].oye.filter((q) => q.e).map((q) => JSON.stringify(q.e!.nn))); assert.equal(vistos.size, 8); assert.ok(!/teléfono|escrito/.test(JSON.stringify(l.map((g) => g.oye)))); paso('nueve personas se ven, cada una con su apodo y sin texto escrito');
// Lo que manda un juego de verdad mientras camina: una posición cada 0,15 s. Nadie puede verle a saltos ni quieto.
l[1].oye.length = 0; for (let k = 0; k < 60; k++) { dice(l[0], { e: { nn: [1, 1], l: 'centro', x: k / 10, z: 2, m: 1 } }); await Bun.sleep(150); } await Bun.sleep(300); const pasos = new Set(l[1].oye.filter((q) => q.de === l[0].id && q.e).map((q) => q.e!.x)); assert.ok(pasos.size >= 57, `llegaron ${pasos.size} de 60`); paso(`el que camina se ve caminar: ${pasos.size} de 60 posiciones`);
for (const g of l.slice(0, 5)) dice(g, { x: 'fuera', a: l[8].id }); await espera(() => l[8].cerro === 4003, 'sale'); paso('cuando lo pide la mayoría, alguien sale de la plaza');
const clave = 'k'.repeat(24), casa = await codigoDe(clave), v = await entra(`/sala/${casa}`), d = await entra(`/sala/${casa}?d=${clave}`); dice(v, { e: { d: 1, n: 'Tramposo' } }); await espera(() => d.oye.some((q) => q.e), 'llega'); assert.equal(d.oye.find((q) => q.e)!.e!.d, 0); dice(v, { x: 'fuera', a: d.id }); dice(d, { m: { t: 'hola' } }); await espera(() => v.oye.some((q) => q.m), 'recado'); assert.equal(d.cerro, 0); dice(d, { x: 'fuera', a: v.id }); await espera(() => v.cerro === 4003, 'fuera'); paso('en una casa solo manda quien la abrió');
d.w.close(); await Bun.sleep(100); console.log('Todo bien en workerd'); process.exit(0);
