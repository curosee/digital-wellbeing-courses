# s2: language check fr, round 2

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None (unchanged; the round 1 point on « heure limite » was minor and had no wording) |
| s2-m1-l1 | pass | None |
| s2-m1-l2 | pass | None |
| s2-m1-l3 | pass | None |
| s2-m2-l1 | pass | None |
| s2-m2-l2 | pass | None |
| s2-m2-l3 | pass | None |
| s2-m3-l1 | pass | None |
| s2-m3-l2 | pass | None |
| s2-m3-l3 | pass | None |
| s2-m4-l1 | pass | None |
| s2-m4-l2 | pass | None |
| s2-m4-l3 | pass | None |

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings. No line concerns `fr`.

**Round 1 findings.** All are resolved, in every place where they occurred.
- « distribution immédiate » is in s2-m1-l1. « envoi immédiat » is gone.
- « Trois dépassements… veulent dire » is in s2-m2-l1. The verb agrees with its plural subject.
- « que cette page appelle « Défilement automatique » : quand il est activé » is in s2-m2-l2.
- In s2-m2-l3, both "aucun" sentences are rewritten (guess and takeaway).
- In s2-m3-l1, both « ses premiers auteurs » became « des premiers auteurs de l'article », and « nuits précédant un jour de travail » replaces « nuits de travail ».
- « ne fait pas une habitude » and « S'il n'y en a aucun ou un seul… Avec deux ou trois » are in s2-m3-l3. The two sentences stay parallel.
- In s2-m4-l1, « qu'on attende des salariés qu'ils restent joignables… de façon constante » agrees with `geldof-2026`. The card describes a review of employees and quotes "consistently associated".
- « tout a pu attendre » is in s2-m4-l2, and the explanation still fits. « ce que l'on attend des salariés au travail » is also in s2-m4-l2.
- In s2-m4-l3, « mais ce résultat est fragile » is in both places.

**Read again beside the English.** I read every changed paragraph whole. No correction broke agreement, reference or meaning around it.
- s2-m3-l2: the optional « modes de concentration (Concentration, dans Réglages) » keeps « ne dit pas » attached to « Le guide ».
- s2-m3-l3: « éveil » in question 3 now echoes « éveil d'abord » of s2-m3-l1.

**Numbers.** I compared every number in all 12 lessons with the English using a script, with times normalised. Nothing is missing or added. The only French-only values are times that the English writes in words ("at ten", "after six", "eleven", "nine", "eight", "seven"), and each maps correctly.

**Safety.**
- The danger sentence and the row `s` sentence match `docs/help-wording.md` byte for byte, once each, as the last two paragraphs of `## Get help` in every lesson.
- The doctor rule in s2-m1-l1 matches the French s1, with no condition of frequency.
- The test calls are still instructions: « Testez les réglages avec un appel… » in s2-m1-l1, and « Testez avant la première nuit… le téléphone doit sonner » in s2-m3-l2.
- On call, or caring for someone, the phone stays loud: « Le téléphone garde sa sonnerie, et seule sa place change. »
- The money and doctor sentence of s2-m2-l1 is unchanged and correct.

Left as ruled in round 1: the link title « Faire durer vos changements » in s2-m4-l3 waits for the French s3.
