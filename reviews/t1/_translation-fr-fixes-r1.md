# t1: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the rulings on the translator's questions. Kept as ruled: « la directrice » in t1-m2-l2 (the English says "her"), « la direction » elsewhere; `vous` to pupils of 15 and 16 (t1-m3-l1, t1-m3-l2, t1-m3-l4), `tu` to pupils of 12 and under. No name and no person changed (Inès, Léo, Maya, Omar, Dani, Nour, Sam, Sara, Adam, Lina). The fixed sentences under `## Get help` were not touched, and the help block that opens t1-m4-l1 stays first and complete.

`node scripts/check.mjs --course t1 --translations`: no line about `fr` (the one error in the run is in `es`).

## Course-wide wordings (applied everywhere they occur)

- Closing question: « Qu'aimeriez-vous essayer cette semaine, une seule chose, et quand puis-je vous demander comment ça s'est passé ? » in t1-m1-l1 (3 times), t1-m2-l1, t1-m4-l4 (check option 1). Short form « Qu'aimeriez-vous essayer cette semaine, une seule chose ? » in t1-m1-l1 (check option) and t1-m1-l2 (plan). t1-m4-l4 wrong option: « …, une seule chose, et quand puis-je vous poser la question ? ». Family question « Quelle chose notre famille décide-t-elle de garder ? » in t1-m3-l3 (3 times). No « Quelle est une chose » left.
- Doctor rule: « un coût qui touche le sommeil » → « des conséquences sur le sommeil » in t1-m1-l1, t1-m2-l1, t1-m3-l3; the rest of each sentence kept (t1-m2-l1 keeps « chez son enfant », as the English says "the child's"; t1-m3-l3 keeps « Si », as the English says "If").
- "After hours": « en dehors des heures de travail » in t1-m1-l3 (2), t1-m4-l2 (2), t1-m4-l3; table row « D. Message de l'école hors des heures de travail ».
- "Last term": « Avant les dernières vacances scolaires » (t1-m2-l3, t1-m3-l2), « les quatre d'avant les dernières vacances scolaires » (t1-m2-l4); "this term": « d'ici les prochaines vacances scolaires » (t1-m3-l3). No « trimestre » left.

## Per lesson

- course.yml: « aucune leçon toute prête pour les élèves », « Cinq jours de classe à compter », « un chantier par lequel commencer ».
- t1-m1-l1: title « change très peu »; « ont un peu réduit le temps d'écran »; « Pour toucher ces adultes, vous avez deux moyens… »; closing question; doctor rule.
- t1-m1-l2: closing question (plan); line 26 two sentences and the takeaway as written; « Ne mettez aucune promesse dans vos deux phrases. »; « mon fils utilise sûrement moins son téléphone »; « C'est la récréation »; guess stem « Dans un établissement, les élèves doivent garder… ».
- t1-m1-l3: title « Cinq jours de classe à compter »; « Commencez dès votre prochain jour de classe. »; « Cinq jours de marques sans noms… »; after hours (3 places).
- t1-m2-l1: closing question; doctor rule; « de ne pas donner de conseils que personne n'a demandés »; « Oui. Trois soirs par semaine… ».
- t1-m2-l2: « à la porte de la salle ».
- t1-m2-l3: last term; « cartable » → « sac » (summary, scene, figure label, body, plan).
- t1-m2-l4: last term; « sac »; « ne contacte pas seul ou seule la famille à ce sujet ».
- t1-m3-l1: figure note « Le cours suivant ne revient pas sur la veille. »
- t1-m3-l2: last term; « dissertation » → « devoir » throughout, with agreement (« 91 devoirs écrits », « classés correctement »), also in the check question and its explanation.
- t1-m3-l3: summary « s'était estompée »; « fait durer davantage ce que la semaine a changé »; « l'enquête menée par l'association elle-même »; « commencer plus modestement »; family question; this term; doctor rule.
- t1-m3-l4: « Vous n'avez pas à chercher laquelle de ces raisons est la bonne. »; « aucun plan de classe ».
- t1-m4-l1: figure label « Prévenir le ou la responsable protection » (40 characters), note « Le jour même, avant de partir. Tout de suite si l'élève n'est pas en sécurité. »; « Elle ne dort pas de la nuit. »; « Je suis contente que tu sois venue me voir. » (dialogue); « Merci de me l'avoir dit. » (task); « Merci d'être venu me voir. … chercher de l'aide pour toi. » (check option); « Une promesse de secret, vous seriez obligé ou obligée de la rompre. »
- t1-m4-l2: after hours (2); « Il attend jusqu'à 8 h. » (figure label) and « attend jusqu'à 8 h » (alt); « J'ai un vrai souci avec » (scene and check question).
- t1-m4-l3: after hours; « une chose à noter avant de passer à la suite »; « le bus ».
- t1-m4-l4: closing question (task list and wrong option); « ne refusez de noter que si deux outils différents concordent »; « Choisissez la vôtre d'après la ligne que vous avez entourée : une pratique que vous avez envie de garder. »; « devoir » for « dissertation » (check question and explanation), as in t1-m3-l2.

## Not applied

Nothing. Every correction and Minor point fits the format; the figure label is exactly 40 characters and the check passes.
