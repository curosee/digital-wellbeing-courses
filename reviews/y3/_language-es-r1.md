# y3: language check es, round 1

Checked: every lesson and `course.yml` beside the English, `docs/help-wording.md` (fixed sentences compared with a script: all present, byte for byte, in the same lessons, order and place as the English; no digit under `## Get help`), the Spanish y1 and y2 for people, terms and reused safety sentences, and `messages/es.json` («Busca ayuda» is the site's label for "Get help"). `node scripts/check.mjs --course y3 --translations`: no line about `es`.

Safety blocks: the five lessons that open with `## Get help` (m1-l1, m1-l2, m1-l3, m2-l2, m3-l2) have it first, complete, step by step as the English, at most four sentences plus the fixed ones. The screenshot rule in m1-l1 is complete and in place: never a screenshot, copy or forward with the picture on screen or maybe in the shot; a screenshot of messages and account name is proof where no picture shows; when unsure, none, the chat is kept and name, date and threat go on paper. No sentence reads as permission to copy a picture or as a ban on the allowed proof. Do not pay, send more or answer; tell an adult today; not your fault; not in trouble for telling; an adult outside home: all present. The doctor rule matches y1 and y2 («se resienten… basta… consultar a un médico»), with no duration added. Facts, numbers, years, study designs and services (Take It Down, National Crime Agency with gloss, INCIBE, AEPD, OMS in full, Kids Helpline as Australia's) match the English. "Test" is «poner a prueba» wherever a study is meant. People match y1 and y2 (Elena 15, Diego 14, Lucía 16, Nora, Inés, Leo, Omar 15); Bruno, Marta and Pablo are not used in y1 or y2. No link in y3 quotes a lesson title: each link text is a description, as in the English, and fits the target.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: goal 6 leaves unclear who is in danger |
| y3-m1-l1 | pass | Minor: "a safe adult" became «un adulto que te proteja» |
| y3-m1-l2 | pass | Minor: «el orientador del colegio» names a man only |
| y3-m1-l3 | pass | Minor: «Omar no dejó el ajuste» can read as "he kept it" |
| y3-m2-l1 | fail | «Lo pusiste incómodo para todos» is a calque |
| y3-m2-l2 | fail | «de ninguna parte» in the exception for proof reads as "from nowhere" |
| y3-m2-l3 | pass | Minor: "picked on" became «te atacaran» |
| y3-m3-l1 | pass | Minor: «mantén el buen trato» is stiff |
| y3-m3-l2 | fail | Scale label «repreguntas» is a word a 13-year-old does not know |
| y3-m3-l3 | fail | «para el ejercicio» under `## Get help` can be read as "for the exercise" |
| y3-m4-l1 | pass | Minor: «la organización» can read as "an organisation" |
| y3-m4-l2 | fail | «probarse» reads as "to be tried on" |
| y3-m4-l3 | fail | Lucía's school counsellor is made a man; the English gives no gender |

## course.yml
- Minor: goals, line 6: "…and tell an adult the same day when a friend is in danger". «…y contárselo a un adulto ese mismo día cuando está en peligro» leaves the subject of «está» open. **Write:** «Hacerle una pregunta a un amigo o una amiga antes de darle un consejo, y contárselo a un adulto ese mismo día cuando tu amigo o tu amiga está en peligro»
- Minor: y3-m2 title "Left out or picked on": «te atacan» is stronger than "picked on". **Write:** «Cuando te dejan fuera o se meten contigo»
- Minor: y3-m4 challenge «durante cinco a siete días». **Write:** «…acuerda una regla sobre el móvil para entre cinco y siete días, y después decide en conjunto qué hacer con ella.»

## y3-m1-l1
- Minor: (line 58) «para que un adulto que te proteja o la policía puedan verlos». English: "so that a safe adult or the police can see them". «que te proteja» describes what the adult does, not who the adult is. **Write:** «para que un adulto de confianza o la policía puedan verlos.»
- Minor: (line 112) «y anotar palabras es seguro». English: "and words are safe to note". **Write:** «y anotarlo con palabras es seguro.»

## y3-m1-l2
- Minor: (line 32) «y que se lo pidan no es cosa de ella». English: "being asked is not her doing". «no es cosa de ella» can read as "it is none of her business". **Write:** «y que se lo pidan no depende de ella.»
- Minor: (line 56, and the same words in m2-l1:121, m2-l2:89, m2-l3:101, m3-l1:126, m3-l2:12, 78, 97, 112, m4-l2:127, m4-l3:52, 72, 117) «el orientador del colegio». English: "a school counsellor", no gender. The Spanish y1 already writes both forms for a role in a list («un profesor o una profesora»). **Write:** «el orientador o la orientadora del colegio» in every list.

## y3-m1-l3
- Minor: (line 60) «Omar no dejó el ajuste. Lo ajustó.» English: "He did not drop the setting. He adjusted it." «dejar el ajuste» can be read as "leave the setting as it is", the opposite of the course term «dejar» (drop). **Write:** «Omar no eligió dejar. Eligió ajustar.»
- Minor: (line 85) «y volvemos a probar». English: "and we test again" (the test message). **Write:** «y volvemos a hacer la prueba.»

## y3-m2-l1
- (line 59) «Lo pusiste incómodo para todos.» English: "You made it awkward for everyone." A calque that is not Spanish. **Write:** «Hiciste que todos se sintieran incómodos.»
- Minor: (line 63) «Es justo.» English: "Fair." **Write:** «Tienes razón.»

## y3-m2-l2
- (line 44) «no hagas ninguna captura de pantalla de ese chat, de ninguna parte, y no reenvíes ni muestres nada». English: "take no screenshot of that chat at all, and forward or show nothing". «de ninguna parte» reads as "from nowhere" and weakens the "at all" of a safety sentence. **Write:** «no hagas ni una sola captura de pantalla de ese chat, y no reenvíes ni muestres nada.»
- Minor: (line 53) «Entonces captura las palabras y la fecha.» English: "Then screenshot the words and the date." «captura» alone also means "capture, arrest". **Write:** «Entonces haz una captura de las palabras y la fecha.»
- Minor: (line 50) «UNICEF pone primero contarlo.» English: "UNICEF puts telling first." **Write:** «UNICEF pone en primer lugar contarlo.»

## y3-m2-l3
- Minor: (line 4) «Después de que te dejaran fuera o te atacaran». English: "After you were left out or picked on". **Write:** «Después de que te dejaran fuera o se metieran contigo»

## y3-m3-l1
- Minor: (line 89) «déjalo ahí y mantén el buen trato». English: "leave it there and stay friendly". **Write:** «déjalo ahí y sigue siendo amable.» (Same in m3-l3 line 102: «Dejarlo ahí, seguir siendo amable, y marcar lo que pasó.»)

## y3-m3-l2
- (line 55) Scale label «Mala semana. Escuchas y repreguntas». English: "A bad week. You listen and ask again". «repreguntar» is a word from law and journalism, and a 13-year-old will not know it. **Write:** «Mala semana. Escuchas y luego preguntas» (39 characters).
- (line 80) «La amistad sigue.» English: "You stay a friend." The Spanish promises that the friendship goes on, which the friend may refuse ("we are finished"). The English speaks only of the reader. **Write:** «Por tu parte, la amistad sigue.»
- Minor: (line 115) «Decir que entiendes su enfado». English: "Say that you know your friend is angry". **Write:** «Decir que sabes que está enfadado o enfadada, y contárselo hoy a tu adulto de todos modos.»
- Minor: (line 41) «el servicio de orientación de Australia para jóvenes». English: "Australia's counselling service for young people". «orientación» suggests school guidance. **Write:** «el servicio australiano de ayuda y escucha para jóvenes»
- Minor: (lines 28, 84) «pensamientos suicidas». English: "suicidal feelings", "more suicidal". Acceptable as the usual Spanish term; no change needed.

## y3-m3-l3
- (line 119, `## Get help`) «Si un amigo o una amiga te cuenta que alguien le hace daño, que recibe amenazas o que se hace daño, para el ejercicio.» English: "…stop the exercise." The imperative «para» can be read as the preposition ("for the exercise"), so the instruction is lost. **Write:** «Si un amigo o una amiga te cuenta que alguien le hace daño, que recibe amenazas o que se hace daño, deja el ejercicio.»
- Minor: (line 104) «quejarte de él es un consejo de otra forma». English: "a complaint about him is advice in another form". **Write:** «quejarte de él es otra forma de dar un consejo.»

## y3-m4-l1
- Minor: (lines 59, 67, 78, 105) «Cambia una cosa de la organización». English: "Change one thing in the set-up." «la organización» can be read as "the organisation" (a body). **Write:** «Cambia una cosa de cómo te organizas.»; table: «Una cosa de cómo me organizo. Esta vez: un mensaje al chat a las 21:30»; Try it 3: «**Cambio.** Una cosa de cómo te organizas que podrías mover: un lugar, una hora, un ajuste, una frase a alguien.»; Check 2: «Los dos días te dicen algo sobre cómo te organizas: …». Same in m4-l3 line 109: «Un tropiezo te dice algo sobre cómo te organizas.»
- Minor: (line 81) «Soy un desastre» for "I am lazy": accepted. It is a verdict on oneself, as the English needs, and it does not give the reader a gender.

## y3-m4-l2
- (line 12) «¿Qué propuesta tiene más probabilidades de probarse?» English: "Which proposal is most likely to be tried?" «probarse» reads as "to be tried on" (clothes). **Write:** «¿Qué propuesta tiene más probabilidades de que el grupo la pruebe?»

## y3-m4-l3
- (line 46) «su prima Inés, su madre y el orientador del colegio que añadió después del mensaje de Nora». English: "the school counsellor she added". This is one real person in the story, and the English gives no gender. **Write:** «su prima Inés, su madre y la persona de orientación del colegio que añadió después del mensaje de Nora.»
- (line 84) «Tu negativa no falló.» English: "Your no did not fail." Accepted: «Tu no no falló» would be hard to read.

## Rulings on the translator's unsure points
- **Bruno** for Jonas: keep. No character in the Spanish y1 or y2 carries the name. Marta and Pablo are new as well.
- **«el orientador del colegio»**: in lists of roles, «el orientador o la orientadora del colegio». For Lucía's own counsellor (m4-l3 line 46), «la persona de orientación del colegio».
- **«tropiezo»** for a slip: keep. Clear, neutral and free of blame.
- **«la organización»** for the set-up: replace with «cómo te organizas» (see m4-l1).
- **«repreguntas»**: replace with «Mala semana. Escuchas y luego preguntas» (39 characters).
- **Take It Down**: the English name stays, as the translator found on its Spanish page.
