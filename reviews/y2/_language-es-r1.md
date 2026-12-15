# y2: language check es, round 1

Checked against the English of `courses/y2/` and against `translations/es/y1/` for the cast and the help rule. `node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings, no line about `es` (the 12 notes are about English cards).

Checked by script in every lesson: the fixed sentences under `## Get help` are byte for byte those of `docs/help-wording.md` (danger, teenager about themselves, teenager about a friend), in the same lessons and the same order as the English. Footnote marks, links, numbers, answer keys and reserved headings are the same as in the English. There are no exclamation marks, no dashes, no vosotros and no English names left.

Safety: every safety sentence is complete and in the right order, and each is still an instruction. The doctor rule is worded as in the Spanish y1 («si tu sueño, tus estudios, tus amistades o tu ánimo se resienten, con una sola de esas cosas basta…»), with no condition of frequency or duration. "Do not finish the five nights / seven days first" stays an instruction («No esperes a terminar…»), and so does "You do not wait for the end of this week, and you do not wait twelve months" («No esperes…»). "Once in bed" is «ya en la cama» (correct). The m4-l1 `## Get help` opening has the same four sentences as the English, then the fixed ones. "You are not in trouble for telling" is «Contarlo no te mete en ningún problema» in both places. The chatbot rule keeps "anything about hurting myself" for a person. The English y2 has no sentence saying the reader may always take the phone to reach help. The test call before the phone moves at night is kept (m2-l1 step 4, m2-l3 step 2).

People: Elena 15, Lucía 16, Nora 17 with a sister of 11, Leo 13 (he), Dani 16, Omar 15, Sara 14 with her mother. Each matches the Spanish y1 and the English. No name is used for two people.

Menu names, checked on the makers' Spanish help pages (December 2026):
- Apple es-ES and es-MX both say «Resumen programado». The path is «Ajustes > Notificaciones» in Spain and «Configuración > Notificaciones» in Mexico.
- Android (es) says «No molestar», under «Modos».
- YouTube (es) says «No me interesa», «No recomendarme este canal» and «historial de reproducciones».
- I did not open Instagram's or TikTok's own pages for «No me interesa». It is the label of both apps, and the lesson gives it as an example.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | The challenge says "mute three things" and the Spanish says «quita» (remove) |
| y2-m1-l1 | fail | The iPhone path «en Ajustes» is wrong for Latin American iPhones («Configuración») |
| y2-m1-l2 | fail | "the one or two friends" became «los dos o tres amigos» |
| y2-m1-l3 | fail | The batching sentence is unclear: «no lo corrigieron por haber hecho muchas pruebas» and «se quedó justo por debajo» (below what?) |
| y2-m2-l1 | pass | Minor only |
| y2-m2-l2 | fail | The exam example «el examen de Estado» is Colombian and opaque elsewhere; «a por» is used twice |
| y2-m2-l3 | fail | The study design «uno con un rato sin móvil … y otro sin él» is ambiguous |
| y2-m3-l1 | fail | The YouTube label «No recomendar canal» is wrong; «una página de ayuda con fecha para tres aplicaciones» says one page |
| y2-m3-l2 | pass | Minor only |
| y2-m3-l3 | fail | «cuenta/cuentas» for "count" reads as "account(s)" in a lesson about unfollowing accounts |
| y2-m4-l1 | pass | Minor only |
| y2-m4-l2 | pass | Minor only |
| y2-m4-l3 | fail | «Fui a por el móvil» is peninsular only |

## course.yml

- (line 41) "Cada día durante siete días, quita tres cosas de tu lista sin fin, añade una cosa que quieras ver y anota tu ánimo." English: "mute three things in your feed". "Mute" became "remove", so the instruction changed. **Write:** Cada día durante siete días, silencia o quita tres cosas de tu lista sin fin, añade una cosa que quieras ver y anota tu ánimo.
- Minor: «Mantener un ajuste durante siete días, y decidir si lo mantienes, lo ajustas o lo dejas» repeats «mantener». **Write:** Poner a prueba un ajuste durante siete días, y decidir si lo mantienes, lo ajustas o lo dejas.

## y2-m1-l1

- (line 35) "en Ajustes y después Notificaciones". English: "under Settings, then Notifications". Apple's es-MX page names this menu «Configuración». As written, the path is wrong for Latin American readers. **Write:** En un iPhone, por ejemplo, se llama Resumen programado, en Ajustes (o Configuración, según el país) y después Notificaciones.
- (line 28) "y contó más ansiedad y más miedo a perderse algo". English: "and reported more anxiety and more fear of missing out". «Contar ansiedad» is not Spanish. **Write:** El grupo sin notificaciones sintió menos interrupciones, y dijo sentir más ansiedad y más miedo a perderse algo.
- (line 56) "Suenan la alarma y casa." English: "The alarm and home calls ring." "Casa" does not ring. **Write:** Suenan la alarma y las llamadas de casa.
- Minor: (line 43) «Los avisos del trabajo de historia» reads as alerts sent by the essay. **Write:** Lo que espera y lo que suena. Los avisos que llegan durante el trabajo de historia se entregan juntos a las 19:00.

## y2-m1-l2

- (line 87) "Mándasela a los dos o tres amigos que se van a dar cuenta primero, o díselo mañana en persona." English: "Send it to the one or two friends who will notice first, or say it to them tomorrow." The number changed. **Write:** Mándasela al amigo o a los dos amigos que se van a dar cuenta primero, o díselo mañana en persona.
- «intensa» for "needy" is a good choice: it is a label that teenagers in Spain and Latin America use, and Lucía can push back on it. Keep it.

## y2-m1-l3

- (line 28) "Apareció al comparar dos de los grupos, pero los investigadores no lo corrigieron por haber hecho muchas pruebas. Al comparar los cuatro grupos, se quedó justo por debajo." English: "It showed up when two of the groups were compared, but the researchers did not correct for running many tests. Across all four groups, it fell just short." «No lo corrigieron por haber hecho…» can read as "they did not correct it because they ran many tests", and «se quedó justo por debajo» names no threshold. **Write:** Apareció al comparar dos de los grupos, pero los investigadores no hicieron la corrección que hace falta cuando se hacen muchas pruebas. Al comparar los cuatro grupos, por muy poco no llegó a aparecer.
- (line 32) "ni los resultados en los estudios a corto plazo". English: "study results". In a paragraph about research studies, «resultados en los estudios» reads as "results in the studies". **Write:** Ninguna de las dos cosas mejoró el bienestar ni el rendimiento académico a corto plazo.
- «círculo» for a tick on paper: clear, easy to draw, culturally safe (a cross is the "held/broken" pair), and the same in the table, Try it, If-then and check. Keep it. See the minor note in y2-m2-l1.

## y2-m2-l1

- Minor: (line 70) «rodea con un círculo la noche más tardía» uses the same word as the y2-m1-l3 mark for "the setting held". **Write:** Si tienes tus tres noches del primer curso, léelas primero, y subraya la noche más tardía.
- Minor: figure label «Una llamada de su madre sonaría.» loses "still". **Write:** Luz apagada. Una llamada de su madre seguiría sonando.

## y2-m2-l2

- (line 22) "En algunos países este examen es la selectividad; en otros, el examen de Estado o el de acceso a la universidad." English: "In some countries this exam is the bac, in others the Konkur." «La selectividad» holds in Spain, and «examen de acceso a la universidad» is understood everywhere. «El examen de Estado» is the Colombian name: in Madrid, Mexico City or Buenos Aires it reads as a civil-service or state exam. What is lost (two exams from other cultures) is acceptable. **Write:** En algunos países este examen es la selectividad; en otros, un examen de fin de bachillerato o de acceso a la universidad.
- (lines 72, 99) «Veces que fui a por el móvil» / «Fui a por el móvil tres veces». «Ir a por» is peninsular only and reads as wrong in much of Latin America. **Write:** «Terminé el bloque: sí o no. Veces que fui a buscar el móvil: ___. Para qué: ___». / «Fui a buscar el móvil tres veces. Para qué: calculadora, diccionario, la hora».
- (line 104) "Cada una que preparas es una vez menos que lo tomas en el siguiente bloque." English: "Each one that you prepare is one pickup fewer in the next block." This is ungrammatical. **Write:** Cada tarea que preparas antes te ahorra tomar el móvil una vez en el siguiente bloque.
- Minor: (line 30) «no encontró ningún efecto significativo, en tareas de pensar, de un móvil presente y sin usar». **Write:** no encontró ningún efecto significativo de un móvil presente y sin usar en tareas mentales.

## y2-m2-l3

- (line 30) "uno con un rato sin móvil antes de dormir y otro sin él." English: "one with a phone-free time before sleep and one without". «Sin él» can attach to «móvil», which gives nonsense, and the study design is the point of the sentence. **Write:** No encontramos ningún ensayo que repartiera a adolescentes en dos grupos, uno con un rato sin móvil antes de dormir y otro sin ese rato.
- (line 56) «¿Por qué mi lista sin fin me sigue mostrando el mismo tipo de vídeo?». No 16-year-old says «mi lista sin fin» aloud. Keep the course term in the narration and let Lucía speak naturally. **Write:** «Dejé de seguir dos cuentas. ¿Por qué la aplicación me sigue mostrando el mismo tipo de vídeo?».
- Minor: (line 26) «se dormían unos 12 minutos antes» comes right after «cómo dormían antes». The before-and-after reading in one group is right; the wording only jars. **Write:** En comparación con cómo dormían antes, tardaban unos 12 minutos menos en dormirse y dormían unos 18 minutos más, según sus propios diarios de sueño.

## y2-m3-l1

- (line 30) "«No me interesa» y «No recomendar canal»". English: "\"Not interested\" and \"Don't recommend channel\"". YouTube's Spanish help page says «No recomendarme este canal». **Write:** La página de ayuda de YouTube dice que «No me interesa» y «No recomendarme este canal» pueden usarse para ajustar lo que te recomienda.
- (line 75) "Solo tenemos una página de ayuda con fecha para tres aplicaciones". English: "We have a dated help page for three apps only". The Spanish says one page covers three apps. **Write:** Solo tenemos páginas de ayuda con fecha de tres aplicaciones, así que no damos ninguna ruta de menús.
- (lines 32, 97) "Tampoco pudimos abrir ninguna prueba independiente." / "No pudimos abrir ninguna prueba independiente." English: "We could not open an independent test." «Abrir una prueba» reads as "start a test". **Write:** Tampoco pudimos consultar ningún estudio independiente que lo pusiera a prueba. / No pudimos consultar ningún estudio independiente.
- «lista sin fin» is defined at line 24 («la lista de publicaciones y vídeos que te muestra una aplicación»). It is the Spanish y1 term and is used the same way in every lesson, plan line and check question. Keep it in narration and titles, but not in a character's speech (see y2-m2-l3).

## y2-m3-l2

- Minor: (line 30) «y estaban más convencidas de haber tenido razón» agrees with «personas» across «quienes». **Write:** y tenían más certeza de haber tenido razón.
- Minor: (line 40) «una organización activista» sounds militant in Spanish. **Write:** Common Sense Media, una organización estadounidense que defiende los intereses de niños y familias, informó…
- «chatbot» is clear and used the same way throughout.

## y2-m3-l3

- (lines 44, 56, 85, 92, 103) "Tus dos cuentas son la prueba…", "si la cuenta se movió", "Una cuenta que no se movió significa ajustar", "Dos cuentas de diez publicaciones", "una cuenta de tus diez primeras publicaciones". English: "count(s)". In a lesson about unfollowing accounts, «cuenta(s)» reads as "account(s)": "an account that did not move means adjust". **Write:** «Tus dos recuentos son la prueba para tu propia lista sin fin.» / «Mantén si el recuento se movió hacia donde querías…» / «Un recuento que no se movió significa ajustar.» / «Dos recuentos de diez publicaciones muestran…» / «…y un recuento de tus diez primeras publicaciones antes y después…»

## y2-m4-l1

- Minor: (line 100) «No es la hora de la regla, ni en mitad de una discusión.» mixes a noun and a prepositional phrase. **Write:** Elige el momento: ni a la hora de la regla ni en mitad de una discusión.

## y2-m4-l2

- «punto de parada» for "end point" is clear, and the same in the lesson, figure, plan lines and check questions. Keep it.
- Minor: (line 116) «desplazan tu sueño, … o tu ánimo» is odd with «ánimo»; the y1 formula is better. **Write:** Si por los juegos o las series tu sueño, tus estudios, tus amistades o tu ánimo se resienten, vale la regla de ayuda…
- Minor: (line 33) «el mando» is peninsular; «el control» is Latin American. **Write:** dejar el mando (o el control) en el escritorio.

## y2-m4-l3

- (line 50) "«Fui a por el móvil: dos veces»". The same peninsular «a por» as in y2-m2-l2, and the quoted line must match it. **Write:** A Elena se le había olvidado el bloque de estudio hasta que vio su papel con «Fui a buscar el móvil: dos veces».
