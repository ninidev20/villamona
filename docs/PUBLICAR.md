# Publicar Villamona en ninidev20.dev/villamona

Se publica la demo, gratis y con las salas encendidas. El juego completo se ve con candado y «Muy pronto»; el cobro es lo que falta de la etapa 10.

## Qué se publica
- La página del juego y tres clases de Durable Object: `Casa` (amigos), `Plaza` (gente al azar) y `Puerta` (dice a qué plaza entrar). Todo en un solo Worker, `villamona`, descrito en `cloudflare.config.ts`.
- No lleva secretos ni base de datos. Las salas no guardan nada: viven mientras hay gente.

## Pasos
1. En la cuenta de Cloudflare de NiniDev20, **Workers & Pages → Create → Import a repository**, y elegir `ninidev20/villamona`:

   | Campo | Valor |
   |---|---|
   | Nombre del Worker | `villamona` |
   | Rama de producción | `main` |
   | Build command | `bun run build:cf` |
   | Deploy command | `bunx cf deploy --prebuilt` |

   `--prebuilt` publica lo que armó el paso anterior, sin compilar otra vez. Desde ahí, cada fusión a `main` se publica sola.
2. Abrir `https://ninidev20.dev/villamona/` y revisar que carga, que «Con gente al azar» entra a una plaza y que un enlace de casa funciona entre dos aparatos.
3. En la web de NiniDev20, cambiar la ficha del juego a «En pruebas» con su botón de jugar.

## Revisar
`https://ninidev20.dev/villamona/revisar.html` prueba las salas en vivo con dos visitantes de mentira, en un código al azar, y dice qué falla. Sirve también para quien reporte que no puede jugar con amigos.

## Quién juega el completo
El juego le pregunta a la cuenta de ninidev20.dev (`/cuenta/api/yo`) si tiene `villamona` entre sus juegos. Lo tiene quien esté en la lista de invitados, y más adelante quien lo compre. Cómo se invita a alguien está en `docs/pagos.md` del repositorio de la web; los correos van en esa base y nunca en un repositorio.
- La persona entra a su cuenta en `ninidev20.dev/cuenta` con el mismo navegador donde ya jugaba. Su partida es la misma: la demo y el completo guardan en el mismo sitio.
- Se recuerda la última respuesta para abrir al instante. Sin conexión vale lo último que se supo.
- En la propia máquina basta con `http://localhost:…/?completa`.

## Apagar
- Solo lo en línea: quitar `VITE_SALAS` de `vite.config.ts` y publicar otra vez. El juego sigue entero para jugar solo.
- Todo: desconectar las rutas del Worker en Cloudflare.

## Lo que hay que saber antes
- `DEMO_EN_VIVO` en `vite.config.ts` es lo que vuelve demo a lo publicado. Hoy está en `false`: se publica completo hasta que quien ya lo juega tenga su acceso. `bun run build`, sin él, arma el juego completo en un archivo.
- Las salas usan Durable Objects, que se cobran por uso en el plan de la cuenta. El juego casi no habla cuando nadie se mueve, y una plaza dormida no gasta.
