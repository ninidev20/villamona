# Villamona: roadmap hasta la versión que se vende

Un juego pequeño y terminable de NiniDev20. Vistes a tu personaje, decoras tu casa junto al mar, trabajas con los vecinos y se la enseñas a tus amigos.

Al final de este roadmap hay un juego completo de **US$4.99, pago único, con demo gratis**. Nada de lo que falte aquí se vende después como extra.

## Por qué vale 4.99
Quien paga recibe, sin compras dentro del juego y sin anuncios:

| | Demo gratis | Juego completo |
|---|---|---|
| Barrios | La calle del mar | 4: la calle del mar, el centro, el cerro y la playa; con amigos, también el pueblito |
| Viviendas | 1 | 6, y cada una guarda su decoración |
| Muebles | 55 básicos y la colección del mar | 200, con 12 colecciones |
| Ropa | 35 prendas y 12 peinados | 120 prendas y 28 peinados |
| Vecinos | 5 | 12, cada uno con su historia |
| Encargos | 17 | 80 |
| Trabajos | 2, hasta el nivel 3 | 8, hasta el nivel 5 |
| Vehículos | Ninguno | 5 |
| Mascotas | Ninguna | 6, que también se visten |
| Fotos | Tomarlas | Tomarlas y colgarlas en la casa |
| Historias | El primer capítulo de cada vecino de la calle | 60 capítulos |
| Amigos | Visitar y ser visitado, hasta 8 | Visitar y ser visitado, hasta 8 |
| Gente al azar | La plaza, en el centro | La plaza, en el centro |

Son unas 10 a 15 horas para verlo todo a ritmo tranquilo. Ese número es una meta y se mide en la etapa 10. Al pagar se sigue con la misma partida.

## Reglas que no cambian
- El dinero del juego no se compra con dinero real.
- Ningún mueble se pierde: quitar es guardar. Vender devuelve la mitad.
- Sin chat de texto libre, solo frases hechas: es para todas las edades.
- Carga al instante. Lo primero que baja pesa menos de 300 KB con gzip; lo demás llega sin frenar el juego.
- Se juega con teclado, ratón y dedos, desde 320 px de ancho.
- Sin registro para probar la demo. Código AGPL-3.0-or-later.

## Cómo se reparte la carga
En la web, los trabajos llegan aparte cuando ya se está jugando: la página pesa 253 KB y los trabajos 44 KB. La versión de un solo archivo, la de la página de prueba, lleva todo adentro.

## Decisiones de diseño (28 dic 2026)
- **Lo básico se vende desde el principio. Lo especial se abre haciéndose amigo de los vecinos.** Así hay algo que buscar sin que nadie se quede sin decorar.
- **Los amigos que visitan pueden mover muebles**, porque entran con un código que da el dueño. Se apaga con un botón.
- **La demo trae raspados y pesca**, porque se entienden sin explicación y se sienten muy distintos.
- **Mascotas sí.** Van en la etapa 7, cuando la casa ya tenga sitio para ellas.
- **Los cinco vecinos se quedan** con sus nombres y su forma de hablar.

## Cuándo una etapa está lista
1. Se puede jugar de principio a fin en la página de prueba.
2. Pasan las pruebas, la revisión de tipos y el tope de peso.
3. Se revisó a 320, 360 y 390 px, con el teléfono acostado y en computadora.
4. Una partida de la etapa anterior abre sin perder nada.
5. Lo que no se pudo probar queda escrito aquí.

---

## Etapa 1. Primera versión ✓
Una calle con plaza, playa y muelle, día y noche, casa de dos cuartos, 48 muebles, 35 prendas, 12 peinados, dos tiendas, cinco vecinos con 17 encargos y visitas de amigos.

## Etapa 2. Trabajos ✓
Cinco trabajos con minijuego, uno por vecino, con niveles, estrellas y récord: raspados, pesca, mudanza, estilista y pintura.

## Etapa 3. Mudarse ✓
Versión 0.3, 28 dic 2026.

**Entra**
- Tres viviendas en la calle del mar: la casa del mar, la casa con patio y la casa de altos. Se compran con monedas, cada una guarda su decoración y los muebles guardados se van contigo.
- Patios y terrazas de verdad: sin paredes, con cerca y piso de grama.
- Amistad con los vecinos: sube con encargos, trabajos y visitas.
- Cinco colecciones de ocho piezas, una por vecino. La amistad las abre y completar una da un trofeo.
- Siete muebles de patio. Con lo de antes, hay 95 muebles para comprar.

**Está lista cuando** se puede comprar cada casa, decorarla, volver a la anterior y encontrarla igual, y las cinco colecciones se pueden completar.

## Etapa 4. Ropa a lo grande ✓
Versión 0.4, 28 dic 2026.

**Entra**
- De 35 a 89 prendas, con pollera, tembleques, guayabera y cutarras, y una parte nueva: lo que se lleva en la mano.
- De 12 a 22 peinados. Los diez nuevos se compran en la peluquería.
- Peluquería en la calle, con puntas, mechas y mitades de dos colores, y un estuche de maquillaje.
- Cámara: nueve poses, caras, filtros y cuatro marcos. Las fotos se cuelgan en la casa como cuadros, y quien visita las ve.
- Pasarela de Fito: cada día un tema con tres gustos, y vestirse para él da monedas.

**Está lista cuando** todas las prendas se ven bien juntas (ninguna atraviesa a otra) y una foto tomada aparece colgada en la pared.

**Decisiones de esta etapa**
- Los cortes, los tintes y el estuche se compran una sola vez y después se usan en casa cuando uno quiera.
- Caben doce fotos por casa, para que la partida siga siendo liviana.
- La pasarela paga lo mejor del día: repetirla solo paga la diferencia.
- Las fotos viajan de a una a quien visita, y solo las que están colgadas.

## Etapa 5. El centro ✓
Versión 0.5, 29 dic 2026.

**Entra**
- Segundo barrio, al que se cruza por un arco: café, taller, mercado, vivero y un parque con laguna.
- Cuatro vecinos nuevos: Berta, Gael, Doña Ofelia y Toño, con 17 encargos y una colección de ocho muebles cada uno.
- Dos trabajos nuevos. En el café se prepara en la barra y se lleva a la mesa antes de que se cansen. En el reparto se maneja una moto por un vecindario, y los golpes maltratan el paquete.
- Vehículos: patines, bicicleta y moto. Se compran en el taller, se pintan y sirven en los dos barrios.
- El apartamento del centro, con un ventanal desde donde se ve la ciudad de día y de noche, y balcón.

**Está lista cuando** cambiar de barrio tarda menos de un segundo y los siete trabajos pagan parecido por minuto. Cambiar tarda un tercio de segundo, y los siete usan la misma tabla de paga.

**Decisiones de esta etapa**
- Un vehículo se compra una vez y no se gasta ni pide gasolina.
- La flecha del reparto va por las calles, no en línea recta: así nadie se pierde.
- En los trabajos nuevos una prueba juega sola 12 turnos por nivel: quien lo hace bien saca tres estrellas, y quien se duerme no.
- El segundo barrio se arma solo después de empezar, para no frenar la entrada.

**Falta probar**: un teléfono real, Firefox, Safari y los sonidos con el oído.

## Etapa 6. Historias y días especiales ✓
**Entra**
- Una historia corta por vecino, en cinco capítulos que se abren con la amistad.
- Vecinos con horario: se mueven, comen, se visitan y van a tu casa si los invitas.
- Clima y calendario: lluvia, noche de estrellas, día de mercado y cuatro fiestas del año.
- Diario con lo que has hecho y lo que falta.

**Está lista cuando** las historias se pueden terminar sin trabarse, en cualquier orden.

**Cómo quedó**: 45 capítulos, 52 encargos, 9 recuerdos que deja cada historia y 4 regalos de fiesta. Una prueba revisa que cada encargo se pueda cumplir y que a toda hora se pueda llegar caminando a cada vecino.

**Decisiones de esta etapa** (se pueden cambiar)
- El año dura 28 días. Las fiestas caen los sábados y vuelven cada año; el mercado es los miércoles.
- Nadie se va a dormir ni desaparece: a cualquier hora se puede hablar con todos.
- En las fiestas nunca llueve, y el primer día tampoco.
- Un trabajo te lleva a su sitio aunque estés en otro barrio.
- Quien visita ve el día, la hora y el clima de la casa que visita.

**Falta probar**: un teléfono real, Firefox, Safari y los sonidos con el oído.

## Etapa 7. Mascotas y el cerro (el cerro ya está; falta completar ropa, peinados y muebles)
**Entra**
- Seis mascotas que se adoptan, se visten, siguen al personaje y usan sus muebles.
- Tercer barrio: el cerro, con mirador, cabaña y muelle de lanchas.
- Tres vecinos más, el octavo trabajo, lancha y carrito.
- La cabaña y el bote para vivir.

**Está lista cuando** está todo el contenido de la tabla de arriba.

**Cómo va**: el cerro tiene dos niveles con escalera, mirador con telescopio, fogata, refugio, cascada y muelle. Están las seis mascotas con 14 adornos, los 12 vecinos con 60 capítulos, los 80 encargos, los ocho trabajos, los cinco vehículos y las seis viviendas. Con la 0.13.0 están también las 120 prendas, los 28 peinados y los 200 muebles: la tabla está completa. En la última tanda entraron el baño, la litera, el piano, la maquinita y la chimenea, y ropa para la playa, para disfrazarse y de aquí: la pollera montuna, el montuno y la chácara.

**Decisiones de esta etapa** (se pueden cambiar)
- Las mascotas se adoptan en el refugio con un aporte. No pasan hambre, no se enferman y el cariño solo sube.
- Una va contigo y las demás se quedan en casa. En lancha y en carrito tienen su puesto; en moto, bici y patines van corriendo al lado.
- Con confianza te traen algo una vez al día.
- Con amigos se ve la mascota pero no el nombre que le pusiste, porque es texto escrito.
- La lancha cruza de la calle del mar al cerro, y ocho boyas hacen una vuelta que paga una vez al día.
- Los moldes del centro, del cerro y de las colecciones llegan aparte, mientras se ve la primera pantalla.

**Falta probar**: un teléfono real, Safari y los sonidos con el oído.

## Lo que pidió quien ya lo juega (29 dic 2026)
Va antes que lo que queda de la etapa 7. Cada punto sale en su propia versión.

**Hecho**
- La cama no esconde la cabeza (0.8.3). Nadie queda bajo el piso ni dentro de otro (0.8.4).
- Lo que tapa al personaje se aclara entero, para que no parezca que flota. La pesca enseña cada paso con dibujos y dice por qué se fue el pez. En la tienda se compra una sola cosa, y antes de pagar varias se ve la lista. Salir de un trabajo a la mitad paga lo hecho (0.8.5).
- **Mapa** (0.8.6): cada barrio visto desde arriba, dónde estás tú, dónde andan tus amigos y los vecinos, y quién tiene algo para ti. Un toque y vas. Se abre con su botón o con la M.
- **Pueblito de amigos** (0.10.0): quien entra con el enlace llega con su propia casa a un vecindario de ocho lotes, alrededor de una plaza. Se camina por él, se toca la puerta y se entra a la de cualquiera.
  - Cada quien decide si pueden entrar a su casa y si pueden mover muebles. Los cambios los guarda solo el dueño, en su aparato.
  - Cada quien conserva sus monedas, encargos y trabajos mientras juega con los demás.
  - Si alguien se va, su lote queda libre y quien estaba adentro sale a la plaza. Si se va quien abrió, los demás siguen.
  - De dónde sale el grupo lo resuelve `src/juego/grupo.ts`: hoy un enlace o un código; mañana, la lista de amigos de ninidev20.dev.
  - Con alguien conocido en la plaza no hay pueblito: se le presta la casa y ya, como antes.
  - Lo que gasta, medido con dos personas: 5 mensajes por segundo caminando juntos y 1 cuando no comparten lugar. Con lo gratis de Durable Objects (100,000 pedidos al día, 20 mensajes por pedido) alcanza para más de 100 horas de juego por persona al día, sumando a todos; el límite que llega primero es el de tiempo encendido, unas 28 horas de salas abiertas al día.
- **Entrar a todas las casas** (0.11.0): catorce sitios con interior propio y algo que hacer en cada uno, más las seis casas en venta, que se recorren antes de comprarlas.
  - Locales: el café, el taller, el vivero, la peluquería y el refugio. Vecinos: la carpa de Simón y ocho apartamentos en el edificio del centro, cuatro pisos con su tablero. Gael, Doña Ofelia e Iris viven en la parte de atrás de su local.
  - De noche cada vecino está en su casa, y ahí se le puede hablar igual. En la demo, donde no abre el otro barrio, se quedan en su sitio.
  - Conocer un sitio paga 15 monedas una vez, y lo primero que se hace cada día en uno suma amistad. El diario cuenta cuántos llevas.
  - Las puertas están en `src/nucleo/adentro.ts` y lo de adentro en `src/nucleo/interiores.ts`, que llega aparte. No queda ninguna puerta a la que se llegue y no abra.
- **La playa** (0.12.0): un barrio más, al final de la calle del mar, con agua para meterse.
  - Se camina por la arena y se nada: el agua sube y baja, salpica y moja hasta el pecho. En vehículo no se entra: al tocar el agua te bajas.
  - Cada día el mar deja ocho cosas en la arena, de siete clases, con sus monedas; el diario cuenta cuántas clases llevas. El castillo de arena se hace en cuatro pasos y paga 20 monedas al día.
  - Una pelota que se patea, un flotador en forma de dona, tumbonas, hamaca, agua de pipa, la torre del salvavidas y el faro, que se visita por dentro y de noche barre la bahía con su luz.
  - Don Chelo, Coral y Abril pasan por ahí a sus horas.
  - El plano está en `src/motor/plano5.ts`, el molde en `src/motor/playa.ts` y lo que se mueve en `src/juego/orilla.ts`; todo llega aparte, después de abrir.
  - La pelota y el castillo son de cada quien: tus amigos te ven en la playa, pero cada uno tiene los suyos.

**Sigue**: más zonas para pasear, cuando quien juega diga cuáles.

## Más para tener y más para hacer (29 dic 2026, tarde)
Lo pidió quien ya lo juega: hay poco contenido y por eso se deja de jugar. Va en este orden.

**1. Conjuntos** ✓ (0.22.0). Escoger uno, ver cuánto cuesta entero y comprarlo de una vez. Decisiones propias:
- Hay 34 armados con la ropa que ya existe, en la primera hoja de La Percha. Se prueban con un toque y se ve qué trae cada uno.
- El precio es la suma de sus prendas, sin descuento, para que siempre cuadre con el de cada una. Lo que ya es tuyo no se cobra otra vez. Si no alcanza, no se compra nada a medias.
- Los que completes salen también en el ropero de tu casa.
- En la demo se pueden completar ocho; los demás se prueban y llevan candado.

**2. Mucho más contenido, en tandas con tema.** Muebles y cosas para la casa, cosas para las mascotas y piezas para el personaje. Propuesta: cada tanda trae de las tres, y conjuntos nuevos con lo suyo.
- Primera tanda, «Cuidar y consentir» ✓ (0.23.0): 52 muebles, 18 adornos de mascota con sus camas, casitas y juguetes, 29 prendas, 4 peinados y 12 conjuntos. Van 252 muebles, 149 prendas y 32 peinados.
- La ropa que no es de lo básico ahora llega aparte, con el barrio: así puede crecer sin que la primera carga pase de 300 KB. Lo que se ve primero es quien juega, con lo que ya llegó, y lo demás se le pone solo.
- Segunda tanda, «Campo y dulces sueños» ✓ (0.25.0): 45 muebles, 28 prendas, 12 conjuntos y 15 adornos de mascota. Van 297 muebles, 177 prendas, 58 conjuntos y 47 adornos.
- Tercera tanda, «Peinados y caras» ✓ (0.26.0): 12 peinados más, que llegan aparte (van 44), y una cara con mucho más para escoger: 9 formas de ojos, un ojo de cada color, 7 cejas, 8 bocas, 17 dibujitos y más tonos de ojos, pelo, labios y sombra. Ojos, cejas y boca son gratis para todos; los peinados nuevos vienen en el completo.
- Lo de la última tanda sale de primero en las tiendas y lleva una cinta que dice «Nuevo», desde el tercer día de juego: quien apenas empieza ve primero lo que le alcanza.
- Los textos de las historias y los moldes de los adornos de mascota también llegan aparte: la primera carga bajó con todo y lo nuevo.
- Demo: más o menos una de cada tres cosas de cada tanda. Lo demás se ve con candado.

**3. La granja** ✓ (0.24.0). Un barrio más, al lado de la calle, con tu propia parcela. Decisiones propuestas:
- Dieciséis siembras: diez cultivos y seis flores, en 24 camas. Se escoge la semilla y se siembra cama por cama, o todas las libres de una vez.
- Nada se marchita ni se enferma: si un día no juegas, te espera lista. Regar solo hace que crezca el doble de rápido, y la lluvia también riega.
- Lo que siembras crece con las horas del juego y también con las del reloj, para que haya algo listo al volver.
- Gallinas, patos, ovejas, cabras y vacas, con el nombre que se les ponga. Dan huevos, lana, queso y leche; con el comedero lleno, más rápido. Una colmena da miel, y más si hay flores.
- La cesta se vende en el puesto del camino. Los pedidos de los vecinos pagan más y suben la amistad.
- Mejoras: tres veces más tierra, regadera grande, riego solo, gallinero, corral, establo y colmena.
- Demo: la parcela chica, tres cultivos, una flor y las gallinas.
- En grupo cada quien cuida la suya: los amigos no se ven dentro de la granja. Falta decidir si se puede visitar la de otro.

**Ideas sin aprobar**: fiestas en casa, mascotas con trucos, museo, cocina y estaciones del año.

## Etapa 8. Que se sienta terminado
**Entra**
- Principio guiado que enseña jugando, sin muros de texto. **Ya está (0.15.0):** una flecha lleva al ropero, a decorar, a la puerta y al vecino que esté más cerca, y acompaña los dos primeros encargos. Tocarla es decir «llévame». Una partida nueva, jugada sola siguiendo la flecha, llegó a su primer encargo en 49 segundos.
- Opciones completas: volumen por separado, tamaño de letra, menos movimiento, colores que se distinguen sin depender del color, zurdos y teclas que se cambian. **Ya está (0.15.0)** la letra en tres tamaños, menos movimiento, la palanca a la derecha y catorce teclas que se cambian. También se puede pedir que cada color lleve su nombre, en la ropa, la casa y el trabajo de pintura.
- Música propia para cada barrio y hora, y sonido para cada cosa que se toca. **Ya está (0.15.0):** siete canciones cortas (calle, centro, cerro, playa, casa, noche y fiesta), y ningún botón queda mudo. Falta oírlas en un aparato de verdad.
- Rendimiento: 60 cuadros por segundo en computadora y 30 o más en un teléfono modesto. **A medias (0.15.1):** lo que no se ve ya no se dibuja, ni en pantalla ni en las sombras. Salen entre un tercio y dos tercios menos triángulos, con la imagen idéntica píxel por píxel. Falta medirlo en un teléfono modesto de verdad.
- Guardado a prueba de fallos: copia de respaldo, aviso si el navegador no deja guardar y partida que se lleva a otro aparato. **Ya está (0.14.0):**
  - Quien entra a su cuenta de ninidev20.dev lleva su partida a cualquier aparato. Se sube sola cada minuto y al esconder la página; el juego nunca espera por eso.
  - Solo se escoge en silencio cuando una partida sale de la otra. Si hay dos distintas, se enseñan las dos y decide la persona.
  - Nada se pisa sin copia: la que no se escoge queda apartada y se vuelve a ella desde los ajustes. «Empezar de nuevo» también la aparta.
  - Si lo guardado se daña, abre con el respaldo de la última vez. Con dos pestañas abiertas, la vieja no pisa a la que se usa.

**Está lista cuando** alguien que nunca lo ha visto llega solo a su primer encargo en menos de cinco minutos.

## Etapa 9. Solo, con amigos o con gente al azar
Pedida el 29 dic 2026 y adelantada. La primera parte ya está hecha (versión 0.7), probada en la propia máquina y **sin encender**.

**Primera parte ✓**
- Tres formas de jugar: solo, con amigos por código o enlace, o en la plaza con gente al azar.
- Las salas corren en Cloudflare, con la misma lógica que se prueba aquí: `bun run nube`.
- Reglas de cuidado: dejar de ver a alguien, pedir que salga, y sacar a alguien de la casa.

**Decidido por NiniDev20 (29 dic 2026)**
- A los desconocidos se les encuentra en el centro.
- A tu casa solo entra quien tú invites.

**Decisiones de esta parte** (se pueden cambiar)
- En la plaza nadie ve tu nombre: cada quien tiene un apodo, como Tucán Valiente. El servidor bota cualquier texto que no salga de las listas del juego.
- Se habla con gestos y diez frases. No hay chat escrito.
- Quien viene de la plaza a tu casa no mueve muebles, a menos que se lo permitas.
- Diez personas por plaza. Se llena primero la que ya tiene gente.
- Para sacar a alguien de la plaza lo tiene que pedir más de la mitad, y mínimo dos personas. No vuelve a esa plaza en diez minutos.
- La plaza tiene su propio reloj, igual para todos. Tu día sigue como iba.

**Segunda parte: entra**
- Regalos entre amigos, fiestas en casa y trabajos en pareja. **Ya está (0.16.0):** funciona dentro del pueblito, entre amigos.

**Decisiones de esta parte** (propuestas, se pueden cambiar)
- Se regala un mueble de los que tienes guardados. Sale de tu casa solo cuando al otro le llegó, así que nunca se pierde. Si la conexión se cae justo en medio, lo peor es que quede en las dos casas.
- La fiesta la arma quien vive en la casa: tres minutos de música, luces y una piñata. Aguanta más golpes si hay más gente. Al romperse da 40 monedas a cada quien, una vez al día.
- En pareja, cada quien hace su turno al mismo tiempo y ve el avance del otro. Si los dos sacan al menos una estrella, cada uno gana 30 % más.
- Nada de esto existe con desconocidos.

**Está lista cuando** cuatro personas en cuatro aparatos juegan media hora sin que nadie se caiga.
**Espera permiso:** encender las salas.

## Etapa 10. Demo, idiomas y compra
**Entra**
- La demo separada del juego completo, con la misma partida. **Ya está (0.9.0):** ver «La demo» más abajo.
- Inglés completo, revisado por alguien que lo hable. **Ya se juega (0.17.0):** los casi 2,800 textos, en `/villamona/en/`, con la misma partida y sin pesar más. Se cambia desde la portada o los ajustes. Falta que lo lea alguien que lo hable. Si a un texto nuevo le falta su traducción, el juego no se arma.
- Cuenta NiniDev20 y compra única. Todo probado primero en modo de prueba. **El juego ya sabe venderse (0.18.0), apagado:** cuando el catálogo de la cuenta lo ponga a la venta, la ventana del completo muestra el precio y el botón, que lleva a pagar en ninidev20.dev. Aquí no hay precio ni interruptor. Faltan el producto en la tienda y la compra de prueba.
- Medir cuántas horas toma verlo todo y equilibrar precios y pagas con ese dato. **Ya está (0.18.0):** `bun herramientas/horas.ts` calcula unas 8 horas y media de historias, encargos y trabajos hasta el último nivel, 14 para tener además las casas y los vehículos, y 26 para comprarlo todo. Son tiempos estimados, no de gente jugando. Para llegar ahí, el nivel 5 de un trabajo ahora paga el doble que el 1.

**Está lista cuando** una compra de prueba abre el juego completo en dos aparatos y la demo nunca lo abre.
**Espera permiso:** cobrar de verdad.

### La demo (0.9.0)
Se adelantó para que en ninidev20.dev se juegue la demo antes de anunciar el juego. **Encendida desde la 0.19.0**, cuando las cuentas invitadas ya reciben el completo. Decisiones de diseño:
- **Lo que falta se ve.** Los barrios, casas, muebles, ropa y trabajos del completo salen con candado y «Muy pronto». La ropa del completo se puede probar, solo no se compra.
- **Nadie pierde nada.** La partida es la misma en la demo y en el completo. Quien ya tenía cosas del completo las sigue usando; la demo solo cierra lo que falta por conseguir. A esa persona se le avisa una vez.
- **Con amigos se juega entero** en la demo: es lo que más ganas da de seguir. El centro se abre solo mientras se está en la plaza con gente al azar.
- **Qué entra** lo decide `src/nucleo/demo.ts`, y una prueba revisa que todo encargo de la demo se pueda cumplir sin salir de ella.
- **Quién tiene el completo** lo decide `src/juego/completa.ts`: le pregunta a la cuenta de ninidev20.dev (`docs/PUBLICAR.md`), hoy por invitación y mañana por compra. El candado es de cortesía, porque el código es libre y corre en el aparato de cada quien.

## Etapa 11. A la venta
**Entra**
- Prueba completa en teléfonos reales, Firefox, Chrome y Safari.
- Dos personas lo juegan de principio a fin y se arregla lo que encuentren.
- Página de venta con lo que trae, requisitos, preguntas y condiciones claras. Las ventas son finales, salvo lo que la ley exija. **Lista y apagada (0.18.1):** en español y en inglés, con las cantidades contadas del juego y el precio que diga la cuenta. Se enciende con `VENTA_EN_VIVO` en `vite.config.ts`.
- Reel vertical, imágenes y texto de lanzamiento.

**Está lista cuando** no queda ningún error que pierda una partida o impida avanzar.
**Espera permiso:** publicarlo.

---

## Lo que enseñó jugarlo de verdad
- **Una malla en uso nunca se suelta (0.19.0).** El ropero guardaba 60 moldes y soltaba el más viejo, aunque un vecino lo llevara puesto. En WebGL, enlazar algo borrado deja lo anterior: el vecino se dibujaba con pedazos del barrio (el pasto encima del piso, faroles que caminaban). `pruebas/moldes.test.ts` lo cuida.
- **Lo que tapa a quien juega se va del todo.** A medias, la copa de un árbol pone un velo verde sobre el piso.
- **Todo color que se escoge se tiene que ver.** `pruebas/colores.test.ts` mide los dos colores de cada prenda.
- **Los muebles grandes se usan desde cualquier orilla**, no por la distancia a su centro.
- **El navegador también arrastra (0.19.1).** Si la página queda escogida (Ctrl+A), Firefox se lleva la imagen del lienzo y le quita el mueble a quien arrastra. El juego frena todo arrastre del navegador, y la prueba arrastra con la página escogida, con ratón y con dedo.
- **Un regalo cada día (0.21.0).** Lo pidió quien ya lo juega. Decisiones propias: cuenta los días que se entra, no los del calendario, así que faltar no quita nada; se ve desde antes qué trae cada día, sin sorteos ni compras; 30 regalos por calendario (0.22.1; empezó con 28), todos a la vista desde el primer día, con el de hoy y el de mañana aparte; al abrir el último aparece otro de 30 con premios que no se tienen; distintos para cada persona, con uno grande cada siete y otro al final; quedan escritos en la partida, para que lo que se vio sea lo que toca; en la demo solo salen cosas de la demo; una prenda repetida se vuelve monedas. Se abre solo una vez al día, al llegar a casa, y queda en el diario.
- **El nombre se puede cambiar (0.19.1).** En Ajustes, y quien entra a su cuenta se llama como allá. Decisiones propias: lo que alguien escribe a propósito gana; el principio del correo nunca se usa como nombre; de un nombre largo quedan las palabras que caben en 14 letras.
- **Del juego se llega a los demás (0.20.0).** «Más juegos» en la portada y «Salir a NiniDev20» en Ajustes llevan a `/recreo/`. Con una sala abierta, o si la partida no se está guardando, pregunta antes.
- **La música se escoge (0.27.0).** Lo pidió quien ya lo juega: algo muy emocionante o de jardín de flores. Hay nueve discos escritos para el juego, tres por familia (emocionantes, jardín de flores y otros estilos), además de la del barrio, las siete de siempre y sin música. Decisiones propias: se oye antes de dejarla; se llega desde los gestos, desde Ajustes y al prender un aparato de música; la demo trae uno de cada familia y deja oír los demás; los discos llegan aparte y no atrasan la entrada. Cada uno tiene su banda y se midió para que ninguno suene mucho más fuerte que otro. Falta que alguien los oiga.
- **Casas de dos pisos (0.28.0).** Lo pidió quien ya lo juega: que las casas no sean planas. La casa frente al mar, la del patio y la de altos tienen un segundo piso de verdad, con sus cuartos y su balcón, y una escalera que se camina. Decisiones propias: a la casa donde se vive se le construye arriba con monedas del juego (1200 y 1500; la de altos ya lo trae), sin mover ni perder un mueble; está en «Por fuera», al decorar, y en la lista de casas; la escalera va donde quepa, se puede cambiar de lugar y de color, y no se guarda; solo se dibuja el piso donde se está; las mascotas, los vecinos y las visitas también suben. 
- **Todas las casas con segundo piso (0.29.0).** La cabaña ya trae su altillo, que se veía desde la calle, y se abre sin pagar; al apartamento y al bote se les construye por 2500 monedas del juego. El apartamento queda dúplex con terraza sobre la ciudad, y el bote tiene puente de mando y una cubierta alta con el mar alrededor, que también se ven desde el muelle.

---

## Lo que falta probar hasta hoy
- Teléfono real y Safari (Chromium, Firefox y WebKit corren en cada cambio).
- Sonido y música de oído.
- Cuadros por segundo en un aparato real.
- Dos personas reales en la misma sala, y la plaza con gente de verdad.
