# y2: es fixes after language check, round 1

Applied from `_language-es-r1.md`, facts first, then the corrections marked **Write:**, then the Minor points. Kept as ruled: «intensa», «círculo» (the mark for "the setting held" in y2-m1-l3), «punto de parada», «chatbot», «mantener, ajustar o dejar», «lista sin fin» (in narration, titles, plan lines and check questions; not in Lucía's speech), «Resumen programado», «No molestar». No name and no person changed. The fixed sentences under `## Get help` were not touched, and the help block that opens y2-m4-l1 stays first and complete.

`node scripts/check.mjs --course y2 --translations`: no error and no warning for `es` (the remaining errors are in `translations/fa/y2/`, which another translator is still working on; the 12 notes are on English source cards).

## Applied, by file

- course.yml: goal «Poner a prueba un ajuste durante siete días, y decidir si lo mantienes, lo ajustas o lo dejas»; m3 challenge «silencia o quita tres cosas de tu lista sin fin».
- y2-m1-l1: iPhone path «en Ajustes (Configuración en algunos países) y después Notificaciones» (the wording of the finished Spanish s2, in place of the checker's «o Configuración, según el país»); «y dijo sentir más ansiedad»; caption «Los avisos que llegan durante el trabajo de historia se entregan juntos a las 19:00»; night label, see below; «busca en el registro, donde tu móvil anota su uso, el número…» (see below).
- y2-m1-l2: «Mándasela al amigo o a los dos amigos que se van a dar cuenta primero»; «también dijeron tener más conflictos» (see below).
- y2-m1-l3: batching trial «…pero los investigadores no hicieron la corrección que hace falta cuando se hacen muchas pruebas. Al comparar los cuatro grupos, por muy poco no llegó a aparecer.»; «el rendimiento académico a corto plazo»; «dijeron sentir menos estrés» (see below).
- y2-m2-l1 (Minor): «y subraya la noche más tardía»; figure label «Una llamada de su madre seguiría sonando».
- y2-m2-l2: «un examen de fin de bachillerato o de acceso a la universidad»; «fui a buscar el móvil» (plan line and check question 3); «Cada tarea que preparas antes te ahorra tomar el móvil una vez en el siguiente bloque»; Minor «…de un móvil presente y sin usar en tareas mentales»; «También dijeron sentir más estrés y más frustración, y hacer más esfuerzo» (see below).
- y2-m2-l3: «y otro sin ese rato»; Lucía's question «¿Por qué la aplicación me sigue mostrando el mismo tipo de vídeo?»; Minor «tardaban unos 12 minutos menos en dormirse».
- y2-m3-l1: «No recomendarme este canal»; «Solo tenemos páginas de ayuda con fecha de tres aplicaciones»; «Tampoco pudimos consultar ningún estudio independiente que lo pusiera a prueba» and, in check 2, «No pudimos consultar ningún estudio independiente».
- y2-m3-l2 (Minor): «y tenían más certeza de haber tenido razón»; «Common Sense Media, una organización estadounidense que defiende los intereses de niños y familias».
- y2-m3-l3: «recuento(s)» for "count(s)" in every place (lines 44, 56, 85, 92, 103, check answers included); in check 2 «decidir con ellos» to agree with «recuentos»; line 22 «Así que la cuenta» → «Así que hace un recuento» (same "account" misreading the checker named).
- y2-m4-l1 (Minor): «Elige el momento: ni a la hora de la regla ni en mitad de una discusión»; «decían tener un mayor bienestar» (see below).
- y2-m4-l2 (Minor): «dejar el mando (o el control) en el escritorio»; «Si por los juegos o las series tu sueño, tus estudios, tus amistades o tu ánimo se resienten, vale la regla de ayuda…» (a lesson sentence, not one of the fixed help sentences).
- y2-m4-l3: «Fui a buscar el móvil: dos veces», matching the y2-m2-l2 plan line.

## Applied beyond the checker's lines (same error, named)

- "reported" + a feeling: the checker ruled «contar ansiedad» not Spanish in y2-m1-l1. The same construction was also in y2-m1-l2 («contaron más conflictos»), y2-m1-l3 («contaron menos estrés»), y2-m2-l2 («contaron más estrés…») and y2-m4-l1 («contaban un mayor bienestar»); each now uses «dijeron/decían» + verb.
- "count" read as "account": y2-m1-l1 line 74 «la cuenta de uso de tu móvil» (English "your phone's record of use") → «donde tu móvil anota su uso»; y2-m3-l3 line 22, above.

## Not applied as written

- y2-m1-l1, night figure label: the checker's «Los avisos esperan hasta las 7:30. Suenan la alarma y las llamadas de casa.» has 75 characters; a figure label allows 60. Written: «Los avisos esperan. Suenan la alarma y las llamadas de casa.» (60). "until 7.30" is dropped from this label; the 7:30 item of the same timeline says the saved alerts arrive then, and the alt text gives the three times.
