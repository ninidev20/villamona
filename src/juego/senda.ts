// La flecha que lleva de la mano al empezar: dice en qué punto de la pantalla va y hacia dónde mira.
export interface Flecha { x: number; y: number; /** En grados; 0 apunta hacia abajo, encima de lo que señala. */ giro: number; orilla: boolean }
/** Pone la flecha encima de lo que señala, o en la orilla de la pantalla si eso no se ve. `u` y `v` van de 0 a 1. */
export function flechaPara(u: number, v: number, delante: boolean, ancho: number, alto: number): Flecha {
	const ix = 40, arriba = Math.min(150, alto * 0.24), abajo = Math.min(170, alto * 0.26), x = u * ancho, y = v * alto;
	if (delante && x > ix && x < ancho - ix && y > arriba * 0.45 && y < alto - 30) return { x: Math.round(x), y: Math.round(Math.max(y, arriba + 44)), giro: 0, orilla: false }; // más arriba tapa la nota
	// Detrás de la cámara, la proyección sale volteada.
	const cx = ancho / 2, cy = (arriba + alto - abajo) / 2; let dx = x - cx, dy = y - cy; if (!delante) { dx = -dx; dy = Math.abs(dy) + alto; }
	const mx = cx - ix, my = Math.max(20, (alto - arriba - abajo) / 2), k = Math.min(mx / Math.max(1e-6, Math.abs(dx)), my / Math.max(1e-6, Math.abs(dy)));
	return { x: Math.round(cx + dx * k), y: Math.round(cy + dy * k), giro: Math.round((Math.atan2(dy, dx) * 180) / Math.PI - 90), orilla: true };
}
