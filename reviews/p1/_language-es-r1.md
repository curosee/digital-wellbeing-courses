# p1: language check es, round 1

`node scripts/check.mjs --course p1 --translations`: no line about `es` (the 11 errors are all `fa`
help wording). Structure, `[x]` positions, figures, footnote marks, links, numbers and the fixed
help sentences of `docs/help-wording.md` match the English in all 13 lessons. Site terms match
`messages/es.json`: «Hoja de observación», «Mapa de pantallas» and its columns and slots,
«mantener, ajustar o dejar», «Calculadora de tiempo de pantalla», «Planificador familiar de
pantallas», «Busca ayuda»; «Abrir la conversación» matches the content repo's pocket aid.

The problem found in most lessons is one: the doctor rule ("a cost to sleep, school, friends or
mood is enough to ask") rendered with «precio». See "Translator's questions" for the ruling and
the wording to use everywhere.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| p1-m1-l1 | fail | «del celular o móvil»: a doublet, inconsistent with «móvil» in the course and on the site |
| p1-m1-l2 | fail | Doctor rule: «paga un precio en el sueño» (reads also as "in the dream") |
| p1-m1-l3 | fail | «precio» as a countable noun throughout («aún sin precio», «un solo precio subrayado») |
| p1-m1-l4 | fail | Get help: «No termines primero los cinco días» is unclear in a safety sentence |
| p1-m2-l1 | fail | «Un solo precio en el sueño…» as the right answer of a question |
| p1-m2-l2 | fail | «porque sus horas son más», and the doctor rule with «precio» |
| p1-m2-l3 | fail | «la sentada» as a noun on its own reads as a sit-in protest |
| p1-m3-l1 | fail | «No esperes a cambiar antes tu uso del móvil» reads as "change your phone use now" |
| p1-m3-l2 | pass | Minor only |
| p1-m3-l3 | pass | Minor only |
| p1-m4-l1 | fail | Get help: «No esperes a cambiar antes lo de la televisión», same misreading as m3-l1 |
| p1-m4-l2 | fail | Get help: «No termines primero los siete días» plus «Un precio basta» |
| p1-m4-l3 | fail | Doctor rule and the right answer of question 2 with «precio» |

## course.yml

No problem. Facts, five C list and site terms match.

Minor:
- (line 11) «poner una nota a tu preocupación» is correct; «puntuar tu preocupación del 0 al 10» would be plainer. Optional.

## p1-m1-l1

- (line 90) "Si no puedes, o si se trata del celular o móvil propio de un adolescente, …". English: "or the phone is a teenager's own". A doublet like this reads as a translator's note. Everywhere else the course and the site (`messages/es.json`, 20 times) say «móvil». **Write:** Si no puedes, o si el móvil es de un adolescente, espera a que termine el episodio o a que tu hijo deje el dispositivo, y habla con él mañana.

Minor:
- (line 50) «Encontramos una sola prueba… No encontramos ninguna prueba con niños…». English: "one test… no test with children". In Spanish «ninguna prueba» also reads "no evidence". **Write:** Encontramos un solo experimento sobre lo que pasa al desactivar la reproducción automática. … No encontramos ningún experimento con niños, con adolescentes ni con el desplazamiento sin fin.
- (lines 66, 90, 119) «di el acuerdo», «El acuerdo se dice una sola vez». «Decir el acuerdo» is a calque. **Write:** recuérdale el acuerdo una sola vez / El acuerdo se recuerda una sola vez. (Same in m1-l4 line 22 and table line 46: «Le recordé el acuerdo una vez».)

## p1-m1-l2

- (line 116) "Si tu hijo paga un precio en el sueño, el colegio, las amistades o el ánimo, eso basta para consultar a su médico." English: "A cost to sleep, school, friends or mood is enough to ask your child's doctor." «Pagar un precio en el colegio» is foreign, and «en el sueño» also means "in the dream". **Write:** Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico.
- (line 61) "…las Academias Nacionales de Estados Unidos nombran el mantenerse en contacto con amigos y familiares entre los posibles beneficios…". English: "name staying connected with friends and family among the possible benefits". «Nombrar el mantenerse» is a calque. **Write:** En el comunicado de prensa de su informe de 2024, las Academias Nacionales de Estados Unidos mencionan el contacto con amigos y familiares entre los posibles beneficios de las redes sociales para los adolescentes.

Minor:
- (line 4) «Supón cuál de esas cosas recibe tu hijo» is stiff. **Write:** Intenta adivinar cuál de esas cosas recibe tu hijo, después pídele que te lo enseñe y escucha.

## p1-m1-l3

All «precio» lines take the wording ruled under "Translator's questions".

- (line 4) "Tres preguntas sobre el control, el tiempo y el precio…". **Write:** Tres preguntas sobre el control, el tiempo y lo que se resiente te dicen más que una cuenta de horas.
- (line 5) "…desde hace cuánto y a qué precio." **Write:** "Responder en papel a tres preguntas sobre el uso de pantallas de tu hijo: con qué frecuencia pierde el control, desde hace cuánto y qué se resiente."
- (line 39) alt "Le cuesta parar a menudo, aún sin precio. Ya paga un precio, consulta a un médico." English: "Often hard to stop, no cost yet. A cost appears, ask a doctor." «Aún sin precio» reads "not priced yet". **Write:** Una línea con cuatro puntos. Juega mucho y para cuando hace falta. Le cuesta parar a menudo, pero nada se resiente todavía. Algo se resiente: consulta a un médico. Pérdida de control y daño duradero.
- (line 40) caption "…lo marcan el control y el precio…". **Write:** Es un dibujo nuestro, no una prueba. El lugar en la línea lo marcan el control y lo que se resiente, no las horas. Consulta a un médico desde el tercer punto, o antes si te preocupa.
- (line 46) label. **Write:** Le cuesta parar a menudo, nada se resiente aún
- (line 48) label. **Write:** Algo se resiente. Consulta a un médico.
- (line 62) "**¿A qué precio?**". English: "**What cost?**". «¿A qué precio?» is the idiom "at what price, is it worth it", not "what has it cost". **Write:** 3. **¿Qué se resiente?** ¿Qué ha cambiado desde que empezó: el sueño, el colegio, las amistades, el ánimo, el tiempo con la familia?
- (line 64) the rule. **Write:** La regla: si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico. No necesitas una segunda señal, y el «desde hace cuánto» nunca es un motivo para esperar.
- (line 66) "A qué precio: ninguno que ella pueda ver." **Write:** Qué se resiente: nada que ella pueda ver.
- (line 68) "…y consultará a su médico en cuanto vea que paga un precio." English: "she will ask his doctor as soon as a cost appears". «Su médico» here reads as Sara's own doctor. **Write:** Sara volverá a responder dentro de un mes, y consultará al médico de Samuel en cuanto vea que algo se resiente.
- (line 74) **Write:** 1. Escribe las tres preguntas: con qué frecuencia, desde hace cuánto, qué se resiente.
- (line 77) "En «a qué precio», subraya cada precio que tu hijo paga en el sueño…". **Write:** 4. En «qué se resiente», subraya todo lo que afecte al sueño, el colegio, las amistades o el ánimo.
- (line 79) "Un solo precio subrayado basta: … o en cuanto aparezca un precio." **Write:** Basta con una sola cosa subrayada: consulta al médico esta semana, sin esperar a una segunda señal ni a que pase otro mes. Si no subrayaste nada, guarda el papel y vuelve a responder dentro de un mes, o en cuanto algo se resienta. Si aun así te preocupa, consulta ya.
- (line 83) **Write:** **If:** subrayé algo en «qué se resiente»
- (line 94) "…sin señales de pérdida de control ni de precio." **Write:** Uso intenso, sin señales de pérdida de control ni de que algo se resienta. Vuelve a mirar dentro de un mes.
- (line 103) "…sobre la pérdida de control y un precio real." **Write:** La descripción de la OMS se basa en la pérdida de control y en que algo se resienta de verdad.
- (line 105) **Write:** 3. En tu papel subrayaste una respuesta, en «qué se resiente»: despierto hasta la 1:00 en cuatro noches con colegio al día siguiente. ¿Qué haces primero?
- (line 110) "El sueño perdido es un precio, y un solo precio basta." **Write:** Perder horas de sueño significa que el sueño se resiente, y con una sola cosa basta.
- (line 114) **Write:** Las horas, por sí solas, no distinguen una gran afición de un problema: mira si tu hijo puede parar, y consulta a un médico en cuanto veas que algo se resiente.
- (line 118) the rule. **Write:** Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico.

Minor:
- (line 14) «otros niños de 13 años»: a 13-year-old is a «chico». **Write:** comparado con el de otros chicos de 13 años de su clase.
- (line 22) «mantiene una mano sobre el móvil por debajo de ella» is clumsy. **Write:** Samuel, que tiene 13 años, tiene una mano en el móvil, debajo de la mesa. And «Ese niño es adicto» is closer to the grandmother's "That boy is addicted" than «tiene una adicción».
- (line 56) «perder relaciones importantes o estudios» is not idiomatic. **Write:** y perder relaciones importantes o clases.

## p1-m1-l4

- (line 106) "No termines primero los cinco días si…". English: "Do not finish the five days first if…". The Spanish can read "do not finish the five days". The point is "do not wait". **Write:** No esperes a terminar los cinco días si tus notas muestran que el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, o que se pone agresivo cuando hay que apagar una pantalla. Con una sola cosa basta para consultar al médico de tu hijo.
- (line 98) "El sueño perdido es un precio, y la tercera lección dio la regla: un precio basta para consultar." **Write:** Perder horas de sueño significa que el sueño se resiente, y la tercera lección dio la regla: con una sola cosa basta para consultar.
- (line 24) "La tercera preguntó por el control, el tiempo y el precio." **Write:** La tercera preguntó por el control, el tiempo y lo que se resiente.
- (line 30) "Que las notas te ayudan a ver un patrón es nuestra opinión." A thematised «que» clause needs the subjunctive. **Write:** Que las notas te ayuden a ver un patrón es nuestra opinión.

## p1-m2-l1

- (line 90) right answer "Un solo precio en el sueño, el colegio, las amistades o el ánimo." English: "One cost to sleep, school, friends or mood." **Write:** - [x] Que una sola cosa se resienta: el sueño, los estudios, las amistades o el ánimo.
- (line 94) "Un solo precio basta…". **Write:** Con una sola cosa basta, sin segunda señal y sin tiempo de espera.
- (line 102) "…un precio en el sueño basta para consultar." English: "a cost to sleep is enough to ask". **Write:** Haz lo mismo si tu hijo duerme mal: que el sueño se resienta basta para consultar.

Minor:
- (line 31) «adultos que cuidan del niño» narrows "caring adults" to carers (a grandparent abroad is meant too). **Write:** salvo las videollamadas con adultos cercanos y afectuosos.
- (line 36) the gloss «el colegio de pediatras del Reino Unido» is right, but this course uses «colegio» for school. **Write:** Royal College of Paediatrics and Child Health, el colegio profesional de pediatras del Reino Unido.
- (line 48) «nombraba la principal relación probable» is a calque. **Write:** La guía de 2019 del Royal College señalaba la principal relación probable con peores resultados.

## p1-m2-l2

- (line 16) "A tu hijo, porque sus horas son más." English: "because his hours are higher". Not Spanish. **Write:** - [ ] A tu hijo, porque pasa más horas en ellas.
- (line 69) "…cuándo se apaga la luz, y cuánto cuesta la mañana." English: "how hard the morning is". Reads "how much the morning costs". **Write:** cuándo se apaga la luz, y cuánto le cuesta levantarse por la mañana.
- (line 63) "El sueño perdido es un precio, y [un precio basta para consultar a su médico](…)." **Write:** Perder horas de sueño significa que el sueño se resiente, y [con eso basta para consultar a su médico](/courses/see-screens-in-your-family/lessons/p1-m1-l3).
- (line 113) the rule. **Write:** Si el sueño, los estudios, las amistades o el ánimo de tu hijo adolescente se resienten, eso basta para consultar a su médico.

Minor:
- (line 42) «Una cautela es nuestra.» **Write:** Añadimos una cautela nuestra.
- (line 52) «nombra beneficios». **Write:** El mismo comunicado de prensa menciona beneficios.
- (line 63) «Pide una cita con su médico» may read as Sara's doctor. **Write:** Pide una cita con el médico de Samuel, le dice por qué y lleva sus notas.

## p1-m2-l3

- (lines 48, 50, 60, 107) «Una sola sentada», «La sentada…», «Después de la sentada», «sirve la sentada». «En una sola sentada» is a good idiom (keep it in the goal, line 5, and in `course.yml`), but «la sentada» alone means a sit-in protest in Spain. **Write:** (48) ### Una sola vez, sentados juntos (50) Esta forma de hacerlo y las edades que siguen son nuestra manera de usar las cinco preguntas, no la de la Academia. (60) ### Después de la conversación (107) Para ver esa diferencia sirve esta conversación.
- (line 100) "No poder dormirse sin una pantalla es un precio en el sueño…". **Write:** No poder dormirse sin una pantalla significa que el sueño se resiente, y consultar a un médico no tiene que esperar: lee «Busca ayuda» más abajo.
- (line 115) "Una respuesta de tu hoja puede mostrar que tu hijo paga un precio en el sueño…". **Write:** Una respuesta de tu hoja puede mostrar que el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten.

Minor:
- (line 43) «Nada que le hiciera falta» means "nothing she needed"; English "Nothing she missed". **Write:** Nada que echara en falta.
- (line 54) «Antes leía antes de cenar.» **Write:** Yo leía un rato antes de cenar.

## p1-m3-l1

- (line 56) "Si te preocupan el habla, el juego o la conducta de tu hijo, consulta pronto a su médico. No esperes a cambiar antes tu uso del móvil." English: "Do not wait to change your phone use first." «No esperes a cambiar» commonly means "do not put off changing", so the sentence reads as "change your phone use now" and loses "go to the doctor without waiting". **Write:** Si te preocupan el habla, el juego o la conducta de tu hijo, consulta pronto a su médico, sin esperar a haber cambiado tu uso del móvil.
- (lines 60, 98) «tu hijo quería tus ojos, y los tenía el móvil». English: "your child wanted your eyes". «Querer tus ojos» is not said. **Write:** (60) Busca un tipo de momento: tu hijo quería tu mirada, y la tenía el móvil. (98) Anota los momentos en que tu hijo quería tu mirada y la tenía el móvil.

Minor:
- (lines 4, 74) «apartó tus ojos de tu hijo». **Write:** apartó tu mirada de tu hijo.
- (line 62) «una mirada hacia tu cara con la que no te encontraste». **Write:** puede ser una mirada a tu cara que no encontró la tuya.
- (line 64) «Deja la nota en lo que pasó». **Write:** Limita la nota a lo que pasó, sin ningún veredicto sobre ti.
- (line 76) «Para en tres.» **Write:** Con tres basta.
- (line 78) «noto que tomé el móvil mientras mi hijo me habla» mixes tenses. **Write:** **If:** me doy cuenta de que tengo el móvil en la mano mientras mi hijo me habla o me enseña algo

## p1-m3-l2

Minor:
- (lines 73, 118) «Cuando pases del final que nombraste, nombra uno nuevo». «Pasar de» also means "not to care about". **Write:** Si te pasas del final que dijiste, di uno nuevo. / Cuando te pasas del final que dijiste, dilo y di un final nuevo que tu hijo pueda comprobar.
- (line 77) «Tomar el móvil no necesita un buen motivo». **Write:** Para tomar el móvil no hace falta un buen motivo, solo una frase que tu hijo pueda comprobar con lo que ve.
- (line 95) «Lo reparo más tarde… Estaba respondiendo al trabajo». **Write:** Lo arreglo más tarde, en un momento tranquilo: «Esta mañana tenías razón. Te respondí con brusquedad. Estaba respondiendo un mensaje del trabajo, y me quedé más tiempo del que dije».
- (line 111) «el silencio deja la parada sin ver». **Write:** y con el silencio, tu hijo no ve la parada.

## p1-m3-l3

Minor:
- (line 32) "No dejas a un niño pequeño en el agua por ninguna llamada." English: "You do not leave a small child in the water for any call." Correct, but the imperative is the natural form of a safety rule in Spanish. **Write:** No dejes nunca a un niño pequeño en el agua por una llamada.

## p1-m4-l1

- (line 121) "No esperes a cambiar antes lo de la televisión." English: "Do not wait to change the television first." Same misreading as m3-l1: it reads "change the TV now". **Write:** Si te preocupa el habla de tu hijo, consulta pronto a su médico, sin esperar a haber cambiado lo de la televisión.
- (lines 35, 79) «para cada otra casa» is an anglicism ("each other home"). **Write:** (35) Usa las últimas filas para cada una de las otras casas donde tu hijo pasa tiempo. (79) Sigue los seis pasos de arriba para tu propia casa, y para cada una de las otras casas.
- (line 61) "Que el mapa ayuda es nuestra opinión." **Write:** Que el mapa ayude es nuestra opinión.

## p1-m4-l2

- (line 121) "No termines primero los siete días si la página muestra que tu hijo paga un precio en el sueño… Un precio basta…". **Write:** No esperes a terminar los siete días si la página muestra que el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten. Con una sola cosa basta para consultar al médico de tu hijo.

Minor:
- (line 4) «durante dos minutos cada noche durante siete días». **Write:** Dedica dos minutos cada noche, durante siete días, a marcar el mapa de tu hogar, y después rodea dos momentos con un círculo.

## p1-m4-l3

- (line 30) "…con qué frecuencia, desde hace cuánto, a qué precio." **Write:** Respondiste a tres preguntas: con qué frecuencia, desde hace cuánto, qué se resiente.
- (line 101) right answer "«Juega mucho. Me fijo en si puede parar y en el precio que paga»." English: "I watch whether she can stop and what it costs her." **Write:** - [x] «Juega mucho. Me fijo en si puede parar y en si algo se resiente».
- (line 134) the rule. **Write:** Mirar de cerca puede dejarte con más preocupación que antes. Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico, y también basta un hijo que a menudo no puede parar. No hace falta que esperes.

## Translator's questions

1. **"A cost to sleep, school, friends or mood is enough…" as «Si tu hijo paga un precio en el sueño, el colegio, las amistades o el ánimo, eso basta…», and "What cost?" as «¿A qué precio?».** Avoiding coste/costo is right, but «precio» does not work. «Pagar un precio en el colegio» is foreign, «en el sueño» also reads "in the dream", «¿A qué precio?» is the idiom "at what price, is it worth it", and the noun cannot be counted («un solo precio subrayado», «aún sin precio»). Use the verb «resentirse», which is neutral in Spain and Latin America, keeps the low threshold (it is not «daño», which the course keeps for the WHO's "serious damage") and has no regional form. Write «los estudios» for "school" in this rule, so that «el colegio… se resiente» cannot read as the school itself. Fixed rule for this and every later es course: **«Si el sueño, los estudios, las amistades o el ánimo de tu hijo se resienten, eso basta para consultar a su médico.»** Question 3: **«¿Qué se resiente?»**. Countable uses: «algo se resiente», «con una sola cosa basta».
2. **The 5 Cs glossed as «cinco palabras que en inglés empiezan por C»; "Crowding out" as «Lo que desplaza».** Both accepted. The gloss explains the name without stray English, and «Lo que desplaza» / «lo que la pantalla desplaza» is clear and consistent with `course.yml`.
3. **"sitting" as «sentada».** Accepted in the idiom «en una sola sentada» (goal of m2-l3, challenge title in `course.yml`). Rejected as a noun on its own («la sentada», «después de la sentada»): in Spain that is a sit-in protest. Fixes under p1-m2-l3.
4. **"keen play" as «gran afición».** Accepted. Natural and neutral, and used consistently in m1-l3, m2-l1 and the figure.
5. **The Royal College's English name kept with a gloss.** Accepted: the body has no Spanish name, and the gloss says what it is. Write «colegio profesional de pediatras», because this course uses «colegio» for school (m2-l1, Minor).
6. **"The author adds" as «Quien firma la revisión».** Accepted. It is natural, leaves the author's gender open, and keeps the claim and its owner.
7. **Gender-neutral badge titles (Mirada atenta, Lectura atenta, Presente, Mapa trazado).** Accepted. All four read naturally as badges and need no agreement with the reader («presente» does not change with gender). «Mapa trazado» names the result, not the person, which suits the badge description «Dibujaste las pantallas de tu hogar en una página».
8. **"feed" as «desplazamiento sin fin» / «lista sin fin».** Accepted. «Desplazamiento sin fin» names the feature and «lista sin fin de vídeos cortos» the thing on screen. The English also varies (feed, page, last video). No change needed.
9. **«colegio» for school across countries.** Accepted. «Escuela» is more common in parts of Latin America, but «colegio» is understood everywhere and is the site's own term («Después del colegio o del trabajo» on the screen map), so the course must match it. In the doctor rule, use «los estudios» (question 1).
