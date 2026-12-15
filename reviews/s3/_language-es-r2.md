# s3: language check es, round 2

Checked against `reviews/s3/_language-es-r1.md` and the editor's record
`reviews/s3/_translation-es-fixes-r1.md`. Each changed lesson was read again, beside the English.
`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, no line about `es`.

Checked by tool:

- **Fixed sentences.** The danger sentence and the sentence for an adult about themselves are still
  exact (`grep -cxF`), once each, in all 12 lessons. `## Get help` stands first in `s3-m4-l1` and
  after `## Takeaway` elsewhere, as in the English.
- **Doctor rule.** «tus relaciones o tu ánimo» appears in every lesson, unchanged.

Round 1 findings, all resolved in every place they occurred:

- **"Test".** «poner a prueba» stands in `s3-m1-l3` (heading and right answer), `s3-m2-l2`,
  `s3-m3-l1` (caption and line 67), `s3-m3-l3` («no puso a prueba la espera»), `s3-m4-l3`, and in
  `course.yml`, `s3-m2-l3` and `s3-m4-l1`. «probar» is left only where the English says "try", and
  in «método probado» for "proven method". No «probar» meaning "test" is left.
- **"Lazy".** `s3-m3-l1`: «débil» o «pura pereza».
- **`s3-m2-l2`.** The figure alt now has «de cerca de un año», and the line reads «Quería que lo
  supieras».
- **Stop instructions.** `s3-m4-l2`: «interrumpe la prueba» and «**Detén la prueba si te da miedo.**»
  The rule's body now has «detente y mira»; `s3-m3-l2` now has «detente ahí». None of the four can
  read as "for". No imperative «para» is left.
- **`s3-m4-l1`.** «Los dos, siempre con el móvil» in the guess and the dialogue: Lucía now blames
  the other two, so Mateo's answer and «también vale para ella» make sense again. Try it has «Si tu
  pareja controla tu móvil». In the help block, «desde un móvil, un ordenador o una computadora que
  no revise, como los de un amigo o una amiga» is complete and agrees («los de»). Every reader finds
  their word. The block is still four complete sentences, with every step of the English: what
  control is, fear as a reason, no rule and help first, and a safe device.
- **Crisis and chatbot.** The APA sentence and «Un chatbot no es el lugar al que llevar una crisis.
  Acude a una persona…» in `s3-m2-l2`, step 2 of its Try it, and check 3 of `s3-m2-l3` are unchanged
  and correct.
- **Right answers.** Every right answer still follows from its lesson. `s3-m1-l3` check 3 now
  matches its heading «Lo que se puso a prueba». In `s3-m3-l3`, «quedarse en una hora» and «Respetar
  la hora completa» go together.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | s3-m4 summary mixes a list of nouns with a verb |
| s3-m1-l1 | pass | |
| s3-m1-l2 | pass | |
| s3-m1-l3 | pass | |
| s3-m2-l1 | pass | |
| s3-m2-l2 | pass | |
| s3-m2-l3 | pass | |
| s3-m3-l1 | pass | |
| s3-m3-l2 | pass | |
| s3-m3-l3 | pass | |
| s3-m4-l1 | fail | UN Women sentence: «están que» |
| s3-m4-l2 | pass | |
| s3-m4-l3 | pass | |

## course.yml

- (s3-m4 summary) «Las palabras para proponer una regla para el móvil en un tiempo compartido, cinco
  ratos compartidos para ponerla a prueba, y vuelves a tomar tus primeros números.» English: "The
  words to propose one phone rule for shared time, five shared times to test it, and your first
  numbers taken again." Two items are nouns and the last is a verb in «tú», so the list does not hold
  together. My round 1 wording caused this. **Write:** «Las palabras para proponer una regla para el
  móvil en un tiempo compartido, cinco ratos compartidos para ponerla a prueba, y tus primeros
  números, medidos otra vez.»

## s3-m4-l1

- (When it is not a phone rule) «Entre ellas están que tu pareja vigile en todo momento dónde estás y
  con quién, te exija tus contraseñas o te aparte de tus amistades y de tu familia.» English: "Among
  them are a partner who monitors where you are and who you are with at all times, demands your
  passwords, or keeps you from friends and family." The content matches the English and the card
  (`unwomen-2026-signs-relationship-abuse`): monitoring at all times, passwords, keeping you from
  friends and family. Nothing is added or dropped. «tu pareja» also removes the "a couple" reading.
  The problem is grammar: «que» clauses take a singular verb, so «están que» reads wrong. **Write:**
  «Entre ellas está que tu pareja vigile en todo momento dónde estás y con quién, te exija tus
  contraseñas o te aparte de tus amistades y de tu familia.»
