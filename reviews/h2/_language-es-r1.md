# h2: language check es, round 1

I read every English lesson and `course.yml` beside `translations/es/h2/`, safety sentences
first, then facts, then the Spanish on its own (neutral for Spain and Latin America, `tú`).

`node scripts/check.mjs --course h2 --translations`: `check: 0 errors, 0 warnings, 1 note`. No
line is about `es`. The one note is about an English source card (`cahill-2010`, abstract only).

Checks run with a tool on all 12 lessons:

- The danger sentence and the row `h` sentence of `docs/help-wording.md` are there byte for byte,
  once in each of the 12 lessons. Row `s` is there byte for byte in `h2-m2-l1` and `h2-m4-l3`
  and nowhere else, as in the English.
- `## Get help` stands where the English has it: first in `h2-m1-l1`, after `## Takeaway` in the
  other 11. It is named «Busca ayuda» in the text, as on the site (`lesson.help.title`).
- No vosotros, no leísmo of the reader, no exclamation mark, no dash as punctuation, no stray
  English outside the reserved labels. No adjective gives the reader a gender.
- Every footnote mark sits on the same sentence as in the English. Every number, age, year, time
  and percentage matches.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | The description switches from "una persona adulta" to "tu pareja" in one sentence (minor) |
| h2-m1-l1 | pass | None. Both changes in the opening help block accepted (rulings below) |
| h2-m1-l2 | pass | None. The feeling test sorts every example (ruling below) |
| h2-m1-l3 | pass | «tengo demasiado enfado» is stiff (minor) |
| h2-m2-l1 | pass | «Devolver es repetir lo que oíste» leaves out the say-back with a guess (minor) |
| h2-m2-l2 | pass | "trained helpers" as «profesionales con formación» (minor here, see h2-m4-l1) |
| h2-m2-l3 | pass | Same term (minor) |
| h2-m3-l1 | pass | None |
| h2-m3-l2 | pass | None |
| h2-m3-l3 | pass | None |
| h2-m4-l1 | fail | "Tested with trained helpers" became "tested with trained professionals", and the same lesson says that the helpers included students |
| h2-m4-l2 | pass | Elena and Amina go «a cenar» at about 18.40 where the English says "eat" (minor) |
| h2-m4-l3 | fail | Same as h2-m4-l1, in the explanation of question 4 |

## Rulings asked for

**"follows you" → «rastrea adónde vas»** (`h2-m1-l1`, line 12). Accepted. «te sigue» would read as
following on social media, and «rastrea» keeps the sense of control. The Spanish h1 already says
«rastrea dónde estás» for "tracks you" (`h1-m1-l2`), so the two courses agree. Physically
following someone is a way of tracking where they go, so nothing is lost. `h2-m3-l1` (line 130)
says «rastrear adónde vas» for "follow where you go", so the term is the same in both places.

**The reversed sentence** (`h2-m1-l1`, line 14): «Si hay un peligro inmediato, llama enseguida. Si
no, y si puedes, llama desde un lugar donde esta persona no pueda oírte.» Accepted. It says the
same two things with the same force: in immediate danger, call at once (with «enseguida», an
instruction, not a condition), and otherwise, if you can, call where the person cannot hear. The
English "but" already puts danger above privacy, and «Si no» only says so openly. Nothing is added:
the privacy advice was never meant to delay a call in danger. Putting danger first is the safer
order for a reader in a hurry.

**The feeling test** (`h2-m1-l2`, line 32): «Si después viene "que" o "como si"», with «con
"Siento" delante». It sorts every example of the lesson correctly:
- Guess, option 1 «Siento que te importa más ese juego que yo» is a verdict. Correct.
- Elena's «Siento que eres adicta» and the figure's «Siento que no te importa» are verdicts. Correct.
- Question 1: «Siento que ya no te importamos» and «Siento como si prefirieras…» are verdicts, and
  «El martes, en la mesa, sentí soledad» passes. Correct, and the explanation (line 104) names
  both triggers.
- Question 2: «Poner "Siento que" delante… no cambia nada». Correct.
- `h2-m4-l3` question 1: «Siento que ya no te importa mi familia» is caught. «Me puse triste» is a
  feeling word without «Siento», as "I was sad" is in English.
Spanish needs «que» where English can drop "that", so «que» covers both English triggers ("that"
and "you"), and «como si» covers "like". The feeling words as nouns («tristeza, preocupación,
soledad, enfado») fit after «Siento» and give the reader no gender.

**«soluciones»** for "fixing": accepted as the pattern name. Two sentences read oddly, see Minor
under `h2-m1-l1`.

**«devolución»** for the say-back and **«reproche»** for the sting: accepted. «devolución» never
stands near a bill, a purchase or money. The bill appears in `h2-m1-l1`, `h2-m3-l1` and
`h2-m4-l3`, and no say-back is named in those passages. «reproche» means the same as in the Spanish
h1 (`h1-m2-l1`, `h1-m3-l2`). One weak spot: the bare verb «devuelve(s) y pregunta(s)», with no
object, in `course.yml` (line 31) and in the summary and takeaway of `h2-m2-l3`. See Minor there.

**«el repaso»** for the check and **«Realista»** for "keepable": accepted, and the same everywhere
(`h2-m3-l1` test table, `h2-m3-l2`, `h2-m3-l3` question 1 «la prueba "realista"»).

**«cena»** for Elena and Amina's meal: accepted. The English itself writes "Dinner this week?" in
`h2-m1-l2`, so «cena» matches. No check question depends on which meal it is. Only one line has
a time near it: in `h2-m4-l2` they sit down at 18.30 and go «a cenar» about ten minutes later,
which is early for Spain and the Río de la Plata but possible. The English says "eat" there. See
Minor under `h2-m4-l2`.

**The fear line.** h2 uses one form for each English form, every time: «Si tienes miedo de cómo
reaccionará esta persona» for "of how this person will react" (`h2-m1-l1` twice, `h2-m1-l2`,
`h2-m2-l2`, `h2-m4-l2`), «…la persona» for "the person" (`h2-m1-l2` help), «…la persona que te
preocupa» (`h2-m2-l1`), «Si tienes miedo de esta persona / de la persona» where the English has
"afraid of this person / the person". The only subjunctive, «cómo reaccione una persona»
(`h2-m1-l3`), translates a different English sentence ("how a person reacts"). The Spanish h1
mixes «cómo reaccione la persona» (`h1-m2-l3`, `h1-m3-l1`, `h1-m3-l3`) and «cómo reaccionará la
persona» (`h1-m4-l2`). Both are correct Spanish. h2 needs no change. If the two courses are
aligned later, h1 is the one to change.

## Links to the third course

No Spanish h3 exists yet. These titles were written by the translator. They are not faults, but
they should be aligned with h3's Spanish titles when h3 is translated:

| es file, line | Spanish link text | Target | English link text |
| --- | --- | --- | --- |
| `h2-m3-l1.md`, 136 | Actúa cuando responden a un límite con una amenaza | `h3-m3-l1` | Act when a limit is met with a threat |
| `h2-m3-l3.md`, 117 | Actúa cuando responden a un límite con una amenaza | `h3-m3-l1` | Act when a limit is met with a threat |
| `h2-m4-l2.md`, 102 | una lección sobre cómo responder a un retroceso | `h3-m4-l1` | a lesson on answering a setback |
| `h2-m4-l3.md`, 52 | Casos difíciles y el largo plazo | course `supporting-an-adult-hard-cases` (h3 title) | Hard cases and the long run |

The links to the first course use the published Spanish h1 titles exactly («Reconoce lo que no
puede esperar», «Describe lo que ves, sin etiquetas», «Cuéntale a una persona lo que esto te
cuesta»).

## course.yml

- (line 4) «Un segundo curso para una persona adulta a la que le preocupa otra persona adulta, como
  tu pareja, un hijo o una hija ya mayor, tu padre o tu madre…». English: "A second course for an
  adult who is worried about another adult, such as a partner, a grown child, a parent…". The
  sentence starts in the third person and ends with "tu", which reads as a slip. **Write:** «Un
  segundo curso para ti, si te preocupa otra persona adulta: tu pareja, un hijo o una hija ya
  mayor, tu padre o tu madre, un hermano, una hermana o una amistad.»
- Minor: (line 31) «Durante cinco días, escucha a alguien cinco minutos. Solo devuelves y
  preguntas…». English: "On five days… You only say back and ask". "On five days" does not require
  five days in a row, and the bare «devuelves» is unclear before the lessons explain it. **Write:**
  «En cinco días, escucha a alguien cinco minutos. Solo devuelves lo que oyes y preguntas, y después
  cuentas dónde diste consejos.»

## h2-m1-l1

No fault. Safety block complete, in order, every sentence an instruction («no empieces», «busca
hoy ayuda para ti», «Pregúntale directamente qué quiere decir»).

- Minor: (line 79) «El "ahora no" de una persona adulta es una respuesta. Si Yara también hubiera
  rechazado…». English: "…is an answer, so if Yara had refused…". The split loses the "so" that links
  the two. **Write:** «El "ahora no" de una persona adulta es una respuesta, así que, si Yara también
  hubiera rechazado el sábado, David lo habría aceptado y habría vuelto a preguntar otra semana.»
- Minor: (line 79) «Después vuelve a caer en las soluciones». English: "he slips back into
  fixing". **Write:** «Después vuelve a caer en dar soluciones». Also (line 61) «el módulo 2 responde
  a las soluciones» → «el módulo 2 responde al patrón de las soluciones».
- Minor: (lines 98, 102) «me estoy enfadando», «me dura el enfado» are fine in Spain and understood
  in Mexico and Argentina, where «enojo» is more usual. Keep them: the Spanish h1 also uses
  «enfadada».

## h2-m1-l2

No fault.

- Minor: (line 4) «Creemos que una primera frase con «siempre» provoca una defensa». English: "with
  'you always'". **Write:** «Creemos que una primera frase con «tú siempre» provoca una defensa.»
- Minor: «Te echo de menos» (lines 15, 51, 61, 95) is more usual in Spain. Mexico and Argentina
  say «te extraño», but both understand it, and the Spanish h1 uses «echo de menos». Keep it.

## h2-m1-l3

No fault.

- Minor: (line 77) «el momento pasa, o tengo demasiado enfado para hablar». English: "or I am too
  angry to speak". It avoids a gender but reads stiffly. **Write:** «el momento pasa, o el enfado no
  me deja hablar.»
- Minor: (line 58) «La factura que llegó el lunes vuelve a recoger tu juego». English: "lists your
  game again". **Write:** «La factura que llegó el lunes vuelve a incluir tu juego.»

## h2-m2-l1

No fault of safety or fact.

- Minor: (line 28) «Devolver es repetir lo que oíste, como una afirmación.» English: "To say back is
  to return what you heard, as a statement." «repetir» does not cover the say-back with a guess,
  which the next paragraph introduces. **Write:** «Devolver es decirle a la persona lo que oíste,
  como una afirmación.»
- Minor: (line 44) figure label «Reproche: «Importan más extraños.»» is not natural Spanish, even as
  a short label. **Write:** «Reproche: «Unos extraños importan más.»»
- Minor: (line 42) «Con suposición: «El resto es duro.»» The dialogue and Nina's correction use
  «difícil» («Difícil no. Vacío.»). **Write:** «Con suposición: «El resto es difícil.»»
- Minor: (line 71) «una forma de conversar que usan profesionales con formación para ayudar».
  English: "that trained helpers use". See h2-m4-l1. **Write:** «una forma de conversar que usan
  personas formadas para ayudar.»
- Minor: (line 113) «cuando se haya sentido escuchada». English: "when she has been heard".
  **Write:** «cuando la hayas escuchado.»

## h2-m2-l2

No fault of safety or fact.

- Minor: (line 34) «la habilidad viene de profesionales con formación». English: "the skill is
  borrowed from trained helpers". **Write:** «la habilidad viene de personas formadas para ayudar».
- Minor: (line 103) «para ayudarle a empezar» is leísmo, usual in Spain only. **Write:** «para
  ayudarlo a empezar».

## h2-m2-l3

No fault of safety or fact. The exception sentence is kept: «Si habla de morir o de hacerse daño,
para el ejercicio.»

- Minor: (line 60) «se crearon para profesionales con formación, y los profesionales tampoco los
  consiguen siempre». English: "were made for trained helpers, and helpers do not always manage them
  either". **Write:** «se crearon para personas formadas para ayudar, y ni siquiera ellas los
  consiguen siempre.»
- Minor: (lines 4, 112) «solo devuelve y pregunta». **Write:** «solo devuelve lo que oyes y
  pregunta». Also (line 4) «Durante cinco días» for "On five days" → «En cinco días».

## h2-m3-l1

No fault. The limit stays an act of the reader's; the threats and the phone check stay named as
control; «Si tienes miedo de esta persona, no le digas ningún límite» is an instruction.

- Minor: (line 81) «CRAFT (siglas en inglés de refuerzo comunitario y entrenamiento familiar)» adds
  a gloss that the English does not have here (it has it in h2-m4-l1). It is correct and harmless.
  Keep it or cut it.

## h2-m3-l2

No fault. «nevera» is understood in all three cities (Argentina says «heladera», Mexico
«refrigerador», and both know «nevera»). The call that is always answered and the test call are
kept.

## h2-m3-l3

No fault. "Stop at once" stays «para enseguida»; the blocked door and the broken plate send the
reader to help «hoy».

## h2-m4-l1

- (line 18) «Las habilidades se probaron con profesionales con formación y para otros problemas».
  English: "The skills were tested with trained helpers and for other problems". The English says
  "helpers" because the trials included students (line 37: «iban desde estudiantes hasta psicólogos
  con experiencia»). «profesionales» says more than the source and contradicts the same lesson.
  **Write:** «Las habilidades se probaron con personas formadas para ayudar y para otros problemas,
  y los efectos fueron pequeños.»
- Same fix in the other places that say who the skills were tested with:
  - (line 4) **Write:** «…dirigidos por personas formadas para ayudar.»
  - (line 59) **Write:** «Una persona formada para ayudar y un paciente, o un terapeuta y un
    familiar»
  - (line 94, the right answer) **Write:** «Se probó con personas formadas para ayudar, para cosas
    como el alcohol. Los efectos fueron pequeños.»
  - (line 97) **Write:** «Las revisiones encontraron beneficios pequeños que se iban perdiendo, con
    personas formadas para ayudar y pacientes.»
  - (line 115) **Write:** «Estas habilidades se probaron con personas formadas para ayudar, para
    otros problemas, y no prometen nada sobre lo que hace la otra persona. Las usamos para tener
    conversaciones más tranquilas.»
- Minor: (line 43) «entre el 40% y el 86%» could be written «entre el 40 % y el 86 %» to follow the
  RAE. Either is understood.

Everything else matches: 97 trials, 2010, 41 and 4 trials, 14 studies, 691 relatives, 12 weak, 38
relatives, 13 parents, "no clear difference", "did no better" («no dio mejor resultado»), "we found
no test" («No encontramos ningún estudio»), "not shown to work" («no está demostrado que
funcione»). «juego de apuestas» for gambling avoids a clash with the game.

## h2-m4-l2

No fault. The exception to the stop rule is kept: in question 3 the right answer is still «Quedarte,
preguntarle directamente qué quiere decir, y buscar ayuda hoy», and the last line says «el
temporizador deja de contar».

- Minor: (lines 54, 70) «cerca del sitio donde van a cenar», «Se van a cenar». English: "where they
  will eat", "They go to eat". At 18.40 «cenar» is early for Spain and Argentina. **Write:** «Se
  sientan en un banco cerca del sitio donde han quedado para cenar.» and «Después entran a cenar.»
  This keeps «cena» but makes the time a meeting time rather than the time of the meal.
- Minor: (line 30) «Casi todos los diez minutos son de Amina.» **Write:** «La mayor parte de los
  diez minutos es de Amina.»
- Minor: (line 118) «la conversación mereció la pena» (Spain). h2-m4-l1 says «vale la pena».
  **Write:** «la conversación valió la pena.»

## h2-m4-l3

- (line 100) «Las habilidades se probaron con profesionales con formación para otros problemas».
  English: "The skills were tested with trained helpers for other problems". Same fault as
  h2-m4-l1. **Write:** «Las habilidades se probaron con personas formadas para ayudar, para otros
  problemas, con efectos pequeños, y no prometen nada sobre su juego.»
- Minor: (line 22) «desde aquel día en la entrada». English: "the evening in the hallway".
  **Write:** «Han pasado cinco semanas desde aquella tarde en la entrada.»
