# h1: language check es, round 1

`node scripts/check.mjs --course h1 --translations` reports nothing for `es`. Its 7 errors are `ar` (h1-m4-l2) and `fa` (6 lessons) help wording, and its 5 notes are about abstract-only cards in the English lessons.

Checked by hand in all 12 lessons and `course.yml`:

- **Get help.** `h1-m1-l2` opens with `## Get help` before `## Your guess`. The section is complete: four sentences of what to do now, then the danger sentence, then the row `h` sentence. In the other 11 lessons it stands after `## Takeaway`, as in English. The danger sentence and the row `h` sentence of `docs/help-wording.md` are there byte for byte in all 12 lessons. In `h1-m2-l1` and `h1-m2-l2` the `h` sentence is followed by the same link sentence as in English. The row `s` sentence is there byte for byte in `h1-m4-l1`, `h1-m4-l2` and `h1-m4-l3`, and in no other lesson, which matches the English.
- **Fear lines.** Each English wording always gets the same Spanish wording, and each is correct:
  - "If you are afraid of the person" is always «Si tienes miedo de la persona» (m1-l2 twice, m2-l3, m3-l1, m3-l2, m4-l3).
  - "If you are afraid of what the person would do on finding this page" (m1-l1) and "If you fear what the person would do on finding it" (m1-l3) are «Si tienes miedo de lo que haría la persona si encontrara esta hoja / si la encontrara». The English means the same in both, and so does the Spanish.
  - "afraid of how the person reacts" is «cómo reaccione» (m2-l3, m3-l3). "how the person will react" is «cómo reaccionará» (m4-l2).
  - "If your sentences hold fear of the person" is «Si tus frases recogen miedo a la persona» (m4-l1).
  - In every case the action that follows (do not write it, do not stay, leave the lesson out, do not start) is kept in full.
- **Structure and facts.** Footnote marks are the same in all 12 lessons. So are the links, the numbers, the `[x]` positions, the figures and the plan keys. There is no `## Sources`.
- **Stray text.** I found no text in another language: no Arabic or Persian letters, and no French. I found no placeholder or half-done replacement, and no English name left over. The only `___` are the blanks the English has too. There are no exclamation marks, no emojis and no dashes used as punctuation.
- **Site terms.** They match `messages/es.json`: «Busca ayuda», and «mantener, ajustar o dejar». «Abrir la conversación» is the name of the pocket aid, as in p1.
- **Names.** There is one name per person across the course: Lucía, Andrés, Martín, Dani, Sara, Diego, Inés, Marta, Leo, Nuria.
- **"The other person is an adult and decides."** Nothing softens it: m1-l1 l.55, m2-l2 l.70, m3-l1 l.36 and Q1, m3-l3 l.18. Control by a partner is always described as a reason to seek help for yourself, never as advice: m1-l2 l.12, 70, Q3; m3-l1 l.122; m4-l1 l.119; m4-l2 l.115.

The problem that recurs is "tracks you / tracking" rendered as «sigue dónde estás», «seguir dónde está» or «sigue adónde vas». It appears in the help-first block of m1-l2 and in the control sentences of m3-l1. «Sigue dónde estás» can be read as "goes on where you are". Use «controla dónde estás» and «controlar dónde está» everywhere.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| h1-m1-l1 | fail | Get help: «Perder horas de sueño significa que tu sueño también se resiente» is circular |
| h1-m1-l2 | fail | Get help (first): «sigue dónde estás» for "tracks you" is unclear in a safety sentence |
| h1-m1-l3 | pass | Minor only |
| h1-m2-l1 | fail | «predecían cada uno al otro» and «contaban … un uso problemático» read as foreign |
| h1-m2-l2 | fail | "studies suggest" became «según los estudios», which drops the hedge |
| h1-m2-l3 | pass | none |
| h1-m3-l1 | fail | «seguir dónde está» (three times) and «por opinión nuestra» |
| h1-m3-l2 | pass | Minor only |
| h1-m3-l3 | pass | Minor only |
| h1-m4-l1 | fail | «déjalo» for "leave him" can read as "drop it", and the safety sentence about fear depends on it |
| h1-m4-l2 | pass | Minor only |
| h1-m4-l3 | pass | Minor only |

## h1-m1-l1

- (line 125) "Perder horas de sueño significa que tu sueño también se resiente." English: "Lost sleep is a cost for you too." The sentence is circular: "losing sleep means that your sleep suffers". It also loses the point, which is that the cost is yours too. **Write:** Perder sueño también te afecta a ti.

Minor:
- (line 55) «Es una persona adulta, y ninguna lección de este curso te pide vigilar a una persona adulta.» "Persona adulta" comes twice in one sentence. **Write:** Es una persona adulta, y ninguna lección de este curso te pide vigilar a nadie.

## h1-m1-l2

- (line 12, Get help, first section) "Si tu pareja te revisa el móvil, sigue dónde estás o te aparta…". English: "If a partner checks your phone, tracks you or keeps you from friends or money". In this sense «seguir» takes a person as its object («te sigue»). «Sigue dónde estás» reads first as "goes on where you are". This sentence is the one a reader in danger reads first. **Write:** Si tu pareja te revisa el móvil, controla dónde estás o te aparta de tus amistades o de tu dinero, llama a una línea de ayuda para ti.
- (line 72) "Revisar el móvil de la persona que te preocupa, seguir dónde está o apartarla…". English: "tracking them". The problem is the same. **Write:** Revisar el móvil de la persona que te preocupa, controlar dónde está o apartarla de sus amistades o de su dinero es control, también cuando lo haces por cariño.

Minor:
- (line 44, caption) «que se queda sin cuidado». **Write:** Un niño, o un adulto que no puede valerse solo, que se queda sin cuidados también es ayuda hoy.

## h1-m1-l3

Minor:
- (line 45) «elige una reacción tuya que se repite y que te deja peor». The reaction is not chosen yet, so the verbs take the subjunctive. **Write:** Después de la cuarta noche, elige una reacción tuya que se repita y que te deje peor.
- (line 41) «Ponerse una etiqueta a sí misma ayuda tan poco como ponérsela a él.» The English speaks to the reader ("a label on yourself"). **Write:** Ponerte una etiqueta a ti ayuda tan poco como ponérsela a él.
- (lines 33, 102, 113) «Cómo no». In Latin America it is often a polite "sure", but the table ("Cenamos sin hablar") makes the irony clear. If you want it clear without the table: «Claro, cómo no».

## h1-m2-l1

- (line 52) "contaban más a menudo un uso problemático del móvil". English: "more often reported problematic phone use". «Contar un uso» is not said. **Write:** Las personas que decían usar el móvil para regular su estado de ánimo, o para escapar, declaraban con más frecuencia un uso problemático del móvil.
- (line 54) "La soledad y el uso problemático de medios predecían cada uno al otro más adelante". English: "Loneliness and problematic media use each predicted the other later". This is a word-for-word calque. «Medios» on its own can also read as "means". **Write:** La soledad y el uso problemático de los medios se predecían mutuamente más adelante, y las dos relaciones eran pequeñas.

Minor:
- (line 60) «Una etiqueta o una historia terminan con el pensamiento.» This reads as "put an end to thought". **Write:** Una etiqueta o una historia cierran la reflexión. Una pregunta como «¿Qué le da el juego?» la mantiene abierta.

## h1-m2-l2

- (line 26) "La OMS añade que, según los estudios, solo afecta a una pequeña parte de las personas que juegan." English: "WHO adds that studies suggest it affects only a small proportion of people who play." «Según los estudios» states as a finding what the source only says studies suggest. **Write:** La OMS añade que los estudios sugieren que solo afecta a una pequeña parte de las personas que juegan.

Minor:
- (line 117) «Si el sueño, el trabajo, las amistades o el ánimo se resienten, eso basta para ir al médico». The English has no possessive either, and the next sentences («Puedes decirle a la persona…», «La misma regla vale para ti») make clear that it is the person's. It may stay. See the Translator's questions.

## h1-m2-l3

No problem found. The dialogue, the bad turn and its repair, the three rules and «"No, deja de preguntar" … definitivo» are exact.

## h1-m3-l1

- (line 63) "También lo son seguir dónde está o cuándo se conecta". English: "tracking where they are or when they are online". **Write:** También lo son controlar dónde está o cuándo se conecta, esconder o bloquear su dispositivo, y llevar una lista de señales contra la persona.
- (line 63) "[La lección…] llama control a revisar y a seguir a alguien". English: "calls checking and tracking control". **Write:** [La lección sobre lo que no puede esperar](/courses/worried-about-an-adults-screen-use/lessons/h1-m1-l2) llama control a revisar su móvil y a controlar dónde está, también cuando lo haces por cariño.
- (line 63) "Esconder, bloquear y contar señales están en esta lista por opinión nuestra." English: "…are on this list as our view." «Por opinión nuestra» is not idiomatic. **Write:** Que esconder, bloquear y contar señales estén en esta lista es opinión nuestra.
- (line 69) "para los familiares de una persona que juega con apuestas". English: "a person who gambles". «Jugar con apuestas» is not idiomatic. **Write:** escribe para los familiares de una persona que apuesta.
- (line 82) "leer, seguir dónde está, esconder…". **Write:** 4. Tacha cada línea que no quepa en ningún montón: leer, controlar dónde está, esconder, bloquear, contar señales. Si todavía haces alguna de estas cosas, deja de hacerla hoy.
- (line 122, Get help) "Si alguien lee tu móvil, sigue adónde vas…". English: "follows where you go". **Write:** Si alguien lee tu móvil, controla adónde vas, te aparta de tus amistades o toma el control de tu dinero, eso es control.

Minor:
- (line 69) «El servicio de ayuda sobre el juego». "Juego" can also mean "game", and this course uses «juego de apuestas». **Write:** El servicio de ayuda para el juego de apuestas del Gobierno de Nueva Gales del Sur, en Australia, …
- (line 114) «Lo que leíste no te corresponde usarlo ni contarlo.» **Write:** No te corresponde usar ni contar lo que leíste.

## h1-m3-l2

Minor:
- (line 66) «díselo a la persona … mándala en un mensaje, o dila en una llamada». The pronouns change between neuter and feminine. **Write:** Esta semana, díselo a la persona en un momento tranquilo. Si no vives con ella, mándaselo en un mensaje, o díselo en una llamada.
- (line 106) «con una persona de la que tienes miedo». **Write:** No uses esta lección con una persona de la que tengas miedo.

## h1-m3-l3

Minor:
- (line 42) «Nunca dejes de hacer algo que necesita un niño». **Write:** Nunca dejes de hacer algo que necesite un niño, o un adulto que no puede valerse solo.

## h1-m4-l1

- (line 39) "> **Nuria:** Sinceramente, déjalo. Te mereces algo mejor." English: "Honestly, just leave him." «Déjalo» is first of all "drop it / let it be". «Te mereces algo mejor» points to "leave him", so the line can be followed inside the dialogue. Outside it, on line 49, it cannot. There the safety sentence ("If Lina were afraid of Omar, 'leave him' would be a question of her safety") becomes «"déjalo" sería una cuestión de su seguridad». It can be read as "dropping the subject would be a question of her safety", and the point (that leaving a partner you fear is a safety matter) is lost. **Write:** > **Nuria:** Sinceramente, sepárate de él. Te mereces algo mejor.
- (line 49) The same problem. **Write:** El miedo cambiaría esta escena. Si Lucía tuviera miedo de Andrés, separarse de él sería una cuestión de su seguridad, y [la lección sobre lo que no puede esperar](/courses/worried-about-an-adults-screen-use/lessons/h1-m1-l2) iría primero.
- (line 28) "y una pareja descontenta también puede fijarse más en el móvil". English: "an unhappy partner may also notice the phone more". «Una pareja» reads first as "a couple". The reverse-cause point is about the dissatisfied person. **Write:** …así que no muestran una causa, y quien está descontento con su pareja también puede fijarse más en el móvil.
- (line 30) "Los cursos de habilidades para afrontar la situación casi nunca dieron mejor resultado que la comparación." English: "Courses in coping skills mostly did no better than the comparison." «Casi nunca» ("almost never") is stronger than "mostly". «La comparación» also needs its noun. **Write:** La mayoría de los cursos de habilidades para afrontar la situación no dieron mejor resultado que el grupo de comparación.

## h1-m4-l2

Minor:
- (line 115) «o revisa dónde has estado». English: "checks where you were". «Revisar» takes things (a phone, a bag), not a place. **Write:** Si la persona te impide salir o ver a tus amistades, o controla dónde has estado, eso es control.

## h1-m4-l3

Minor:
- (line 109) «una suposición que no le he preguntado». **Write:** Lo mantengo como una suposición sobre la que no le he preguntado, y le pido que me enseñe algo.
- (line 131) «Los números son míos para compararlos» is a calque. **Write:** Solo comparo los números con los míos, así que miro lo que me cuesta la preocupación.
- (line 62) «El río tiene tres horas de su semana.» **Write:** El paseo por el río ocupa tres horas de su semana.

## Translator's questions

- **"slow worry" as «preocupación de fondo».** Keep it. It says "ongoing, in the background", which is the sense of a worry that hurts but leaves you time. The text explains it where it first appears (m1-l2, line 36). It is short enough to write at the top of a page, and it is used the same way in m1-l2, m4-l3 and `course.yml`. «Preocupación que puede esperar» would be clearer on its own, but it is too long for a label the reader writes.
- **"piles" as «montones» with «mío», «suyo», «nuestro».** Keep it. «Clasificar en montones» is natural for sorting papers, and the course is about sorting lines on paper. «El peligro no está en el montón de nadie» reads well. The bare possessives are the right labels. «Lo mío / lo suyo / lo nuestro» would be worse, because «lo nuestro» means "our relationship" in both Spain and Latin America. «Suyo» is ambiguous on its own, but the table (line 33, «La otra persona») settles it.
- **"if-then plans" as «planes si-entonces».** Acceptable. The form is defined in the sentence before («un plan con la forma "si pasa esto, entonces hago aquello"»), and «planes si-entonces» is used in Spanish popular psychology. The technical term, «intenciones de implementación», is unnecessary for this reader. Optionally write «planes "si…, entonces"» the first time (line 50).
- **"Gambling disorder" as «trastorno por juego de apuestas».** I opened the WHO's own Spanish fact sheet on gambling ("Juegos de azar y de apuestas", who.int/es/news-room/fact-sheets/detail/gambling). It is the Spanish version of the source this lesson cites, and it uses «trastorno por juego de apuestas» for the diagnosis described in ICD-11. The PAHO page "Trastorno por juego de apuestas y uso de videojuegos" uses the same term. So the term is WHO's own Spanish wording. I did not open the Spanish label of 6C50 in the ICD-11 browser. Before publication, compare it once on WHO's Spanish ICD-11 page (icd.who.int, Spanish browser, codes 6C50 and 6C51). Note also that PAHO calls gaming disorder «trastorno por gaming». «Trastorno por uso de videojuegos» is the common Spanish name and fits this reader, but check it in the same place.
- **"leave him" as «déjalo» (h1-m4-l1).** Not safe as it stands; see h1-m4-l1 above. In the dialogue, «Te mereces algo mejor» carries the meaning. On line 49 the word stands alone in a safety sentence, and there it reads as "drop it". Write «sepárate de él» in the dialogue, and «separarse de él» on line 49. Both are neutral for Spain and Latin America. «Déjale» would be clear only in Spain (leísmo).
- **The doctor rule «Si el sueño, el trabajo, las amistades o el ánimo se resienten, eso basta para consultar a un médico».**
  - **m1-l2, line 80.** The bare form is right. The English rule is deliberately for both people, and the next sentence says so: «La persona lo decide por sí misma, y tú lo decides por ti».
  - **m2-l2 Get help, line 117.** The English has no possessive either. The next sentences make it the person's, then «La misma regla vale para ti».
  - **The other nine places.** The rule is the reader's own (m1-l1, m1-l3, m3-l2, m3-l3, m4-l1, m4-l2, m4-l3 twice, m4-l3 Q5). They always read «tu sueño … tu ánimo … tu propio médico». That is right and consistent.
  - **In the text about Diego** (m2-l2, lines 70 and 105) the rule is «Si algo se resiente, eso basta para que Diego consulte a un médico» and «…para ir al médico ahora, si él quiere». It is clear that it is his.
  - No lesson adds a frequency or a time.
- **Names.** They are consistent: Lina → Lucía, Omar → Andrés, Sam → Martín, Adam → Diego, Maya → Marta, Nour → Nuria, Ines → Inés. Dani, Sara and Leo are kept, and work in both Spain and Latin America. No English name is left in any `es` file. Marta (module 3) and Martín (m1-l2) are close in sound but never appear in the same lesson, so no change is needed.
