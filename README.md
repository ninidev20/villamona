# Villamona

Vida junto al mar en 3D y pixel art: viste a tu personaje, decora tu casa e invita a tus amigos. Un juego de NiniDev20.

```sh
bun install
bun run dev      # jugar en la propia máquina
bun run test     # reglas del juego
bun run build    # deja todo en dist/index.html y revisa el peso
bun run nube     # arma lo que iría en la web y prueba las salas en el motor de Cloudflare
```

## Dónde está cada cosa
- `src/nucleo`: las reglas, sin pantalla. Casa, ropa, muebles, vecinos y partida guardada.
- `src/motor`: el dibujo en WebGL 2, sin librerías. Cada mueble, prenda y casa se moldea con código, y las texturas son losas de 32 × 32.
- `src/juego`: junta las reglas con el dibujo, la cámara, los controles, el sonido y los amigos.
- `src/interfaz`: los menús, en Svelte 5.
- `servidor`: las salas. `reglas.ts` dice quién entra, qué se reparte y a quién se saca; `sala.ts` es el Worker con Durable Objects, y `local.ts` levanta lo mismo en la propia máquina con `bun run sala`. **No está encendido.** El juego lo usa si se compila con `VITE_SALAS=http://localhost:8787`. Cómo se publica: `docs/PUBLICAR.md`.
- `herramientas/ver.py`: abre el juego en WebKit y toma fotos.
- `docs/ROADMAP.md`: qué tendrá el juego terminado y en qué orden.

## Agregar un mueble o una prenda
Un mueble es una línea en `src/nucleo/muebles.ts` y su forma en `src/motor/muebles.ts`. Una prenda es una línea en `src/nucleo/ropa.ts` y su forma en `src/motor/prendas.ts`. Las pruebas avisan si la forma queda mal. Las piezas de colección van con `c(...)`, que pide su colección y sus corazones, y su forma en `src/motor/colecciones.ts`.

Licencia: AGPL-3.0-or-later.

## Trabajos
Las reglas de cada minijuego están en `src/nucleo/oficios/` (sin dibujo, con sus pruebas en `pruebas/oficios.test.ts`), su escena en `src/juego/oficios/` y sus botones en `src/interfaz/oficios/`. Para agregar uno: su ficha en `comun.ts`, una clase que extienda `Base`, su línea en `contratar()` y en `Turno.svelte`, y su nombre en `LISTOS`.
Los peinados están en `src/motor/pelo.ts`; una prueba avisa si alguno tapa la cara o la barbilla.

## Fotos y pasarela
Las poses, los filtros y los marcos están en `src/juego/foto.ts`. Cada foto se guarda con la casa, en JPEG chico, y quien visita la pide aparte. Los temas de la pasarela están en `src/nucleo/pasarela.ts`: una prueba revisa que todos se puedan cumplir con la ropa que hay.

## Viviendas y amistad
Las viviendas están en `VIVIENDAS`, en `src/nucleo/casa.ts`: medidas, cuartos, precio y si el último cuarto es al aire libre. Por dentro las arma `src/motor/interior.ts` y por fuera `miCasa()`. Los corazones, las colecciones y los trofeos están en `src/nucleo/amistad.ts`.

## Barrios y vehículos
Cada barrio tiene su forma en `src/motor/` (`barrio.ts`, `centro.ts`, `cerro.ts`, `pueblito.ts` y `playa.ts`; los planos van en `plano2.ts` a `plano5.ts`) y su ficha en `src/juego/barrios.ts`: qué estorba, puertas, bancas, faroles y por dónde se pasa al otro. Una prueba camina hasta cada puerta y cada vecino. Los vehículos están en `src/nucleo/vehiculos.ts` y su forma en `src/motor/vehiculos.ts`.

## Historias, horarios y calendario
Las historias están en `src/nucleo/historias.ts`, cinco capítulos por vecino. Dónde está cada vecino a cada hora va en `src/nucleo/horarios.ts`, y el clima, el mercado y las fiestas en `src/nucleo/calendario.ts`: todo sale del número del día, así que dos amigos ven lo mismo. Los adornos de cada fiesta están en `src/motor/fiestas.ts`.

## Letras
Jersey 15 y Nunito vienen de Fontsource, con licencia SIL Open Font License 1.1.
