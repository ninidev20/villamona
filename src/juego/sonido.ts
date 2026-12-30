// Todo el sonido se fabrica aquí mismo, sin descargar nada: golpecitos de marimba y siete canciones cortas.
// Los discos que se pueden escoger traen su propia banda y llegan aparte (discos.ts).
import type { Musica } from '../nucleo/musica';
import { CANCIONES, type Pieza } from './canciones';
import type { Armado, Banda, Disco } from './discos';
type Tono = OscillatorType;
export type Son = 'toque' | 'pon' | 'quita' | 'gira' | 'pinta' | 'viste' | 'moneda' | 'no' | 'puerta' | 'paso' | 'habla' | 'logro' | 'agua' | 'llega' | 'raspa' | 'pica' | 'carrete' | 'zas' | 'lanza' | 'foto' | 'tijera' | 'timbre' | 'choque' | 'cuerda' | 'bocina';
export class Sonido {
	private c: AudioContext | null = null;
	private ef!: GainNode; private mu!: GainNode;
	volumen = 0.7; musica = 0.5;
	private sig = 0; private paso = 0; private reloj = 0; private radio = false;
	/** Los navegadores solo dejan sonar después de un toque. */
	despertar() {
		if (this.c) { if (this.c.state === 'suspended') void this.c.resume(); return; }
		try {
			const c = new AudioContext(); this.c = c;
			const co = c.createDynamicsCompressor(); co.connect(c.destination);
			this.ef = c.createGain(); this.mu = c.createGain(); this.ef.connect(co); this.mu.connect(co); this.ajustar();
			this.sig = c.currentTime + 0.4; this.reloj = window.setInterval(() => this.tocar(), 180);
		} catch { this.c = null; }
	}
	ajustar() { if (!this.c) return; const t = this.c.currentTime; this.ef.gain.setTargetAtTime(this.volumen * 0.6, t, 0.05); this.mu.gain.setTargetAtTime(this.musica * (this.radio ? 0.42 : 0.24), t, 0.3); }
	ponerRadio(si: boolean) { if (si !== this.radio) { this.radio = si; this.ajustar(); } }
	private agua: GainNode | null = null; private moja = -1;
	/** Un rumor de lluvia, de 0 a 1. */
	llover(k: number) {
		const c = this.c; if (!c || Math.abs(k - this.moja) < 0.02) return; if (!this.agua) { if (k <= 0) return; const n = c.sampleRate * 2, b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let v = 0; for (let i = 0; i < n; i++) { v = v * 0.72 + (Math.random() * 2 - 1) * 0.28; d[i] = v + (Math.random() < 0.0016 ? (Math.random() - 0.5) * 1.6 : 0); } const s = c.createBufferSource(), f = c.createBiquadFilter(); s.buffer = b; s.loop = true; f.type = 'highpass'; f.frequency.value = 520; this.agua = c.createGain(); this.agua.gain.value = 0; s.connect(f); f.connect(this.agua); this.agua.connect(this.ef); s.start(); }
		this.moja = k; this.agua.gain.setTargetAtTime(k * 0.34, c.currentTime, 0.5);
	}
	callar(si: boolean) { if (this.c) void (si ? this.c.suspend() : this.c.resume()); }
	private nota(f: number, t: number, d: number, v: number, tipo: Tono, a: AudioNode, f1 = f) {
		const c = this.c!, o = c.createOscillator(), g = c.createGain();
		o.type = tipo; o.frequency.setValueAtTime(f, t); if (f1 !== f) o.frequency.exponentialRampToValueAtTime(f1, t + d);
		g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0004, t + d);
		o.connect(g); g.connect(a); o.start(t); o.stop(t + d + 0.03);
	}
	/** Marimba: una nota y su cuarta armónica, que se apaga antes. */
	private madera(f: number, t: number, v: number, a: AudioNode) { this.nota(f, t, 0.42, v, 'sine', a); this.nota(f * 4, t, 0.09, v * 0.35, 'sine', a); }
	private soplo(t: number, d: number, f: number, v: number, a: AudioNode) { const c = this.c!, n = Math.floor(c.sampleRate * d), b = c.createBuffer(1, n, c.sampleRate), q = b.getChannelData(0); for (let i = 0; i < n; i++) q[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = c.createBufferSource(), fi = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; fi.type = 'bandpass'; fi.frequency.value = f; fi.Q.value = 0.8; g.gain.value = v; s.connect(fi); fi.connect(g); g.connect(a); s.start(t); }
	/** Cuándo sonó algo por última vez, para que ningún botón quede mudo. */
	ultimo = 0;
	son(q: Son, k = 0) {
		this.ultimo = performance.now();
		if (!this.c || this.volumen <= 0) return;
		const t = this.c.currentTime + 0.005, e = this.ef, m = (f: number, d: number, v = 0.4) => this.madera(f, t + d, v, e);
		switch (q) {
			case 'toque': m(880, 0, 0.16); break;
			case 'pon': m(262, 0, 0.5); m(392, 0.05, 0.3); this.soplo(t, 0.09, 500, 0.3, e); break;
			case 'quita': m(392, 0, 0.35); m(294, 0.06, 0.3); break;
			case 'gira': this.soplo(t, 0.07, 1500, 0.25, e); m(523, 0, 0.18); break;
			case 'pinta': this.soplo(t, 0.16, 2600, 0.22, e); m(659 + k * 40, 0.03, 0.22); break;
			case 'viste': this.soplo(t, 0.13, 3200, 0.2, e); m(587, 0.02, 0.28); m(784, 0.09, 0.28); break;
			case 'moneda': this.nota(1175, t, 0.09, 0.2, 'square', e); this.nota(1568, t + 0.075, 0.3, 0.18, 'square', e); break;
			case 'no': m(208, 0, 0.4); m(196, 0.09, 0.4); break;
			case 'puerta': m(330, 0, 0.3); m(440, 0.08, 0.3); m(554, 0.16, 0.3); break;
			case 'paso': this.soplo(t, 0.05, k ? 900 : 420, 0.07, e); break;
			case 'habla': this.nota(300 + k * 260 + Math.random() * 70, t, 0.07, 0.09, 'triangle', e); break;
			case 'logro': [523, 659, 784, 1047].forEach((f, i) => m(f, i * 0.09, 0.4)); break;
			case 'agua': for (let i = 0; i < 5; i++) this.nota(700 + Math.random() * 700, t + i * 0.08, 0.08, 0.1, 'sine', e, 1300); break;
			case 'raspa': this.soplo(t, 0.09, 4200 + Math.random() * 900, 0.2, e); break;
			case 'pica': m(740, 0, 0.22); break;
			case 'carrete': this.nota(1500 + k * 700, t, 0.025, 0.05, 'square', e); break;
			case 'zas': this.soplo(t, 0.3, 900, 0.5, e); m(520, 0, 0.45); m(780, 0.06, 0.45); break;
			case 'lanza': this.soplo(t, 0.22, 1800, 0.28, e); break;
			case 'foto': this.soplo(t, 0.05, 5200, 0.4, e); this.nota(1900, t, 0.03, 0.12, 'square', e); this.soplo(t + 0.09, 0.06, 3400, 0.3, e); break;
			case 'tijera': for (const d of [0, 0.11]) { this.nota(3200, t + d, 0.03, 0.07, 'square', e, 2300); this.soplo(t + d, 0.04, 6200, 0.2, e); } break;
			case 'timbre': for (const d of [0, 0.16]) { this.nota(2093, t + d, 0.35, 0.12, 'sine', e); this.nota(2637, t + d + 0.02, 0.3, 0.08, 'sine', e); } break;
			case 'choque': this.soplo(t, 0.16, 500, 0.5, e); m(147, 0, 0.4); break;
			case 'cuerda': { const a = [[262, 330, 392, 523], [220, 262, 330, 440], [175, 220, 262, 349], [196, 247, 294, 392]][k % 4]; [0, 1, 2, 3, 2, 1].forEach((n, i) => this.nota(a[n], t + i * 0.13, 0.5, 0.16, 'triangle', e)); break; }
			case 'bocina': for (const d of [0, 0.24]) for (const f of [349, 440]) this.nota(f, t + d, 0.17, 0.1, 'square', e); break;
			case 'llega': [659, 880, 1109].forEach((f, i) => m(f, i * 0.07, 0.35)); break;
		}
	}
	private pieza: Pieza = 'casa'; private va = ''; private pista!: GainNode; private banda: Banda | null = null; private disco: [Disco, Armado] | null = null;
	/** Los discos: nulo mientras llegan, falso si no llegaron. */
	discos: typeof import('./discos') | null | false = null;
	/** Lo que escogió, y lo que está oyendo antes de escoger. */
	elige: Musica = 'auto'; prueba: Musica | null = null;
	/** La canción que va con el sitio y la hora. Solo se oye si no se escogió otra. */
	poner(q: Pieza) { this.pieza = q; }
	/** Lo que tiene que sonar ahora mismo. Vacío es silencio: así lo pidió, o el disco todavía no llega. */
	private get toca(): string { const q = this.prueba ?? this.elige; if (q === 'auto') return this.pieza; if (q === 'nada') return ''; return q in CANCIONES ? q : this.discos ? q : this.discos === false ? this.pieza : ''; }
	/** Pasa a otra canción: la de ahora se apaga, y la nueva entra desde el principio. Al probar, el cambio es enseguida. */
	private pasar(q: string) {
		const c = this.c!, t = c.currentTime, ya = this.prueba !== null; if (this.pista) { const p = this.pista, b = this.banda; p.gain.setTargetAtTime(0, t, ya ? 0.05 : 0.22); setTimeout(() => { p.disconnect(); b?.cerrar(); }, 1400); }
		const espera = this.va ? (ya ? 0.22 : 0.9) : 0.1; this.va = q; this.paso = 0; this.sig = t + espera; this.pista = c.createGain(); this.pista.connect(this.mu); this.banda = null; this.disco = null;
		const d = this.discos ? this.discos.DISCO.get(q) : undefined; if (d && this.discos) { this.disco = [d, this.discos.armar(d)]; this.banda = new this.discos.Banda(c, this.pista); this.banda.pon(d); }
	}
	/** Agenda lo que viene en el próximo medio segundo. */
	private tocar() {
		const c = this.c!;
		if (this.musica <= 0 || c.state !== 'running') { this.sig = c.currentTime + 0.2; return; }
		const va = this.toca; if (va !== this.va) this.pasar(va); if (!va) return;
		if (this.sig < c.currentTime - 1) this.sig = c.currentTime + 0.1;
		if (this.disco) { const [d, a] = this.disco, h = d.hamaca ?? 0; while (this.sig < c.currentTime + 0.5) { const p = this.paso % a.pasos.length, t = this.sig + (p % 2 ? a.N * h : 0); for (const g of a.pasos[p]) this.banda!.toca(g, t, a.N); this.sig += a.N; this.paso++; } return; }
		const q = CANCIONES[va as Pieza], N = 60 / q.golpes / 2, k = q.suave, hz = (n: number) => 440 * 2 ** ((n - 69) / 12), noche = q.ritmo === 'grillos';
		while (this.sig < c.currentTime + 0.5) {
			const p = this.paso % 64, a = q.acordes[Math.floor(p / 8) % 4], t = this.sig + (p % 2 ? N * q.hamaca : 0), vuelta = Math.floor(this.paso / 64) % 3, n = q.canta[p];
			if (q.ritmo === 'maraca' || q.ritmo === 'tambor') {
				if (p % 8 === 0 || p % 8 === 3 || p % 8 === 6) this.nota(hz(a[0] - 12), t, 0.34, 0.5 * k, 'sine', this.pista);
				if (p % 4 === 2 || p % 8 === 5) for (const m of a.slice(1)) this.madera(hz(m), t, 0.13 * k, this.pista);
				if (p % 2) this.soplo(t, 0.04, 6500, 0.05, this.pista);
				if (q.ritmo === 'tambor') { if (p % 8 === 0 || p % 8 === 3 || p % 8 === 4 || p % 8 === 6) this.nota(p % 8 === 4 ? 210 : 150, t, 0.13, 0.42, 'sine', this.pista, p % 8 === 4 ? 120 : 70); if (p % 4 === 2) this.soplo(t, 0.07, 1900, 0.16, this.pista); }
			} else {
				// Las tranquilas: el acorde se abre nota por nota.
				if (p % 8 === 0) this.nota(hz(a[0] - 12), t, N * 7, 0.34 * k, 'sine', this.pista);
				if (p % 2 === 0) { const m = a[1 + ((p / 2) % 3)]; this.nota(hz(m), t, N * 3, 0.13 * k, 'triangle', this.pista); }
				if (noche && (p % 16 === 5 || p % 16 === 6)) for (const d of [0, 0.05, 0.1]) this.nota(4300, t + d, 0.03, 0.012, 'sine', this.pista);
			}
			if (n && vuelta !== 2) { const f = hz(n + (q.octava && vuelta === 1 && p > 31 ? 12 : 0)); if (q.ritmo === 'maraca' || q.ritmo === 'tambor') this.madera(f, t, 0.34 * k, this.pista); else { this.nota(f, t, N * 4, 0.26 * k, 'sine', this.pista); this.nota(f * 2, t, N * 2, 0.05 * k, 'sine', this.pista); } }
			this.sig += N; this.paso++;
		}
	}
	cerrar() { clearInterval(this.reloj); void this.c?.close(); this.c = null; }
}
