# p2: language check fr, round 2

Checked against `_language-fr-r1.md` and the editor's record `_translation-fr-fixes-r1.md`. Every round 1 finding was searched for in `course.yml` and all 12 lessons, and every changed sentence was read again in its context, beside the English.

`node scripts/check.mjs --course p2 --translations`: no line about `fr`. The 4 errors are `help.wording` in `translations/fa/p2/` and belong to another translator.

Safety, checked again with a tool and by reading:
- The danger sentence and the parent's sentence are byte for byte the same as `docs/help-wording.md` in 12 of 12 lessons.
- No lesson opens with `## Get help`, in English or in French.
- The p1 doctor rule appears in 12 of 12 lessons, with no condition of frequency.
- No device is taken from a child's hands: m1-l1, m2-l3, m3-l1 and m4-l2.
- Never on a teenager's own phone: m3-l1.
- The child may always take the phone to reach help: m4-l2, in the lesson, Try it, the check explanation and Get help.
- « une autre personne qui s'y trouve » appears in m1-l2 and m1-l3, the only two places where the English has that sentence.

Round 1 findings that are resolved everywhere:
- None of these is left anywhere: « qui y vit », « sont de nous », « à nous », « allait avec », « version manuscrite », « point du jour », « chances », « s'est perdue » / « se sont perdues », « ton/mon amie », « toutes les quelques », « regardez la télévision ».
- Every list of the three choices says « arrêter ». « abandonner » remains only in two quiz distractors (m3-l3 line 79, m4-l3 line 14), which is correct.
- The sentence about the 1.79 odds ratio is the one from ruling 1.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| p2-m1-l1 | pass | |
| p2-m1-l2 | pass | |
| p2-m1-l3 | pass | Minor: « révision » no longer matches m1-l2 for the same trial |
| p2-m2-l1 | pass | |
| p2-m2-l2 | pass | Minor: shortened figure label (ruling below) |
| p2-m2-l3 | pass | |
| p2-m3-l1 | pass | |
| p2-m3-l2 | fail | Round 1 fix broke a list: « une promenade, un trajet en bus, en cuisinant ensemble » |
| p2-m3-l3 | pass | |
| p2-m4-l1 | pass | Shortened figure items accepted (ruling below) |
| p2-m4-l2 | fail | Round 1 wording in a safety sentence is not well formed: « Une exception vaut sans rien demander » |
| p2-m4-l3 | pass | |

## Rulings on the shortened wording

**p2-m2-l2, figure label (line 36), « Elle touche la 1re image. Personne ne l'a choisie pour elle. »** This is acceptable, and « 1re » is correct French. A figure label is read fast, though, and screen readers do not always say « première ». The full word fits in 55 characters if "pour elle" goes. It can go, because the timeline already says the list was Rami's. Minor, not required. **Write:** « Elle touche la première image. Personne ne l'a choisie. »

**p2-m4-l1, figure items (lines 40 and 41), « Enfants et adolescents : … »** These are accepted. In a two-column figure, a label followed by a colon reads as a heading for the statement. It is no longer a dangling apposition, and it keeps "sleep health" and "in general" from the English. No change.

## p2-m3-l2

- (line 80) « Choisissez un moment calme, loin des écrans : une promenade, un trajet en bus, en cuisinant ensemble. » English: "a walk, a bus ride, cooking together". The round 1 Minor put a gerund into a list of nouns, so the list no longer agrees. **Write:** « Choisissez un moment calme, loin des écrans : une promenade, un trajet en bus, un moment à cuisiner ensemble. »

## p2-m4-l2

- (line 30) « Une exception vaut sans rien demander : toute personne qui a le moral très bas la nuit peut reprendre son téléphone… » English: "One exception needs no asking". This is my round 1 wording, and it is not well formed: the infinitive « demander » has no subject that fits « une exception ». The rule after the colon is complete and correct. **Write:** « Une exception ne demande aucune permission : toute personne qui a le moral très bas la nuit peut reprendre son téléphone sur l'étagère, à n'importe quelle heure, pour joindre de l'aide ou une personne de confiance. »

## p2-m1-l3

- Minor: (line 75) « ne prévoyait aucune révision ». Since m1-l2 now says « Le plan n'avait ni rappel ni moment pour y revenir » about the same trial, use the same words. **Write:** « Le seul essai d'un plan familial que nous ayons trouvé ne prévoyait aucun moment pour y revenir. »
