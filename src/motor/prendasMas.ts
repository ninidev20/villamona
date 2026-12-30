// La ropa que llega aparte: con esto la primera carga no crece cuando hay prendas nuevas. La trae `mundo.ts`.
import { PELO_MAS } from './pelo';
import { peinar2 } from './pelo2';
import { MAS } from './prendas';
import { cadera2, espalda2, gafas2, mano2, sombrero2, torsoPuesto, torsoSuelto, zapato2 } from './prendas2';
import { cadera3, espalda3, gafas3, mano3, sombrero3, torsoPuesto3, torsoSuelto3, zapato3 } from './prendas3';
import { cadera4, espalda4, gafas4, mano4, sombrero4, torsoPuesto4, torsoSuelto4, zapato4 } from './prendas4';
PELO_MAS.q = peinar2;
MAS.q = {
	cadera: (f, a, b, c) => [cadera2(f, a, b, c), cadera3(f, a, b, c), cadera4(f, a, b, c)].some(Boolean),
	torsoSuelto: (f, id, lleno, piel, tirantes, carga) => torsoSuelto(f, id, lleno, piel, tirantes) || torsoSuelto3(f, id, lleno, carga) || torsoSuelto4(f, id, lleno),
	torsoPuesto: (f, id, carga, k) => { torsoPuesto(f, id, carga, k); torsoPuesto3(f, id, carga, k); torsoPuesto4(f, id, carga, k); },
	zapato: (f, id, s, tapa, y, pie, tobillo, suela) => zapato2(f, id, s, tapa, y, pie, tobillo, suela) || zapato3(f, id, tapa, y, pie, tobillo, suela) || zapato4(f, id, tapa, y, pie, tobillo, suela),
	sombrero: (f, id, pelo, y, alto) => { sombrero2(f, id, pelo, y, alto); sombrero3(f, id, pelo, y, alto); sombrero4(f, id, pelo, y, alto); },
	gafas: (f, id) => gafas2(f, id) || gafas3(f, id) || gafas4(f, id),
	espalda: (f, id, correas) => { espalda2(f, id, correas); espalda3(f, id, correas); espalda4(f, id, correas); },
	mano: (f, id) => { mano2(f, id); mano3(f, id); mano4(f, id); }
};
