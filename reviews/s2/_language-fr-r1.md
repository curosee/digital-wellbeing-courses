# s2: language check fr, round 1

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None. Minor: « heure limite » appears in the badge and challenge before any lesson defines it |
| s2-m1-l1 | pass | Minor: Apple's French label is « Distribution immédiate », not « envoi immédiat » |
| s2-m1-l2 | pass | Minor only |
| s2-m1-l3 | pass | Minor only |
| s2-m2-l1 | fail | « Trois fois passé outre en une semaine, … cela veut dire » is not correct French |
| s2-m2-l2 | fail | « appelé là défilement automatique »: reads as foreign, and the verified name is not marked as a name |
| s2-m2-l3 | fail | « attendez-vous … à aucune promesse » / « peut-être à aucun changement »: "aucun" with no "ne" |
| s2-m3-l1 | fail | « les nuits de travail » reads as night shifts, but the English means nights before a workday |
| s2-m3-l2 | pass | Minor: the Focus name can match Apple's wording exactly |
| s2-m3-l3 | fail | "is not a pattern" became « ce n'est pas quelque chose qui se répète » |
| s2-m4-l1 | fail | "an expectation to stay reachable … consistently linked" became an obligation (« devoir ») that is « régulièrement » linked |
| s2-m4-l2 | fail | « rien ne pouvait pas attendre » is a broken double negative that can read as "nothing could wait" |
| s2-m4-l3 | pass | Minor only |

`node scripts/check.mjs --course s2 --translations`: 0 errors, 0 warnings. No line concerns `fr`; the 7 notes are about English abstract-only sources.

**Checked and correct in all 12 lessons.**
- `## Get help` holds the `fr` danger sentence and the `fr` row `s` sentence of `docs/help-wording.md`. I compared them byte for byte with a script: each appears exactly once, in the English order and position.
- The doctor rule in s2-m1-l1 (line 126) is word for word the sentence of the French s1. No lesson adds a condition of frequency.
- The test calls stay instructions. s2-m1-l1 has « Testez les réglages avec un appel… » and s2-m3-l2 step 4 has « Testez avant la première nuit… le téléphone doit sonner ».
- On call, a person in your care, and a health or safety need: the phone stays loud or close (s2-m3-l2). The English s2 has no sentence about "waiting for news".
- Money the reader cannot afford to lose, or use that costs sleep, work or mood: « Elle ne suffit pas… Dans les deux cas, parlez-en à un médecin » (s2-m2-l1). This is still an instruction.
- Every number, time, table cell, figure value and footnote mark matches the English.
- People:
  - Lina, Omar, Nour, Sara, Adam, Maya and Léo keep their names, ages and roles.
  - Dani is Karim, as in the French s1.
  - Sam is « sa responsable » throughout s2-m3-l3, s2-m4-l1 and s2-m4-l2 (« se sont mises d'accord », « elles », « aucune des deux »), so the choice is consistent.
- The reader is never given a gender: « seul ou seule », « assis ou assise ».
- Terms: « lot », « cran » and « heure limite » are used the same way in every lesson, plan line and question. « lot » and « heure limite » are defined at first use.
- Sheet and slot names match the site: « la feuille d'observation », « la carte des écrans », « Une semaine de marques », Matin, Soirée, Nuit, and « Trouver de l'aide » for Get help.
- No exclamation marks, no dashes used as punctuation, no stray English.

**Settings names**, checked against the makers' French help pages:
- iPhone Focus: the setting is « Concentration », and the help page calls it « mode de concentration ». « le mode Concentration » is acceptable.
- Android Bedtime: « Mode Coucher » is correct. The schedule is set under « Routine Heure du coucher », and the repeated-calls option is « Autoriser les appels répétés ».
- YouTube Autoscroll: « Défilement automatique » is correct. The page says it is off by default on phones and on by default for most users over 18 on computers and TVs.
- Scheduled Summary: « Résumé programmé » (Réglages > Notifications) is correct. Immediate delivery is « Distribution immédiate ».
- Android Silent: « Silencieux » is correct.
- Keeping « National Sleep Foundation » in English with the gloss « une fondation des États-Unis consacrée au sommeil » is acceptable.

**`tu` between Maya and Sam**: keep it. In France, Belgium, Switzerland and Quebec, a 22-year-old shop worker and a shift manager who use first names commonly say `tu`. In parts of Africa `vous` would be more usual, but `tu` here is not wrong. The reader's own model sentences (Try it, Check yourself) say `vous` to a manager, so no reader is pushed to say `tu` to a boss.

## course.yml
- Minor: the module 4 badge and challenge say « une heure limite » before s2-m4-l1 defines it, and on its own the term can read as "deadline". This is acceptable, because the module summary already says « une heure après laquelle les messages s'arrêtent ».

## s2-m1-l1
- Minor: (line 43) « pour chaque application vous choisissez l'envoi immédiat ou le résumé ». English: "you choose immediate delivery or the summary". Apple's French label is « Distribution immédiate ». **Write:** « pour chaque application vous choisissez la distribution immédiate ou le résumé. »
- Minor: (line 62) « Elle ouvre le groupe elle-même pour une salle. » English: "She opens the chat herself to ask about a room." This is cryptic. **Write:** « Elle ouvre le groupe elle-même pour demander quelle salle. »
- Minor: (line 34) « …plutôt que le silence, en nous attendant à un peu d'inquiétude les premiers jours. » English: "We would still choose it over silence, and expect some worry in the first days." This is faithful, but the person who will feel the worry is the reader. **Write:** « Nous choisirions quand même cette façon plutôt que le silence. Attendez-vous à un peu d'inquiétude les premiers jours. »

## s2-m1-l2
- Minor: (line 55) « ONU Femmes compte parmi les signes de violence un partenaire qui exige… ». Elsewhere the lesson writes « un ou une partenaire ». **Write:** « ONU Femmes compte parmi les signes de violence un ou une partenaire qui exige une réponse immédiate à chaque message. »

## s2-m1-l3
- Minor: (line 87) « Une journée bouge avec une mauvaise nuit ou une échéance. » English: "One day moves with a bad night or a deadline." **Write:** « Le chiffre d'une seule journée bouge avec une mauvaise nuit ou une échéance. »

## s2-m2-l1
- (line 100) « Trois fois passé outre en une semaine, avec votre réponse prête, cela veut dire que ce cran ne tient pas… ». English: "Three passes in a week, with your answer ready, mean that this step does not hold…". The French is not grammatical, and a past participle aimed at the reader would give the reader a gender. **Write:** « Trois dépassements en une semaine, avec votre réponse prête, veulent dire que ce cran ne tient pas pour cette application : vous montez donc d'un cran. »
- Minor: (line 50) « …qu'une limite fixée sans cette aide fasse moins. » **Write:** « …qu'une limite fixée sans cette aide ait moins d'effet. »

## s2-m2-l2
- (line 43) « Une page d'aide que nous avons lue en décrit un, appelé là défilement automatique ». English: "One help page we read describes one, called Autoscroll there". « appelé là » reads as foreign, and the setting's name is not marked as a name. The YouTube French help page confirms the label « Défilement automatique ». **Write:** « Une page d'aide que nous avons lue en décrit un, que cette page appelle « Défilement automatique » : quand il est activé, la vidéo courte suivante démarre toute seule. »

## s2-m2-l3
- (line 111) « …attendez-vous à moins de temps dans cette application et à aucune promesse pour votre humeur… ». English: "expect less time in that app and no promise for your mood". « aucune » needs « ne », and you cannot « s'attendre à une promesse ». **Write:** « Comptez les minutes d'une application pendant sept jours face à votre « avant », attendez-vous à moins de temps dans cette application, sans promesse pour votre humeur, puis décidez : garder, ajuster ou arrêter. »
- (line 14) « À moins de temps dans cette application, et peut-être à aucun changement dans ce que vous ressentez. » This has the same fault. **Write:** « À moins de temps dans cette application, et peut-être à un ressenti inchangé. »
- Minor: (line 42) « Ils ont dit avoir plus le sentiment de contrôler et moins de stress ». **Write:** « Ils ont dit avoir davantage le sentiment de garder le contrôle, et moins de stress ».
- Minor: (line 26) « recrutés par une université des Pays-Bas ». English: "recruited through a university". **Write:** « recrutés par l'intermédiaire d'une université des Pays-Bas ».

## s2-m3-l1
- (line 34) « …dormaient environ 8 minutes de moins les nuits de travail que ceux qui n'en utilisaient pas. » English: "slept about 8 minutes less on work nights". In French, « nuits de travail » means nights spent working, which is a different population and a different finding. **Write:** « …dormaient environ 8 minutes de moins les nuits précédant un jour de travail que ceux qui n'en utilisaient pas. »
- (line 95) « …puisqu'aucun effet nuisible n'a fait l'accord. » English: "because no harm was agreed". « faire l'accord » is not French. **Write:** « Les écrans sont sans danger pour votre sommeil, puisque les experts ne se sont accordés sur aucun effet nuisible. »
- Minor: (line 30) « le compte rendu d'une université qui cite l'un de ses premiers auteurs ». The « ses » can be read as the university's. **Write:** « le compte rendu d'une université qui cite l'un des premiers auteurs de l'article ».

## s2-m3-l2
- Minor: (line 34) « Le guide de l'iPhone nomme le mode Concentration… ». Apple's French help says « mode de concentration », and the setting is « Concentration ». The current wording is acceptable. If you change it, **write:** « Le guide de l'iPhone nomme les modes de concentration (Concentration, dans Réglages), qui retiennent les notifications, mais ne dit pas qui passe. »
- Minor: (line 34) « laissez passer les appels répétés » matches the Android label « Autoriser les appels répétés ». No change.

## s2-m3-l3
- (line 92) « Une fois en trois nuits, ce n'est pas quelque chose qui se répète. » English: "One fetch in three nights is not a pattern." The French says that the fetch does not repeat, which is a claim nobody can make. **Write:** « Une seule fois en trois nuits ne fait pas une habitude. »
- Minor: (line 45) « Avec aucun ou un seul, ne changez rien. » **Write:** « S'il n'y en a aucun ou un seul, ne changez rien. »
- Minor: (line 94) The reader's mark « sans sommeil » does not echo « éveil d'abord » of s2-m3-l1 (the English uses "awake" in both). **Write:** « vous avez écrit « éveil » ».

## s2-m4-l1
- (line 61) « …le fait de devoir rester joignable était régulièrement associé à un moins bon bien-être. » English: "an expectation to stay reachable was consistently linked with poorer wellbeing". This has two faults. "Expectation" (what others expect) became an obligation (« devoir »). "Consistently" (across the studies) became « régulièrement » ("often"). **Write:** « …le fait qu'on attende des salariés qu'ils restent joignables était associé, de façon constante, à un moins bon bien-être. »

## s2-m4-l2
- (line 98) « Votre propre page est vide après cinq soirs : rien ne pouvait pas attendre, et personne n'a appelé. » English: "nothing could not wait". « rien ne … pas » is a broken double negative and can read as "nothing could wait". **Write:** « Votre propre page est vide après cinq soirs : tout a pu attendre, et personne n'a appelé. »
- (line 60) « La synthèse de la dernière leçon portait sur ce que les lieux de travail attendent… ». English: "looked at what workplaces expect". Here « attendent » can be read as "wait for". **Write:** « La synthèse de la dernière leçon portait sur ce que l'on attend des salariés au travail, et non sur une heure limite testée. »

## s2-m4-l3
- Minor: (lines 18 and 34) « …moins souvent, dans un résultat fragile. » This is a calque of "in a weak result". **Write:** « …ont déverrouillé leur téléphone moins souvent, mais ce résultat est fragile. »
- Minor: (line 70) « [Faire durer vos changements] ». No French s3 exists yet. Align this title when s3 is translated.
