# y1: language check fr, round 2

I checked the editor's record `reviews/y1/_translation-fr-fixes-r1.md` against the files. Then I
read every changed sentence and its paragraph again, beside the English.
`node scripts/check.mjs --course y1 --translations` reports 0 errors and nothing for `fr`.

Checks run again on all 12 lessons:

- The teen danger sentence, the teenager's own sentence and, in `y1-m4-l1`, the sentence about a
  friend are all still byte for byte as in `docs/help-wording.md` (compared with a script), in
  the same lessons and order as the English.
- Every round 1 finding is resolved in every place it occurred:
  - « L'autrice principale » and « l'université de cette autrice » replace both masculine forms in
    `y1-m2-l1`. No other « auteur » in the course refers to Hartstein.
  - « Ne t'attends donc pas à passer moins de temps sur ton téléphone » is in `y1-m3-l3`. No other
    "expect" occurs in the English.
  - Both « Écris sur l'écran » sentences in `y1-m2-l2` are now « ce que montrait l'écran ».
  - Both calques in `y1-m1-l3` are gone.
  - « veut te prendre / me prendre ton (mon) téléphone » replaces « tend la main vers » in all
    three places.
- The reader is still never given a gender. The new summary and lesson sentence in `y1-m2-l3`
  write « laissé ou laissée ».

## Rulings

- **The `y1-m4-l1` help block** now has four sentences before the fixed ones, in the English
  order:
  1. Something frightens you now, or someone threatens you or asks for pictures or money, and it
     is not your fault.
  2. Tell an adult you trust today, with the same four examples, even if you were told to keep it
     secret.
  3. If the first adult does not help, go to a second adult the same day.
  4. Do not answer, do not pay, send nothing more, delete nothing, and never screenshot, forward or
     show a sexual picture of anyone under eighteen, yourself included.

  No step is missing. « jamais » stands before each of the three verbs (« ne fais jamais de
  capture d'écran… : ne la transfère jamais, ne la montre jamais »), so none of the three can be
  read as allowed. Passed.
- **« sans attendre la fin des sept jours »** went only into the sentence whose English is "finish
  the seven days first". The other three sentences about waiting have their own English and stay
  right: `y1-m1-l1` "you do not need to wait", `y1-m2-l3` feedback "does not have to wait for day
  7", `y1-m4-l2` "That does not wait". Passed.
- **« me laisse moins bien »** names the list. It stays the list title everywhere (`y1-m2-l2`,
  `y1-m2-l3`, `y1-m4-l2`, `y1-m4-l3`), and the `y1-m2-l2` summary names that list, as the English
  "list what leaves you worse" does. The course goal translates a different English phrase
  ("Mark what leaves you feeling worse"), so it can differ. The course is consistent. Passed.
- **« Elle ajoutait »** (`y1-m2-l1`). This is a real problem, and it starts from my own round 1
  wording « conseillait ». The English is present tense ("advises", "adds"), and the 2016 statement
  is still the advice the lesson relies on. With the imperfect the advice reads as past, and
  « ajoutait que le besoin varie » mixes tenses. See the lesson below.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| y1-m1-l1 | pass | None |
| y1-m1-l2 | pass | Minor: a sentence now starts with a figure |
| y1-m1-l3 | pass | None |
| y1-m2-l1 | fail | « conseillait… ajoutait » turns current advice into past advice |
| y1-m2-l2 | pass | None |
| y1-m2-l3 | pass | None |
| y1-m3-l1 | pass | None |
| y1-m3-l2 | pass | None |
| y1-m3-l3 | pass | None |
| y1-m4-l1 | pass | None |
| y1-m4-l2 | pass | None (unchanged) |
| y1-m4-l3 | pass | None |

## y1-m2-l1

- (line 54) « En 2016, l'American Academy of Sleep Medicine, une société savante américaine de
  médecine du sommeil, conseillait 8 à 10 heures de sommeil par période de 24 heures entre 13 et 18
  ans. Elle ajoutait que le besoin varie d'une personne à l'autre. » English: "The American
  Academy of Sleep Medicine (2016) advises 8 to 10 hours of sleep in every 24 at ages 13 to 18. It
  adds that the need differs from person to person." The imperfect reads as past advice, and
  « ajoutait… varie » mixes tenses. **Write:** « Dans une déclaration de 2016, l'American Academy of
  Sleep Medicine, une société savante américaine de médecine du sommeil, conseille 8 à 10 heures de
  sommeil par période de 24 heures entre 13 et 18 ans. Elle ajoute que le besoin varie d'une
  personne à l'autre.[^paruthi-2016] »

## y1-m1-l2

Minor:

- (line 62) « 2 733 élèves et étudiants américains de 13 à 19 ans ont participé à deux
  expériences. » My round 1 wording puts a figure at the start of a sentence, which French
  typography avoids. **Write:** « Au total, 2 733 élèves et étudiants américains de 13 à 19 ans
  ont participé à deux expériences. »
