// Calidad automática, con lo aprendido en Myria: si no alcanzan los cuadros se dibuja con menos píxeles.
// Nunca sube sola, para que no se quede subiendo y bajando.
export const ESCALAS = [1, 0.82, 0.67, 0.55, 0.45] as const;
export interface Tope { pixeles: number; megas: number; chispas: number }
export const TOPES: Record<'alta' | 'media' | 'baja', Tope> = { alta: { pixeles: 2, megas: 4.2, chispas: 1 }, media: { pixeles: 1.5, megas: 2.1, chispas: 0.75 }, baja: { pixeles: 1, megas: 0.9, chispas: 0.45 } };

export const esSoftware = (gpu: string) => /swiftshader|llvmpipe|softpipe|software|basic render|lavapipe/i.test(gpu);
/** Por dónde empezar según el aparato. Lo que no se reconoce va a media. */
export function calidadInicial(gpu: string, tactil: boolean, nucleos: number): 'alta' | 'media' | 'baja' {
	if (esSoftware(gpu)) return 'baja';
	if (tactil) return nucleos >= 6 ? 'media' : 'baja';
	if (/geforce|rtx|gtx|radeon rx|radeon pro|arc a\d|arc b\d|apple m\d/i.test(gpu)) return 'alta';
	return 'media';
}
export const resolucion = (dpr: number, w: number, h: number, t: Tope, escala: number) => Math.min(dpr || 1, t.pixeles, Math.sqrt((t.megas * 1e6) / Math.max(1, w * h))) * escala;

export class Ajuste {
	private espera = 2.5;
	private tiempo = 0;
	private cuadros = 0;
	paso = 0;
	fps = 0;
	/** Cada cuadro. Devuelve true cuando toca bajar un escalón. */
	cuadro(dt: number, minimo: number): boolean {
		if (!(dt > 0) || dt > 0.25) return false;
		if (this.espera > 0) { this.espera -= dt; return false; }
		this.tiempo += dt;
		this.cuadros++;
		if (this.tiempo < 2) return false;
		this.fps = this.cuadros / this.tiempo;
		this.tiempo = this.cuadros = 0;
		if (this.fps >= minimo || this.paso >= ESCALAS.length - 1) return false;
		this.paso++;
		this.espera = 1.2;
		return true;
	}
}
