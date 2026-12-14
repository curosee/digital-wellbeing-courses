# y3: Spanish fixes after the language check, round 1

Applied from `reviews/y3/_language-es-r1.md`. Safety corrections came first. None of the changed sentences is a fixed sentence of `docs/help-wording.md`. A script compared every fixed sentence before and after the edits: each one is unchanged, and it is still in the same lessons, at the same place. The five lessons that open with `## Get help` (m1-l1, m1-l2, m1-l3, m2-l2, m3-l2) still open with the complete block. No name and no person changed (rulings kept: Bruno, «tropiezo», Take It Down in English). `node scripts/check.mjs --course y3 --translations` reports no line for `es`.

## Applied

- course.yml: goal 6 «…cuando tu amigo o tu amiga está en peligro». Module 2 title «Cuando te dejan fuera o se meten contigo». Module 4 challenge «…para entre cinco y siete días…».
- y3-m1-l1: «un adulto de confianza o la policía». «anotarlo con palabras es seguro». I read the screenshot rule (Get help, figure note, «Guarda los mensajes», check 2) against the English once more. Every part is present, and none is stronger or weaker than the English.
- y3-m1-l2: «no depende de ella». Counsellor in the list: «el orientador o la orientadora del colegio».
- y3-m1-l3: «Omar no eligió dejar. Eligió ajustar.» «y volvemos a hacer la prueba.»
- y3-m2-l1: «Hiciste que todos se sintieran incómodos.» «Tienes razón.» Counsellor in the list.
- y3-m2-l2 (safety): «no hagas ni una sola captura de pantalla de ese chat, y no reenvíes ni muestres nada». Caption: «UNICEF pone en primer lugar contarlo». Counsellor in the list. I also changed check 1's explanation, «La imagen nunca se captura», to «Nunca se hace una captura de la imagen, ni se reenvía ni se muestra». It is the same «captura» as a verb that the checker flagged in the figure note. I read the whole screenshot rule against the English again. Each part is present, and none is stronger or weaker.
- y3-m2-l3: summary «o se metieran contigo». Counsellor in the list.
- y3-m3-l1: «déjalo ahí y sigue siendo amable». Counsellor in the list. Try it 3, «Para ahí.» ("Stop there."), became «Detente ahí.». This is an imperative «para» that can be read as the preposition, as in m3-l3. No other imperative «para» is left in the course. «Cuando no para» in m2-l2 is an indicative ("when it does not stop"), so it stays.
- y3-m3-l2: scale label «Mala semana. Escuchas y luego preguntas» (39 characters, checked). «Por tu parte, la amistad sigue.» «Decir que sabes que está enfadado o enfadada…». «el servicio australiano de ayuda y escucha para jóvenes». The counsellor is changed in 4 places, among them the lesson's own sentence under `## Get help`, which is not a fixed sentence. Where the list ends with «un profesor o …», I wrote «un profesor, o el orientador o la orientadora del colegio»: the comma stops three «o» from running together. The «pensamientos suicidas» point needs no change, as the checker says.
- y3-m3-l3 (safety, `## Get help`, not a fixed sentence): «…que se hace daño, deja el ejercicio.» Counsellor in the list. «Dejarlo ahí, seguir siendo amable…». «quejarte de él es otra forma de dar un consejo.»
- y3-m4-l1: «la organización» became «cómo te organizas» in 4 places (table: «cómo me organizo»), as the checker wrote them.
- y3-m4-l2: «¿Qué propuesta tiene más probabilidades de que el grupo la pruebe?» Counsellor in the list.
- y3-m4-l3: Lucía's counsellor is «la persona de orientación del colegio». The counsellor is changed in 3 lists, two of them with the comma form above. «Un tropiezo te dice algo sobre cómo te organizas.»

## Not applied as written

- y3-m2-l2 figure note: «¿Ninguna imagen sexual en el chat? Entonces haz una captura de las palabras y la fecha.» is 87 characters, and a `steps` note may have at most 80. I wrote «¿Ninguna imagen sexual en el chat? Haz una captura de las palabras y la fecha.» (78 characters). This keeps the fix («haz una captura» in place of the bare «captura») and drops only «Entonces».
