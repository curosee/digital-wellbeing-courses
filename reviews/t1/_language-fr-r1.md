# t1: language check fr, round 1

Checked against the English files of `courses/t1/` (hashes current). `node scripts/check.mjs --course t1 --translations`: no line about `fr`.

Checked with a tool in all 15 lessons: the danger sentence, the teacher's sentence about a pupil, the `h` sentence (t1-m2-l1) and the `s` sentence (t1-m4-l2, t1-m4-l3, t1-m4-l4) match `docs/help-wording.md` byte for byte, in the same lessons as the English. `## Get help` comes first in t1-m4-l1 and nowhere else, as in the English. Footnote marks are the same and in the same order in every lesson, and every number, year, age and count matches. The safeguarding lead is « la personne chargée de la protection de l'enfance (dans votre établissement) » everywhere, with no other title. Cast: Inès, Léo, Maya, Omar, Dani, Nour, Sam, Sara, Adam, Lina. Genders, roles and ages match `_cast.md`. No exclamation marks, dashes, emojis or stray English. A search found no sentence that starts with a figure and no current advice put in the past tense.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor only |
| t1-m1-l1 | fail | The closing question is a calque: « Quelle est une chose que… » |
| t1-m1-l2 | fail | Same calque. « ont moins d'usage du téléphone » is foreign |
| t1-m1-l3 | fail | « Commencez votre prochain jour de classe » says something else. « après les heures » |
| t1-m2-l1 | fail | Calque of the closing question. « retenir les conseils » reads as "remember the advice" |
| t1-m2-l2 | pass | Minor only |
| t1-m2-l3 | fail | « Le trimestre dernier » belongs to one school system |
| t1-m2-l4 | fail | « trimestre dernier » again |
| t1-m3-l1 | fail | Figure note « commence sans la veille » means nothing in French |
| t1-m3-l2 | fail | « Le trimestre dernier » |
| t1-m3-l3 | fail | « fait durer davantage la semaine » changes the meaning. Summary « avait disparu » is stronger than "faded" |
| t1-m3-l4 | pass | Minor only |
| t1-m4-l1 | fail | Figure label « Transmettre le jour même » names nobody. « Elle est debout toute la nuit » |
| t1-m4-l2 | fail | Figure « Il attend 8 h » reads as "it waits 8 hours". « après les heures » |
| t1-m4-l3 | fail | « après les heures » (Get help) |
| t1-m4-l4 | fail | Calque of the closing question. One option cannot be parsed |

## Course-wide (fix in every place listed)

- **The closing question (calque).** « Quelle est une chose que vous aimeriez essayer cette semaine, et quand est-ce que je vous demande comment ça s'est passé ? » reproduces "What is one thing…". A French reader hears English. It appears in t1-m1-l1 lines 66, 88, 94 and 109, t1-m1-l2 line 80, t1-m2-l1 line 33, and t1-m4-l4 lines 27 and 78. **Write:** « Qu'aimeriez-vous essayer cette semaine, une seule chose, et quand puis-je vous demander comment ça s'est passé ? » (short forms: « Qu'aimeriez-vous essayer cette semaine, une seule chose ? » and t1-m4-l4 line 78: « Qu'aimeriez-vous essayer cette semaine, une seule chose, et quand puis-je vous poser la question ? »). The same calque is in t1-m3-l3 lines 42, 81 and 104: « Quelle est une chose que notre famille garde ? ». **Write:** « Quelle chose notre famille décide-t-elle de garder ? »
- **"a cost to sleep, school…" (calque).** « un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur » is in t1-m1-l1 line 129, t1-m2-l1 line 113 and t1-m3-l3 line 116. **Write:** « Quand un parent décrit, chez un enfant, des conséquences sur le sommeil, la vie à l'école, les amitiés ou l'humeur, … » (keep the rest of each sentence).
- **"after hours".** « après les heures » is not complete in French. It is in t1-m1-l3 lines 12, 29 and 111, t1-m4-l2 lines 28 and 110, and t1-m4-l3 line 105. **Write:** « en dehors des heures de travail ». In the t1-m1-l3 table: « D. Message de l'école hors des heures de travail ».
- **"last term" / "this term".** Quebec has no trimesters, Switzerland mostly uses semesters, and other systems differ again. « Le trimestre dernier » is in t1-m2-l3 line 22, t1-m2-l4 line 24 and t1-m3-l2 line 22. **Write:** « Avant les dernières vacances scolaires, … » (t1-m2-l4: « plus que les quatre d'avant les dernières vacances scolaires »). « ce trimestre » is in t1-m3-l3 line 69. **Write:** « d'ici les prochaines vacances scolaires ». The course already uses « vacances scolaires » (t1-m4-l4 line 108), and t1-m1-l3 line 89 already avoids "term".

## course.yml
- Minor: (line 4) « aucune séquence de cours » uses France's teaching jargon. **Write:** « aucune leçon toute prête pour les élèves ». (lines 22, 23) « Cinq jours de classe à faire des marques » and « un travail par lequel commencer » read awkwardly. **Write:** « Cinq jours de classe à compter » and « un chantier par lequel commencer ».

## t1-m1-l1
- Closing question and « un coût qui touche »: see Course-wide.
- (line 53) « Vous atteignez ces adultes de deux façons qu'aucun programme n'a. » English: "A teacher reaches those adults in two ways that no programme has." One does not "have" a façon here. **Write:** « Pour toucher ces adultes, vous avez deux moyens qu'aucun programme n'a. »
- (line 26) « Les programmes ont réduit le temps d'écran d'un peu ». English: "reduced screen time by a small amount". This is not French. **Write:** « Les programmes ont un peu réduit le temps d'écran ».
- Minor: (line 3) the title « change peu » drops "very". **Write:** « Une leçon change très peu les habitudes d'écran : finissez chaque échange avec un parent sur une étape ».

## t1-m1-l2
- Closing question: see Course-wide.
- (line 26) « Les établissements qui ont une règle sur les téléphones ont moins d'usage du téléphone pendant le temps scolaire. » English: "Schools with a phone rule have less phone use in school time." This is a calque. **Write:** « Dans les établissements qui ont une règle sur les téléphones, les élèves utilisent moins leur téléphone pendant le temps scolaire. » Same line: « Leurs élèves ont déclaré environ 40 minutes de moins d'usage du téléphone » **Write:** « Leurs élèves ont déclaré utiliser leur téléphone environ 40 minutes de moins pendant le temps scolaire. » Takeaway (line 107): **Write:** « Dans les établissements qui ont une règle sur les téléphones, les élèves s'en servent moins pendant le temps scolaire ; un usage plus bas à la maison n'est pas montré, et les études sur le bien-être et les résultats scolaires ne concordent pas, certaines trouvant des améliorations. »
- (line 74) « Gardez vos deux phrases sans promesse. » English: "Keep both sentences free of promises." This is foreign. **Write:** « Ne mettez aucune promesse dans vos deux phrases. »
- (line 84) « mon fils doit utiliser le sien moins souvent ». English: "my son must be using his phone less". It can be read as an obligation. **Write:** « mon fils utilise sûrement moins son téléphone. »
- Minor: (line 22) « la grande récréation » is the word of France. **Write:** « C'est la récréation, en salle des enseignants. » (line 12) « Un établissement fait garder aux élèves leur téléphone » is clumsy. **Write:** « Dans un établissement, les élèves doivent garder leur téléphone éteint et hors de vue toute la journée. »

## t1-m1-l3
- « après les heures »: see Course-wide.
- (line 63) « Commencez votre prochain jour de classe. » English: "Start on your next school day." In French this says "Begin your next school day". **Write:** « Commencez dès votre prochain jour de classe. »
- Minor: (line 3) the title (see course.yml). **Write:** « Cinq jours de classe à compter ». (line 103) « Cinq jours de classe de marques sans noms montrent… » **Write:** « Cinq jours de marques sans noms montrent lequel des quatre problèmes d'écrans vous coûte le plus, et vous commencez par là. »

## t1-m2-l1
- Closing question and « un coût qui touche »: see Course-wide.
- (line 57) « Il demande aussi à la personne qui aide de retenir les conseils que personne n'a demandés. » English: "hold back advice that nobody asked for". « retenir » reads first as "remember". **Write:** « Il demande aussi à la personne qui aide de ne pas donner de conseils que personne n'a demandés. »
- Minor: (line 28) « Elles le sont. » is stilted in speech. **Write:** « Oui. Trois soirs par semaine, je suis seule avec lui et sa sœur. »

## t1-m2-l2
- English gives the head a gender ("I can tell her today"), and `_cast.md` fixes a woman. « la directrice » is right, and other lessons use « la direction » for a head with no gender.
- Minor: (line 78) « une phrase que vous pouvez dire à une porte » **Write:** « une phrase que vous pouvez dire à la porte de la salle ».

## t1-m2-l3
- « Le trimestre dernier » (line 22): see Course-wide.
- Minor: « cartable » (lines 4, 22, 34 to 54) is a word for young children in some countries. Pupils up to 18 carry a « sac ». **Write:** « sac » throughout this lesson and t1-m2-l4.

## t1-m2-l4
- « trimestre dernier » (line 24): see Course-wide.
- Minor: (line 94) « de sa propre initiative » for "alone". **Write:** « Un enseignant ou une enseignante ne contacte pas seul ou seule la famille à ce sujet. »

## t1-m3-l1
- (line 44) « Le cours suivant commence sans la veille. » English: "The next lesson begins without yesterday." This means nothing in French. **Write:** « Le cours suivant ne revient pas sur la veille. »
- Address: `vous` to the 15-year-olds (line 30, « s'il vous plaît ») is kept in every quote of this rule (t1-m3-l4 line 24). See the ruling at the end.

## t1-m3-l2
- « Le trimestre dernier » (line 22): see Course-wide.
- Address: Adam says `vous` in every turn of both scenes. This is consistent.
- Minor: « dissertation » (lines 4 to 42, t1-m4-l4 line 84) names a genre of the French lycée. **Write:** « devoir » (« Un devoir ne ressemble pas à son auteur », « les devoirs de sa classe »).

## t1-m3-l3
- Closing-question calque, « ce trimestre » and « un coût qui touche »: see Course-wide.
- (line 34) « Personne n'a testé si cela fait durer davantage la semaine. » English: "whether that makes more of the week last". The French says the week itself lasts longer. **Write:** « Personne n'a testé si cela fait durer davantage ce que la semaine a changé. »
- (line 4) « la baisse globale avait disparu un mois plus tard ». English: "had faded". « disparu » makes the claim stronger. **Write:** « la baisse globale s'était estompée un mois plus tard ».
- Minor: (line 30) « présente l'enquête de l'association elle-même » is ambiguous. **Write:** « présente l'enquête menée par l'association elle-même ». (line 83) « commencer plus petit » **Write:** « commencer plus modestement ».

## t1-m3-l4
- Minor: (line 106) « Vous n'avez pas à savoir lequel. » has no antecedent, and English "find out" is about not investigating. **Write:** « Vous n'avez pas à chercher laquelle de ces raisons est la bonne. » (line 41) « aucune place » **Write:** « aucun plan de classe ».

## t1-m4-l1
- Safety sentences are complete, in order, and stated as instructions. These include: no promise of secrecy, no phone or image looked at, no request to show or send a picture, no copy, the lead told at once or the same day, no investigation, no contact with the family alone, and stay with the pupil. Lina is a woman and not the head.
- (figure, line 39) The label « Transmettre le jour même » names nobody. A teacher who sees only the figure does not know whom to tell. **Write:** label « Prévenir le ou la responsable protection » (40 characters), note « Le jour même, avant de partir. Tout de suite si l'élève n'est pas en sécurité. » (78 characters).
- (line 30) « Elle est debout toute la nuit. » English: "She is up all night." « debout » means on her feet. The pupil is in bed with a phone. **Write:** « Elle ne dort pas de la nuit. »
- (line 104) « Une promesse de secret est une promesse que vous devriez rompre. » English: "one you would have to break". « devriez » reads as "ought to". **Write:** « Une promesse de secret, vous seriez obligé ou obligée de la rompre. »
- (lines 54, 87, 101) "I am glad you came / told me". « C'est bien que tu viennes me voir » and « C'est bien que tu me l'aies dit » sound like a mark of approval. They are not warm. **Write:** dialogue line 54 « Je suis contente que tu sois venue me voir. » (Maya, a woman, to a girl). Check question line 101 « Merci d'être venu me voir. Je ne peux pas te le promettre, parce que je devrai peut-être chercher de l'aide pour toi. » Card line 87 « Merci de me l'avoir dit. »
- Address: `tu` to the 12-year-old throughout, and the pupil says `vous` to Maya. This is consistent.

## t1-m4-l2
- « après les heures » (lines 28, 110): see Course-wide.
- (lines 41, 52) « Il attend 8 h. » / « attend 8 h ». English: "waits until 8.00". This reads as "waits 8 hours". **Write:** « Un message arrive. Il attend jusqu'à 8 h. » and in the alt text « un message arrive et attend jusqu'à 8 h ».
- Minor: (lines 22, 83) the preview « Je suis très mécontent » gives the parent a gender that the English does not. **Write:** « J'ai un vrai souci avec » / « J'ai un vrai souci avec les devoirs d'aujourd'hui. »

## t1-m4-l3
- « après les heures » (line 105): see Course-wide.
- Minor: (line 83) « une chose à noter et à dépasser » **Write:** « une chose à noter avant de passer à la suite ». (line 36) « le car » **Write:** « le bus ».

## t1-m4-l4
- Closing question (lines 27, 78): see Course-wide.
- (line 87) « D'accord, mais pas de note uniquement si deux outils différents concordent. » English: "Use it, but give no mark only when two different tools agree." This cannot be parsed. **Write:** « D'accord, mais ne refusez de noter que si deux outils différents concordent. »
- Minor: (line 54) « Choisissez la vôtre à partir de la ligne que vous avez entourée, et une que vous voulez garder. » reads as two practices. **Write:** « Choisissez la vôtre d'après la ligne que vous avez entourée : une pratique que vous avez envie de garder. »

## Rulings on the translator's open points

1. **Figure label in t1-m4-l1.** Change it as written above. The full fixed wording does not fit in 40 characters. « Prévenir la protection de l'enfance » must not be used: it reads as the outside service.
2. **The head.** The English says "her", so « la directrice » stays in t1-m2-l2. Everywhere else « la direction » is right and gives no gender.
3. **"Last term".** Use « avant les dernières vacances scolaires » and « d'ici les prochaines vacances scolaires ». These hold in every system.
4. **Tu and vous.** Use `vous` to pupils of 15 and 16 (t1-m3-l1, t1-m3-l2, t1-m3-l4). It is never wrong, in any of the countries, for a tense talk with an older teenager. A Quebec teacher would say `tu`, but would not find `vous` incorrect. Use `tu` to pupils of 12 and under (t1-m4-l1, t1-m3-l3, t1-m2-l4). Each scene is consistent.
5. **"I am glad you told me".** Use « Merci de me l'avoir dit ». It is warm, it does not judge, and it gives the teacher no gender.
