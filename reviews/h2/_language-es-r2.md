# h2: language check es, round 2

I read the editor's record (`reviews/h2/_translation-es-fixes-r1.md`). Then I read every changed
lesson again beside the English, as new text, and checked each round 1 finding in every place it
occurred.

`node scripts/check.mjs --course h2 --translations`: 0 errors, 0 warnings, 1 note. The note is
about the English card `cahill-2010`. No line is about `es`.

Safety, checked again with a tool on all 12 lessons:

- The opening `## Get help` of `h2-m1-l1` is still first and complete, with the same four
  paragraphs as in round 1.
- The danger sentence and the row `h` sentence are there byte for byte, once in every lesson.
  Row `s` is there in `h2-m2-l1` and `h2-m4-l3` only, as in the English.
- «Pregúntale directamente qué quiere decir» (or «preguntarle directamente…») is in the same five
  lessons as "ask them directly what they mean": `h2-m1-l1`, `h2-m1-l2`, `h2-m2-l1`, `h2-m2-l2`
  and `h2-m4-l2`.
- The fear lines did not change.

YAML: `course.yml` and the figure in `h2-m4-l1` both parse. The description reads as I
recommended. The `alt` is 198 characters and says what the English says: helpers with patients or
relatives, and your home with two relatives, one talk and a screen. «la consulta de un
profesional» translates "a professional's office" and «profesionales sanitarios» translates
"health workers". Both are right. No «profesionales con formación» is left.

All round 1 findings are resolved, including the description of `course.yml` and the say-back
with a guess in `h2-m2-l1` (now «Devolver es decirle a la persona lo que oíste»). Two of the
corrections created new problems, and both are listed below. The first came from my own round 1
wording.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | «En cinco días» can be read as "within five days" |
| h2-m1-l1 | pass | |
| h2-m1-l2 | pass | |
| h2-m1-l3 | pass | |
| h2-m2-l1 | pass | |
| h2-m2-l2 | pass | |
| h2-m2-l3 | fail | Same «En cinco días», in three places |
| h2-m3-l1 | pass | |
| h2-m3-l2 | pass | |
| h2-m3-l3 | pass | |
| h2-m4-l1 | fail | «formadas para ayudar y para otros problemas» joins the wrong words |
| h2-m4-l2 | pass | |
| h2-m4-l3 | pass | |

## course.yml

- (line 31) «En cinco días, escucha a alguien cinco minutos.» English: "On five days, listen to
  someone for five minutes." At the start of a sentence, «En cinco días» reads as "within five days"
  or "five days from now", so the reader could do the exercise once. My round 1 wording caused
  this. **Write:** «En cinco días distintos, escucha a alguien cinco minutos. Solo devuelves lo que
  oyes y preguntas, y después cuentas dónde diste consejos.»

## h2-m2-l3

- (line 4) «En cinco días, escucha a alguien cinco minutos, solo devuelve lo que oyes y pregunta…».
  Same fault. **Write:** «Practica los dos recursos de escucha donde hay poco en juego. En cinco
  días distintos, escucha a alguien cinco minutos, solo devuelve lo que oyes y pregunta, y cuenta
  dónde diste consejos.»
- (line 72) «En cinco días, escucha a una persona durante cinco minutos.» **Write:** «En cinco días
  distintos, escucha a una persona durante cinco minutos.»
- (lines 5, 112) «durante cinco minutos en cinco días». These are less ambiguous after «cinco
  minutos», but they should use the same words. **Write:** «Escuchar a alguien durante cinco minutos
  en cinco días distintos, usando solo devoluciones y preguntas abiertas, y contar dónde diste
  consejos.» and «Durante cinco minutos en cinco días distintos, solo devuelve lo que oyes y
  pregunta, y después cuenta tus propios consejos.»

## h2-m4-l1

- (line 18) «Las habilidades se probaron con personas formadas para ayudar y para otros problemas, y
  los efectos fueron pequeños.» English: "The skills were tested with trained helpers and for other
  problems, and the effects were small." After the fix, «y para otros problemas» attaches to
  «formadas», so the sentence reads "people trained to help and for other problems". **Write:**
  «Las habilidades se probaron para otros problemas, con personas formadas para ayudar, y los
  efectos fueron pequeños.»

Lines 94 and 115, and `h2-m4-l3` line 100, have a comma before «para…». They read correctly and
need no change.
