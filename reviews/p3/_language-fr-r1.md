# p3: language check fr, round 1

Checked: `course.yml` and the 13 lessons of `translations/fr/p3/`, each beside its English file,
against `docs/standard.md`, `docs/help-wording.md`, the translation section of `docs/format.md`, the
French p1 and p2, the other French courses (y2, s3, t1) for shared terms, and the site's
`messages/fr.json`.

`node scripts/check.mjs --course p3 --translations`: no line about `fr` (22 errors, all `ar` and `fa`).

Tool checks: the two fixed sentences under `## Get help` match `docs/help-wording.md` byte for byte
in all 13 lessons, in the same lessons and the same place as the English (`p3-m2-l2`: first, before
the guess). No digit under `## Get help` except inside link paths, as in the English. The doctor rule
is word for word the French p1 and p2 sentence in every lesson. Footnote marks sit on the same
sentences as in the English. Numbers, years, ages, countries and directions of effect all match.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | "chatbot d'IA" and "compagnons IA": every other French course says « robot conversationnel » and « compagnon virtuel » |
| p3-m1-l1 | pass | |
| p3-m1-l2 | fail | « sous la colère » is not idiomatic; « Si tu veux » can read as agreement |
| p3-m1-l3 | pass | |
| p3-m2-l1 | fail | Figure caption: « Sur dix » is unclear, and « culpabilité » (caption) vs « le sentiment d'être en faute » (text) name one reason two ways |
| p3-m2-l2 | fail | Get help: « la personne qui menace » narrows "the person"; « coupable » turns "to blame" into a legal word |
| p3-m2-l3 | fail | Terms out of line with the French courses; figure drops "later" from the finding of the Chinese study |
| p3-m2-l4 | pass | |
| p3-m3-l1 | pass | |
| p3-m3-l2 | pass | |
| p3-m3-l3 | pass | |
| p3-m4-l1 | fail | « te coûtent du sommeil ou l'école » is not French |
| p3-m4-l2 | pass | |
| p3-m4-l3 | pass | |

## Rulings on the points left open

- **« la personne qui menace » (`p3-m2-l2`, `## Get help`).** It narrows. The English "the person" covers anyone in the situation, and the lesson's own case "An adult asks your child for pictures or secrets, with no threat yet" says "The same steps hold: no reply". A parent in that case, reading the help block first, could think that replying is allowed because nobody threatened. Use « cette personne », as `p3-m1-l1` and `p3-m1-l3` already do. Fix below.
- **« Je ne prendrai pas ton téléphone en premier ».** Keep. « en premier » reads as "my first move", which is what the lesson explains to Noah ("First. I listen, and then we decide together"), and Noah's « En premier ? » echoes it exactly, as does « "En premier" veut dire… » in `p3-m4-l3` question 2. It still leaves room for a later change for safety, as the English does.
- **« culpabilité » (caption) vs « le sentiment d'être en faute » (text), `p3-m2-l1`.** Close enough in meaning, but a reader matching the caption's 15 % to the text sees two names for one reason. Use one. The caption has no room (199 of 200 characters), so change the text to « la culpabilité ». Fix below.
- **« Si tu veux. » for "Whatever", `p3-m1-l2`.** It does not carry the brush-off well. « Si tu veux » also reads as weary agreement ("OK, if you like"), and the dialogue needs a refusal: "Noah still does not take it". « Peu importe. » is a clear brush-off in every French-speaking country. Fix below.
- **David says `tu` to his mother.** Acceptable. The English says "David and his mother" (`p3-m3-l3`). `tu` to a parent is the norm in France, Belgium, Switzerland and Canada. Some families in Africa use `vous`, but `tu` there is neither wrong nor odd to read. Keep.
- **« Qu'as-tu préféré à l'école ? »** Still an open question as the lesson defines one ("cannot be answered with yes or no"). Keep. The inversion is a little more formal than the other questions of the figure. If you want: « Qu'est-ce qui t'a plu à l'école ? » « Le dessin. On peint le mur de la cour. » is exactly 80 characters.
- **« probabilité » for the Dutch study's "chance" (`p3-m4-l1`).** Acceptable. The card (`geurts-2025`) reports odds ratios and itself writes "a lower chance" in plain words. « probabilité plus faible / plus élevée » keeps the direction and claims no more than the English. Never « risque ».
- **"card" = « fiche » (`p3-m2-l2`, `p3-m3-l2`) and « cartes » (`p3-m2-l4`).** Clear, and never confused: the emergency card and Luca's ending card are each a « fiche » in their own lesson, and the question papers in the cup are « cartes » throughout. `p3-m4-l3` question 3 correctly says « la fiche » for Luca's card.
- **"even a fake one" as « même si elle est truquée ».** Acceptable, and it matches « truquée ou créée par une IA » in `p3-m2-l2`. "Report the account" is « Signalez le compte » in both free-module lessons. Correct.
- **The screenshot rule.** The French says what the English says: a screenshot only when no picture is on the screen, otherwise the words on paper, never a copy of the picture (`p3-m2-l1` step 2, `p3-m2-l2` "Proof without the picture"). Note that the English of p3 has no "when unsure, none" clause, and the French adds none.
- **The four exceptions** (`p3-m1-l1`, `p3-m1-l3`, `p3-m2-l3`, `p3-m2-l4`): complete, in order, still instructions, with "today".
- **The six steps** and the paragraph on where each comes from match the English. So do the "person at home or in the family" cases: « La personne est chez vous ou dans la famille » (`p3-m2-l2`) and « fait partie de la famille ou se trouve chez vous » (`p3-m2-l4`) cover anyone there, not only people who live in the home. « aller à la police n'est pas sûr pour vous » is faithful.
- **People.** Rosa, Mila (14), Léa, Ali, Noah (15), Amina (12), David, Luca (9), the grandmother (David's mother), Elena and Leïla (16) have the same age, family and role as in the English. None appears in the French p1 or p2, and each name is one person.
- **Links.** No link text in p3, English or French, is a lesson title: all are descriptive phrases ("the six steps", "the second course") or module titles. The module titles in the `p3-m4-l3` table match `course.yml` exactly. Each phrase fits its target: « la carte des écrans » matches the title of `p1-m4-l1` (« Dessinez la carte des écrans de votre foyer »), « ce que l'application a de mieux » matches the wording of `p1-m1-l2`, and « point de la semaine » is the term of `p2-m1-l3`. The article link « Mon enfant est victime de chantage en ligne : que faire » is the French title of the article. No link needs a change.
- **Terms that are right.** « garder, ajuster ou arrêter », « point de la semaine », « feuille d'observation », « carte des écrans », « Une semaine de marques », « Nuit » and the three marks all match the site's `fr.json`. So do « repas du soir », « contrôle » for a school test, « Plan médias familial » and « version vierge de l'accord familial sur les écrans ». « Trouver de l'aide » is the site's label for `## Get help`.

## course.yml

- (line 10) "Demander à voir une conversation avec un chatbot d'IA, et dire trois faits à son sujet". English: "Ask to be shown one chat with an AI chatbot". Every other French course says « robot conversationnel » (y2, s3, t1). **Write:** Demander à voir une conversation avec un robot conversationnel, et dire trois faits à son sujet
- (line 26) "… et ce que l'on sait des compagnons IA." English: "what is known about AI companions". The other French courses say « compagnon virtuel ». **Write:** Une promesse faite avant les problèmes, la première heure après une menace liée à une image, et ce que l'on sait des compagnons virtuels.

## p3-m1-l2

- (lines 50 and 109) "Une punition donnée sous la colère disparaît." English: "A punishment made in anger goes." « sous la colère » is not idiomatic. **Write:** Une punition donnée sous le coup de la colère disparaît. (line 109: Une punition donnée sous le coup de la colère fait partie du ton, donc elle disparaît.)
- (lines 4, 60, 96, 111) « si tu veux » / « Si tu veux. » English: "whatever". It can be read as agreement, which undoes "Noah still does not take it". **Write:** (line 60) > **Noah :** Peu importe. (line 4) … même quand votre enfant ne répond que « peu importe ». (line 96) **If:** j'ai dit mes phrases, et mon enfant répond « peu importe » ou ne dit rien du tout (line 111) Votre adolescent répond « peu importe » et quitte la pièce. Que faites-vous ?
- Minor: (line 22) "un soir d'école" is heard in Canada but reads as a calque elsewhere. **Write:** Il est 23 h 50, la veille d'un jour d'école. (line 98) "Je ne redis pas mes phrases une deuxième fois." says it twice. **Write:** Je ne redis pas mes phrases.

## p3-m2-l1

- (line 45) Caption "… Sur dix, absentes ici : peur de la police 15, culpabilité 15, …". English: "Of ten, not shown: …". « Sur dix » reads as "out of ten", not "of the ten reasons". **Write (200 characters):** États-Unis, 2020, 9 à 17 ans n'ayant rien dit d'une expérience en ligne peut-être nuisible. Plusieurs choix. Des dix raisons, absentes ici : peur de la police 15, culpabilité 15, trois à 8 % ou moins.
- (line 61) "La peur de la police et le sentiment d'être en faute ont chacun été cités par 15 %". English: "Fear of the police and feeling to blame were each given by 15%". It names the caption's reason with other words. **Write:** La peur de la police et la culpabilité ont chacune été citées par 15 %,[^thorn-2021-responding-online-threats] et la leçon suivante répond aux deux.
- Minor: (line 39) "Elle n'a pas été relue par des pairs". **Write:** Elle n'a pas fait l'objet d'une évaluation par les pairs, et elle ne posait aucune question sur un téléphone retiré.

## p3-m2-l2

- (line 12) "Personne ne répond à la personne qui menace, personne ne paie et personne ne supprime rien." English: "Nobody answers the person, pays or deletes anything." « qui menace » narrows it: an adult who asks for pictures with no threat is no longer covered (see the rulings). **Write:** Personne ne répond à cette personne, personne ne paie et personne ne supprime rien.
- (lines 4, 38, 124) "Votre enfant n'est pas coupable", "un enfant n'est jamais coupable", "dites à votre enfant qu'il n'est pas coupable". English: "Your child is not to blame", "a child is never to blame", "tell your child that they are not to blame". « coupable » means guilty, a legal word. It makes a claim about the law, which differs by country, and the course never promises "you cannot get into legal trouble". It also loses the link to "feeling to blame" in `p3-m2-l1`, which "the next lesson answers". **Write:** (line 4) Votre enfant n'est pas en faute, personne ne paie, rien n'est supprimé, aucune image n'est copiée, et vous faites un signalement le jour même. (line 38) … qualifie ce chantage d'abus sexuel sur enfant, et dit qu'un enfant n'est jamais en faute. (line 124) Après une menace liée à une image, dites à votre enfant que ce n'est pas sa faute, ne répondez rien, ne payez rien, ne supprimez rien, ne copiez aucune image, et faites un signalement le jour même.
- (line 58) Figure note "Ou le service de protection de l'enfance de votre pays." under "Aller à la police le jour même". English: "Or to the child-protection service of your country." The « au » is missing, so step 6 is not grammatical. **Write:** Ou au service de protection de l'enfance de votre pays.
- Minor: (line 36) "Tu as bien fait de me le dire." English: "I am glad you told me." It praises the act instead of saying the feeling. It is acceptable, and `p3-m2-l4` line 95 matches it. If changed, change both: Je suis content que tu me l'aies dit.

## p3-m2-l3

- (lines 3, 4, 5, 18, 28, 30, 39, 44, 60, 62, 66, 74, 76, 120, 122) "chatbot(s)", "chatbot(s) d'IA". English: "AI chatbot(s)", "chatbot". The French courses y2, s3 and t1 say « robot conversationnel », and "chatbot" is stray English to many readers. **Write:** « robot(s) conversationnel(s) » in every place. For example (line 3) title: "Robots conversationnels et compagnons virtuels : ce que l'on sait, et trois faits à dire"; (line 122) Un robot conversationnel n'est pas une aide en cas d'urgence. Il faut une personne.; (line 44, 59 characters) Combien d'adolescents utilisent des robots conversationnels
- (lines 3, 14, 30, 34, 50, 56, 60, 61) "compagnons IA", "applications de compagnons", "applis de compagnons". English: "AI companions", "companion apps". s3 and y2 say « compagnon virtuel » and « application de compagnon virtuel ». **Write:** (line 14) « Il est prouvé que les compagnons virtuels rendent les adolescents plus seuls. » (line 30) … sur les « compagnons virtuels », c'est-à-dire des robots conversationnels utilisés comme un ami. (line 34) C'était avant les applications de compagnon virtuel d'aujourd'hui, … (line 50) Une étude, en Chine, en 2022, avant les compagnons virtuels d'aujourd'hui
- (line 52) Figure "Dans cette seule étude, l'appui sur l'IA ne prédisait ni inquiétude ni moral bas". English: "In this one study, leaning on AI tools did not predict later worry or low mood". The French drops "later". The study is a cross-lagged model, and without "later" the item claims more than the card. **Write (79 characters):** Dans cette seule étude, cet appui ne prédisait ni inquiétude ni moral bas après
- Minor: (lines 14 and 24) « font souffrir les adolescents de solitude » is stronger than "make teenagers lonely". **Write:** (line 24) L'un dit que les amis IA rendent les adolescents plus seuls. (line 68) "alors viens voir une personne" can read as "come and see me". **Write:** … on ne peut pas compter sur lui, alors va vers une vraie personne. »

## p3-m3-l2

- Minor: (line 43) Figure note "Lu ensemble avant que l'écran s'allume." has no clear subject. **Write:** À lire ensemble avant que l'écran s'allume.

## p3-m4-l1

- (line 67) "Si les soirées te coûtent du sommeil ou l'école, on revient à l'échelon 3 pendant deux semaines." English: "If the evenings cost you sleep or school, …". « coûter l'école » is not French. **Write:** « Si les soirées nuisent à ton sommeil ou à l'école, on revient à l'échelon 3 pendant deux semaines. Ensuite, on réessaie. »
- Minor: (line 22) "pour réviser un examen du lundi" sounds like an exam held every Monday. **Write:** … pour réviser l'examen de lundi.
- Minor: (lines 40, 42) "4. L'enfant décide, on regarde ensemble" vs "5. Votre enfant décide". The difference comes from the 40-character limit and is acceptable.
