# s3: language check fr, round 2

I compared each file with the French as it was before the fixes and with the English, and read every
changed lesson again as a whole. Safety: both fixed sentences match `docs/help-wording.md` exactly
(`grep -xF`), once each, in this order, in all 12 lessons. `s3-m4-l1` still opens with `## Get help`
before the guess, and that block is unchanged and complete. Every sentence about a crisis and a
chatbot or companion app is as the English says it. In `s3-m2-l2` the APA sentence now says that the
chatbots' ability is limited and unpredictable. `node scripts/check.mjs --course s3 --translations`
shows no line about `fr`; its 9 errors are all in `translations/ar/s3/`.

"Routine" and "habit" now follow the English: « routine » stands in all 15 places, and « habitude »
is kept for "habit" and for « l'ancienne habitude ». « routine » and « habitude » are both feminine, so
the pronouns and past participles around them (« vous l'avez gardée », « la marquez-vous ») still
agree. In `s3-m3-l1`, the definition (line 25), the try-it steps and the three check questions keep
the two words apart: "a changed routine" in the sense of a schedule is now « un changement
d'organisation », so the word « routine » means only the change. Each right answer still follows
from the lesson.

**Alt text in `s3-m2-l2`: I accept « Peu après une conversation ».** The first point of the figure was
measured straight after one chat, and the item label still says « Minutes après ». "Shortly after"
says what the figure shows.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| s3-m1-l1 | pass | |
| s3-m1-l2 | pass | |
| s3-m1-l3 | pass | One « Noter ses progrès » left in a check answer (Minor) |
| s3-m2-l1 | pass | |
| s3-m2-l2 | pass | Figure label « un moins bon bien-être » (Minor) |
| s3-m2-l3 | pass | |
| s3-m3-l1 | pass | |
| s3-m3-l2 | pass | |
| s3-m3-l3 | pass | |
| s3-m4-l1 | pass | |
| s3-m4-l2 | pass | |
| s3-m4-l3 | pass | |

## s3-m1-l3

- Minor: (line 100) "« Personne ne l'a testé. Noter ses progrès a aidé pour des objectifs de santé,
  alors je le teste sur moi-même. »" English: "Records helped with health goals". The same English word
  is now « tenir un relevé » at lines 46 and 103, and the explanation of this question uses it.
  **Write:** « Personne ne l'a testé. Tenir un relevé a aidé pour des objectifs de santé, alors je le
  teste sur moi-même. »

## s3-m2-l2

- Minor: (line 43) "label: L'usage pour la compagnie allait avec un moins bon bien-être". English: "Use
  for company went with lower wellbeing". Line 28 now says « un bien-être plus faible ». The label has
  the same awkward phrase, and the fix fits the limit (56 characters). **Write:** « L'usage pour la
  compagnie allait avec moins de bien-être »
