# t1: es fixes after language check, round 1

Applied from `_language-es-r1.md`, including the rulings on the translator's questions. Kept as ruled: «la directora» only in t1-m2-l2 (the English says "her"), «la dirección» everywhere else; «Alumna» in t1-m4-l1 and in the guess of t1-m3-l2; «IA declarada»; «Me molesta mucho»; the columns and choices of the notice sheet in t1-m4-l3; teacher and parent in «usted»; every name and every person. The fixed sentences under `## Get help` were not touched, and the help block that opens t1-m4-l1 stays in its place, complete.

Recurring wordings, the same in every place: the closing question «¿Qué le gustaría probar esta semana, una sola cosa, y qué día le pregunto cómo salió?» (short forms cut at the same place: «…, una sola cosa?» and «…, una sola cosa, y qué día le pregunto?»); "last term" «Hace unos meses», "this term" «en los próximos meses», "last year" «El año pasado», "start of the school year" «el inicio del año escolar»; "statutory guidance" «una guía oficial con base legal» / «La guía oficial de Inglaterra, que tiene base legal, pide…»; "the same few words" «unas pocas palabras, siempre las mismas»; "By day 3" «Al llegar el día 3». No «Qué cosa», «trimestre», «curso pasado», «obligado cumplimiento» or «ir a por» remains.

`node scripts/check.mjs --course t1 --translations`: 0 errors, 0 warnings (5 notes on English source cards).

## Applied

- course.yml: «tienen prioridad» (Minor).
- t1-m1-l1: title «termina cada charla con una familia en un siguiente paso»; summary «que las cierre»; figure alt «pedir ayuda a su madre o a su padre»; «La noche de un niño la deciden en casa los adultos que viven allí»; closing question at lines 66, 88, 94 and short form at 109; takeaway «acordando un paso que elija la madre o el padre y el día en que…».
- t1-m1-l2: closing question (short form, line 80); «Desde el inicio del año escolar»; «fundas bloqueadas»; «presentan solo como un indicio».
- t1-m1-l3: «rodea una marca si la conversación terminó…» (lines 59, 67); «si fueras Inés»; «La fila D es la que tiene más marcas»; «Al llegar el día 3».
- t1-m2-l1: «En este caso, es [una tabla…]»; closing question (line 33).
- t1-m2-l2: «allí le harán llegar a ella su mensaje»; «donde otros alumnos puedan oírlo»; «una guía oficial con base legal».
- t1-m2-l3: «Hace unos meses, Inés metió…».
- t1-m2-l4: «del recuento que empezaste en [el primer módulo]»; «de hace unos meses»; «y repite la semana»; «un docente que cuente». Also, as the same redundancy as line 43, check answer line 84 «repitiendo después la semana otra vez» → «repitiendo después la semana».
- t1-m3-l1: «es investigar» (line 100); «unas pocas palabras, siempre las mismas» at lines 4, 16, 40, 104 and also line 18 (same wording, "The same few words take five seconds"); «La guía oficial de Inglaterra, que tiene base legal, pide a todo el personal…» (line 51, the form the checker gives for t1-m4-l1, since the sentence has the same shape).
- t1-m3-l2: «Hace unos meses…»; «Quien la había escrito lo negó…»; dialogue label «Estudiante» on all five pupil lines; «La escribí yo.»; «Quien la escribió no admite nada…»; «Hace que todo el mundo escriba una parte en clase». No gendered word for Adam's pupil remains.
- t1-m3-l3: «Su coordinador presenta la encuesta… de salud pública.» (male, as the source card's author Eneko Jorajuria; the added name «Santé publique France» removed); «Nadie ha probado si eso hace que perdure más de lo que cambió esa semana»; «aunque solo se cuenten noches que salieron bien»; «El año pasado»; «en los próximos meses».
- t1-m3-l4: «a un alumno que quedó en evidencia delante de la clase»; «Al llegar el día 3». «la decía en serio» → «iba en serio», written «Su norma era clara e iba en serio» («y» becomes «e» before «i»).
- t1-m4-l1: pupil to teacher in «usted» through the scene: line 53 «¿Le puedo contar una cosa? Prométame que no se lo va a decir a nadie.», check question 1 «Se lo cuento, pero solo si me promete no decírselo a nadie.» (the pupil's other lines carry no form of address); Maya keeps `tú`. «La guía oficial de Inglaterra, que tiene base legal, pide al personal…» (lines 26, 64).
- t1-m4-l2: «durante toda la tarde y la noche»; «se asociaron con menos estrés»; «con que costara más desconectar».
- t1-m4-l3: «puede que tomes el móvil»; «y sigo al día siguiente»; «elige como si fueras Inés».
- t1-m4-l4: closing question (line 27) and short form (line 78); «¿Qué pregunta termina una conversación con una familia con un siguiente paso acordado?»; «reunión de docentes».

## Not applied

- Safeguarding lead short form «en tu centro» in t1-m4-l1 (lines 3, 5, 122): the checker rules it acceptable and leaves «educativo» optional; not marked Write or Minor, so left as it is.
