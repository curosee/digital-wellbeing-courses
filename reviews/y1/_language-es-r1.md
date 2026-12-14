# y1: language check es, round 1

Checked: `translations/es/y1/course.yml` and the 12 lessons, each beside its English source; `docs/help-wording.md`; terms against `translations/es/p1/`, `translations/es/s1/` and `messages/es.json` (plan labels «Si / Entonces / Si eso falla» match); cast against `courses/y2/` and `courses/y3/`.

`node scripts/check.mjs --course y1 --translations`: no line about `es` (6 errors, all `fa` help wording; 14 notes on the English sources).

Checked with a tool:
- Every fixed sentence (danger, teenager about themselves, and in `y1-m4-l1` the friend) matches `docs/help-wording.md` byte for byte, once per lesson, as in the English.
- `y1-m4-l1` opens with `## Get help` in Spanish too, complete and in the English order (blackmail steps, danger, own sentence, friend).
- Footnote marks are the same and in the same order in all 12 lessons, and every number in the body matches.
- No English name is left. Each Spanish name stands for one person only, in the same lessons as the English.

What holds:
- Every safety step for a reader in trouble is there, in order, and is an instruction: not your fault; tell today even if told to keep it secret; do not answer, do not pay, send nothing more; delete nothing; never a screenshot, copy, forward or show, yourself included, even as proof; same steps for a fake or AI picture; second adult the same day; police or child-protection service the same day.
- The doctor rule reads «Si tu sueño, tus estudios, tus amistades o tu ánimo se resienten, … con una sola de esas cosas basta» in every lesson that has it, with no condition of frequency. Where the Spanish turns "does not have to wait" into «no esperes», it is stronger, not weaker.
- No «una vez que» error, and no reversed safety sentence. Every "we found no" and "our view" survives.
- The cast follows the rule. Elena 15 (brother), Diego 14 (grandmother, father's card), Lucía 16 (cousin Inés, 24), Nora 17 (younger sister), Leo 13, Dani 16 (uncle, older cousin), Omar 15 (father) and Sara 14 (aunt) agree with y1, y2 and y3. Spanish genders added where the English has none (Dani's «primo», Omar's «primo», Sara's «enfermera») contradict nothing in y2 or y3. When y2 and y3 are translated, they must use the same cast.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: badge description reads as "scrolling for a week" |
| y1-m1-l1 | pass | Minor: «Un cálculo solo» reads as "only" |
| y1-m1-l2 | pass | Minor: «la abro» points to «la cuenta» |
| y1-m1-l3 | pass | Minor: «déjala» (leave the app) collides with «Dejar» (drop the pause) |
| y1-m2-l1 | fail | «así que decide poco» and the goal line are not natural Spanish |
| y1-m2-l2 | fail | The APA advice can be read as "limit social media in order to compare yourself" |
| y1-m2-l3 | pass | Minor: «sin ganas de nada» is stronger than "felt flat" |
| y1-m3-l1 | fail | «resultados mezclados» is a calque; «No probaron un límite» can read as "did not prove" |
| y1-m3-l2 | fail | «Un número solo suena a confesión» loses "alone"; «arreglo» for "repair" |
| y1-m3-l3 | pass | Minor: «Se sintió distinto jugar a propósito» is a calque |
| y1-m4-l1 | pass | Minor: the picture sentence leaves «captura de pantalla» without its object |
| y1-m4-l2 | pass | |
| y1-m4-l3 | pass | Minor: «no probó ningún límite», as in y1-m3-l1 |

## Rulings on the translator's open points

- **«se enfada»: keep.** It is understood in every country. The finished es courses already use it (`p2`, `h1`, and «enfadado» in `s1`). Switching to «se enoja» here would split the site's wording.
- **«cuenta regresiva»: keep.** It is the form of most readers, and it is common and understood in Spain. «cuenta atrás» is Spain only.
- **«mejor / igual / peor» in `y1-m2-l2` and `y1-m2-l3`: keep these three words in both lessons.** No check question or plan line becomes ambiguous.
  - `y1-m2-l2` step 2 asks how you feel "compared with the moment you opened the app". That is the same question as in `y1-m2-l3`.
  - The English already sends the "down" marks to the list "leaves me worse" («me deja peor»).
  - One set of words makes the two lessons read as one tool used twice. «arriba / abajo» would be a calque, and «bien / mal» would drop the comparison.
- **«No la abrí» for "Left" in `y1-m1-l3`: correct, keep it.** In the English, "Left" is the tally for "Open the app, or leave it", made after the pause: you left the app unopened. «No la abrí» says exactly that. «La dejé» would collide with «Dejar» (drop the pause) and could read as "I put it down after using it". One related fix is under `y1-m1-l3`.

## Throughout

- Minor: in 33 places a full stop stands inside the closing guillemet («…día.»), mostly in answer options. In 62 other places in y1, and everywhere in `p1`, it stands after («…día».), as the RAE writes it. **Write:** the full stop after », for example «Quienes hicieron esta aplicación quieren controlar cómo paso el día».
- Minor: the sexual-picture sentence (`y1-m1-l1` line 121, `y1-m4-l1` line 12) is complete and an instruction. But «hagas una captura de pantalla» has no object until after the next two verbs. **Write** (`y1-m1-l1`): «Nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella, ni siquiera como prueba.» **Write** (`y1-m4-l1`, end of the paragraph): «…no borres nada, y nunca hagas una captura de pantalla de una imagen sexual de alguien menor de dieciocho años, ni la reenvíes ni la muestres, aunque seas tú quien sale en ella.»

## course.yml

- Minor: (badge y1-m2) «Anotaste tu ánimo después de deslizar durante una semana.» English: "You noted your mood after scrolling for a week." «durante una semana» attaches to «deslizar». **Write:** «Durante una semana, anotaste tu ánimo después de deslizar.»

## y1-m1-l1

- Minor: (line 18) «Un cálculo solo te dice poco». English: "A guess alone tells you little". «solo» reads first as "only". **Write:** «Un cálculo, por sí solo, dice poco».
- Minor: (line 28) «la gente había calculado de más más o menos tantas veces como de menos». «de más más o menos» stumbles. **Write:** «En las demás, la gente había calculado de más casi tantas veces como de menos.»

## y1-m1-l2

- Minor: (line 111) «La cuenta vuelve a cero si me salto un día, así que la abro cada día.» «la» points to «la cuenta», not to the app. **Write:** «La cuenta vuelve a cero si me salto un día, así que abro la aplicación cada día».
- Minor: (line 60) «no encontramos ningún estudio sobre lo que hacen con el tiempo que pasa la gente». English: "what they do to the time people spend". **Write:** «no encontramos ningún estudio sobre su efecto en el tiempo que pasa la gente en una aplicación.»

## y1-m1-l3

- Minor: (line 37) «Abre la aplicación, o déjala.» Here «dejar» means "leave the app". Thirty lines later «Dejar» means "drop the pause", and the column says «No la abrí». **Write:** «Abre la aplicación, o no la abras.»
- Minor: (line 67) «**Dejar.** Para, y escribe una línea sobre el motivo.» At the start of the sentence, «Para» can be read as the preposition. **Write:** «**Dejar.** Déjala, y escribe una línea sobre el motivo.»
- Minor: (line 87) «casi siempre me doy cuenta solo después de que la aplicación ya está abierta». This is heavy, and «después de que» with the indicative grates in Spain. **Write:** «casi siempre me doy cuenta cuando la aplicación ya está abierta.»
- Minor: (line 107) «Ajustarla: pausa solo los días de clase, y probarlo una semana más.» «probarlo» has nothing to refer to. **Write:** «Ajustarla: hacer la pausa solo los días de clase, y probarla una semana más.»

## y1-m2-l1

- (line 52) «Es una sola semana y son adultos jóvenes, así que decide poco.» English: "so it settles little". A study does not «decidir» in Spanish. **Write:** «Es una sola semana y son adultos jóvenes, así que aclara poco.»
- (line 5, goal) «y cuánto sentiste por la mañana que habías descansado.» English: "and how rested you felt in the morning". This reads as a translation. **Write:** «Anotar, en tres noches con clase al día siguiente, cuándo dejas el móvil, lo último que hiciste en él y cuánto descanso notaste por la mañana.»
- Minor: (line 54) «La noche de Nora, de las 23:50 a las 6:30, fue más corta.» English: "was shorter than that". **Write:** «La noche de Nora, de las 23:50 a las 6:30, fue más corta que eso.»

## y1-m2-l2

- (line 51) «aconseja a los adolescentes limitar el uso de las redes sociales para compararse con otras personas». English: "advises teenagers to limit their use of social media for comparing themselves with others". «para» reads first as purpose: "limit social media in order to compare yourself". The advice is to compare less. **Write:** «La Asociación Americana de Psicología (APA, 2023) aconseja a los adolescentes que reduzcan el tiempo que dedican en las redes sociales a compararse con otras personas, sobre todo en cuanto a belleza y aspecto.»
- Minor: (line 43) «ver un vídeo largo hasta el final». English: "watching a longer video to the end". **Write:** «ver un vídeo más largo hasta el final».
- Minor: (line 30, figure alt) «Se prepara la pose de una imagen». **Write:** «Una imagen se prepara con una pose, después se elige entre muchas, después se edita, y la aplicación la ordena antes de mostrártela.»

## y1-m2-l3

- Minor: (line 12) «se quedó sin ganas de nada». English: "felt flat". The Spanish leans towards low mood. **Write:** «y se quedó desanimado».

## y1-m3-l1

- (lines 32 and 97) «así que unos resultados mezclados no demuestran que no haya ningún efecto». English: "so mixed results do not prove that there is no effect". «resultados mezclados» is a calque. **Write:** «así que unos resultados dispares no demuestran que no haya ningún efecto».
- (lines 57 and 87) «No probaron un límite.» / «No probó ningún límite.» English: "They did not test a limit." / "It tested no limit." «probar» also means "prove", which turns "no trial of a limit" into "no proof of a limit". This is the test/prove family flagged in earlier es checks. **Write:** «No pusieron a prueba ningún límite.» (line 57) and «Un estudio encontró una relación con esa cifra. No puso a prueba ningún límite». (line 87). The end of line 57 («y los autores no probaron ningún límite») becomes «y los autores no pusieron a prueba ningún límite».
- Minor: (line 61) «pasar a menudo más tiempo del que pensabas». English: "longer than intended". **Write:** «pasar a menudo más tiempo del que querías».
- Minor: (line 100) «El titular lo decide». English: "The headline settles it". **Write:** «El titular lo zanja: con una relación tan pequeña, mis papeles no importan.»

## y1-m3-l2

- (lines 40 and 93) «Un número solo suena a confesión.» English: "A number alone sounds like a confession." «solo» reads as the adverb: "a number just sounds like a confession". That loses "alone", the lesson's point: a number without the second and third fact. **Write:** «Un número, por sí solo, suena a confesión.»
- (line 40) «El primer arreglo de Omar no funcionó enseguida.» English: "Omar's first repair". «arreglo» reads as "arrangement" or "deal". **Write:** «El primer intento de Omar de arreglarlo no funcionó enseguida.»
- Minor: (line 18) «Las dos primeras respuestas se defienden». This reads as "defend themselves". **Write:** «Las dos primeras respuestas son defensas, y una defensa invita al siguiente ataque.»

## y1-m3-l3

- Minor: (line 52) «Se sintió distinto jugar a propósito» is a calque of "It felt different". **Write:** «Jugar a propósito fue distinto».
- Minor: (line 60) «Sus mañanas van con prisa». **Write:** «Por las mañanas va con prisa, así que escribirá la línea la noche anterior.»

## y1-m4-l1

- Minor: (lines 38 and 97, and line 77) «Vine a ti porque confío en ti» and «vendré a ti» follow the English "came to you". A reader is meant to say this sentence aloud. **Write:** «Acudí a ti porque confío en ti» and «Si alguna vez algo en internet me preocupa, acudiré a ti».
- Minor: (line 55) «La enfermera del colegio» gives a gender that the English leaves open. Everywhere else the course writes «el personal de enfermería del colegio». **Write:** «El personal de enfermería del colegio».

## y1-m4-l3

- Minor: (line 118) «no probó ningún límite», as in `y1-m3-l1`. **Write:** «no puso a prueba ningún límite».
