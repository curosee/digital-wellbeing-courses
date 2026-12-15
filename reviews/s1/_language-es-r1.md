# s1: language check es, round 1

`node scripts/check.mjs --course s1 --translations`: no line about `es` (the 11 errors are `ar`,
`fa` and `fr` help wording). Headings, `[x]` positions, figures, footnote marks, links (same
targets, same counts) and every number match the English in all 12 lessons. Under `## Get help`,
all 12 lessons hold the `es` danger sentence and the `es` sentence for an adult about themselves
("Course lessons: who the reader is", row `s`), byte for byte (`grep -F`: one match of each per
file). Site terms match `messages/es.json` and the content repo: «Busca ayuda»
(`lesson.help.title`), «mantener, ajustar o dejar», «reproducción automática», and «En lugar de
deslizar» (the `micro-alternatives` pocket aid, 8 cards).

**Contamination check (the overwritten helper script).** No Arabic or Persian letters, no
zero-width or direction marks, no placeholders (`{{ }}`, `TODO`, `XXX`, `<…>`, `${`), no French
and no English outside the reserved headings, plan keys and the «Find A Helpline» link. No
half-applied replacement: the names match the English one for one in every file (Maya→Lucía 38,
Adam→Diego 39, Lina→Elena 7; Sara, Dani and Omar kept), and the stop marks S/N/L are replaced
everywhere (see "Translator's questions").

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | none |
| s1-m1-l1 | pass | Minor only |
| s1-m1-l2 | pass | Minor only |
| s1-m1-l3 | fail | «la vista de la semana pasada» means the previous calendar week, not the last seven days |
| s1-m2-l1 | fail | Figure caption «La parada vino del autobús» reads as "the bus stop came from the bus" |
| s1-m2-l2 | fail | Get help: «si se va en apuestas… un dinero que no te puedes permitir», subject at the very end |
| s1-m2-l3 | fail | Takeaway: «al final del vídeo siguiente» is the end of the *following* video, not the next end |
| s1-m3-l1 | fail | «una vez que tomas/tomó el móvil» as a noun reads as "once you pick up the phone" |
| s1-m3-l2 | pass | Minor only (one wording to change near the help pointer) |
| s1-m3-l3 | fail | «deja la espera para una sola señal» reads as "drop the wait", beside «Déjala» = drop |
| s1-m4-l1 | fail | Get help: «sigue dónde estás» is not Spanish for "follows where you are"; «tu propia persona» = "yourself" |
| s1-m4-l2 | fail | «tu persona» for "your person" (figure note, step 1); «una línea que une» needs the subjunctive |
| s1-m4-l3 | pass | Minor only |

## course.yml

No problem. Goals, badges and challenges match the English; «Si llega esta señal, entonces hago
esta otra cosa» matches the m4-l2 guess.

## s1-m1-l1

Minor:
- (line 38) unit «comparaciones de 49» is clipped. **Write:** unit: comparaciones, de un total de 49
- (line 85) «…esta noche?» Escribo la respuesta…». A new sentence after a closing «?»» takes a full stop after the guillemet (RAE). **Write:** …«¿Cuánto tiempo crees que he estado con el móvil esta noche?». Escribo la respuesta al lado de mi propio cálculo. (Same in m2-l1 line 67, m2-l2 lines 12, 22, 71.)

## s1-m1-l2

Minor:
- (line 12) «Una de ellas marca dos horas ayer.» English: "shows two hours for yesterday". **Write:** Una de ellas marca dos horas para el día de ayer.
- (line 22) **Write:** Su registro marca, para ayer, 2 horas 5 minutos en una aplicación de vídeos.
- (line 102) «la hora que quiere mirar». English: "the hour she wants to look at". **Write:** …escondería la hora que quiere conservar o la hora que quiere examinar.
- (line 104) «Dani juega a un juego» repeats itself. **Write:** 2. Dani juega una hora a un videojuego después del trabajo. Lo elige, para cuando termina la hora y se siente descansado. ¿Dónde va?

## s1-m1-l3

- (line 75) "…abro en el informe la vista de la semana pasada…". English: "the report's view of the past week". «La semana pasada» is the previous calendar week, which does not hold the evenings just missed. **Write:** **If that fails:** se me pasan varias noches. Entonces, el quinto día abro la vista semanal del informe, si la tiene, y copio lo que muestra. Clasifico de memoria lo que puedo, y dejo el resto en blanco.
- (line 55) "**Ajustar:** el registro mira lo que no es." English: "the record looks at the wrong thing". «Mira lo que no es» is unclear, in the definition of one of the three choices the whole course uses. **Write:** - **Ajustar:** el registro no se fija en lo que necesitas ver. Copia otra línea en su lugar: las veces que tomas el móvil, tu segunda aplicación, o solo las horas después de las 21:00.

Minor:
- (line 4) «Te dan una mirada más clara» is a calque. **Write:** Te permiten ver con más claridad, y ningún ensayo muestra que un registro, por sí solo, reduzca el tiempo con el móvil.
- (line 46) «de pequeño a mediano… corrigieran por los estudios». **Write:** El efecto fue de pequeño a moderado, y menor después de que los autores ajustaran los resultados por los estudios que podrían faltar.
- «Registro» stands for both the phone's log and the paper record (lines 5, 44, 52, 58, 93). The meaning survives, because the record is copied from the log; no change needed.

## s1-m2-l1

- (line 28) caption "En ningún momento la pantalla esperó a Omar. La parada vino del autobús." English: "The stop came from the bus." In a lesson about a bus, «la parada» reads as the bus stop, so the sentence says nothing. **Write:** caption: En ningún momento la pantalla esperó a Omar. Lo que le hizo parar vino del autobús.

Minor:
- (line 27) alt «ya suena el siguiente». **Write:** …El vídeo termina y ya empieza el siguiente. …
- (line 61) «te deja probarlo contigo». **Write:** La última lección de este módulo te permite probarlo en tu propio uso.
- (line 88) «Elena lee una aplicación de noticias». **Write:** 1. Elena lee las noticias en una aplicación. El artículo tiene una última línea. …
- (line 67) full stop after «?»» (see m1-l1).

## s1-m2-l2

- (line 104) "Consulta también si se va en apuestas, juegos o compras dentro de aplicaciones un dinero que no te puedes permitir." English: "Ask too if money that you cannot spare goes into betting, games or purchases inside apps." The subject comes last and the sentence has to be read twice, in a help paragraph. **Write:** Consulta también si gastas en apuestas, en juegos o en compras dentro de aplicaciones un dinero que no te sobra.

Minor:
- (line 36) «muy poco apoyo para confirmar». English: "too little support to confirm". **Write:** Una revisión de 2018 encontró un apoyo insuficiente para confirmar que exista la «adicción al teléfono inteligente».
- (line 38) «clasificarse algún día con la misma equidad que los videojuegos» is stiff. **Write:** …defienden que otros tipos de uso intenso de internet deberían recibir algún día en la clasificación el mismo trato que los videojuegos.
- (line 71) «le escribo a una amistad». The singular «una amistad» for a person reads oddly; «tus amistades» elsewhere is fine. **Write:** Entonces le escribo a un amigo o a una amiga, como si me hubiera preguntado: «¿Qué tal te va con el móvil?». (Same in m3-l2 line 80 and m4-l1 line 74: «una persona de tu casa, un amigo o una amiga, alguien del trabajo».)
- (lines 12, 22, 71) full stop after «?»» (see m1-l1).

## s1-m2-l3

- (line 102) Takeaway "…y si paras al final del vídeo siguiente, cuéntalo como un punto de parada que se mantuvo." English: "count a stop at the next clip end as a stop that held". The mark S is the end of the clip *on the screen*; «el vídeo siguiente» is the one after it, which is the L/T case. **Write:** En una lista sin fin, di tu punto de parada antes de abrir la aplicación, y si paras en el siguiente final, cuando termina el vídeo que estás viendo, cuéntalo como un punto de parada que se mantuvo.
- (line 48) "No encontramos ningún ensayo de un punto de parada que una persona mantiene por su cuenta." A negated antecedent takes the subjunctive. **Write:** No encontramos ningún ensayo de un punto de parada que una persona mantenga por su cuenta. La prueba más cercana usó límites que controlaba una aplicación.

Minor:
- (line 15) right answer «en voz alta o en papel», while Omar says his stop «en voz baja». English: "in words or on paper". **Write:** - [x] Antes de abrir la aplicación, de palabra o en papel.
- (line 30) «el día tiene que ser regular» also reads "so-so". **Write:** El día pone el punto de parada, así que tiene que ser un día con una rutina fija.
- (line 91) «Un temporizador no necesita contar». **Write:** …Con un temporizador no hace falta contar.
- (line 98) **Write:** Cerrar a mitad de vídeo es más difícil de lo necesario.

## s1-m3-l1

«Una vez que» + verb is the conjunction "once…". Used as a noun for "a pickup", it is misread
each time. Counts («las veces que tomas el móvil», the report row) are fine; the singular needs
«un momento en que…».

- (line 36) "Dibujamos una vez que tomas el móvil como un círculo con cuatro partes." English: "We draw one pickup as a circle with four parts." Reads "We draw once you pick up the phone". **Write:** Dibujamos como un círculo de cuatro partes un momento en que tomas el móvil. Las cuatro palabras son nuestras, y ningún estudio ha probado el dibujo.
- (line 47) caption "Una vez que tomó el móvil, dibujada por Diego ese mismo día." **Write:** caption: Un momento en que tomó el móvil, dibujado por Diego ese mismo día. Mañana las puertas del ascensor se volverán a cerrar.
- (line 73) "Si puedes, atrapa una vez que abras la aplicación que rodeaste…". **Write:** Si puedes, atrapa un momento en que abras la aplicación que rodeaste en el primer módulo.
- (line 83) "no atrapo ninguna vez en todo el día". **Write:** **If that fails:** no atrapo ningún momento en todo el día, o no encuentro ninguna señal. Entonces esta noche dibujo la última vez que recuerdo haber tomado el móvil, aunque lo iniciara un aviso, y escribo «aviso» como señal. Mañana envuelvo el móvil con el papel doblado, para que mi mano encuentre primero el papel.
- (line 64) "Diego dibuja tres veces que tomó el móvil esta semana" also reads "Diego draws three times". **Write:** Esta semana Diego dibuja tres momentos en que tomó el móvil, y la señal es el ascensor cada vez.
- (line 96) "Dejar pasar esta, y esperar a una que atrapes desde el comienzo." «Esta» has no noun to refer to. **Write:** - [ ] Dejar pasar este momento, y esperar a otro que atrapes desde el comienzo.
- (line 99) **Write:** > Un ciclo dibujado después sigue mostrando su señal. Esperar a atrapar un momento a tiempo puede llevarte días. Los minutos son cosa del registro, y el registro no sabe qué pasó antes.

Minor:
- (line 14) «El móvil llamó» also reads as a phone call. **Write:** - [ ] Un sonido o un aviso en pantalla. El móvil lo pidió, y la persona respondió.
- (line 92) **Write:** …«La costumbre» es verdad, pero demasiado general, porque no dice dónde empieza el ciclo.

## s1-m3-l2

Minor:
- (line 55) «Lleva esa respuesta a una persona» is a calque, just before the pointer to help. **Write:** Habla de esa respuesta con alguien, y lee «Busca ayuda» más abajo.
- (line 55) «Sin ella tengo el ánimo muy bajo»: after Lucía's sister, «ella» can read as the sister. **Write:** «Sin la aplicación tengo el ánimo muy bajo».
- (line 40) «Su arreglo tiene tres pasos». **Write:** Para arreglarlo sigue tres pasos, y el primero le lleva dos intentos.
- (line 22) **Write:** El dibujo que hizo Diego de su ciclo del ascensor está sobre la mesa.
- (line 80) «a una amistad» (see m2-l2).

## s1-m3-l3

- (lines 53 and 72) "Ajusta la aplicación, o deja la espera para una sola señal. Déjala si…" / "…y dejo la espera para una sola señal." English: "keep the wait for one cue only". «Dejar» is also the word for "drop" one sentence later, so the reader can take it as "drop the wait". **Write:** (53) Ajusta la aplicación, o limita la espera a una sola señal. (72) …fuera de mi mano, y limito la espera a una sola señal.

Minor:
- (line 88) the explanation quotes «abrirla» and «dejarla», while the question the reader asks is «¿la abro o la dejo?». **Write:** …y «la abro» es una de las dos respuestas. Una espera que solo puede terminar en «la dejo» es una prohibición con retraso…

## s1-m4-l1

- (line 123) Get help "…lee tus mensajes, sigue dónde estás o decide a quién puedes escribir, eso es control…". English: "follows where you are". «Seguir dónde estás» is not idiomatic, in a sentence about control by a partner. **Write:** Si tu pareja o un familiar revisa tu móvil, lee tus mensajes, rastrea dónde estás o decide a quién puedes escribir, eso es control, y es un motivo para buscar ayuda para ti.
- (line 110) "Toma el hecho que te dio tu propia persona, o este…". English: "your own person". «Tu propia persona» means "yourself". **Write:** 3. Toma el hecho que te dio la persona a la que preguntaste, o este: «En el sofá después del trabajo, antes de haber saludado». ¿Cómo terminas la conversación?

Minor:
- (line 70) «así que su parte propia es incierta». **Write:** …así que no se sabe cuánto aportó por sí solo contar el progreso.
- (line 74) «una amistad» (see m2-l2).

## s1-m4-l2

- (line 35, figure note) "De tu ciclo, o el momento que nombró tu persona." and (line 77) "…o el momento que nombró tu persona." English: "the moment your person named". «Tu persona» reads as "your self". **Write:** (35) note: De tu ciclo, o el momento que nombró la persona a la que preguntaste. (77) 1. Toma la señal de tu ciclo, o el momento que nombró la persona a la que preguntaste. Toma la otra forma que rodeaste en la lección sobre lo que te aporta la aplicación.
- (line 4) "Escribe una línea que une otra forma…". A line still to be written takes the subjunctive. **Write:** summary: Escribe una línea que una otra forma de cubrir una necesidad a una señal que ya tienes. Marca siete días en papel, cuéntale a una persona lo que muestran y decide. Una semana es una prueba. En los pocos estudios que midieron cuánto tarda un hábito de salud nuevo, el valor central fue de unos dos meses.

Minor:
- (line 63) «El valor del medio» is colloquial. **Write:** El valor central fue de unos dos meses.
- (line 22) «le pregunto qué tal su día». **Write:** …entonces mi móvil va al estante, y le pregunto qué tal le ha ido el día».

## s1-m4-l3

Minor:
- (line 92) «leo la aplicación más usada». **Write:** **Then:** miro cuál fue la aplicación más usada en el registro de ayer. Clasifico ese uso con las tres preguntas del primer módulo.

## Translator's questions

1. **The doctor rule «Si tu sueño, tu trabajo o tus estudios, tus amistades o tu ánimo se resienten, eso basta para consultar a un médico», and "cost" as «lo que se resiente».** Accepted. The rule reads the same in all 12 Get help sections, in m2-l2 line 53 and in m3-l3 line 95. It changes only where the English changes: «por el uso del móvil» (m1-l1, m2-l1: "If your phone use costs you"), «además por este uso» (m2-l3) and «también por esta aplicación» (m3-l3) ("also"). No lesson adds a frequency or a waiting time. «Lo que se resiente» follows the p1 ruling, and the countable uses work: «Con una sola cosa basta», «Subraya cada cosa que se resiente», «en cuanto algo se resienta». Optional: write «también» in m2-l3 as well, to match m3-l3.
2. **Stop marks S/N/L as P/S/T.** Accepted. P = «paré en mi punto de parada» (S), S = «paré en el siguiente final» (N), T = «paré más tarde» (L), and each letter keeps its meaning. They agree in the definition (line 32), all five table rows (P T S P S for S L N S N), «P y S cuentan» (54), the exercise (66), Then (73, S) and If that fails (75, T), question 1 (P, S, S, T, S, and «S es un punto de parada que se mantuvo») and question 3 (S). No figure and no other lesson uses the letters. The one fault is the takeaway (see m2-l3 line 102), which describes the S case wrongly in words.
3. **«CIE-11» for ICD-11.** Correct: WHO and PAHO use it in Spanish, with the article («la CIE-11»), and the lesson glosses it at first use. «Trastorno por uso de videojuegos» and «trastorno por juego de apuestas» are the official ICD-11 Spanish names.
4. **Search terms «tiempo de uso» o «bienestar».** Accepted. «Tiempo de uso» is the Spanish name of the screen time feature on iPhone, and «Bienestar digital» the Spanish name on Android, so both words exist on Spanish phones. «Muchas veces lo encuentras» keeps the English "often finds it" and claims no more. The lesson body still calls the feature generically «informe de tiempo de pantalla», which is fine.
5. **"Pickups" as «veces que tomas el móvil».** Accepted for counts: the report row («Veces que tomó el móvil»), the fallback measure, the m1-l3 adjust line, the m4-l1 figure and m4-l3. «Tomar» is the right neutral verb («coger» is vulgar in parts of Latin America, «agarrar» is regional). It fails as a singular noun in m3-l1: there, write «un momento en que tomas el móvil» (see m3-l1).
6. **"Cue" as «señal», also in «segunda señal».** Accepted. «Señal» is the usual Spanish term in habit loops. «No necesitas una segunda señal» (m2-l2, "a second sign") comes before the cue is introduced in m3, repeats the p1 doctor rule word for word and is clear in context. «Como segunda señal» in m4-l2 ("as a second cue") is the cue sense and is correct. No change.
7. **"Swap" as «sustitución».** Accepted. It is clear in every country, keeps «cambio» free for "change" («Un primer cambio») and works in the title, the badge and the plan.
8. **Names Maya→Lucía, Adam→Diego, Lina→Elena.** Accepted. One name per person across the course: the counts match the English in every file, Lucía is Diego's flatmate in m3-l1, m3-l2, m4-l1 and m4-l2, and Elena is the same person in m2-l1 and m2-l2 as Lina is in the English. Sara, Dani and Omar are kept. The `es` translation of any later course that brings these people back must reuse these names.
