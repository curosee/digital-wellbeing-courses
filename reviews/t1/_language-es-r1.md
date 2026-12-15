# t1: language check es, round 1

Line numbers are those of `translations/es/t1/lessons/<id>.md`.

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings. The 5 notes are about English source cards, and none is about `es`.

Checked with a tool in all 15 lessons: the danger sentence and the teacher's sentence about a pupil match `docs/help-wording.md` byte for byte. So do the sentence for an adult about another adult (`t1-m2-l1`) and the adult's own sentence (`t1-m4-l2`, `t1-m4-l3`, `t1-m4-l4`). Each stands in the same lessons as in the English. Footnote marks match the English in every lesson, in the same order. Numbers, years, ages and countries match. `## Get help` stands first in `t1-m4-l1` and is complete. Every safety instruction is still an instruction, in the English order: no promise of secrecy, no look at a phone, never ask for a picture, no copy, no deletion, tell the lead «enseguida» or the same day, no investigating alone. None is softened or reversed. «una vez que» does not occur.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| t1-m1-l1 | fail | The closing question loses "one thing", and "end on a next step" is a calque in the title and the takeaway |
| t1-m1-l2 | pass | Closing question (see t1-m1-l1) |
| t1-m1-l3 | pass | Minor only |
| t1-m2-l1 | fail | «Aquí es [una tabla…]» is ungrammatical |
| t1-m2-l2 | fail | «le darán su mensaje» reads as "they will give you her message" |
| t1-m2-l3 | pass | «el trimestre pasado» (ruling below) |
| t1-m2-l4 | fail | «de [el primer módulo]» |
| t1-m3-l1 | fail | «te convierte en investigador» gives the reader a gender |
| t1-m3-l2 | fail | Adds a gender to pupils whom the English leaves without one |
| t1-m3-l3 | fail | The coordinator becomes a woman, and «más de la semana» changes the meaning |
| t1-m3-l4 | pass | Minor only |
| t1-m4-l1 | pass | Pupil to teacher in `tú` (ruling below) |
| t1-m4-l2 | pass | Minor only |
| t1-m4-l3 | pass | «ir a por» is Spain only |
| t1-m4-l4 | pass | Closing question (see t1-m1-l1) |

## Rulings on the translator's unsure points

- **Closing question.** «¿Qué cosa le gustaría probar…?» is grammatically singular, but it does not say "just one". In much of Latin America «qué cosa» is only an emphatic "what". The limit to one step is the point of the question, so it must be said. **Write everywhere:** «¿Qué le gustaría probar esta semana, una sola cosa, y qué día le pregunto cómo salió?» (t1-m1-l1 lines 66, 88, 94, 109; t1-m1-l2 line 80; t1-m2-l1 line 33; t1-m4-l4 lines 27, 78, with the shorter forms cut at the same place).
- **The head.** In t1-m2-l2 the English gives the head a gender ("I can tell her today"), so «la directora» is right there. Everywhere else the translation already writes «la dirección», which gives no gender. Keep both.
- **«Alumna».** t1-m4-l1: right. The English says "She is up all night… writing to her". t1-m3-l2: the pupil of the guess is a girl ("does not sound like her"). But the pupil in Adam's scene and last term's pupil have no gender in the English ("its writer", "the pupil"). See t1-m3-l2.
- **«el trimestre pasado».** Not every system has three terms: Chile has semesters, Colombia has «periodos», Argentina has bimesters or four-month terms. **Write:** «Hace unos meses» for "last term", and «en los próximos meses» for "this term". In the same way, «el curso pasado» and «principios de curso» read as "the class" or "the grade" in Chile: use «el año pasado» and «el inicio del año escolar».
- **usted / tú.** Teacher and parent in «usted»: right in every country, and consistent inside every scene (Dani, Nora, Samuel, the quiz lines). Pupil to teacher in `tú` (t1-m4-l1 lines 53 and 99) is normal in Spain. In Mexico, Colombia, Central America and Peru it sounds disrespectful, and «usted» from a 12-year-old is acceptable in Spain too. **Write:** line 53 «¿Le puedo contar una cosa? Prométame que no se lo va a decir a nadie.» Line 99: «Se lo cuento, pero solo si me promete no decírselo a nadie.» Maya keeps `tú` to the pupil.
- **Hoja de observación (t1-m4-l3).** «Día y hora | Qué pasó | Qué hice o dije | Qué noté» matches `messages/es.json` (`noticeSheet.columns`) and `translations/es/p1/lessons/p1-m1-l4.md`. «Mantener, ajustar o dejar» matches the site's `choices`. Keep.
- **«IA declarada» (t1-m3-l2).** It is understood, because line 63 defines it («el alumno escribe qué herramienta usó y para qué») and line 72 adds «con una nota de lo que se usó». Keep.
- **«Me molesta mucho…» (t1-m4-l2).** It has the same strength as "I am very unhappy about", and it is free of gender («Estoy muy disgustado» would not be). Keep.
- **Safeguarding lead.** «la persona responsable de la protección de menores (en tu centro educativo)» is used everywhere, the same as the fixed sentence. The short form «en tu centro» in t1-m4-l1 (lines 3, 5, 122) is acceptable. For uniformity it may also take «educativo».

## course.yml
- Minor: (line 4) «La normativa de tu centro y su protocolo de protección de menores van primero.» **Write:** «La normativa de tu centro y su protocolo de protección de menores tienen prioridad.»

## t1-m1-l1
- (line 66 and the others listed above) The closing question. See the rulings.
- (line 3) «…así que cierra cada charla con una familia en un paso». English: "so end each parent talk on a next step". «cerrar en un paso» is a calque, and it drops "next". **Write:** «Una clase cambia poco los hábitos de pantalla, así que termina cada charla con una familia en un siguiente paso»
- (line 123) «Cierra cada conversación con una familia en un paso que haya elegido la madre o el padre y en un día en que le preguntarás cómo salió.» English: "End each talk with a parent on one step the parent chose and a day when you will ask how it went." **Write:** «Cierra cada conversación con una familia acordando un paso que elija la madre o el padre y el día en que le preguntarás cómo salió.»
- Minor: (line 53) «se decide en casa, por los adultos» is a passive with «se» plus an agent. **Write:** «La noche de un niño la deciden en casa los adultos que viven allí.» (line 4) «que las cierra» → «que las cierre». (line 33, alt) «pedir ayuda en casa» → «pedir ayuda a su madre o a su padre», as in the item.

## t1-m1-l2
- Closing question (line 80). **Write:** «¿Qué le gustaría probar esta semana, una sola cosa?»
- Minor: (line 22) «Desde principios de curso» → «Desde el inicio del año escolar». (line 26) «fundas con cierre» loses "locked". **Write:** «fundas bloqueadas». (line 34) «algo que los autores llaman indicativo» → «algo que los autores presentan solo como un indicio».

## t1-m1-l3
- Minor: (lines 59, 67) «rodea una marca cuando la conversación terminó» should be «rodea una marca si la conversación terminó con un siguiente paso acordado». (line 31) «la fila que rodearías por Inés» → «la fila que rodearías si fueras Inés». (line 35) «La fila D tiene más marcas» → «La fila D es la que tiene más marcas». (line 80) English: "By day 3". **Write:** «Al llegar el día 3».

## t1-m2-l1
- (line 53) «Aquí es [una tabla de rutina para dormir en blanco](/print/bedtime-chart-blank), que sirve…». English: "Here it is a blank bedtime chart". «Aquí es» is ungrammatical. **Write:** «En este caso, es [una tabla de rutina para dormir en blanco](/print/bedtime-chart-blank), que sirve para edades de 5 a 10 años.»
- Closing question (line 33).

## t1-m2-l2
- (line 31) «Cuando necesite hablar con ella durante el día, llame a secretaría, y le darán su mensaje.» English: "they bring her your message". With «usted», «le darán su mensaje» reads as "they will give you her message". **Write:** «Cuando necesite hablar con ella durante el día, llame a secretaría, y allí le harán llegar a ella su mensaje.»
- Minor: (line 66; also t1-m3-l1 line 51, t1-m4-l1 lines 26 and 64) «guía de obligado cumplimiento» makes "statutory guidance" binding, which is stronger than the English. **Write:** «una guía oficial con base legal» (in t1-m4-l1: «La guía oficial de Inglaterra, que tiene base legal, pide al personal…»). (line 60) «donde otros alumnos pueden oírla» → «donde otros alumnos puedan oírlo».

## t1-m2-l3
- Minor: (line 22) «El trimestre pasado, Inés metió…» → «Hace unos meses, Inés metió…» (ruling above).

## t1-m2-l4
- (line 52) «Sigue marcando la fila B de tu recuento de [el primer módulo](…)». «de el» is wrong. **Write:** «Sigue marcando la fila B del recuento que empezaste en [el primer módulo](/courses/what-a-teacher-can-do-about-screens/lessons/t1-m1-l3): …»
- Minor: (line 24) «que los cuatro del trimestre pasado» → «que los cuatro de hace unos meses». (line 43) «y repite la semana otra vez» → «y repite la semana». (line 54) «un docente que cuenta» → «un docente que cuente».

## t1-m3-l1
- (line 100) «Leer los mensajes, o pedir a alumnos que te los enseñen, te convierte en investigador.» English: "makes you an investigator". The reader becomes a man. **Write:** «Leer los mensajes, o pedir a alumnos que te los enseñen, es investigar.»
- Minor: «las mismas pocas palabras» (lines 4, 16, 40, 104) reads as translated. **Write:** «unas pocas palabras, siempre las mismas». «guía de obligado cumplimiento» (line 51): see t1-m2-l2.

## t1-m3-l2
- (line 22) «La alumna lo negó». English: "The pupil denied it", with no gender. **Write:** «Quien la había escrito lo negó, y a la mañana siguiente le esperaba el correo de una madre o un padre.»
- (lines 27 to 35, line 38) The English scene leaves the pupil without a gender ("its writer", "the pupil"). The translation makes the pupil a girl through the label «Alumna» and «La escribí yo sola». **Write:** label «Estudiante»; line 31 «O sea, que hice trampa, ¿no? La escribí yo.»; line 38 «Quien la escribió no admite nada, y Adán no lo necesita.» The guess (lines 12 to 18) keeps «alumna», as in the English.
- Minor: (line 22) «El trimestre pasado» → «Hace unos meses». (line 38) «Hace que una parte se escriba en clase, por todo el mundo» → «Hace que todo el mundo escriba una parte en clase».

## t1-m3-l3
- (line 30) «Su coordinadora presenta la encuesta…». English: "Its coordinator", with no gender. The author, Eneko Jorajuria (`evidence/sources/jorajuria-2026.yml`), is a man. **Write:** «Su coordinador presenta la encuesta de la propia asociación en la revista de la agencia francesa de salud pública.» The added name «Santé publique France» is correct but is not in the English; it may go.
- (line 34) «Nadie ha probado si eso hace que dure más de la semana.» English: "whether that makes more of the week last". The Spanish reads as "lasts longer than a week". **Write:** «Nadie ha probado si eso hace que perdure más de lo que cambió esa semana.»
- Minor: (line 106) «aunque sea de buenas noches» reads as the greeting "goodnight". **Write:** «y una ronda, aunque solo se cuenten noches que salieron bien, expone sus hogares delante de los demás.» (line 22) «El curso pasado» → «El año pasado». (line 69) «este trimestre» → «en los próximos meses».

## t1-m3-l4
- Minor: (line 55) «a un alumno al que avergonzaste». English: "a pupil who was shamed". **Write:** «a un alumno que quedó en evidencia delante de la clase». (line 37) «la decía en serio» → «iba en serio». (line 86) «El día 3» → «Al llegar el día 3».

## t1-m4-l1
- Minor: pupil to teacher in `tú` (lines 53, 99). See the rulings for the sentences in «usted». «guía de obligado cumplimiento» (lines 26, 64): see t1-m2-l2.

## t1-m4-l2
- Minor: (line 18) «Tres entregas al día fueron unidas a menos estrés» → «Tres entregas al día se asociaron con menos estrés». (line 4) «llegan toda la noche» → «llegan durante toda la tarde y la noche». (line 28) «con que cueste más desconectar» → «con que costara más desconectar».

## t1-m4-l3
- Minor: (line 44) «vayas a por el móvil» is Spain only. **Write:** «y puede que tomes el móvil tantas veces como antes». (line 74) «vuelvo a empezar al día siguiente» can read as starting the week again, against line 36 and question 2. **Write:** «Entonces escribo «abierta» en la fila, y sigo al día siguiente.» (line 32) «elige por Inés» → «elige como si fueras Inés».

## t1-m4-l4
- Closing question (lines 27, 78).
- Minor: (line 18) «¿Qué pregunta cierra una conversación con una familia en un siguiente paso acordado?» → «¿Qué pregunta termina una conversación con una familia con un siguiente paso acordado?» (line 92) «reunión de profesores» → «reunión de docentes».
