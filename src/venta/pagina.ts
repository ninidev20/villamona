// La página de venta: /villamona/completo/ y, en inglés, /villamona/en/complete/. Se escribe sola al armar el juego, con
// las cantidades contadas del contenido de verdad. Aquí no hay precio: lo pregunta a la cuenta de ninidev20.dev, y mientras
// no esté a la venta dice «Muy pronto». `VENTA_EN_VIVO`, en vite.config.ts, decide si se publica.
import { TIPOS } from '../nucleo/casa';
import { DEMO, muebleEnDemo, ropaEnDemo } from '../nucleo/demo';
import { HISTORIAS } from '../nucleo/historias';
import { COLECCIONES, VENTA } from '../nucleo/muebles';
import { OFICIOS } from '../nucleo/oficios/comun';
import { PEINADOS, PRENDAS } from '../nucleo/ropa';
import { ENCARGOS, VECINOS } from '../nucleo/vecinos';
import { VEHICULOS } from '../nucleo/vehiculos';
export type Lengua = 'es' | 'en';
export const RUTAS: Record<Lengua, string> = { es: 'completo/index.html', en: 'en/complete/index.html' };
const demo = { ropa: PRENDAS.filter((q) => ropaEnDemo(q.id)).length, pelo: PEINADOS.filter((q) => ropaEnDemo(`pelo:${q.id}`)).length, muebles: VENTA.filter(muebleEnDemo).length };
const n = { ropa: PRENDAS.length, pelo: PEINADOS.length, muebles: VENTA.length, col: COLECCIONES.length, casas: TIPOS.length, ruedas: VEHICULOS.length, vecinos: VECINOS.length, encargos: ENCARGOS.length, cap: HISTORIAS.length, trabajos: OFICIOS.length };
const T = {
	es: {
		lang: 'es-PA', titulo: 'Villamona, el juego completo', desc: 'Todo lo que trae Villamona completa: barrios, casas, mascotas, vehículos, ropa y vecinos con su historia. Un solo pago.', otra: 'English', nav: ['Qué trae', 'Demo y completo', 'Preguntas'],
		h1: 'Una casa junto al mar, y todo un pueblo para vivirlo', baja: 'Viste a tu personaje, decora tu casa, adopta una mascota y sal a pasear con tus amigos.', demo: 'Jugar gratis', compra: 'Comprar por', pronto: 'Muy pronto', pago: 'Un solo pago. Sigues con tu misma partida.', tuyo: 'Ya es tuyo: a jugar',
		escenas: [
			['mascota', `Seis mascotas que te siguen a todos lados`, 'Perro, gato, conejo, pato, tortuga y capibara. Se adoptan en el refugio del cerro, se bañan y se visten.', 'Una persona con boina amarilla frente al refugio, con un perrito al lado'],
			['casa', `${n.casas} casas y ${n.muebles} muebles para decorarlas`, `Con patio, de altos, apartamento, cabaña y hasta un bote. Cada mueble se gira y se pinta, y hay ${n.col} colecciones que se abren con la amistad de los vecinos.`, 'Una sala con sofá naranja, tocadiscos, una hamaca y un perrito'],
			['carro', `${n.ruedas} vehículos para cruzar el pueblo`, 'Patines, bicicleta, moto, carrito y lancha. Del centro al cerro, y del cerro a la playa.', 'Un carrito rosado frente al café del centro'],
			['playa', 'Un mar para nadar, con faro y todo', 'Cada día la marea deja conchas nuevas. Haz un castillo, flota en la dona o sube al faro cuando cae la noche.', 'La playa con un faro rojo y blanco, sombrilla y tumbonas']
		],
		cifras: [[n.ropa, 'prendas'], [n.pelo, 'peinados'], [n.vecinos, 'vecinos con historia'], [n.cap, 'capítulos'], [n.encargos, 'encargos'], [n.trabajos, 'trabajos con minijuego']],
		gente: 'Se juega como quieras', modos: [['A solas', 'A tu ritmo. Nadie te apura y nada se pierde.'], ['Con amigos', 'Hasta ocho casas en un mismo pueblito. Se visitan, se hacen regalos, trabajan en pareja y rompen la piñata.'], ['Con gente al azar', 'Se encuentran en el centro, con apodo y frases hechas. A tu casa solo entra quien tú invites.']],
		tabla: 'La demo es gratis y no se acaba', cab: ['', 'Demo', 'Completo'], filas: [['Barrios', 'La calle del mar', 'Los cuatro'], ['Casas', '1', `${n.casas}`], ['Prendas', demo.ropa, n.ropa], ['Peinados', demo.pelo, n.pelo], ['Muebles', demo.muebles, n.muebles], ['Vecinos con encargos', DEMO.vecinos.length, n.vecinos], ['Trabajos', DEMO.trabajos.length, n.trabajos], ['Mascotas y vehículos', 'No', 'Sí'], ['Jugar con amigos', 'Sí', 'Sí']],
		faq: 'Lo que conviene saber', preguntas: [
			['¿Pierdo lo que hice en la demo?', 'No. Es la misma partida: tu personaje, tu casa y tus monedas siguen igual.'],
			['¿Dónde se juega?', 'En el navegador, en computadora, tableta o teléfono. No se instala nada. Hace falta internet para abrirlo y un navegador al día.'],
			['¿Cómo me llega?', 'Se compra con tu cuenta de ninidev20.dev y se abre ahí mismo. Al entrar con esa cuenta en otro aparato, también está, con tu partida.'],
			['¿Hay algo más que pagar?', 'No. Las monedas del juego se ganan jugando y no se venden.'],
			['¿Y si me arrepiento?', 'La venta es final, salvo lo que exija la ley. Por eso la demo es gratis: juégala primero y compra solo si te gustó.'],
			['¿Es para niños?', 'No tiene violencia ni chat escrito con desconocidos. Si eres menor de edad, pídele a una persona adulta que haga la compra.'],
			['¿A quién le escribo?', 'A <a href="mailto:hola@ninidev20.dev">hola@ninidev20.dev</a>.']
		], pie: 'Villamona es código libre (AGPL-3.0), hecho en Panamá por NiniDev20.', codigo: 'Ver el código', privacidad: 'Privacidad'
	},
	en: {
		lang: 'en', titulo: 'Villamona, the full game', desc: 'Everything in the full Villamona: neighborhoods, houses, pets, vehicles, clothes and neighbors with stories. One payment.', otra: 'Español', nav: ["What's in it", 'Demo and full game', 'Questions'],
		h1: 'A house by the sea, and a whole town to live it in', baja: 'Dress your character, decorate your house, adopt a pet and go out with your friends.', demo: 'Play for free', compra: 'Buy for', pronto: 'Coming soon', pago: 'One payment. You keep your same game.', tuyo: "It's yours: go play",
		escenas: [
			['mascota', 'Six pets that follow you everywhere', 'Dog, cat, rabbit, duck, turtle and capybara. Adopt them at the shelter on the hill, bathe them and dress them up.', 'A person in a yellow beret in front of the shelter, with a puppy beside them'],
			['casa', `${n.casas} houses and ${n.muebles} pieces of furniture`, `One with a patio, a two-story, an apartment, a cabin and even a boat. Turn and paint every piece, and unlock ${n.col} collections by making friends with the neighbors.`, 'A living room with an orange sofa, a record player, a hanging chair and a puppy'],
			['carro', `${n.ruedas} ways to get around town`, 'Skates, bike, scooter, buggy and motorboat. From downtown to the hill, and from the hill to the beach.', 'A pink buggy in front of the downtown café'],
			['playa', 'A sea to swim in, lighthouse included', 'The tide leaves new shells every day. Build a castle, float on the donut or climb the lighthouse at nightfall.', 'The beach with a red and white lighthouse, an umbrella and lounge chairs']
		],
		cifras: [[n.ropa, 'pieces of clothing'], [n.pelo, 'hairstyles'], [n.vecinos, 'neighbors with a story'], [n.cap, 'chapters'], [n.encargos, 'errands'], [n.trabajos, 'jobs with a minigame']],
		gente: 'Play it your way', modos: [['On your own', 'At your own pace. Nobody rushes you and nothing gets lost.'], ['With friends', 'Up to eight houses in one little village. Visit each other, give gifts, work in pairs and break the piñata.'], ['With random people', 'You meet downtown, with nicknames and ready-made phrases. Only people you invite can enter your house.']],
		tabla: 'The demo is free and never runs out', cab: ['', 'Demo', 'Full game'], filas: [['Neighborhoods', 'Seaside street', 'All four'], ['Houses', '1', `${n.casas}`], ['Clothes', demo.ropa, n.ropa], ['Hairstyles', demo.pelo, n.pelo], ['Furniture', demo.muebles, n.muebles], ['Neighbors with errands', DEMO.vecinos.length, n.vecinos], ['Jobs', DEMO.trabajos.length, n.trabajos], ['Pets and vehicles', 'No', 'Yes'], ['Playing with friends', 'Yes', 'Yes']],
		faq: 'Good to know', preguntas: [
			['Do I lose what I did in the demo?', "No. It's the same game: your character, your house and your coins stay as they are."],
			['Where do I play it?', 'In the browser, on a computer, tablet or phone. Nothing to install. You need internet to open it and an up-to-date browser.'],
			['How do I get it?', 'You buy it with your ninidev20.dev account and it opens right there. Sign in on another device and it’s there too, with your game.'],
			['Is there anything else to pay?', "No. You earn the game's coins by playing, and they're not for sale."],
			['What if I change my mind?', "The sale is final, except where the law says otherwise. That's why the demo is free: play it first and buy only if you like it."],
			['Is it for kids?', "It has no violence and no typed chat with strangers. If you're a minor, ask an adult to make the purchase."],
			['Who do I write to?', 'To <a href="mailto:hola@ninidev20.dev">hola@ninidev20.dev</a>.']
		], pie: 'Villamona is free software (AGPL-3.0), made in Panama by NiniDev20.', codigo: 'See the code', privacidad: 'Privacy'
	}
} as const;
const CSS = `@font-face{font-family:Jersey;src:url(F/jersey.woff2) format('woff2');font-display:swap}@font-face{font-family:Nunito;src:url(F/nunito.woff2) format('woff2');font-weight:200 1000;font-display:swap}
:root{color-scheme:light;--tinta:#33214f;--papel:#fff7e6;--arena:#ffe3b0;--mar:#19b7b0;--mango:#ffbf3c;--noche:#3a2560}
*{box-sizing:border-box;min-width:0}html{scroll-behavior:smooth;scroll-padding-top:16px}body{margin:0;background:var(--papel);color:var(--tinta);font:600 17px/1.5 Nunito,system-ui,sans-serif;overflow-x:clip}
h1,h2,h3{font-family:Jersey,monospace;font-weight:400;line-height:1;margin:0;text-wrap:balance}h1{font-size:clamp(40px,6.2vw,76px)}h2{font-size:clamp(34px,4.4vw,54px)}h3{font-size:30px}p{margin:0;text-wrap:pretty}a{color:inherit}img{display:block;width:100%;height:auto}
.b{padding:clamp(36px,6vw,80px) max(5vw,16px)}.b>*{max-width:1160px;margin-inline:auto}
nav{position:absolute;inset:0 0 auto;z-index:2;display:flex;flex-wrap:wrap;gap:4px 20px;align-items:center;padding:12px max(5vw,16px);color:#fff}nav b{font:400 30px/1 Jersey,monospace;margin-right:auto}nav a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:800}nav a:hover{text-decoration:underline}
.hero{position:relative;background:var(--noche);color:#fff}.hero img{height:clamp(220px,calc(100svh - 390px),620px);object-fit:cover;object-position:46% 40%}.hero::before{content:"";position:absolute;inset:0 0 auto;height:130px;background:linear-gradient(#2a1748d9,#2a174800)}
.lema{padding:26px max(5vw,16px) 40px;display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:20px 48px;align-items:end}.lema p{margin-top:12px;font-size:19px}.pide{display:grid;gap:12px}.pide small{font-size:15px;color:#e6d9ff}
.f{display:flex;flex-wrap:wrap;gap:14px;align-items:center}.boton{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:8px 22px 12px;font:400 27px/1 Jersey,monospace;text-decoration:none;color:var(--tinta);background:var(--mango);box-shadow:inset 0 -5px #c97a12,0 -3px #1f1235,0 3px #1f1235,-3px 0 #1f1235,3px 0 #1f1235}.boton:hover{filter:brightness(1.06)}.boton:active{transform:translateY(2px)}.boton.p{background:#fff7e6;box-shadow:inset 0 -5px #dcc7a0,0 -3px #1f1235,0 3px #1f1235,-3px 0 #1f1235,3px 0 #1f1235}:focus-visible{outline:4px solid #2c62c9;outline-offset:5px}.hero :focus-visible,.fin :focus-visible{outline-color:#fff}
.pronto{font:400 27px/1 Jersey,monospace;background:#35cfc4;color:#14333a;padding:9px 14px 12px}[hidden]{display:none!important}
.esc{display:grid;gap:clamp(36px,6vw,76px)}.esc article{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:20px 44px;align-items:center}.esc article:nth-child(even) img{order:2}.esc img{box-shadow:0 -4px var(--tinta),0 4px var(--tinta),-4px 0 var(--tinta),4px 0 var(--tinta)}.esc p{margin-top:12px;max-width:44ch}
.cif{background:var(--mar);color:#0b2f36}.cif ul{list-style:none;padding:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:22px}.cif b{display:block;font:400 clamp(48px,6vw,74px)/.9 Jersey,monospace}.cif li{font-weight:800;line-height:1.2}
.mod ul{list-style:none;padding:0;margin-top:28px;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px 40px}.mod p{margin-top:8px}
.tab{background:var(--arena)}table{width:100%;border-collapse:collapse;margin-top:24px}th,td{text-align:left;padding:11px 8px;border-bottom:3px solid #e9c37f}thead th{font:400 27px/1 Jersey,monospace}td:last-child{font-weight:900}tbody th{font-weight:700}
.faq dl{margin:28px auto 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px 48px}.faq dt{font:400 27px/1.05 Jersey,monospace}.faq dd{margin:6px 0 0}
.fin{background:var(--noche);color:#fff}.fin>*{margin-bottom:22px}.fin small{display:flex;flex-wrap:wrap;gap:2px 22px;align-items:center;font-size:15px;margin-bottom:0}.fin small a{min-height:44px;display:inline-flex;align-items:center}
@media(max-width:760px){.lema,.esc article,.mod ul,.faq dl{grid-template-columns:minmax(0,1fr)}.esc article:nth-child(even) img{order:0}.cif ul{grid-template-columns:repeat(3,minmax(0,1fr))}nav a.s{display:none}}
@media(max-width:420px){.cif ul{grid-template-columns:repeat(2,minmax(0,1fr))}th,td{padding-inline:4px;font-size:16px}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}`;
// Pregunta a la cuenta si se vende, por cuánto, y si quien mira ya lo tiene.
const GUION = `fetch('/cuenta/api/yo').then(r=>r.ok?r.json():null).then(q=>{const v=q&&q.ventas&&q.ventas.villamona,es=q&&q.cuenta&&(q.cuenta.juegos||[]).includes('villamona');if(es)for(const a of document.querySelectorAll('.demo')){a.textContent=a.dataset.tuyo}if(!es&&v&&v.pronto===false&&typeof v.precio==='string')for(const a of document.querySelectorAll('.compra')){a.textContent=a.dataset.t+' '+v.precio;a.hidden=false}if(es||v&&v.pronto===false)for(const e of document.querySelectorAll('.pronto'))e.hidden=true}).catch(()=>{})`;
export function pagina(l: Lengua): string {
	const t = T[l], F = l === 'es' ? '.' : '../../completo', juego = '../', otra = l === 'es' ? '../en/complete/' : '../../completo/', base = 'https://ninidev20.dev/villamona/', aqui = base + RUTAS[l].replace('index.html', '');
	const img = (id: string, alt: string, mas = 'loading="lazy"') => `<img src="${F}/${id}.webp" width="960" height="600" alt="${alt}" ${mas}>`;
	const pide = `<div class="f"><a class="boton compra" href="/cuenta?comprar=villamona" data-t="${t.compra}" hidden></a><a class="boton p demo" href="${juego}" data-tuyo="${t.tuyo}">${t.demo}</a><span class="pronto">${t.pronto}</span></div>`;
	return `<!doctype html>
<html lang="${t.lang}"><head><meta charset="utf-8"><title>${t.titulo}</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${t.desc}"><meta name="theme-color" content="#3a2560">
<link rel="canonical" href="${aqui}"><link rel="alternate" hreflang="${l === 'es' ? 'en' : 'es'}" href="${base}${RUTAS[l === 'es' ? 'en' : 'es'].replace('index.html', '')}"><meta property="og:type" content="website"><meta property="og:title" content="${t.titulo}"><meta property="og:description" content="${t.desc}"><meta property="og:url" content="${aqui}"><meta property="og:image" content="${base}villamona.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="${F}/jersey.woff2" as="font" type="font/woff2" crossorigin><style>${CSS.replaceAll('F/', `${F}/`)}</style></head><body>
<header class="hero"><nav><b>Villamona</b><a class="s" href="#trae">${t.nav[0]}</a><a class="s" href="#demo">${t.nav[1]}</a><a class="s" href="#faq">${t.nav[2]}</a><a href="${otra}" hreflang="${l === 'es' ? 'en' : 'es'}">${t.otra}</a></nav>
${img('noche', '', 'fetchpriority="high"')}<div class="lema"><div><h1>${t.h1}</h1><p>${t.baja}</p></div><div class="pide">${pide}<small>${t.pago}</small></div></div></header>
<main><section class="b" id="trae"><div class="esc">${t.escenas.map(([id, h, p, alt]) => `<article>${img(id, alt)}<div><h2>${h}</h2><p>${p}</p></div></article>`).join('')}</div></section>
<section class="b cif"><ul>${t.cifras.map(([q, d]) => `<li><b>${q}</b>${d}</li>`).join('')}</ul></section>
<section class="b mod"><h2>${t.gente}</h2><ul>${t.modos.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></section>
<section class="b tab" id="demo"><h2>${t.tabla}</h2><table><thead><tr>${t.cab.map((c) => (c ? `<th scope="col">${c}</th>` : '<td></td>')).join('')}</tr></thead><tbody>${t.filas.map(([a, b, c]) => `<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></section>
<section class="b faq" id="faq"><h2>${t.faq}</h2><dl>${t.preguntas.map(([p, r]) => `<div><dt>${p}</dt><dd>${r}</dd></div>`).join('')}</dl></section></main>
<footer class="b fin"><h2>${t.baja}</h2>${pide}<small><span>${t.pie}</span><a href="https://github.com/ninidev20/villamona">${t.codigo}</a><a href="/privacidad">${t.privacidad}</a></small></footer>
<script>${GUION}</script></body></html>
`;
}
