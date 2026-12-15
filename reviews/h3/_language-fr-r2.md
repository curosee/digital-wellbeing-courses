# h3: language check fr, round 2

I checked every round 1 finding against `translations/fr/h3/` after the fixes recorded in
`_translation-fr-fixes-r1.md`, in every place it occurred. I then read each changed lesson as new,
beside the English: all of `h3-m3-l1`, and each changed sentence in its paragraph and against the
questions that depend on it in the other seven.

`node scripts/check.mjs --course h3 --translations` reports nothing about `fr`. All 7 errors are
in `translations/fa/h3/`.

Safety, checked with a tool after the fixes:

- All 12 lesson `source_hash` values match the English files, and no lesson changed its number of
  lines.
- The danger sentence and row `h` are byte for byte, once in each of the 12 lessons. Row `s`
  appears once, in `h3-m1-l3` only. The two child sentences appear once each, in `h3-m3-l2` only.
  That is the English count in each lesson. `## Get help` stands first in `h3-m3-l1` and after
  `## Takeaway` elsewhere. There is no digit under `## Get help` outside link paths.
- None of the old wordings remains anywhere: « ce que je porte », « parmi lesquels », « j'ai
  discuté », « debout », « assurer sa/la sécurité », « de là-bas », « confronter » and the other
  replaced Minor wordings. « redemanderas » remains in `h3-m1-l2` line 29, where Noah says "You
  will ask again next week": it is no step of the plan, and it is right.
- The fear line is unchanged and uses the same words everywhere: « avoir peur de la personne » and
  « avoir peur de la façon dont la personne réagira ». The direct question is still « Est-ce que
  tu penses à mettre fin à ta vie ? » in the Get help block, the dialogue and the plan.

`h3-m3-l1`, read as new:

- **The opening `## Get help` block**, step by step against the English:
  1. "If the person has just talked about dying, ask them" plus the question.
  2. "Stay with them, in the room or on the phone."
  3. "Call a helpline or a health worker today, and decide nothing about money or rules tonight."
  4. "If the threat is against you, go to a safe place first, and call for help from there", now
     « … et appelez à l'aide depuis ce lieu ».

  Each sentence keeps all its verbs, in the same order. The block still holds four sentences,
  followed by the two fixed sentences.
- **The five steps** read « poser la question, rester, aider à garder la personne en sécurité,
  demander de l'aide, garder le contact » in the same order in every place. « Reposer la question »
  stands for "ask again". This holds in:
  - the alt text (195 characters) and the caption (172 characters);
  - the labels, each under 60 characters;
  - the NIMH sentence, which keeps the institute's own five steps;
  - the Then line;
  - the summary and the takeaway;
  - check 2 here, and check 3 of `h3-m4-l3`.

  « Demander de l'aide » now appears only where the English says "get help", so the first step can
  no longer be read as the fourth. The caption still separates what WHO and NIMH say from « notre
  avis ».
- **Line 82**: « Attendez, pour la fixer, d'avoir fait un plan pour votre sécurité avec l'aide d'une
  ligne d'écoute ou d'un médecin. » English: "Wait to set it until a helpline or a doctor has helped
  you make a plan for your safety."
  - It is an instruction, and it is complete: helpline, doctor, plan and safety are all there.
  - The plan is made before the limit is set.
  - It gives no gender.
  - « la fixer » still points to « une limite », as in the sentence before (« avant de la fixer »).
- **« depuis ce lieu »** reads the same in all four places: the Get help block, line 82, the If that
  fails line and option 3 of check 3. In the If that fails line it follows « mon lieu sûr », and
  check 3's explanation (« vous appelez depuis un lieu sûr ») still matches its right answer.
- **Line 41**: « Ma question porte sur toi. » reads naturally between the two questions.

The other changes, read in context:

- **`h3-m1-l1`** (line 97): « je lui dis ce qui pèse sur moi ». Line 49: « dont des médicaments »
  now refers to the kinds of treatment. The two Minor sentences (lines 55, 59) read well.
- **`h3-m1-l2`** (line 88): « j'ai argumenté, ou j'ai menacé » matches "I argued". Line 24, « tu as
  dormi pendant tout le repas de ton cousin », still fits the right answer of check 3 (« vendredi,
  tu as manqué le repas ») and the « fait » of the list below it. Lines 67 and 73 read well.
- **`h3-m4-l1`** (line 103): « et oublier laisse en place le mot « jamais » » matches "leaves the
  word "never" standing" and still explains the right answer.
- **The Minor points** in `h3-m1-l3`, `h3-m2-l1`, `h3-m2-l3` and `h3-m4-l2` read correctly in their
  sentences. « À avoir la paix » keeps the « À … » form of the other two options under « À quoi sert
  cette semaine ? ».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| h3-m1-l1 | pass | |
| h3-m1-l2 | pass | |
| h3-m1-l3 | pass | |
| h3-m2-l1 | pass | |
| h3-m2-l2 | pass | |
| h3-m2-l3 | pass | |
| h3-m3-l1 | pass | |
| h3-m3-l2 | pass | |
| h3-m3-l3 | pass | |
| h3-m4-l1 | pass | |
| h3-m4-l2 | pass | |
| h3-m4-l3 | pass | |

No new problem. No correction broke agreement or meaning around it.
