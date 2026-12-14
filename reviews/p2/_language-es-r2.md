# p2: language check es, round 2

Checked: every finding of `_language-es-r1.md` against `translations/es/p2/` and the editor's record `_translation-es-fixes-r1.md`. Each changed sentence was read again in its paragraph, beside the English.

`node scripts/check.mjs --course p2 --translations`: no line about `es`.

Safety, checked again with a tool in all 12 lessons:
- The danger sentence and the parent's sentence under `## Get help` match `docs/help-wording.md` byte for byte.
- The p1 doctor rule appears once in every lesson, with no condition of frequency.
- "No device from a child's hands" is unchanged in every place it appears (m1-l1 1, m2-l3 2, m4-l2 2, as in the English). «nunca en el móvil propio de un adolescente» is still in m3-l1. The phone may be taken from its night place «a cualquier hora, sin pedir permiso» (m4-l2, lines 30, 70, 115). «Puedes despertarnos a cualquier hora» is still in m4-l2.
- m1-l2 line 56 and m1-l3 line 79 now say «miedo de otra persona que esté allí», in the same words. These are the only two places where the English sentence occurs. The remaining «de la casa» (m1-l2 line 92, m3-l3 line 51) translate "the other adult at home" and "any adult at home", so they are right.

Round 1, resolved as written:
- course.yml lines 12 and 50, and the m4-l2 goal: the word order.
- m1-l1: the neutral friend (lines 24, 29, 44), with no «amiga» left anywhere; «todo el tiempo» (also in m1-l2).
- m1-l3: «eligieron «dejar»: la tacharon»; «a más tardar» in all five places, with no «como tarde» left; «dibuja la hoja»; «Te proponemos».
- m2-l2: «No esperes…» as its own sentence.
- m3-l1: «se asociaba con» in all four places; line 26 «no con menos» agrees.
- m3-l2: «No es para regañarte».
- m3-l3: «Ana cuenta tres»; «Es nuestra opinión».
- m4-l1, line 95.
- m4-l3: «segunda semana después del final»; «a la vez».
- m4-l2: «Esta hora la eligió esta familia». In the odds-ratio sentence, 1,79 appears nowhere else in the lesson.

None of these corrections broke agreement or meaning around them.

## Rulings on the two points not applied

**p2-m2-l3, «la versión de los autores».** The editor is right. The English body says "which we read as the authors' manuscript". The footnote and the source card (`evidence/sources/allcott-2022.yml`) say "the authors' manuscript of 7 March 2022" and "final manuscript", never "accepted". So «ya aceptada por la revista» would add a claim. «que leímos en la versión de los autores» is accurate and cannot be read as handwriting. Keep it. In p2-m1-l1, «ya aceptada por la revista» stays, because that footnote says "the authors' accepted manuscript".

**p2-m4-l2, figure.** See below.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| p2-m1-l1 | pass | Minor only |
| p2-m1-l2 | pass | |
| p2-m1-l3 | pass | |
| p2-m2-l1 | pass | |
| p2-m2-l2 | pass | |
| p2-m2-l3 | pass | |
| p2-m3-l1 | pass | |
| p2-m3-l2 | pass | |
| p2-m3-l3 | pass | |
| p2-m4-l1 | pass | |
| p2-m4-l2 | fail | Fact: the gloss «razón de probabilidades» names a risk ratio, which is the error the sentence is meant to prevent (my own round-1 wording) |
| p2-m4-l3 | pass | |

## p2-m4-l2

- (line 64) «La revisión expresa esta relación con una «odds ratio» (razón de probabilidades) de 1,79, lo que no significa que 1,79 veces más niños durmieran demasiado poco.» My round-1 wording was wrong here. «Razón de probabilidades» means "ratio of probabilities", which is a risk ratio, so the gloss brings back the reading the sentence rules out. Spanish has no gloss a parent reads correctly in every country («razón de momios» is Mexican). Name the measure and say what it is not. **Write:** «La revisión expresa esta relación con una medida estadística llamada «odds ratio», que vale 1,79. Eso no significa que 1,79 veces más niños durmieran demasiado poco.»
- (line 46) The label «Al otro lado, fuera de alcance» does not say "of the room". **Write:** label «Al fondo del cuarto, fuera de alcance» (37 characters; «cuarto» is understood in Spain and Latin America).
- (line 37) Make the matching alt fit by joining the two "before" points. **Write:** «Una línea de la cama a otra habitación, con cuatro puntos. Antes, el móvil de Elías en la cama y el de Ana junto a la cama. Al fondo del cuarto, fuera de alcance. El estante de la entrada, ahora.» (195 characters)

## Minor

- course.yml line 4 and p2-m1-l1 line 72: my round-1 addition «una sola cosa nueva en casa» repeats «en casa» from earlier in the same sentence. **Write:** «…siete días para probar una sola cosa nueva.»
