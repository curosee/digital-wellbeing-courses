# h3: language check es, round 1

Checked: `translations/es/h3/course.yml` and the 12 lessons, each beside its English source, with
`docs/help-wording.md`, `docs/standard.md`, the Spanish h1 and h2, and the site's `messages/es.json`.

`node scripts/check.mjs --course h3 --translations`: no line about `es` (one error about `fa`, four
notes about the English sources).

Fixed sentences, compared with a tool (`grep -xF` against `docs/help-wording.md`): the danger
sentence and row `h` once in each of the 12 lessons, as in the English; row `s` once in
`h3-m1-l3`; the parent sentence and the row for a child who is not the reader's own once each in
`h3-m3-l2`. All byte for byte. No digit under `## Get help` outside link paths. Footnote marks:
same count and same sentences as the English in every lesson.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None (see Minor) |
| h3-m1-l1 | fail | "Most tested" as «probó»; quiz option «una puerta que rechaza» reads "a door that refuses" |
| h3-m1-l2 | fail | «mientras hacen juntos» reads as "while they do" in Spain |
| h3-m1-l3 | fail | "pathway" as «esta serie» (a TV series, in a course about screens); the site says «itinerario» |
| h3-m2-l1 | fail | "before you report anything" as «antes de comunicar nada» |
| h3-m2-l2 | pass | Minor only |
| h3-m2-l3 | fail | Safety instruction opens with «Para enseguida…»; "tested" as «probado» |
| h3-m3-l1 | pass | Minor only |
| h3-m3-l2 | fail | «la tercera le da miedo de su padre» is not grammatical Spanish |
| h3-m3-l3 | fail | "tested" as «probado» |
| h3-m4-l1 | fail | "repair" as «arreglo» ("arrangement, deal"); h2 has «reparación» |
| h3-m4-l2 | pass | Minor only |
| h3-m4-l3 | pass | Minor only |

## Rulings on the translator's unsure points

- **Five steps in `h3-m3-l1`.** «ayudar a que esté a salvo» (figure, alt, caption, plan line) and
  «ayudar a que la persona esté a salvo» (the NIMH list) are clearly the same step. The English has
  the same difference ("help keep them safe" / "help keep the person safe"). Keep both. The order
  (ask, stay, help keep them safe, get help, stay in touch) is the same everywhere.
- **«Espera a ponerlo hasta que una línea de ayuda o un médico te haya ayudado…»** Complete, with
  "or a doctor". The wording is a little heavy (Minor below).
- **«No te quedes».** Right force: the English "You do not stay" is the course's form of a rule,
  and the next sentences (go to a safe place, call from there, UN Women on the police, a helpline
  for violence at home before you set the limit) are all there.
- **The five fear forms.** Each matches its English and none is stronger or weaker than fear:
  «tienes miedo de cómo pueda reaccionar la persona» = "afraid of how the person may react"
  (m1-l2, m4-l3); «tienes miedo de la reacción de la persona» = "afraid of the person's reaction"
  (m1-l2, m2-l1); «temes cómo reaccionará la persona» = "fear how the person will react" (m3-l2);
  «temes cómo pueda reaccionar la persona» = "fear how the person may react" (m4-l3);
  «tienes miedo de la persona» = "afraid of the person" (m2-l1, m3-l3, m4-l1, m4-l2, m4-l3).
- **The doctor rule.** The English of h3 says "friends" («las amistades» is right) and names no
  owner of the sleep or the money; the Spanish names none either. The long form and the short form
  («basta con que algo se resienta», «eso es que algo se resiente, y con eso basta») are the same
  in every lesson. `h3-m3-l2` rightly says «del niño», as the English says "the child's doctor".
- **Summary of `h3-m1-l1`** (298 characters). It keeps every fact: end of treatment, no clear
  effect at follow-up, fewer symptoms still present at 90 days, nothing past six months.
  «Hay más puertas: anota las que tienes a tu alcance» still sends the reader to the other doors
  and keeps the instruction to list them. Accepted.
- **Caption of the figure in `h3-m3-l1`** (200 characters). It still separates the bodies from
  our view: the first sentence names OMS and NIMH, the second ends «opinión nuestra». Accepted.
- **Cousins.** The English gives no gender to Lina's cousin ("My cousin") or Noah's cousin ("your
  cousin's meal"). Spanish must choose one; «prima» and «primo» are each used for one person only.
  Accepted.
- **People.** Lucía and her «pareja» Andrés are the same two people as in the Spanish h1 (never a
  spouse there or here); Jorge/Pablo, Carmen/«Padre», Paula/Javier/Julia/«Abuela», Rosa/Raúl: ages,
  families and relationships match the English; none of these names is used in the Spanish h1 or h2.
- **«Cuánto me siento a solas» / «nada a solas» / «completamente a solas».** Understood, and «a
  solas» keeps the reader without a gender, as the help wording does («no te quedes a solas con
  ello»). «nada a solas» is stiff (Minor below).
- **«aplicación de inversión»** for a trading app: clear, with «como las de criptomonedas». Keep.
- **«rutina a la vista»**: clear, and the lesson defines it («A la vista significa dos cosas»). Keep.
- **Links.** h2 names h3-m3-l1 «Actúa cuando responden a un límite con una amenaza», its title
  here; h3-m4-l1 «una lección sobre cómo responder a un retroceso» (a description of «Responde a
  un retroceso, suyo o tuyo»); the course «Casos difíciles y el largo plazo», its title here. h3
  names «Reconoce lo que no puede esperar» (h1-m1-l2), «Cuéntale a una persona lo que esto te
  cuesta» (h1-m4-l1), «Decide qué te toca decidir a ti» (h1-m3-l1), «Abre con un hecho y un
  sentimiento» (h2-m1-l2), «Ofrece ayuda de fuera una sola vez» (h3-m1-l2): each is the exact
  title. None differs.

## course.yml

Minor: the goal «puntuar cuánto te sientes a solas con esto» is fine; keep it in step with the
Minor change to the two lines in m1-l1 and m4-l3 if that change is made.

## h3-m1-l1

- (line 28) «La mayoría probó la terapia cognitivo-conductual, una terapia hablada.» English: "Most
  tested cognitive behavioural therapy, a talking therapy." "Test" is «poner a prueba» in these
  courses; «probó» alone reads "tried" or "tasted". **Write:** «La mayoría puso a prueba la terapia
  cognitivo-conductual, una terapia hablada.»
- (line 116) «Tacharla, porque una puerta que rechaza no ayuda a nadie.» English: "Cross it out,
  because a door that they refuse helps nobody." With no subject, the door is the one that refuses.
  **Write:** «Tacharla, porque una puerta que la persona rechaza no ayuda a nadie.»
- (line 130) «El primer curso de esta serie dice más en…» English: "The first course of this
  pathway says more in…" The site calls a pathway «itinerario» (`messages/es.json`, and the
  Spanish y2); «serie» in a course about screens reads as a TV series. **Write:** «El primer curso
  de este itinerario dice más en [Reconoce lo que no puede esperar](…).»
- Minor: (line 89) «de 0 (nada a solas) a 10 (completamente a solas)»: «nada a solas» is stiff.
  **Write:** «Cuánto me siento a solas con esto, de 0 (no me siento a solas) a 10 (me siento
  completamente a solas): ___.» (and the same in h3-m4-l3, line 41).
- Minor: (line 63) «de media» is the Spanish of Spain; «en promedio» is understood everywhere.
  **Write:** «…otras seis personas se ven afectadas en promedio.» Same in h3-m2-l1, line 66.
- Minor: (line 4) «alivió los problemas al acabar»: "by the end of treatment" is clearer as «al
  terminarla», but that makes the summary 302 characters; leave it unless another word is cut.

## h3-m1-l2

- (line 75) «Hazlo una sola vez, un día tranquilo, mientras hacen juntos algo corriente.» English:
  "…when the two of you are doing something ordinary." In Spain «hacen» is "they do" (the course
  uses no vosotros, so the plural verb has to go). **Write:** «Hazlo una sola vez, un día
  tranquilo, mientras haces con la persona algo corriente.»
- Minor: (lines 45, 51) «consejeros» for "counsellors": in Spain a «consejero» is a board member
  or a regional minister. **Write:** «unos orientadores enseñaron…» / «Unos orientadores
  enseñaron cada enfoque.» The same applies to «consejero» in h3-m2-l1 (lines 30, 74, 119):
  «un profesional de orientación».

## h3-m1-l3

- (line 112) «El primer curso de esta serie dice más en…» As in m1-l1. **Write:** «El primer curso
  de este itinerario dice más en [Reconoce lo que no puede esperar](…).»

## h3-m2-l1

- (line 34) «Si tienes miedo de la persona, habla con una línea de ayuda antes de comunicar nada.»
  English: "If you are afraid of the person, talk to a helpline before you report anything." The
  sentence follows a debt taken in your name: "report" is to report it (to the bank or the
  police). «comunicar nada» reads "say anything to anyone". **Write:** «Si tienes miedo de la
  persona, habla con una línea de ayuda antes de denunciar nada.»
- Minor: (line 66) «de media», see m1-l1.

## h3-m2-l2

- Minor: (line 61) «Al arreglarlo, le devuelve la decisión». English: "Her repair gives the
  decision back." The Spanish h2 calls a repair «reparación». **Write:** «Su reparación le devuelve
  la decisión, y el pacto la compromete a ella tanto como a él.»

## h3-m2-l3

- (line 60) «Para enseguida si la rutina trae amenazas, o si empiezas a tener miedo de la
  persona.» English: "Stop at once if the routine brings threats, or if you become afraid of the
  person." An imperative «para» at the head of a safety sentence can be read first as the
  preposition. **Write:** «Deja la rutina enseguida si trae amenazas, o si empiezas a tener miedo
  de la persona.» (the same words as `## Get help`, line 105).
- (line 33) «No conocemos ningún estudio que haya probado una rutina así.» English: "We know of no
  study that tested a routine like this." **Write:** «No conocemos ningún estudio que haya puesto a
  prueba una rutina así.»
- Minor: (line 29) «No le haces preguntas sobre él.» «él» can be the relative as well as the pact.
  **Write:** «No le haces preguntas sobre el pacto.»

## h3-m3-l1

Safety sentences checked word by word: the four sentences under `## Get help` (ask, stay in the
room or on the phone, call a helpline or a health worker today, decide nothing about money or
rules tonight, a safe place first and the call from there), the direct question, the WHO and NIMH
sentences, the section on a threat against you, the plan lines and the three questions. Nothing is
missing, added or reversed.

- Minor: (line 82) «Espera a ponerlo hasta que una línea de ayuda o un médico te haya ayudado a
  hacer un plan para tu seguridad.» «Espera a ponerlo hasta que» says "wait" twice. **Write:**
  «Antes de ponerlo, espera a que una línea de ayuda o un médico te haya ayudado a hacer un plan
  para tu seguridad.»
- Minor: (line 58) «…son de la OMS y del NIMH (EE. UU.).» says a little more than "follow"; it
  is accepted because «vienen de» or «siguen a» would pass the 200-character limit.

## h3-m3-l2

- (line 90) «La primera respuesta le da a él ese trabajo, y la tercera le da miedo de su padre.»
  English: "…and the third makes him afraid of his father." «darle miedo de alguien» is not
  Spanish. **Write:** «La primera respuesta le da a él ese trabajo, y la tercera hace que tenga
  miedo de su padre.»
- Minor: (line 57) «Al arreglarlo, nombra lo que comparten las dos.» English: "Her repair names
  what the two of them share." **Write:** «Su reparación nombra lo que comparten las dos.»
- Minor: (line 72) «el padre o la madre del niño» for "the other parent" loses "other". **Write:**
  «el otro padre o la otra madre del niño».

## h3-m3-l3

- (line 56) «No conocemos ningún estudio que haya probado una frase compartida.» English: "We know
  of no study that tested a shared sentence." **Write:** «No conocemos ningún estudio que haya
  puesto a prueba una frase compartida.»
- Minor: (lines 32, 44, 86, 91) the column «Frase y paré» mixes a noun and a verb, beside «Respondí
  más tarde» and «Dije más». **Write:** «Dije la frase y paré».

## h3-m4-l1

- (lines 98, 103) «¿Qué arreglo está completo?» / «Un arreglo nombra tu propio acto y se queda
  ahí.» English: "Which repair is complete?" / "A repair names your own act and stops there."
  «arreglo» as a noun reads "arrangement, deal"; the Spanish h2 calls this «reparación».
  **Write:** «¿Qué reparación está completa?» / «Una reparación nombra tu propio acto y se queda
  ahí.»
- (line 64) «El primer intento de Paula de arreglarlo falla.» English: "Nadia's first repair
  fails." **Write:** «La primera reparación de Paula falla.»
- (line 74) «Si las voces suben antes de cualquier arreglo, para y di…» English: "If voices rise
  before any repair, stop and say…" **Write:** «Si las voces suben antes de cualquier reparación,
  para y di: «Ahora no. Luego, hoy mismo».»

Facts checked: what the draw decided in each trial (who blocked at once and who waited two weeks;
who had the limit), «Alrededor de uno de cada cuatro mantuvo el bloqueo al menos diez de los
catorce días», 314, 161 and 265 minutes, 467 adults, 111 students: all as the English.

## h3-m4-l2

- Minor: (line 62) «Se rió» is written «Se rio» since the Ortografía of 2010. **Write:** «Se rio con
  los niños en el desayuno.»

## h3-m4-l3

- Minor: (line 41) «nada a solas», see m1-l1.
- Minor: (lines 16, 18) «de una forma más pequeña» is literal. **Write:** «…mientras el contacto
  sigue en menor medida.» / «…y el contacto sigue en menor medida.»
