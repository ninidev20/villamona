# Publicar Villamona en ninidev20.dev/villamona

**Nada de esto está hecho.** Publicar y encender las salas espera el visto bueno de NiniDev20.

## Qué se publicaría
- La página del juego y tres clases de Durable Object: `Casa` (amigos), `Plaza` (gente al azar) y `Puerta` (dice a qué plaza entrar). Todo en un solo Worker, `villamona`, descrito en `cloudflare.config.ts`.
- No lleva secretos ni base de datos. Las salas no guardan nada: viven mientras hay gente.

## Pasos
1. En la cuenta de Cloudflare de NiniDev20, conectar este repo con Workers Builds. Comando para armar: `bun run build:cf`. Comando para desplegar: `bunx cf deploy`.
2. Abrir `https://ninidev20.dev/villamona/` y revisar que carga, que «Con gente al azar» entra a una plaza y que un enlace de casa funciona entre dos aparatos.
3. En la web de NiniDev20, cambiar la ficha del juego a «En pruebas» con su botón de jugar.

## Apagar
- Solo lo en línea: quitar `VITE_SALAS` de `vite.config.ts` y publicar otra vez. El juego sigue entero para jugar solo.
- Todo: desconectar las rutas del Worker en Cloudflare.

## Lo que hay que saber antes
- Mientras no exista la compra (etapa 10), lo publicado sería el juego completo y gratis, en pruebas.
- Las salas usan Durable Objects, que se cobran por uso en el plan de la cuenta. El juego casi no habla cuando nadie se mueve, y una plaza dormida no gasta.
