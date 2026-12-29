# Publicar Villamona en ninidev20.dev/villamona

NiniDev20 dio el visto bueno a publicarla en pruebas, completa y gratis, con las salas encendidas. El cobro es la etapa 10.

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

## Apagar
- Solo lo en línea: quitar `VITE_SALAS` de `vite.config.ts` y publicar otra vez. El juego sigue entero para jugar solo.
- Todo: desconectar las rutas del Worker en Cloudflare.

## Lo que hay que saber antes
- Mientras no exista la compra (etapa 10), lo publicado sería el juego completo y gratis, en pruebas.
- Las salas usan Durable Objects, que se cobran por uso en el plan de la cuenta. El juego casi no habla cuando nadie se mueve, y una plaza dormida no gasta.
