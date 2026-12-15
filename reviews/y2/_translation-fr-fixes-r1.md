# y2: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, with the checker's wording, including its rulings. Kept as ruled: « n'attends pas… » (y2-m2-l3, y2-m3-l3), the opening help block of y2-m4-l1 (in its place, complete, four sentences plus the fixed ones; only the « ennuis » sentence changed), « assistant d'IA », « Résumé programmé », « Ne pas déranger », and every name and person (Lina, Maya, Nour, Omar, Sara, Dany, Léo). The fixed sentences under `## Get help` were not touched.

**« Tu n'auras pas d'ennuis parce que tu en as parlé »** is not a fixed sentence: `docs/help-wording.md` has no sentence with « ennuis » or « en as parlé » (checked with grep). It became « Tu n'auras pas d'ennuis pour en avoir parlé. » in both places (y2-m1-l1 Get help, y2-m4-l1 opening block).

**Three times a day.** The checker's ruling was applied to the whole course: the bare count of hours next to « par jour » is gone (course.yml goal and module summary, y2-m1-l1 goal and Takeaway); « à trois heures précises » is gone (y2-m4-l3). Left as ruled: « Choisis trois heures », « tes trois heures (de réception) », « les heures de réception », « à trois heures (de la journée) que tu choisis », and the course.yml challenge and y2-m1-l3 heading and table cell « Trois heures de réception » (a setting the reader chooses, named after the lesson that sets it; the checker passed them).

`node scripts/check.mjs --course y2 --translations`: no error, no warning and no note for `fr` (the 21 errors are `fa`).

## Applied

- course.yml: goal « Régler tes notifications pour qu'elles arrivent trois fois par jour, à des heures que tu choisis, … »; module 1 summary « Trois réceptions par jour, à des heures que tu choisis, … ».
- y2-m1-l1: goal (same wording as course.yml); Takeaway « Trois réceptions par jour, aux heures que tu choisis, … »; Get help « pour en avoir parlé »; Minor « la distribution immédiate ». Also, the same English idea in Try it step 3: « en remise immédiate » → « en distribution immédiate », so that Apple's term is the same in both places.
- y2-m1-l2: Get help « Si, dans une discussion, des gens insultent ou menacent quelqu'un, toi ou une autre personne, … »; Minor « à l'ami ou aux deux amis qui le remarqueront en premier ».
- y2-m1-l3: Minor « la réussite dans les études ».
- y2-m2-l1: no change (pass, none asked).
- y2-m2-l2: Minor « Nous le mettrions quand même hors de portée ».
- y2-m2-l3: « s'endormaient environ 12 minutes plus vite et dormaient environ 18 minutes de plus »; Minor « … pour en parler ».
- y2-m3-l1: « Nous nous attendons à ce qu'un regard attentif … »; Minor « Un tel retour, c'est ce à quoi nous nous attendons les premiers jours. » Also, for agreement with the new singular: « Ils ne veulent pas dire » → « Il ne veut pas dire ».
- y2-m3-l2: alt (200 characters) with « tendait à donner raison en test » and « t'accompagner vers l'aide »; « les soins » (summary and Takeaway); gender-free friend and coach: « une dispute entre amis » (Your guess and rule 2), « quelqu'un de l'équipe, avec qui il est ami, … cette personne était mauvaise comme capitaine », « la personne qui m'entraîne ».
- y2-m3-l3: Minor « a gagné une publication »; Minor « une vidéo te laisse le moral bas ».
- y2-m4-l1: opening help block « pour en avoir parlé ».
- y2-m4-l2: « La personne a du mal à contrôler son jeu »; Minor « Tu ne joues plus qu'un seul match pour le reste de la semaine ».
- y2-m4-l3: « les 81 arrivent maintenant en trois fois »; figure label « Module 1 : 1re réception. Les appels de la maison sonnent. » (58 characters).

## Not applied, and why

- Nothing. Every **Write:** and every Minor point was applied as written.

## Round 2

From `_language-fr-r2.md`, with the checker's wording, and the catalogue-wide term for a chatbot.

- course.yml: challenge « Choisis trois réceptions par jour à des heures fixes, … »; goal 6, module 3 title and summary « robots conversationnels / un robot conversationnel ».
- y2-m1-l1: summary « … ensemble, trois fois par jour, aux heures que tu choisis. »; guess right answer « Recevoir tes notifications trois fois par jour, aux heures que tu choisis. »; line 30 « Trois réceptions par jour, aux heures que tu choisis toi-même, … »; Try it step 3 « … en laissant ces appels et ces discussions arriver tout de suite. » (my round 1 « en distribution immédiate » is withdrawn; « la distribution immédiate » in step 2 stays, where it names the iPhone option).
- **« robot conversationnel »** for "chatbot" in the whole course, with « compagnon virtuel » for "AI companion":
  - y2-m3-l1: « un robot conversationnel » (end of the lesson).
  - y2-m3-l2: every « assistant(s) d'IA » → « robot(s) conversationnel(s) »; « le robot » for « l'assistant » (guess, Check yourself 3); « quatre robots conversationnels »; « ces robots » (Takeaway); « un compagnon virtuel », « une plateforme de compagnons virtuels » (as the French s3 says). The definition « un conseiller, c'est-à-dire une personne formée pour écouter et aider » is intact. Alt text: « Deux colonnes. » dropped (it is not in the English) to stay within 200 characters with the longer term.
  - y2-m3-l3: Check yourself 3, question and option.
  - y2-m4-l3: figure caption, Check yourself 3.
- t1-m3-l2 (other course): « un robot conversationnel » on lines 94, 101 and 113; nothing else changed.

Every pronoun was masculine before and stays so (« il », « le robot »); every right answer still follows from its lesson. Plain « l'IA » (the technology, not a chatbot) is unchanged in t1.

`node scripts/check.mjs --course y2 --translations`: 0 errors, 0 warnings. `--course t1 --translations`: 0 errors, 0 warnings.

Not by me: y2-m2-l3 changed while I worked (new `source_hash`, and in Try it step 2 « dans la dernière leçon » → « dans la première leçon de ce module »), apparently with a change to the English lesson.
