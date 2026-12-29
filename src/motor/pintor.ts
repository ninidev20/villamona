// Dibuja el mundo con WebGL 2, sin librerías. No sabe de reglas: recibe mallas, huesos, colores y luces.
// La idea del tejido por el lado que mira y los píxeles nítidos con orilla suave viene de Pumzaka.
import { PASO, type Capsula, type Forma } from './forma';
import { LADO, losas, NOMBRES } from './losas';
import { seVe, tramos, trocear, type Trozo } from './trozos';
import { entre, giroXYZ, inversa, lente, por, topar, uno, type M4 } from './mates';

export const HUESOS = 12;
export const TINTAS = 18;
/** Lado de las fotos colgadas y cuántas caben a la vez. */
export const FOTO = 96;
export const FOTOS = 14;
export interface Malla { va: WebGLVertexArrayObject; v: WebGLBuffer; i: WebGLBuffer; n: number; /** Ya se soltó: no se puede dibujar. */ muerta?: boolean; trozos: Trozo[] | null; caja: [number, number, number, number, number, number]; /** Lo que se desvanece entero, y cuánto va desvanecido. */ sueltos: Capsula[][]; ido: Float32Array }
/** Un color que se puede cambiar: principal, segundo, diseño (−1 deja el de la pieza) y píxeles por metro. */
export interface Tinta { a: number; b: number; losa: number; den: number }
export interface Figura {
	malla: Malla;
	/** Un hueso o los doce del personaje. */
	huesos: Float32Array;
	tintas: Float32Array;
	/** Resalte: rojo, verde, azul y cuánto. */
	marca?: readonly [number, number, number, number];
	/** En qué capa está pintada su cara. */
	cara?: number;
	sinSombra?: boolean;
	oculta?: boolean;
	/** Se deja ver a través cuando tapa a quien juega. */
	cede?: boolean;
}
export interface Luz { x: number; y: number; z: number; r: number; g: number; b: number; radio: number }
export interface Aire { sol: number[]; solColor: number[]; arriba: number[]; abajo: number[]; cielo: number[]; horizonte: number[]; niebla: number; noche: number; /** Cielo limpio y lleno de estrellas, de 0 a 1. */ limpio?: number }
export interface Escena {
	ojo: [number, number, number]; mira: [number, number, number]; fov: number;
	/** Corre el centro de la imagen, en fracción de pantalla: deja sitio a los paneles. */
	corre?: [number, number];
	t: number; figuras: Figura[]; luces: Luz[]; aire: Aire;
	/** Centro y tamaño de lo que recibe sombra. */
	foco: [number, number, number]; radio: number;
	mar: boolean; manchas: Quads; chispas: Quads;
	/** Fondo liso en vez de cielo: adentro de las casas. */
	fondo?: number[];
}
export const LISA = 999;
export class Quads {
	d: Float32Array; n = 0;
	constructor(readonly tope: number) { this.d = new Float32Array(tope * 6 * 10); }
	/** Seis vértices a partir de cuatro esquinas. Losa −1: mancha suave. LISA: color parejo. */
	pon(p: number[][], losa: number, r: number, g: number, b: number, a: number) {
		if (this.n + 6 > this.tope * 6) return;
		for (const k of [0, 1, 2, 0, 2, 3]) { const o = this.n++ * 10, u = k === 1 || k === 2 ? 1 : 0, v = k > 1 ? 1 : 0; this.d.set([p[k][0], p[k][1], p[k][2], u, v, losa, r, g, b, a], o); }
	}
}
/** Convierte 0xRRGGBB a tres números. */
export const rgb = (c: number): [number, number, number] => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
export function tintas(l: (Tinta | undefined)[]): Float32Array {
	const d = new Float32Array(TINTAS * 8);
	for (let i = 0; i < TINTAS; i++) { const t = l[i] ?? { a: 0xffffff, b: 0xffffff, losa: -1, den: 32 }; d.set([...rgb(t.a), t.losa], i * 4); d.set([...rgb(t.b), t.den], (TINTAS + i) * 4); }
	return d;
}

const VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;layout(location=2) in vec4 aC;layout(location=3) in vec4 aE;layout(location=4) in vec2 aT;layout(location=5) in float aS;
uniform vec4 uId[32];flat out float vI;
uniform mat4 uVP,uSo;uniform mat4 uB[${HUESOS}];uniform vec4 uTi[${TINTAS * 2}];
out vec3 vP,vN,vO;flat out vec3 vM;out vec4 vS;out vec3 vA,vD;out vec2 vT;flat out vec4 vE;
void main(){
	int su=int(aS*255.+.5)-1;vI=su<0?-1.:uId[su/4][su%4];
	mat4 m=uB[int(aE.x*255.+.5)];vec4 p=m*vec4(aP,1.);int s=int(aC.a*255.+.5);
	vP=p.xyz;vO=aP;vM=aN;vN=mat3(m)*aN;vT=aT;vS=uSo*vec4(p.xyz+normalize(vN)*.025,1.);
	vec4 a=uTi[s],b=uTi[s+${TINTAS}];
	vec3 k=aC.rgb;float l=aE.z*255.,d=aE.w*255.;
	if(s>0){k*=1.4167;vA=a.rgb*k;vD=b.rgb*k;if(a.w>=0.&&d>.5){l=a.w;d=b.w;}}else{vA=k;vD=k*vec3(.8,.84,.86);}
	vE=vec4(floor(l+.5),floor(d+.5),aE.y,0.);
	gl_Position=uVP*p;
}`;
const LUZ = `
uniform vec3 uSol,uSc,uAr,uAb,uOjo,uHo;uniform vec4 uL[8];uniform vec3 uLc[8];uniform float uNi;
vec3 sale(vec3 c,vec3 p){float l=length(p-uOjo);c=mix(c,uHo,1.-exp(-l*l*uNi));return c;}`;
const FS = `#version 300 es
precision highp float;precision highp sampler2DArray;precision highp sampler2DShadow;
in vec3 vP,vN,vO;flat in vec3 vM;in vec4 vS;in vec3 vA,vD;in vec2 vT;flat in vec4 vE;flat in float vI;out vec4 o;
uniform sampler2DArray uLo,uCa,uFo;uniform sampler2DShadow uSm;uniform vec4 uMa;uniform float uCara,uPx,uVer;uniform vec3 uMi;
${LUZ}
float sombra(){
	vec3 q=vS.xyz*.5+.5;if(q.x<.002||q.x>.998||q.y<.002||q.y>.998||q.z>1.)return 1.;
	float s=0.;for(int i=0;i<4;i++){vec2 k=vec2(float(i&1)-.5,float(i>>1)-.5)*1.3*uPx;s+=texture(uSm,vec3(q.xy+k,q.z-.0012));}
	vec2 e=smoothstep(.0,.06,q.xy)*smoothstep(.0,.06,1.-q.xy);return mix(1.,s*.25,e.x*e.y);
}
void main(){
	// Lo que tapa a quien juega se va del todo: si queda a medias, la copa de un árbol pone un velo verde sobre el piso.
	// Del tronco para abajo queda una sombra de lo que hay, para no chocar con algo invisible, menos si está pegado a la cámara: ahí taparía todo. El piso nunca se aclara.
	if(uVer>.5&&!(vM.y>.97&&vP.y<uMi.y-.6)){
		vec3 e=uMi-uOjo,q=vP-uOjo;float L=length(e),t=dot(q,e)/L,k=0.;
		if(vI>=0.)k=max(vI,1.-smoothstep(.5,1.3,t));else if(t<L-.55)k=2.-smoothstep(.35,.95,length(q-e*t/L)/(.35+t*.12))-smoothstep(.7,1.7,t);
		k=min(k,1.)*(vE.x==${NOMBRES.indexOf('grama')}.?1.04:mix(.82,1.04,max(smoothstep(0.,.5,vP.y-uMi.y),1.-smoothstep(1.,1.7,t))));
		vec2 w=floor(gl_FragCoord.xy),h=floor(w*.5);float m=fract(h.x*.5+h.y*h.y*.75)*.25+fract(w.x*.5+w.y*w.y*.75);if(k>m+.03)discard;
	}
	vec3 a=vA;float br=vE.z;
	if(vE.x>252.5&&vE.x<253.5){
		// Cristal de color: un punto sí y otro no, para que se vean los ojos.
		vec2 w=floor(gl_FragCoord.xy);if(fract((w.x+w.y)*.5)<.25)discard;a=vA;
	}else if(vE.x>253.5&&vE.x<254.5){
		vec2 q=vT*${FOTO}.,z=floor(q+.5);q=z+clamp((q-z)/max(fwidth(q),1e-4),-.5,.5);a=texture(uFo,vec3(q/${FOTO}.,uCara)).rgb;
	}else if(vE.x>199.){
		vec2 q=vT*${LADO}.,z=floor(q+.5);q=z+clamp((q-z)/max(fwidth(q),1e-4),-.5,.5);
		vec4 t=texture(uCa,vec3(q/${LADO}.,uCara));if(t.a<.5)discard;a=t.rgb;
	}else{
		vec3 n=abs(vM);vec2 q=n.y>n.x&&n.y>n.z?vec2(vO.x,-vO.z):n.x>n.z?vec2(-vO.z*sign(vM.x),vO.y):vec2(vO.x*sign(vM.z),vO.y);
		q=vE.y<.5?vT*${LADO}.:q*vE.y;
		vec2 f=fwidth(q),z=floor(q+.5),h=z+clamp((q-z)/max(f,1e-4),-.5,.5);
		vec4 t=textureGrad(uLo,vec3(h/${LADO}.,vE.x),dFdx(q)/${LADO}.,dFdy(q)/${LADO}.);
		a=mix(vA,vD,t.g)*(t.r*1.992);
	}
	a=pow(a,vec3(2.2));
	vec3 n=normalize(vN),v=normalize(uOjo-vP);
	float d=dot(n,uSol),s=smoothstep(-.12,.5,d)*sombra(),h=n.y*.5+.5;
	vec3 l=uSc*s+mix(uAb,uAr,h);
	for(int i=0;i<8;i++){vec3 q=uL[i].xyz-vP;float r=length(q),k=max(0.,1.-r/uL[i].w);l+=uLc[i]*k*k*(.45+.55*max(0.,dot(n,q/max(r,.01))));}
	vec3 c=a*l+a*uAr*.35*pow(1.-max(0.,dot(n,v)),3.);
	c=mix(c,a*1.35,br);
	c=mix(c,uMa.rgb,uMa.a);
	c=sale(c,vP);c=c*1.05/(1.+max(vec3(0.),c-.72)*.55);
	o=vec4(pow(c,vec3(.4545)),1.);
}`;
const VS_S = `#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=3) in vec4 aE;uniform mat4 uVP;uniform mat4 uB[${HUESOS}];
void main(){gl_Position=uVP*uB[int(aE.x*255.+.5)]*vec4(aP,1.);}`;
const FS_S = `#version 300 es
precision mediump float;void main(){}`;
const VS_C = `#version 300 es
precision highp float;layout(location=0) in vec2 aP;uniform mat4 uI;out vec3 vD;void main(){vD=(uI*vec4(aP,-1.,0.)).xyz;gl_Position=vec4(aP,.99999,1.);}`;
const FS_C = `#version 300 es
precision highp float;in vec3 vD;out vec4 o;uniform vec3 uCi,uFo;uniform float uT,uMar,uNo,uDe,uLi;${LUZ}
float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ru(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){
	vec3 d=normalize(vD),c;
	if(uDe>.5){vec2 e=gl_FragCoord.xy;c=uFo*(.94+.06*step(.5,fract((e.x+e.y)/36.)));o=vec4(pow(c,vec3(.4545)),1.);return;}
	if(d.y>0.||uMar<.5){
		c=mix(uHo,uCi,smoothstep(0.,.42,d.y));
		vec2 q=floor(d.xz/(d.y+.14)*22.)/22.;float n=ru(q*1.7+uT*.012)*.6+ru(q*4.1+uT*.02)*.4;
		c=mix(c,mix(mix(uHo,vec3(1.),.75),uHo*1.25+.01,uNo),step(.6+uLi*.2,n)*smoothstep(.02,.2,d.y)*(.85-uNo*.35));
		vec2 g=floor(d.xz/(d.y+.3)*90.);float s=h2(g);c+=uNo*step(.9965-uLi*.012,s)*smoothstep(.04,.24,d.y)*mix(vec3(1.),mix(vec3(.55,.7,1.),vec3(1.,.8,.5),step(.5,fract(s*991.)))*(.35+.65*fract(s*3777.)),uLi*step(s,.9965));
		float k=dot(d,uSol);c+=step(.9975,k)*mix(vec3(.9,.8,.45),vec3(.75,.8,.9),uNo);
	}else{
		vec2 w=d.xz/-d.y*(uOjo.y+.75)+uOjo.xz;float l=length(w-uOjo.xz);vec2 e=floor(w*5.)/5.;
		float a=ru(e*vec2(.55,1.6)+vec2(uT*.25,uT*.5)),b=ru(e*vec2(.8,2.3)-vec2(uT*.3,-uT*.32));
		vec3 cl=pow(vec3(.30,.86,.80),vec3(2.2)),ho=pow(vec3(.10,.52,.70),vec3(2.2));
		c=mix(cl,ho,smoothstep(-2.,30.,w.y-9.));c*=mix(1.,.3,uNo);c*=.86+.28*step(.52,a);
		c+=step(1.36,a+b)*.5*(1.-uNo*.6);c+=uSc*.12;
		c=mix(c,uHo,1.-exp(-l*l*uNi*.6));
	}
	c=c*1.05/(1.+max(vec3(0.),c-.72)*.55);o=vec4(pow(c,vec3(.4545)),1.);
}`;
const VS_Q = `#version 300 es
precision highp float;layout(location=0) in vec3 aP;layout(location=1) in vec3 aT;layout(location=2) in vec4 aC;uniform mat4 uVP;out vec3 vT;out vec4 vC;void main(){vT=aT;vC=aC;gl_Position=uVP*vec4(aP,1.);}`;
const FS_Q = `#version 300 es
precision highp float;precision highp sampler2DArray;in vec3 vT;in vec4 vC;out vec4 o;uniform sampler2DArray uLo;
void main(){
	if(vT.z<0.){vec2 q=abs(vT.xy-.5)*2.;float d=length(max(q-.45,0.))/.55;o=vec4(vC.rgb,vC.a*(1.-smoothstep(.1,1.,d)));return;}
	if(vT.z>500.){o=vC;return;}
	vec4 t=texture(uLo,vT);if(t.g<.5)discard;o=vec4(vC.rgb*t.r*1.99,vC.a);
}`;
type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };
const lin = (c: number[]) => c.map((v) => Math.pow(v, 2.2));

export class Pintor {
	private cosa: Prog; private som: Prog; private cielo: Prog; private quad: Prog;
	private tLosas: WebGLTexture; private tCaras: WebGLTexture; private tFotos: WebGLTexture | null = null; private tSom: WebGLTexture; private fSom: WebGLFramebuffer;
	private vaPan: WebGLVertexArrayObject; private vaQ: WebGLVertexArrayObject; private bQ: WebGLBuffer;
	private lado = 0;
	ancho = 1; alto = 1;
	vp = uno();
	constructor(readonly gl: WebGL2RenderingContext) {
		this.cosa = this.programa(VS, FS); this.som = this.programa(VS_S, FS_S); this.cielo = this.programa(VS_C, FS_C); this.quad = this.programa(VS_Q, FS_Q);
		this.tLosas = this.arreglo(NOMBRES.length, losas(), true);
		this.tCaras = this.arreglo(CAPAS, null, false);
		this.tSom = gl.createTexture()!; this.fSom = gl.createFramebuffer()!;
		this.vaPan = gl.createVertexArray()!; gl.bindVertexArray(this.vaPan);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
		this.vaQ = gl.createVertexArray()!; this.bQ = gl.createBuffer()!; gl.bindVertexArray(this.vaQ); gl.bindBuffer(gl.ARRAY_BUFFER, this.bQ);
		for (const [l, n, o] of [[0, 3, 0], [1, 3, 12], [2, 4, 24]]) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, 40, o); }
		gl.bindVertexArray(null);
		gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE);
		this.sombras(1536);
	}
	private programa(vs: string, fs: string): Prog {
		const gl = this.gl, p = gl.createProgram()!;
		for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
			const h = gl.createShader(t)!; gl.shaderSource(h, s); gl.compileShader(h);
			if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h) ?? 'sombreador');
			gl.attachShader(p, h);
		}
		gl.linkProgram(p);
		if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) ?? 'enlace');
		const u: Prog['u'] = {};
		for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i)!.name; u[n.replace('[0]', '')] = gl.getUniformLocation(p, n); }
		return { p, u };
	}
	private arreglo(capas: number, d: Uint8Array | null, niveles: boolean) {
		const gl = this.gl, t = gl.createTexture()!, A = gl.TEXTURE_2D_ARRAY;
		gl.bindTexture(A, t);
		gl.texImage3D(A, 0, gl.RGBA8, LADO, LADO, capas, 0, gl.RGBA, gl.UNSIGNED_BYTE, d);
		if (niveles) gl.generateMipmap(A);
		gl.texParameteri(A, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
		gl.texParameteri(A, gl.TEXTURE_MIN_FILTER, niveles ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
		const w = niveles ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(A, gl.TEXTURE_WRAP_S, w); gl.texParameteri(A, gl.TEXTURE_WRAP_T, w);
		const an = niveles && gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(A, an.TEXTURE_MAX_ANISOTROPY_EXT, 4);
		return t;
	}
	/** Cambia el detalle de las sombras. */
	sombras(l: number) {
		if (l === this.lado) return;
		const gl = this.gl; this.lado = l;
		gl.bindTexture(gl.TEXTURE_2D, this.tSom);
		gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, l, l, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
		for (const [k, v] of [[gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.fSom);
		gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, this.tSom, 0);
		gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
		gl.bindFramebuffer(gl.FRAMEBUFFER, null);
	}
	/** Pinta cuatro caras seguidas (normal, parpadeo, alegre, boca abierta) a partir de `capa`. */
	ponerCaras(capa: number, d: Uint8Array) { const gl = this.gl; gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.tCaras); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, capa, LADO, LADO, 4, gl.RGBA, gl.UNSIGNED_BYTE, d); }

	/** Cuelga una foto (FOTO × FOTO píxeles) en una capa. El espacio se aparta con la primera. */
	ponerFoto(capa: number, d: Uint8ClampedArray) {
		const gl = this.gl, A = gl.TEXTURE_2D_ARRAY;
		if (!this.tFotos) { this.tFotos = gl.createTexture()!; gl.bindTexture(A, this.tFotos); gl.texImage3D(A, 0, gl.RGBA8, FOTO, FOTO, FOTOS, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(A, k, v); }
		// V crece hacia arriba y la foto viene de arriba abajo.
		const v = new Uint8Array(d.length), l = FOTO * 4; for (let y = 0; y < FOTO; y++) v.set(d.subarray((FOTO - 1 - y) * l, (FOTO - y) * l), y * l);
		gl.bindTexture(A, this.tFotos); gl.texSubImage3D(A, 0, 0, 0, capa, FOTO, FOTO, 1, gl.RGBA, gl.UNSIGNED_BYTE, v);
	}
	malla(f: Forma): Malla {
		const gl = this.gl, L = 32, n = f.v.length / PASO, b = new ArrayBuffer(n * L), d = new Float32Array(b), s = new Int8Array(b), u = new Uint8Array(b), v = f.v, i = f.i;
		const caja: Malla['caja'] = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9];
		for (let k = 0; k < n; k++) {
			const q = k * PASO, o = k * L;
			for (let e = 0; e < 3; e++) { d[k * 8 + e] = v[q + e]; caja[e] = Math.min(caja[e], v[q + e]); caja[e + 3] = Math.max(caja[e + 3], v[q + e]); s[o + 12 + e] = Math.round(v[q + 3 + e] * 127); u[o + 16 + e] = Math.min(255, Math.round(v[q + 6 + e] * (v[q + 9] ? 180 : 255))); }
			u[o + 15] = f.de[k] ?? 0; u[o + 19] = v[q + 9]; u[o + 20] = v[q + 10]; u[o + 21] = Math.round(v[q + 11] * 255); u[o + 22] = v[q + 12]; u[o + 23] = v[q + 13];
			d[k * 8 + 6] = v[q + 14]; d[k * 8 + 7] = v[q + 15];
		}
		// Los triángulos se orientan solos según las normales.
		for (let k = 0; k < i.length; k += 3) {
			const p = i[k] * PASO, q = i[k + 1] * PASO, r = i[k + 2] * PASO, ax = v[q] - v[p], ay = v[q + 1] - v[p + 1], az = v[q + 2] - v[p + 2], bx = v[r] - v[p], by = v[r + 1] - v[p + 1], bz = v[r + 2] - v[p + 2];
			const nx = v[p + 3] + v[q + 3] + v[r + 3], ny = v[p + 4] + v[q + 4] + v[r + 4], nz = v[p + 5] + v[q + 5] + v[r + 5];
			if ((ay * bz - az * by) * nx + (az * bx - ax * bz) * ny + (ax * by - ay * bx) * nz < 0) { const t = i[k + 1]; i[k + 1] = i[k + 2]; i[k + 2] = t; }
		}
		const trozos = i.length > 45000 && !v.some((h, k) => k % PASO === 10 && h > 0) ? trocear(i, (k) => [v[k * PASO], v[k * PASO + 1], v[k * PASO + 2]]) : null;
		const va = gl.createVertexArray()!, vb = gl.createBuffer()!, ib = gl.createBuffer()!;
		gl.bindVertexArray(va);
		gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, b, gl.STATIC_DRAW);
		gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(i), gl.STATIC_DRAW);
		const at = (l: number, n: number, t: number, nor: boolean, o: number) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, t, nor, L, o); };
		at(0, 3, gl.FLOAT, false, 0); at(1, 3, gl.BYTE, true, 12); at(2, 4, gl.UNSIGNED_BYTE, true, 16); at(3, 4, gl.UNSIGNED_BYTE, true, 20); at(4, 2, gl.FLOAT, false, 24); at(5, 1, gl.UNSIGNED_BYTE, true, 15);
		gl.bindVertexArray(null);
		return { va, v: vb, i: ib, n: i.length, trozos, caja, sueltos: f.sueltos, ido: new Float32Array(128) };
	}
	/** Las mallas grandes se dibujan por trozos: solo los que caen en la vista `vp`. */
	private traza(q: Figura, vp: Float32Array) {
		const gl = this.gl, t = q.malla.trozos, h = q.huesos;
		// Una malla que ya se soltó no se puede enlazar: saldría la anterior en su lugar.
		if (q.malla.muerta) return;
		// Lo que está entero fuera de la vista no se dibuja. De un personaje, que tiene muchos huesos, se mira el espacio que puede ocupar.
		if (!t && (h.length === 16 ? !seVe(por(vp, h), q.malla.caja) : !seVe(vp, [h[12] - 2, h[13] - 1, h[14] - 2, h[12] + 2, h[13] + 2.8, h[14] + 2]))) return;
		gl.bindVertexArray(q.malla.va); if (!t) { gl.drawElements(gl.TRIANGLES, q.malla.n, gl.UNSIGNED_INT, 0); return; } for (const [de, n] of tramos(t, por(vp, h.length === 16 ? h : h.subarray(0, 16)))) gl.drawElements(gl.TRIANGLES, n, gl.UNSIGNED_INT, de * 4); }
	soltar(m: Malla) { const gl = this.gl; m.muerta = true; gl.deleteVertexArray(m.va); gl.deleteBuffer(m.v); gl.deleteBuffer(m.i); }

	private aire(p: Prog, e: Escena) {
		const gl = this.gl, a = e.aire, l = new Float32Array(32), c = new Float32Array(24);
		for (let i = 0; i < 8; i++) { const q = e.luces[i]; l.set(q ? [q.x, q.y, q.z, q.radio] : [0, -99, 0, 1], i * 4); if (q) c.set([q.r, q.g, q.b], i * 3); }
		gl.uniform3fv(p.u.uSol, a.sol); gl.uniform3fv(p.u.uSc, a.solColor); gl.uniform3fv(p.u.uAr, a.arriba); gl.uniform3fv(p.u.uAb, a.abajo); gl.uniform3fv(p.u.uOjo, e.ojo); gl.uniform3fv(p.u.uHo, lin(a.horizonte)); gl.uniform1f(p.u.uNi, a.niebla);
		if (p.u.uL) { gl.uniform4fv(p.u.uL, l); gl.uniform3fv(p.u.uLc, c); }
	}
	private pega(u: WebGLUniformLocation | null, tipo: number, t: WebGLTexture, n: number) { const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + n); gl.bindTexture(tipo, t); gl.uniform1i(u, n); }
	private camara(e: Escena) {
		const [x, y, z] = e.ojo, dx = e.mira[0] - x, dy = e.mira[1] - y, dz = e.mira[2] - z;
		const m = giroXYZ(x, y, z, Math.atan2(dy, Math.hypot(dx, dz)), Math.atan2(-dx, -dz), 0), pr = lente(e.fov, this.ancho / this.alto, 0.12, 260);
		if (e.corre) { pr[8] = -e.corre[0] * 2; pr[9] = -e.corre[1] * 2; }
		return { m, pr };
	}
	private antes = 0;
	/** Cada árbol o poste entre la cámara y quien juega se va aclarando entero, igual que el que queda pegado a la cámara, y vuelve de a poquito. */
	private aclara(q: Figura, e: Escena) {
		const h = q.huesos, k = 1 - Math.exp(-9 * topar(e.t - this.antes, 0, 0.1)), o = e.ojo, dx = e.mira[0] - o[0], dy = e.mira[1] - o[1], dz = e.mira[2] - o[2], l = Math.hypot(dx, dy, dz) || 1, c = Math.max(0, l - 0.3) / l, fin = [o[0] + dx * c, o[1] + dy * c, o[2] + dz * c];
		q.malla.sueltos.forEach((s, i) => { const tapa = s.some(([a, b, d, x, y, z, r]) => { const p: [number, number, number] = [a + h[12], b + h[13], d + h[14]], u: [number, number, number] = [x + h[12], y + h[13], z + h[14]]; return entre(o, fin, p, u) < r + 0.3 || entre(o, o, p, u) < r + 0.8; }); q.malla.ido[i] += ((tapa ? 1 : 0) - q.malla.ido[i]) * k; });
	}
	/** `solo`: nada más las figuras, sin cielo ni chispas, con el fondo transparente. */
	cuadro(e: Escena, destino: WebGLFramebuffer | null = null, solo = !!destino) {
		const gl = this.gl, { m, pr } = this.camara(e);
		this.vp = por(pr, inversa(m));
		// Sombras, vistas desde el sol. El centro se mueve por píxeles enteros para que no tiemblen.
		const s = e.aire.sol, R = e.radio, ry = Math.atan2(s[0], s[2]), rx = -Math.asin(s[1] / Math.hypot(...s)), rot = giroXYZ(0, 0, 0, rx, ry, 0), inv = inversa(rot), f = e.foco, paso = (2 * R) / this.lado;
		const c = [0, 1, 2].map((k) => inv[k] * f[0] + inv[4 + k] * f[1] + inv[8 + k] * f[2]), vs = new Float32Array(inv);
		vs[12] = -Math.round(c[0] / paso) * paso; vs[13] = -Math.round(c[1] / paso) * paso; vs[14] = -c[2];
		const o = uno(); o[0] = o[5] = 1 / R; o[10] = -1 / (R * 2.2);
		const so = por(o, vs);
		let p = this.som;
		gl.bindFramebuffer(gl.FRAMEBUFFER, this.fSom); gl.viewport(0, 0, this.lado, this.lado); gl.clear(gl.DEPTH_BUFFER_BIT);
		gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uVP, false, so); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 2);
		for (const q of e.figuras) if (!q.sinSombra && !q.oculta) { gl.uniformMatrix4fv(p.u.uB, false, q.huesos); this.traza(q, so); }
		gl.disable(gl.POLYGON_OFFSET_FILL);

		gl.bindFramebuffer(gl.FRAMEBUFFER, destino); gl.viewport(0, 0, this.ancho, this.alto); gl.clearColor(0, 0, 0, 0); gl.clear(gl.DEPTH_BUFFER_BIT | (solo ? gl.COLOR_BUFFER_BIT : 0));
		p = this.cosa; gl.useProgram(p.p); this.aire(p, e);
		gl.uniformMatrix4fv(p.u.uVP, false, this.vp); gl.uniformMatrix4fv(p.u.uSo, false, so); gl.uniform1f(p.u.uPx, 1 / this.lado); gl.uniform3fv(p.u.uMi, e.mira);
		this.pega(p.u.uLo, gl.TEXTURE_2D_ARRAY, this.tLosas, 0); this.pega(p.u.uCa, gl.TEXTURE_2D_ARRAY, this.tCaras, 1); this.pega(p.u.uSm, gl.TEXTURE_2D, this.tSom, 2); this.pega(p.u.uFo, gl.TEXTURE_2D_ARRAY, this.tFotos ?? this.tCaras, 3);
		for (const q of e.figuras) {
			if (q.oculta) continue;
			gl.uniformMatrix4fv(p.u.uB, false, q.huesos); gl.uniform4fv(p.u.uTi, q.tintas); gl.uniform4fv(p.u.uMa, q.marca ?? CERO); gl.uniform1f(p.u.uCara, q.cara ?? 0); gl.uniform1f(p.u.uVer, q.cede ? 1 : 0);
			if (q.cede && q.malla.sueltos.length) { this.aclara(q, e); gl.uniform4fv(p.u.uId, q.malla.ido); }
			this.traza(q, this.vp);
		}
		this.antes = e.t;
		if (!solo) {
			p = this.cielo; gl.useProgram(p.p); this.aire(p, e);
			const t = Math.tan(e.fov / 2), a = (t * this.ancho) / this.alto, i = new Float32Array(16), cx = e.corre?.[0] ?? 0, cy = e.corre?.[1] ?? 0;
			for (let k = 0; k < 3; k++) { i[k] = m[k] * a; i[4 + k] = m[4 + k] * t; i[8 + k] = m[8 + k] + m[k] * a * cx * 2 + m[4 + k] * t * cy * 2; }
			gl.uniformMatrix4fv(p.u.uI, false, i); gl.uniform3fv(p.u.uCi, lin(e.aire.cielo)); gl.uniform1f(p.u.uT, e.t % 900); gl.uniform1f(p.u.uMar, e.mar ? 1 : 0); gl.uniform1f(p.u.uNo, e.aire.noche); gl.uniform1f(p.u.uLi, e.aire.limpio ?? 0); gl.uniform1f(p.u.uDe, e.fondo ? 1 : 0); gl.uniform3fv(p.u.uFo, lin(e.fondo ?? [0, 0, 0]));
			gl.depthFunc(gl.LEQUAL); gl.bindVertexArray(this.vaPan); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthFunc(gl.LESS);
			gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE);
			gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -2); this.quads(e.manchas); gl.disable(gl.POLYGON_OFFSET_FILL);
			this.quads(e.chispas);
			gl.depthMask(true); gl.enable(gl.CULL_FACE); gl.disable(gl.BLEND);
		}
		gl.bindVertexArray(null);
	}
	private quads(q: Quads) {
		if (!q.n) return;
		const gl = this.gl, p = this.quad; gl.useProgram(p.p); gl.uniformMatrix4fv(p.u.uVP, false, this.vp); this.pega(p.u.uLo, gl.TEXTURE_2D_ARRAY, this.tLosas, 0);
		gl.bindVertexArray(this.vaQ); gl.bindBuffer(gl.ARRAY_BUFFER, this.bQ); gl.bufferData(gl.ARRAY_BUFFER, q.d.subarray(0, q.n * 10), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, q.n);
	}

	// ── Retratos: cada mueble y prenda se dibuja una vez en un cuadrito ──
	private fRet = new Map<number, WebGLFramebuffer>();
	retrato(e: Escena, l: number, solo = true): Uint8ClampedArray<ArrayBuffer> {
		const gl = this.gl;
		let fb = this.fRet.get(l);
		if (!fb) {
			const f = (fb = gl.createFramebuffer()!), c = gl.createRenderbuffer()!, d = gl.createRenderbuffer()!;
			gl.bindFramebuffer(gl.FRAMEBUFFER, f);
			gl.bindRenderbuffer(gl.RENDERBUFFER, c); gl.renderbufferStorage(gl.RENDERBUFFER, gl.RGBA8, l, l); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c);
			gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, l, l); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
			this.fRet.set(l, f);
		}
		const a = this.ancho, b = this.alto, vp = this.vp; this.ancho = this.alto = l;
		this.cuadro(e, fb, solo);
		const d = new Uint8Array(l * l * 4), r = new Uint8ClampedArray(l * l * 4);
		gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.readPixels(0, 0, l, l, gl.RGBA, gl.UNSIGNED_BYTE, d); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
		for (let y = 0; y < l; y++) r.set(d.subarray((l - 1 - y) * l * 4, (l - y) * l * 4), y * l * 4);
		this.ancho = a; this.alto = b; this.vp = vp;
		return r;
	}
	/** Dónde cae un punto en un retrato cuadrado de esa escena, de 0 a 1. */
	puntoDe(e: Escena, x: number, y: number, z: number): [number, number] { const a = this.ancho, b = this.alto, vp = this.vp; this.ancho = this.alto = 1; const { m, pr } = this.camara(e); this.vp = por(pr, inversa(m)); const [u, v] = this.pantalla(x, y, z); this.ancho = a; this.alto = b; this.vp = vp; return [u, v]; }
	/** Dónde cae en la pantalla un punto del mundo: de 0 a 1, y si está delante. */
	pantalla(x: number, y: number, z: number): [number, number, boolean] {
		const m = this.vp, w = m[3] * x + m[7] * y + m[11] * z + m[15];
		return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w + 1) / 2, (1 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w) / 2, w > 0];
	}
	/** Rayo desde la cámara por un punto de la pantalla (0 a 1). */
	rayo(e: Escena, sx: number, sy: number): { o: number[]; d: number[] } {
		const { m, pr } = this.camara(e), x = (sx * 2 - 1 + pr[8]) / pr[0], y = (1 - sy * 2 + pr[9]) / pr[5], d = [0, 1, 2].map((k) => m[k] * x + m[4 + k] * y - m[8 + k]), l = Math.hypot(...d);
		return { o: [...e.ojo], d: d.map((v) => v / l) };
	}
}
const CERO = [0, 0, 0, 0] as const;
/** Cuántas caras pintadas caben: cuatro gestos por persona. */
export const CAPAS = 96;
export type { M4 };
