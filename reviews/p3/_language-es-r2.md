# p3: language check es, round 2

Checked against `reviews/p3/_language-es-r1.md` and the editor's record `reviews/p3/_translation-es-fixes-r1.md`. I read each changed lesson again from start to end beside its English: m1-l1, m1-l3, m2-l1, m2-l2, m3-l1, m3-l2, m3-l3, m4-l2 and m4-l3.

`node scripts/check.mjs --course p3 --translations`: no line about `es`.

Safety, checked again:
- The fixed sentences under `## Get help` match `docs/help-wording.md` byte for byte. They appear in the same 13 lessons as in the English, and in the same place: first only in m2-l2.
- No `## Get help` section holds a digit.
- The opening block of `p3-m2-l2` is complete and stands before the guess.
- The four exceptions (m1-l1, m1-l3, m2-l3, m2-l4) are identical, word for word.
- Two course-specific help lines changed, and both say what the English says:
  - m3-l1 line 103: «Si tienes miedo de la madre o del padre de la otra casa, o si el contacto con esa persona no es seguro para ti, no empieces esta conversación.» English: "If you are afraid of the other parent, or if contact with them is not safe for you, do not start this talk."
  - m3-l3 line 122: «Si tienes miedo del otro adulto, no tengas esta reunión.» English: "If you are afraid of the other adult, do not hold this meeting."

The three cards: «ficha» appears only in m2-l2 (8 places), «cartel» only in m3-l2 (and its three check questions) and in m4-l3 check question 3, and «tarjeta» only in m2-l4. No lesson names another lesson's card with the wrong word. The words around each change still agree: «la ficha donde la encuentres», «escrita antes de necesitarla», «El cartel… Lo leen juntos», «lo guardo». Each right answer still follows from its lesson: m2-l2 guess, m3-l2 guess and questions 2 and 3, m4-l3 question 3.

Caption of m2-l1, 200 characters: «EE. UU., 2020, de 9 a 17 años que callaron algo quizá dañino en internet; se podía dar más de un motivo. De diez, no se muestran: miedo a la policía 15, sentirse culpable 15, y tres con un 8% o menos.» Nothing the English caption states is missing:
- the country and the year;
- who was asked: ages 9 to 17 who told no one («callaron»); the figure title supplies «jóvenes»;
- a potentially harmful experience online;
- several reasons allowed;
- ten reasons in all;
- the two reasons at 15%, both named;
- three reasons at 8% or less.

All other round-1 findings are resolved in every place they occurred: «progenitor» (5 places), «lo dejan en mal lugar», the 15% sentence, «sacar él mismo el tema», «Vamos, dilo», and all Minor points. The editor left «enfadarse» in m1-l2, m4-l1 and m4-l2. I accept that: it was not a finding.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p3-m1-l1 | pass | |
| p3-m1-l2 | pass | |
| p3-m1-l3 | pass | |
| p3-m2-l1 | pass | |
| p3-m2-l2 | pass | |
| p3-m2-l3 | pass | |
| p3-m2-l4 | pass | |
| p3-m3-l1 | pass | |
| p3-m3-l2 | pass | |
| p3-m3-l3 | pass | |
| p3-m4-l1 | pass | |
| p3-m4-l2 | pass | |
| p3-m4-l3 | pass | |

No open problem.
