# y2: language check fr, round 3

`node scripts/check.mjs --course y2 --translations` and `--course t1 --translations` print no line about `fr`. All `source_hash` values are current, including `y2-m2-l3` and `t1-m3-l2`.

I read every sentence where « robot conversationnel » now stands:

- Agreement holds throughout (« il », « le robot », « ces robots », « leur »).
- On its own, « robot » appears only right after the full term (y2-m3-l2 lines 12, 107 and 115), so it cannot be read as a machine with arms.
- The lesson's definition is intact: « Certaines personnes disent qu'un robot conversationnel est un ami, ou qu'il vaut un conseiller, c'est-à-dire une personne formée pour écouter et aider. »
- « compagnon virtuel » / « plateforme de compagnons virtuels » covers the companion apps.
- Each right answer still follows from its lesson (y2-m3-l2 Q1 to Q3, y2-m3-l3 Q3, y2-m4-l3 Q3, t1-m3-l2 lines 94 and 101).

`y2-m2-l3`, step 2: « Si tu ne l'as pas testé dans la première leçon de ce module, demande… » says what the corrected English says.

« trois heures »: none is left that reads as three hours or as 3 o'clock. The course.yml challenge and `y2-m1-l1` lines 4, 15 and 30 are fixed. Every remaining case has a possessive, is followed by a list of clock times, or stands in a sentence that makes the times clear, as ruled in round 1.

| File | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| y2-m1-l1 | pass | |
| y2-m2-l3 | pass | |
| y2-m3-l1 | pass | |
| y2-m3-l2 | fail | The alt text lost « Deux colonnes », which the English has |
| y2-m3-l3 | pass | |
| y2-m4-l3 | pass | |
| t1-m3-l2 | pass | |

## y2-m3-l2

- (line 47) alt: "Un robot conversationnel répond aussitôt, tendait à donner raison en test, ne peut pas venir. Une personne de confiance dort peut-être, peut te contredire, rester et t'accompagner vers l'aide." The English alt begins "Two columns." (`courses/y2/lessons/y2-m3-l2.md`, line 49), so the French cannot drop it: a screen reader user loses the layout of the figure. **Write** (200 characters): Deux colonnes. Le robot conversationnel répond aussitôt, tendait en test à donner raison, ne peut venir. La personne de confiance dort peut-être, peut te contredire, rester, t'accompagner vers l'aide.
