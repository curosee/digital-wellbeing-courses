# y2: language check fr, round 1

`node scripts/check.mjs --course y2 --translations`: no line about `fr` (the 7 errors are `ar` and `fa`). All 12 `source_hash` values match the English files. Footnote marks are the same, in the same order, in every lesson. The fixed sentences under `## Get help` were compared with `docs/help-wording.md` using `grep -F`: the teen danger sentence and the teen sentence about yourself match byte for byte in all 12 lessons, and the sentence about a friend in `y2-m1-l2` and `y2-m2-l1` only, as in the English. `## Get help` comes first in `y2-m4-l1` only, as in the English, and holds four sentences plus the fixed ones. People match the French y1: Lina 15, Maya 16, Nour 17 (sister 11), Omar 15, Sara 14, Dany 16 (Dani), Léo 13 (Leo). Terms match the French y1: « le relevé », « garder, ajuster ou arrêter », « en hausse / pareil / en baisse », « me laisse moins bien », « Écris ce que montrait l'écran ». « fil d'actualité » / « fil » is also the word used in the French y1 and p1, so nothing needs to change. Times are written « 22 h 15 » throughout. No exclamation marks, no dashes, no emojis, and no sentence begins with a figure.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | « trois heures par jour » reads as "three hours a day" |
| y2-m1-l1 | fail | « Tu n'auras pas d'ennuis parce que tu en as parlé » can also mean that telling makes the trouble stop |
| y2-m1-l2 | fail | « t'insultent ou te menacent, toi ou quelqu'un d'autre » is not grammatical |
| y2-m1-l3 | pass | Minor only |
| y2-m2-l1 | pass | None |
| y2-m2-l2 | pass | Minor only |
| y2-m2-l3 | fail | "fell asleep 12 minutes sooner" (sleep latency) became « 12 minutes plus tôt » (an earlier clock time) |
| y2-m3-l1 | fail | "We would expect … to count" became a flat « compte » |
| y2-m3-l2 | fail | The alt text drops "tended to" (« donnait raison »); « un soin » for "care" |
| y2-m3-l3 | pass | Minor only |
| y2-m4-l1 | fail | The same « ennuis » sentence as in y2-m1-l1 |
| y2-m4-l2 | fail | "Control over gaming is impaired" became « a perdu le contrôle » |
| y2-m4-l3 | fail | « à trois heures précises » means "at exactly 3 o'clock" |

## course.yml

- (line 6) "Régler trois heures par jour où tes notifications arrivent, et vérifier qu'un appel de la maison te parvient toujours". English: "Set three times a day when your notifications arrive, and test that a call from home still reaches you". « trois heures par jour » is first read as a length of time: three hours a day. **Write:** Régler tes notifications pour qu'elles arrivent trois fois par jour, à des heures que tu choisis, et vérifier qu'un appel de la maison te parvient toujours
- (line 17) "Trois heures de réception par jour, une discussion de groupe en sourdine…". English: "Three delivery times a day, one muted group chat…". This reads as three hours of delivery. **Write:** Quand ton téléphone a le droit de t'interrompre. Trois réceptions par jour, à des heures que tu choisis, une discussion de groupe en sourdine avec une phrase pour tes amis, et un réglage que tu testes pendant sept jours.

Ruling for the whole course: in running text where clock times are already clear from context (« Choisis trois heures où tu es libre », « tes trois heures de réception »), « heures de réception » can stay. Where a bare count of hours stands next to « par jour », or nothing around it says that these are clock times, write « trois fois par jour, à des heures que tu choisis » or « trois réceptions par jour ».

## y2-m1-l1

- (line 121) "Tu n'auras pas d'ennuis parce que tu en as parlé." English: "You are not in trouble for telling." With « ne… pas… parce que », the sentence has a second reading: "because you told, you will have no more trouble". That reading is a promise that telling ends the threat. The English means only that the reader is never punished for telling (`standard.md`, Safety). « pour en avoir parlé » allows only that meaning. **Write:** Tu n'auras pas d'ennuis pour en avoir parlé.
- (line 5) goal, same problem as in course.yml. **Write:** Régler tes notifications pour qu'elles arrivent trois fois par jour, à des heures que tu choisis, et vérifier qu'un appel de la maison te parvient toujours.
- (line 115) "Trois heures de réception par jour te laissent décider…". English: "Three delivery times a day let you decide…". **Write:** Trois réceptions par jour, aux heures que tu choisis, te laissent décider quand ton téléphone peut t'interrompre, à condition qu'un appel de la maison passe toujours.
- Settings, checked on the makers' French help pages. Apple's page (support.apple.com/fr-fr, guide iPhone) gives Réglages > Notifications > « Résumé programmé », with the two options « Résumé programmé » and « Distribution immédiate ». Google's page "Limiter les interruptions avec le mode Ne pas déranger et d'autres modes sur Android" uses « Ne pas déranger », « Modes » and « Programmer ». Both names in the lesson are correct.
- Minor: (line 35) "tu choisis entre le résumé et une remise immédiate". Apple's own word for the second option is « Distribution immédiate ». **Write:** Pour chaque application, tu choisis entre le résumé et la distribution immédiate.

## y2-m1-l2

- (line 126) "Si des gens, dans une discussion, t'insultent ou te menacent, toi ou quelqu'un d'autre, ne réponds pas…". English: "If people in a chat insult or threaten you or someone else, do not answer in the chat". The pronoun « te » cannot also stand for « quelqu'un d'autre », so a native reader stops at this sentence. **Write:** Si, dans une discussion, des gens insultent ou menacent quelqu'un, toi ou une autre personne, ne réponds pas dans la discussion, et ne supprime rien.
- Minor: (line 87) "Envoie-la aux amis qui le remarqueront en premier, un ou deux, ou dis-la-leur demain." The words « un ou deux » are left hanging at the end. **Write:** Envoie-la à l'ami ou aux deux amis qui le remarqueront en premier, ou dis-la-leur demain.

## y2-m1-l3

The batching trial is rendered exactly. "It showed up when two of the groups were compared, but the researchers did not correct for running many tests. Across all four groups, it fell just short." became « Il est apparu quand deux des groupes ont été comparés, mais les chercheurs n'ont pas tenu compte du grand nombre de tests effectués. Sur l'ensemble des quatre groupes, il n'a pas tout à fait atteint le seuil. » This is no stronger than the English.

- Minor: (line 32) "Ni l'un ni l'autre n'a amélioré le bien-être ou les résultats d'études à court terme." « résultats d'études » can be read as "results of studies (research)". **Write:** Ni l'un ni l'autre n'a amélioré le bien-être ou la réussite dans les études à court terme.

## y2-m2-l1

Pass. Present advice stays in the present (AAP 2026 « conseille »), and the 2019 RCPCH advice stays in the past and is said to be archived. The test call is an instruction (Try it, step 4). The ages (6 to 19), the numbers (20 studies, 125 198) and "cannot show which causes which" are correct.

## y2-m2-l2

Pass. « Son auteur » for Parry is correct: the card says "the author himself". The meta-analyses are no stronger than the English: « aucun effet significatif », « trop fragiles pour trancher ».

- Minor: (line 32) "Nous conseillons quand même de le mettre hors de portée, pour une raison plus simple." English: "We would still put it out of reach". The English gives what we would do, not advice. **Write:** Nous le mettrions quand même hors de portée, pour une raison plus simple.

## y2-m2-l3

- (line 26) "ces étudiants se sont endormis environ 12 minutes plus tôt". English: "they fell asleep about 12 minutes sooner". The card (he-2020) says sleep latency fell by about 12 minutes, that is, they fell asleep faster. « plus tôt » means an earlier clock time, and that also clashes with the lesson's own "Change nothing about when you go to sleep". The change is correctly given as a before-and-after change in one group (« Par rapport à leur sommeil d'avant »), not as a gap between groups. **Write:** Par rapport à leur sommeil d'avant, ces étudiants s'endormaient environ 12 minutes plus vite et dormaient environ 18 minutes de plus, d'après leurs propres carnets de sommeil.
- Ruling on (line 103) « n'attends pas d'avoir fini les cinq nuits ». English: "Do not finish the five nights first if…". The condition is complete: sleeping badly, or feeling low, worried or afraid at night. It is an instruction not to wait, and the next sentence says what to do (tell an adult and see a doctor), so the reader acts now. Accepted. Minor, for clarity: **Write:** Si tu dors mal, ou si la nuit est le moment où tu as le moral bas, où tu t'inquiètes ou où tu as peur, n'attends pas d'avoir fini les cinq nuits pour en parler.

## y2-m3-l1

- (line 90) "À notre avis, un regard attentif pour juger une vidéo compte de la même façon, même si aucune page ne le dit." English: "We would expect a careful look to judge a video to count in the same way, though no page says so." The expectation has become a statement in the present. **Write:** Nous nous attendons à ce qu'un regard attentif pour juger une vidéo compte de la même façon, même si aucune page ne le dit.
- Minor: (line 59) "Selon nous, de tels retours sont normaux les premiers jours." English: "A return is what we would expect in the first days." **Write:** Un tel retour, c'est ce à quoi nous nous attendons les premiers jours.

## y2-m3-l2

- (line 47) alt: "L'assistant d'IA répond aussitôt, donnait raison dans les tests, ne peut pas venir. Une personne de confiance dort peut-être, peut te contredire et rester, t'emmener vers de l'aide." English: "A chatbot answers at once, tended to agree in tests and cannot come to you. A person you trust may be asleep, can disagree and stay, and can go with you to get help." « donnait raison » drops "tended to", which makes the claim stronger. « t'emmener » ("takes you") is not "goes with you". Otherwise the alt still covers all six items. **Write** (200 characters): Deux colonnes. Un assistant d'IA répond aussitôt, tendait à donner raison en test, ne peut pas venir. Une personne de confiance dort peut-être, peut te contredire, rester et t'accompagner vers l'aide.
- (line 4) "Les conseils officiels disent qu'il ne remplace pas un soin." and (line 115) "aucun ne remplace un soin". English: "does not replace care" / "none replaces care". « un soin », in the singular, sounds like a beauty treatment or a single act of care. **Write:** Les conseils officiels disent qu'il ne remplace pas les soins. (line 115) …dans les tests, ces assistants avaient tendance à donner raison, et aucun ne remplace les soins.
- Gender (lines 12, 22, 65). The English gives neither the friend nor the coach a gender, and wording without gender reads naturally here. **Write:** (line 12) Léo n'arrive pas à dormir après une dispute entre amis. (line 22) L'après-midi, quelqu'un de l'équipe, avec qui il est ami, l'a laissé de côté pour samedi, et Léo a écrit dans la discussion de l'équipe que cette personne était mauvaise comme capitaine. (line 65) « Une dispute entre amis. Une nuit où je n'arrive pas à dormir. Tout ce qui touche au fait de me faire du mal. Tout cela, je le dis à mon père ou à la personne qui m'entraîne. »
- Ruling on « assistant d'IA ». Accepted as the course term. It is understood in every French-speaking country, whereas « chatbot » is resisted in Québec, where the recommended term is « agent conversationnel ». It leans towards a tool, but the lesson ties it to companions itself: the title asks whether it can be « un ami », and the studies section speaks of « compagnon d'IA » and « plateforme de compagnons », as the English does with "AI companion". The lesson's own definitions are intact: « conseiller, c'est-à-dire une personne formée pour écouter et aider » and « prépublication, c'est-à-dire un article que d'autres chercheurs n'ont pas encore vérifié ». The safety rule is intact: anything about hurting yourself goes to a person (rule 2, Check yourself question 3, If/Then).

## y2-m3-l3

The terms « en hausse / pareil / en baisse » are correct, and the condition in « n'attends pas d'avoir fini les sept jours » is complete (sleep, mood, body or food).

- Minor: (line 40) "La cuisine a gagné une place, et les autres vidéos suggérées aussi." « une place » suggests a ranking, but the English means one more post among the ten. **Write:** La cuisine a gagné une publication, et les autres vidéos suggérées aussi.
- Minor: (line 94) "une vidéo te met le moral en baisse". **Write:** Le jour 3, tard le soir, une vidéo te laisse le moral bas.

## y2-m4-l1

- (line 12) "Tu n'auras pas d'ennuis parce que tu en as parlé." English: "You are not in trouble for telling." This has the same second reading as in y2-m1-l1. Here, the reader may be afraid of someone at home. **Write:** Tu n'auras pas d'ennuis pour en avoir parlé.

The rest of the opening help block is complete, in order and in four sentences. The "accepted manuscript" is kept (« lue dans le manuscrit accepté des auteurs »), and so are "the link may run both ways", the one question to parents as a weak measure, and the secondary result of the 2021 trial.

## y2-m4-l2

- (line 59) "La personne a perdu le contrôle de son jeu". English: "Control over gaming is impaired". « a perdu » (lost) is stronger than "impaired". **Write:** La personne a du mal à contrôler son jeu, et le jeu passe avant ses autres centres d'intérêt et sa vie quotidienne.
- Minor: (line 99) "Tu ne joues qu'un seul match par soir pour le reste de la semaine". The English has no « par soir ». **Write:** Tu ne joues plus qu'un seul match pour le reste de la semaine, pour compenser les deux.

## y2-m4-l3

- (line 61) "les 81 arrivent maintenant à trois heures précises". English: "the 81 now come at three times". In French this means "at exactly three o'clock". **Write:** Ce qui a le plus changé pour elle n'est pas sur le papier : les 81 arrivent maintenant en trois fois, et ses après-midi sont calmes.
- (line 35) label "Module 1 : première réception. La maison peut appeler." English: "Calls from home ring." « peut appeler » ("home may call") loses the point that calls ring through. **Write** (58 characters): Module 1 : 1re réception. Les appels de la maison sonnent.
