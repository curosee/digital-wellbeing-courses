# p3: language check es, round 1

Checked: `translations/es/p3/course.yml` and the 13 lessons beside `courses/p3/`, with `docs/standard.md`, `docs/help-wording.md`, `docs/format.md` (Translations), `translations/es/p1/`, `translations/es/p2/`, the site's `messages/es.json` and the Spanish pocket aid `connection-first` of the content repository.

`node scripts/check.mjs --course p3 --translations`: no line about `es`. The errors it lists are on `fr`, `ar` and `fa` files; the 5 notes are `card.abstract-cited` on the English files.

Checked with a tool in all 13 lessons: the danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte, in every lesson whose English has them, and `## Get help` stands first only in `p3-m2-l2`, as in the English. No digit under any `## Get help`. The doctor rule is the Spanish p1 and p2 sentence («Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico») in each of the 11 lessons whose English has "a cost to sleep", with no condition of time; «No esperes a terminar…» keeps "Do not finish … first" (m1-l3, m3-l3, m4-l2).

Safety, word by word, all exact: the opening block of `p3-m2-l2` (four sentences, every verb, in order: quédate, dile, nadie responde/paga/borra, no hagas capturas/copies/reenvíes/enseñes «aunque sea falsa o esté hecha con inteligencia artificial», denuncia la cuenta y acude hoy); the four exceptions (m1-l1, m1-l3, m2-l3, m2-l4: gracias, no le quites el móvil, no prohíbas ninguna aplicación, escúchalo todo, no pidas verla, «Después lee hoy mismo "Busca ayuda"»); «aunque sea falsa» and «Denuncia la cuenta» in both free-module lessons; the screenshot rule as this English has it (m2-l1 step 2 and m2-l2 «Haz una captura solo cuando no haya ninguna imagen en la pantalla; si la hay, anota las palabras»; the English has no "when unsure" clause, and the Spanish adds none); a child never punished for telling (m1-l1, m1-l3, m2-l1, m2-l4, m4-l2, m4-l3); the six steps and their sources, with «"La primera hora", "ese mismo día" y la regla sobre las copias … son nuestros»; the person at home or in the family, or the police not safe (m2-l2, m2-l4); no device taken from a hand (m1-l2, m3-l2, m4-l1, m4-l2).

The promise. «Lo primero no será quitarte el móvil» says what "I will not take your phone first" says: taking the phone is not the first thing; it does not promise never. Noah's «¿Lo primero?» and Ali's «Lo primero. Escucho, y después decidimos juntos…» work, so does «Por eso Ali dice "lo primero"», and the m4-l3 explanation «"Lo primero" significa que escuchas…». Kept the same in the goal, the guess, the check questions, the cards, the takeaway, the m2 badge and the course goal. Accepted.

Facts, all as in the English: Smahel (25 101, 9 to 16, 19 countries, 2017 to 2019, 15 countries, four in ten, one in five); Thorn (2020, not peer reviewed, ten reasons, the two at 15% named in the caption; 68% and 41% in m2-l4); Pew (autumn 2025, 1 458, 13 to 17); Common Sense (1 060, 12%, two in three); Huang («se apoyaban más», «una puntuación alta en apoyarse en», «En este único estudio», «no encontramos ningún experimento»); Sharma («leímos en su resumen», five assistants, no children); APA (November 2025, «limitada e impredecible»); Thorell (both directions as in the abstract, and «Las relaciones eran más constantes para el uso problemático que para el tiempo de pantalla», the word the Spanish p1 uses for "consistently"); Ophir (2023, 46 studies); Elias (356, 2 to 7, news release, «Es una relación»); Carter (2011 to 2015); Hiniker (1 to 5, news release); Bradshaw (2025, 238, accepted manuscript); Geurts (315, 9 to 19, a year and a half, «menos/más posibilidades», never «probabilidad», for odds); Frost (2018, 104, 11 of 155); every «no encontramos…» and «no pusieron/puso a prueba». Footnote marks on the same sentences.

People: Rosa and Mila (14), Lea; Ali (father), Noah (15) and Amina (12), his brother and sister; David, Luca (9), the grandmother (unnamed, David's mother, «David y su madre»), Elena (Luca's mother); Laila (16, Luca's older sister, David's daughter). Same ages, families and links as the English; each name for one person; none in the Spanish p1 or p2. `tú` throughout, no `vosotros`, no exclamation marks, no dashes, no stray English outside URLs.

Terms: «mantener, ajustar o dejar», «revisión semanal», «hoja de observación», «mapa de pantallas» and its three marks («salió bien, con pantalla o sin ella», «había una pantalla encendida», «una discusión al apagar una pantalla») and «Una semana de marcas» / «Noche», «Plan familiar de medios», «Primero, la conexión», «Busca ayuda», «acuerdo familiar sobre pantallas en blanco»: each as on the site and in p1 and p2. The three "cards" are not three words: see below.

Links: no link to a p1 or p2 lesson quotes a lesson title; each link text is a phrase, as in the English, and fits its target. The four module links of m4-l3 carry the module titles of the Spanish `course.yml`. The article link of m2-l2 carries the Spanish title of the article, «Están chantajeando a mi hijo en internet: qué hacer ya».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p3-m1-l1 | pass | Minor: «las tarjetas» added before «Primero, la conexión» |
| p3-m1-l2 | pass | |
| p3-m1-l3 | pass | Minor: one sentence without its subject |
| p3-m2-l1 | fail | Caption drops "several reasons allowed"; the 15% sentence does not parse |
| p3-m2-l2 | fail | The six-step card is «tarjeta», the word of the question cards and of Luca's card |
| p3-m2-l3 | pass | |
| p3-m2-l4 | pass | |
| p3-m3-l1 | fail | «el otro progenitor» is legal register; «lo ponen en falta» is not Spanish usage |
| p3-m3-l2 | fail | Luca's ending card is «tarjeta», the word of the two other cards |
| p3-m3-l3 | fail | «puede sacar esta él mismo» does not say "can raise this one himself" |
| p3-m4-l1 | pass | |
| p3-m4-l2 | fail | «Venga, dilo» is Spain only |
| p3-m4-l3 | fail | Check question 3: «la tarjeta» must follow the m3-l2 change |

## Course-wide: three "cards", three words

The English calls three objects "card": the six-step card of m2-l2 (kept at home for the night of a threat), the five question cards of m2-l4 (folded papers drawn from a cup), and Luca's ending card of m3-l2 (beside the screen, reused in m4-l3). The Spanish has «tarjeta» for all three. Keep «tarjetas» for the question cards (m2-l4, about twenty places, and they are drawn like cards). Make the six-step card «ficha» (an index card, understood in every country) and Luca's card «cartel» (a small sign, also neutral). Lines below.

## p3-m1-l1

- Minor: (line 94) «Hay más ideas en [las tarjetas «Primero, la conexión»](/printables/connection-first).» English: "More ideas are in [Connection first]". «las tarjetas» is added, and puts a fourth set of «tarjetas» in the course. **Write:** «Hay más ideas en [«Primero, la conexión»](/printables/connection-first).»

## p3-m1-l3

- Rulings on check question 1 (line 85): «una pelea con alguien de su grupo de amigos» with the answer «Más. Sobre sus amigos» keeps the friend's gender open, and the right answer still follows from the lesson: it gives how much came back and the subject in two or three words, and nothing of the story. Accepted.
- Minor: (line 70) «Los días 1 a 3, no trata de pantallas.» The verb has no subject. **Write:** «Los días 1 a 3, la pregunta no trata de pantallas.»

## p3-m2-l1

- (line 45, caption) «…de 9 a 17 años que no contaron a nadie algo posiblemente dañino en internet; varios motivos. De diez, no salen: miedo a la policía 15, sentirse culpable 15, y tres de 8% o menos.» English: "…who told no one about a potentially harmful experience online; several reasons allowed. Of ten, not shown: fear of police 15, feeling to blame 15, and three at 8% or less." «varios motivos» loses "allowed", which is why the bars add up to more than 100; «tres de 8%» is not idiomatic. **Write:** «EE. UU., 2020, jóvenes de 9 a 17 años que no contaron a nadie algo posiblemente dañino que vivieron en internet; se podía dar más de un motivo. De los diez motivos, no se muestran: miedo a la policía 15, sentirse culpable 15, y tres con un 8% o menos.»
- (line 61) «El miedo a la policía y el sentirse culpable los dio cada uno un 15%,[^thorn-2021-responding-online-threats]» English: "Fear of the police and feeling to blame were each given by 15%". «los dio cada uno un 15%» does not parse. **Write:** «Cada uno de estos dos motivos, el miedo a la policía y sentirse culpable, lo dio el 15%,[^thorn-2021-responding-online-threats] y la siguiente lección responde a los dos.»

## p3-m2-l2

Safety: the opening block, the six steps, the screenshot rule, the "when it does not go to plan" list and Take It Down are complete and exact. Only the card:

- (line 5) «…y escribirlos en una tarjeta.» English: "and write them on a card." **Write:** «…y escribirlos en una ficha.»
- (line 25) «Una tarjeta en casa con los pasos y con dónde denunciar, escrita antes de necesitarla.» **Write:** «Una ficha en casa con los pasos y con dónde denunciar, escrita antes de necesitarla.»
- (line 28) «Una tarjeta escrita en un día tranquilo te dice qué hacer y dónde denunciar. Que una tarjeta ayude es nuestra opinión.» **Write:** «Una ficha escrita en un día tranquilo te dice qué hacer y dónde denunciar. Que una ficha ayude es nuestra opinión.»
- (line 83) «Necesitas una tarjeta o una hoja de papel, y veinte minutos.» **Write:** «Necesitas una ficha o una hoja de papel, y veinte minutos.»
- (line 85) «…y corrige tu tarjeta.» **Write:** «…y corrige tu ficha.»
- (line 87) «Escribe las dos cosas a mano en la tarjeta.» **Write:** «Escribe las dos cosas a mano en la ficha.»
- (line 88) «Guarda la tarjeta donde la encuentres de noche.» **Write:** «Guarda la ficha donde la encuentres de noche.»
- (line 91) «No hace falta que le enseñes la tarjeta a tu hijo.» **Write:** «No hace falta que le enseñes la ficha a tu hijo.»

## p3-m3-l1

- Ruling on «el otro progenitor» (lines 46, 50, 88, 93, 103): too formal. In Spain and in much of Latin America it is the word of a court order or a school form, not of a tired parent; line 64 already found the natural form, «una madre o un padre que vive en otra casa». It must fit a mother or a father in either home.
  - (line 46) «### La casa del otro progenitor» **Write:** «### La otra casa de tu hijo»
  - (line 50) «Si el contacto con el otro progenitor no es seguro para ti, no hagas esta petición, y lee «Busca ayuda».» **Write:** «Si el contacto con la madre o el padre de la otra casa no es seguro para ti, no hagas esta petición, y lee «Busca ayuda».»
  - (line 88) «El otro progenitor de tu hijo responde a tu mensaje: «Mi casa, mis reglas».» **Write:** «La madre o el padre de la otra casa responde a tu mensaje: «Mi casa, mis reglas».»
  - (line 93) «Un niño que informa a un progenitor sobre el otro queda en medio de los dos.» **Write:** «Un niño que lleva informes de una casa a la otra queda en medio de los dos.»
  - (line 103) «Si tienes miedo del otro progenitor, o si el contacto con esa persona no es seguro para ti…» **Write:** «Si tienes miedo de la madre o del padre de la otra casa, o si el contacto con esa persona no es seguro para ti…»
- (line 79) «…o una preocupación por lo que pasa «aquí», lo ponen en falta antes de que haya oído lo que pides.» English: "put him in the wrong before he has heard what you ask." «poner en falta» is not current usage. **Write:** «…o una preocupación por lo que pasa «aquí», lo dejan en mal lugar antes de que haya oído lo que le pides.»

## p3-m3-l2

- Luca's card becomes «cartel» (see course-wide). Lines: 5 «poner el orden en una tarjeta» → «poner el orden en un cartel»; 15 «Poner el orden del final en una tarjeta que Luca pueda ver desde la pantalla.» → «Poner el orden del final en un cartel que Luca pueda ver desde la pantalla.»; 38 «La tarjeta de Luca, junto a la pantalla» → «El cartel de Luca, junto a la pantalla»; 39 «Una tarjeta con cinco líneas en un orden fijo.» → «Un cartel con cinco líneas en un orden fijo.»; 43 «La leen juntos antes de encender la pantalla.» → «Lo leen juntos antes de encender la pantalla.»; 52 «**El orden, en una tarjeta.** … La tarjeta de Luca está junto a la pantalla» → «**El orden, en un cartel.** … El cartel de Luca está junto a la pantalla»; 54 «David le enseña a Luca la tarjeta el viernes» → «David le enseña a Luca el cartel el viernes»; 68 «La tarjeta cambia cómo termina la sesión.» → «El cartel cambia cómo termina la sesión.»; 69 «Haz la tarjeta con tu hijo» → «Haz el cartel con tu hijo»; 70 «enséñale primero la tarjeta» → «enséñale primero el cartel»; 71 «Enséñale la tarjeta a tu hijo el día antes.» → «Enséñale el cartel a tu hijo el día antes.»; 74 «la tarjeta misma disgusta a mi hijo» → «el cartel mismo disgusta a mi hijo»; 76 «la guardo sin comentar nada» → «lo guardo sin comentar nada»; 90 «Enseñarle la nueva tarjeta el viernes» → «Enseñarle el nuevo cartel el viernes»; 97 «Usar la misma tarjeta de la misma manera» → «Usar el mismo cartel de la misma manera»; 98 «Dejar la tarjeta, porque…» → «Dejar el cartel, porque…»; 105 «pon el orden en una tarjeta» → «pon el orden en un cartel».

## p3-m3-l3

- (line 96) «El abuelo marca sus propias noches y puede sacar esta él mismo.» English: "The grandfather marks his own nights and can raise this one himself." «sacar esta» does not say "raise". **Write:** «El abuelo marca sus propias noches y puede sacar él mismo el tema de esa noche.»
- Minor: (line 24) «Ella escribió ninguna de cuatro. David escribió dos de tres.» **Write:** «Ella escribió cero de cuatro. David escribió dos de tres.»
- Minor: (line 69) «Las marcas muestran a cada adulto qué noches son difíciles.» English: "show both of you". **Write:** «Las marcas les muestran a los dos qué noches son difíciles.»
- Minor: (line 122) «no hagas este encuentro» **Write:** «no tengas esta reunión»

## p3-m4-l2

- (line 47) «Venga, dilo.» English: "Go on, say it." «Venga» as a push is Spain only. **Write:** «Vamos, dilo.»
- Minor: (line 4) «…y haces una marca cada vez que quisiste intervenir.» The past tense jars in a present instruction. **Write:** «…y haces una marca cada vez que te dan ganas de intervenir.»
- Minor: (line 29) «Enfadada conmigo misma.» «enfadarse» (also m1-l2 line 53, m4-l1 line 130, m4-l2 line 116) is the Spanish of Spain; Latin America says «enojarse». Both are understood; for Laila's line, **Write:** «Molesta conmigo misma.»

## p3-m4-l3

- (line 107) «Hoy, en cuanto lo sabes, y la tarjeta se queda igual.» English: "and the card stays the same" (Luca's card). **Write:** «Hoy, en cuanto lo sabes, y el cartel se queda igual.»
- Minor: (lines 54 to 59) the loop labels mix imperative and infinitive («Cuenta», «Elige», «Pruébala», «Mantener, ajustar o dejar»). **Write:** «Contar los dos números», «Elegir una cosa», «Probarla una o dos semanas», «Mantener, ajustar o dejar».
