// Lo que no hace falta para empezar: los moldes del centro, del cerro y de las colecciones. En la web llega aparte,
// mientras ya se ve la primera pantalla. También lo que hay adentro de los locales y las casas de los vecinos. Al llegar, apunta sus muebles en la lista de todos.
import { cerro, boteCasa, boya, boyaGrande, cabana } from './cerro';
import { centro, torre } from './centro';
import { letreroPueblito, loteLibre, pueblito } from './pueblito';
import { COLECCIONES } from './colecciones';
import { COLECCIONES2 } from './colecciones2';
import { COLECCIONES3 } from './colecciones3';
import { COLECCIONES4 } from './colecciones4';
import { TANDA5 } from './tanda5';
import { TANDA6 } from './tanda6';
import { ESCALERA } from './escalera';
import { LEJOS } from './muebles';
import './prendasMas';
import './adornos2';
import './adornos3';
import '../nucleo/cuentos';
import { RECUERDOS } from './recuerdos';
Object.assign(LEJOS, COLECCIONES, COLECCIONES2, COLECCIONES3, COLECCIONES4, TANDA5, TANDA6, RECUERDOS, ESCALERA);
export { Orilla } from '../juego/orilla';
export { letreroPlaya, playa } from './playa';
export { Finca } from '../juego/finca';
export { granja, letreroGranja } from './granja';
export { pinata } from './fiestas';
export { altos } from './escalera';
export { adentroDe } from '../nucleo/interiores';
export { boteCasa, boya, boyaGrande, cabana, centro, cerro, letreroPueblito, loteLibre, pueblito, torre };
