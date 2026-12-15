# s3: language check es, round 1

Checked: `translations/es/s3/course.yml` and the 12 lessons, each beside its English.
`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, no line about `es` (the
14 notes are `card.abstract-cited` on the English lessons).

Checked by tool:

- **Fixed sentences.** The danger sentence and the sentence for an adult about themselves match
  `docs/help-wording.md` byte for byte (`grep -cxF`): once each, in this order, in all 12 lessons, as
  in the English. No digit under `## Get help` outside the link paths. `s3-m4-l1` opens with
  `## Get help` before the guess, as the English does: four short sentences, all complete, then the
  fixed ones.
- **Doctor rule.** "sleep, work or study, relationships or mood" is «tu sueño, tu trabajo o tus
  estudios, tus relaciones o tu ánimo» in all 12 lessons, never with a time or a count before it.
- **People.** Leo (31), Elena (19, lives with her parents), Lucía (22), Diego (24) as in the Spanish
  s1 and s2; Paula (34), Clara (24), Inés, Andrés (38), Rosa, Mateo (27, a man, Lucía and Diego's
  third flatmate). No English name left. Marta does not appear. Lucía's manager is «su encargada», as
  in the Spanish s2.
- **Links.** Every link to s1 or s2 carries the Spanish title of its target or a description that
  fits it. The course title equals what the Spanish `s2-m4-l3` calls it: «Mantén tus cambios en marcha».
- **Terms.** «tropiezo», «descanso completo», «reducción duradera», «en pie» / «ya no», «retomo»,
  «completa / reducida / reinicio», «la charla», «mantener, ajustar o dejar», «lista sin fin» for
  "feed": the same in every lesson, table, plan line and question. "Routine" is always «rutina» and
  "habit" always «hábito» (same counts as the English in each lesson), so the definitions in
  `s3-m1-l1` and `s3-m3-l1` hold. "Cut-off" (four days of seven) is «umbral», which is right: it is
  not the «hora de corte» of s2. «chatbot» and «chat» stay borrowed words. No vosotros, no
  exclamation mark, no dash as punctuation.
- **APA crisis sentence** (`s3-m2-l2`). «Califica de limitada e impredecible su capacidad para
  ayudar a alguien de forma segura en una crisis»: "limited and unpredictable" qualifies the tools'
  ability, as on the card (`apa-2025-chatbots-wellness-apps`). Correct.
- **Binge eating** (`s3-m3-l1`). «50 mujeres con atracones de comida»: binge eating, as the card says.
  No bulimia. Correct.

Rulings:

- **Seasons.** In `s3-m1-l1` the English summary says "spring" and "summer", but its body and table
  name months: March for the limit, July for the scene. «Un límite que pusiste en marzo puede estar
  desactivado en julio» uses those months. It keeps the four months between the two dates, and it
  agrees with the table (marzo, abril, mayo), with check question 3 («en marzo») and with
  `s3-m4-l3` (julio, agosto). Keep it. In `s3-m3-l1` the scene is in October. "In spring" would mean
  that same month in the southern hemisphere, so the change was needed. Nothing in that lesson
  depends on the exact interval, and «hace unos meses» keeps what it needs: the limit is months
  older than the slip. The same goes for «de hace unos meses» in `s3-m4-l1`. «desde el invierno»
  (`s3-m2-l2`) and «en verano» (`s3-m4-l1`) were kept. No date stands near either one, so both work
  in either hemisphere. Keep them.
- **Preprint.** «versión previa a la publicación» is right and understood everywhere. The
  `fang-2025` sentence says outright that it had not been peer reviewed.
- **APA.** «Asociación Americana de Psicología (APA)» is the Spanish name in common use, and the
  Spanish council of psychologists (Infocop), which hosts the copy the card was read in, uses it. One
  search found no other Spanish name used by the APA itself. Keep it.
- **«ordenador»** is the word in Spain only; in Mexico and Argentina it is «computadora», which
  Spanish readers also understand. See `s3-m4-l1`.
- **"Tested".** «probar» for "test" also reads as "prove" («no está probado») or "try". A sentence
  that says no study tested something can then read as "no study proved it", which is a weaker
  claim. Use «poner a prueba» for every "test(ed)" about evidence, as the brief asks.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor wording only |
| s3-m1-l1 | pass | Minor: summary addresses the reader where the English is general |
| s3-m1-l2 | pass | Minor: «de media» |
| s3-m1-l3 | fail | Right answer «Nadie lo ha probado» reads "nobody has tried/proven it" |
| s3-m2-l1 | pass | Minor: «desliza» without an object |
| s3-m2-l2 | fail | "about a year" lost in the figure alt; "tested" as «probara» |
| s3-m2-l3 | pass | Minor only |
| s3-m3-l1 | fail | «inútil» for "lazy"; "not been tested" as «probado» twice |
| s3-m3-l2 | pass | Minor: «esa parte» blurs "its own share" |
| s3-m3-l3 | fail | "did not test waiting" as «no probó esperar» |
| s3-m4-l1 | fail | «Aquí cada uno…» changes who the reproach is about; «ordenador» in a safety sentence; «una pareja» reads "a couple" |
| s3-m4-l2 | fail | Stop instruction «para la prueba» can read "for the test" |
| s3-m4-l3 | fail | "no study tested them" as «ningún estudio las ha probado» |

## course.yml

- Minor: (s3-m4 summary) «y tus primeros números tomados otra vez». English: "and your first
  numbers taken again". This is a calque. **Write:** «y vuelves a tomar tus primeros números».
- Minor: (subtitle) «afronta lo difícil de más de una forma» adds «lo difícil». It reads well, and
  `s3-m2-l1` uses the same phrase. Keep it, or **Write:** «afronta las cosas de más de una forma».

## s3-m1-l1

- Minor: (line 4) «Un límite que pusiste en marzo puede estar desactivado en julio». English: "A
  limit set in spring can be off by summer." The English is general, and «pusiste» makes it the
  reader's limit. **Write:** «Un límite puesto en marzo puede estar desactivado en julio.»
- Minor: (line 72) «o una reducción que se quede». English: "or a cut that stays." The course term is
  at hand. **Write:** «La siguiente lección trata de la próxima elección de Leo: un descanso completo
  de la aplicación, o una reducción duradera.»
- Minor: (line 46) «### Donde una herramienta se quedó» reads oddly as a heading. **Write:** «### Cuando
  la herramienta se quedó en el móvil».

## s3-m1-l2

- Minor: (lines 18, 26, 28, 30) «De media» is mainly heard in Spain. **Write:** «En promedio», which
  is used everywhere.

## s3-m1-l3

- (line 100, right answer) «Nadie lo ha probado.» English: "Nobody has tested that." «probar» reads
  first as "try" or "prove": people have tried ticking, and "nobody has proven it" is a different
  claim. **Write:** «Nadie lo ha puesto a prueba. Los registros ayudaron con objetivos de salud, así
  que lo pongo a prueba en mi caso».
- (line 44) «### Lo que se probó». English: "What was tested". **Write:** «### Lo que se puso a
  prueba».

## s3-m2-l1

- Minor: (line 12) «y desliza durante dos horas». English: "and she scrolls for two hours". The verb
  has no object and reads as a calque. **Write:** «y pasa publicaciones durante dos horas».
- Minor: (check 2) «y después cena con un amigo». English: "eats with a friend". The context allows it.
  Keep it, or **Write:** «come con un amigo».

## s3-m2-l2

- (line 37, figure alt) «Después de cuatro semanas y de un año, más uso fue unido a sentirse peor.»
  English: "After four weeks and after about a year". "About" was lost. The study re-surveyed users
  about a year later, and the label says «Cerca de un año». **Write:** «Después de cuatro semanas y de
  cerca de un año, más uso fue unido a sentirse peor.»
- (line 52) «no encontramos ningún estudio que probara ninguna de ellas para la soledad». English:
  "we found no study that tested any of them for loneliness". **Write:** «no encontramos ningún
  estudio que pusiera a prueba ninguna de ellas para la soledad».
- Minor: (Try it, step 4) «Puede empezar por «Quería que supieras».» The verb needs its object, as in
  Andrés's own sentence. **Write:** «Puede empezar por «Quería que lo supieras».»
- Minor: (line 22) «desde el invierno» is kept, which is right (see Rulings).

## s3-m2-l3

- Minor: (check 2 explanation) «Una línea sin marcas todavía no se ha probado.» Here "not tried yet"
  is what is meant, so it reads correctly. Keep it.

## s3-m3-l1

- (Try it, If line) «con palabras como «débil» o «inútil»». English: "with words like "weak" or
  "lazy"". «inútil» means "useless". «vago» or «perezoso» would give the reader a gender.
  **Write:** «**If:** mis líneas se convierten en un veredicto sobre mí, con palabras como «débil» o
  «pura pereza»».
- (line 47, figure caption) «La idea que hay detrás no se ha probado con las pantallas.» English:
  "has not been tested for screens". **Write:** «La idea que hay detrás no se ha puesto a prueba con
  las pantallas.»
- (line 67) «es una pregunta nuestra, y ningún estudio la ha probado». English: "no study tested it".
  **Write:** «es una pregunta nuestra, y ningún estudio la ha puesto a prueba».
- Minor: (line 25) «Un **tropiezo** es una vez en que un cambio no se cumplió: una tarde, una
  comida, una noche.» Elsewhere "evening" is «noche» («por una noche»). Keep it: «una tarde, una
  comida, una noche» avoids saying «noche» twice.

## s3-m3-l2

- Minor: (line 56) «explica por qué esa parte es incierta». English: "says why that share is
  uncertain". "Share" means how much telling someone added by itself, as the Spanish s1 says it.
  **Write:** «explica por qué no se sabe cuánto aporta, por sí solo, contarlo».
- Minor: (line 46 and check 2) «El consejo es con buena intención». **Write:** «El consejo es
  bienintencionado».
- Minor: (line 46) «así que el consejo de Lucía no la mueve». **Write:** «así que el consejo de
  Lucía no le hace cambiar de idea».

## s3-m3-l3

- (check 3 explanation) «No mostró que el cambio dure, y no probó esperar.» English: "and it did not
  test waiting". «no probó esperar» reads "did not try waiting". **Write:** «No mostró que el cambio
  dure, y no puso a prueba la espera.»
- Minor: (line 12) «y sabe que no va a respetar la hora». English: "he will not keep to one hour".
  «la hora» can be read as the clock time. **Write:** «y sabe que no va a quedarse en una hora».
- Minor: (line 66 and check 3) «la gente se pone con sus objetivos» is mainly heard in Spain.
  **Write:** «la gente empieza a trabajar en sus objetivos».

## s3-m4-l1

- (Get help) «busca ayuda desde un móvil o un ordenador que no revise». English: "from a phone or
  computer they do not check". The sentence is complete, but «ordenador» is not understood at once in
  much of Latin America. A safety sentence must be. «computadora» is understood in Spain too.
  **Write:** «Si tu pareja revisa tu móvil, busca ayuda desde un móvil o una computadora que no
  revise, como el de un amigo o una amiga, cuando puedas hacerlo sin peligro.»
- (guess option 1, dialogue line 1) «Aquí cada uno está siempre con su móvil». English: "You two are
  always on your phones." In the English, Maya blames the two others and not herself. That is why
  Ali answers "You had yours out five minutes ago" and the lesson says "it is true of her as well".
  «cada uno» already includes her, so the turn loses its point. **Write:** «Los dos, siempre con el
  móvil.» (dialogue: «Los dos, siempre con el móvil. En esta mesa no habla nadie.»). It has no verb,
  so it needs neither vosotros nor ustedes.
- (Try it, first line) «Si una pareja controla tu móvil». English: "If a partner controls your
  phone". «una pareja» can read as "a couple". **Write:** «Si tu pareja controla tu móvil, o te da
  miedo cómo reaccionará la otra persona, no hagas este ejercicio.»
- Minor: (Try it, step 2) «y el día para volver a mirarla entre las dos personas» is a little heavy.
  The obvious alternatives need vosotros. **Write:** «y el día en que las dos personas la vuelven a
  mirar».

## s3-m4-l2

- (Get help) «o si la otra persona empieza a decidir sobre tu móvil, para la prueba.» English: "stop
  the test". «para la prueba» also reads as "for the test", and this is an instruction to stop.
  **Write:** «o si la otra persona empieza a decidir sobre tu móvil, interrumpe la prueba.»
- (Rules of the test) «**Para si te da miedo.**» English: "Stop if it frightens you." The same
  misreading ("For if…"). **Write:** «**Detén la prueba si te da miedo.**»
- Minor: (check 1 explanation) «Tu propio móvil sigue siendo tuyo para guardarlo». **Write:** «Tu
  propio móvil lo puedes seguir guardando».

## s3-m4-l3

- (line 57) «Las fechas son nuestras, y ningún estudio las ha probado.» English: "no study tested
  them". **Write:** «Las fechas son nuestras, y ningún estudio las ha puesto a prueba.»
