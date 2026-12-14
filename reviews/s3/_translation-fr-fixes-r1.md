# s3: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including its rulings, safety sentences first. Kept as ruled: « vos relations » in the doctor rule, « robot conversationnel » and « compagnon virtuel », « touché le bouton qui donne plus de temps », the nouns for the reader's own answers (« solitude », « colère »), « repas du soir », Mehdi and every other name and person. The fixed sentences under `## Get help` and the opening help block of s3-m4-l1 were not touched (it stays first and complete).

`node scripts/check.mjs --course s3 --translations`: no line about `fr` (the 8 errors left are all in `translations/ar/s3/`; 14 notes on English source cards).

## Global: "routine"

« routine » for "routine" in every place the English has it, check questions included; « habitude » kept for "habit" and in « retour à l'ancienne habitude » ("old pattern"): s3-m1-l1 (lines 50, 58, 79, 103, 108, 119), s3-m3-l1 (25, 92, 95, 97), s3-m3-l2 (12), s3-m3-l3 (48, 75), s3-m4-l3 (37). No figure held the word.

## Applied, by file

- course.yml: badge « Ça tient toujours »; « trouvent leur place dans la semaine de sa tâche de sept jours ».
- s3-m1-l1: heading « Quand un changement tient »; « trouvent leur place dans la semaine »; « routine » (above); « Que cela aide, c'est notre avis. »; « Ne corrigez rien aujourd'hui », « ne rien corriger pour l'instant ».
- s3-m1-l3: « Prenez, sur votre liste de la première leçon, les changements qui tiennent encore »; « tard, la fatigue, une journée difficile »; « tenir un relevé écrit a aidé les gens » and « tenir un relevé a aidé les gens ».
- s3-m2-l1: « tient à la mesure elle-même »; « Elle remonte donc le fil. »; « une façon acceptable de faire face » (lines 4, 58, 98).
- s3-m2-l2 (safety first): APA sentence « Il juge limitée et imprévisible leur capacité à aider quelqu'un sans danger pendant une crise. »; « une personne de votre entourage sait que vous parlez à ce robot »; « Des pensées de vous faire du mal se disent toujours à une personne, et aujourd'hui même. »; APA gloss removed; « un usage plus important allait avec le fait de se sentir moins bien » (lines 4, 87, and alt « plus d'usage allait avec le fait de se sentir moins bien »); « un bien-être plus faible » (line 28); « de ce que la personne en apprend, et jusqu'où ». Same wording carried to the guess, line 15: « un usage plus important allait avec plus de solitude ».
- s3-m2-l3: « Quand vient la solitude » on the card (guess options and table heading); step 1 with « avec son article : « Quand vient la solitude », « Quand vient la colère » ».
- s3-m3-l1: « crises d'hyperphagie » (lines 31, 33; the source card says the women did not purge); « Le plus souvent, ce sera une semaine difficile, ou un changement d'organisation, ... »; « routine » (above).
- s3-m3-l2: « Maya retire ce qu'elle a dit et pose une question »; « sa routine de la nuit s'est arrêtée »; « Que trois phrases aident pour une habitude d'écran, c'est notre avis. »
- s3-m3-l3: « routine » (above); « puisse se comparer au premier »; « pour trouver sa place à la fin d'une journée ».
- s3-m4-l1: « avec la sonnerie activée »; « ne garde son téléphone pour lui »; « Qu'une proposition marche mieux qu'un reproche, c'est notre avis. »
- s3-m4-l2: « Samedi, petit-déjeuner »; « et nous ne vous promettons aucun résultat ».
- s3-m4-l3: « routine » (above); « Ne corrigez rien avant »; « un usage plus important allait avec un peu plus de solitude, sans que l'on sache ce qui cause quoi ».

## Not applied, or adjusted, and why

- s3-m2-l2, figure alt (line 33): with the checker's « le fait de se sentir moins bien » the alt had 210 characters (limit 200). The checker's words are kept; « Quelques minutes après une conversation » became « Peu après une conversation » to fit (197). The item label below still says « Minutes après ».
- s3-m2-l2, figure label « L'usage pour la compagnie allait avec un moins bon bien-être » (English "lower wellbeing", same as line 28): not aligned on « un bien-être plus faible », because the label would have 62 characters (limit 60). Not asked by the checker.
