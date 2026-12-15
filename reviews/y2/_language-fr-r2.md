# y2: language check fr, round 2

`node scripts/check.mjs --course y2 --translations`: no line about `fr`. All `source_hash` values are current. The fixed sentences were compared with `docs/help-wording.md` using `grep -F`:

- The teen danger sentence and the teen sentence about yourself are present byte for byte in all 12 lessons.
- The sentence about a friend is in `y2-m1-l2` and `y2-m2-l1` only, as in the English.
- `## Get help` comes first in `y2-m4-l1` only.
- The opening block of `y2-m4-l1` is complete: four sentences, then the fixed ones, ending with « Tu n'auras pas d'ennuis pour en avoir parlé. »

Every finding of round 1 is resolved in every place it occurred:

- « ennuis » in `y2-m1-l1` and `y2-m4-l1`.
- « s'endormaient … plus vite » in `y2-m2-l3`.
- « Nous nous attendons à ce que » in `y2-m3-l1`, both places.
- « tendait à donner raison » in the alt text, and « les soins » in the summary and Takeaway, in `y2-m3-l2`.
- « a du mal à contrôler » in `y2-m4-l2`.
- « en trois fois » and the label in `y2-m4-l3`.
- The insult sentence in `y2-m1-l2`.

The wording in `y2-m3-l2` now gives no gender to the friend or the coach (« une dispute entre amis » twice, « quelqu'un de l'équipe, avec qui il est ami », « cette personne était mauvaise comme capitaine », « la personne qui m'entraîne »). The surrounding text still agrees, and the right answer still follows from the lesson. The reader is never given a gender. « Il ne veut pas dire » (`y2-m3-l1`) agrees with « Un tel retour ».

What is left is « trois heures » in a few places where it reads as three hours or as 3 o'clock. Round 1 missed it in these places. There is also one new wording in `y2-m1-l1`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | « Choisis trois heures de réception » (challenge) reads as three hours of delivery |
| y2-m1-l1 | fail | « à trois heures que tu choisis » and « à trois heures de la journée » can read as 3 o'clock |
| y2-m1-l2 | pass | |
| y2-m1-l3 | pass | |
| y2-m2-l1 | pass | |
| y2-m2-l2 | pass | |
| y2-m2-l3 | pass | |
| y2-m3-l1 | pass | |
| y2-m3-l2 | pass | |
| y2-m3-l3 | pass | |
| y2-m4-l1 | pass | |
| y2-m4-l2 | pass | |
| y2-m4-l3 | pass | |

## course.yml

- (line 23) "Choisis trois heures de réception, une limite par jour sur une application ou un écran en niveaux de gris." English: "Choose three delivery times, a daily limit on one app or a grey screen." The challenge card is read on its own, with no lesson around it, so « trois heures de réception » reads as three hours of delivery. **Write:** Teste un réglage pendant sept jours. Choisis trois réceptions par jour à des heures fixes, une limite par jour sur une application ou un écran en niveaux de gris. Écris un chiffre tiré du relevé de ton téléphone, avant et après.

## y2-m1-l1

- (line 4) "…te les remettre ensemble, à trois heures que tu choisis." English: "…deliver them together, at three times that you choose." « à trois heures » is first read as "at 3 o'clock". **Write:** Ton téléphone peut garder tes notifications et te les remettre ensemble, trois fois par jour, aux heures que tu choisis. Règle ces heures, vérifie qu'un appel de la maison te parvient toujours, et écris les deux chiffres dont part ce cours.
- (line 15) "Recevoir tes notifications à trois heures de la journée que tu choisis." English: "Have your notifications delivered at three times a day that you choose." This is the right answer of the guess, and « à trois heures de la journée » can read as 3 p.m. **Write:** Recevoir tes notifications trois fois par jour, aux heures que tu choisis.
- (line 30) "Trois heures que tu choisis toi-même, c'est donc notre avis, et c'est à toi de le tester." English: "…so three times that you choose yourself is our view, for you to test." On its own, « Trois heures » reads as a length of time. **Write:** Trois réceptions par jour, aux heures que tu choisis toi-même, c'est donc notre avis, et c'est à toi de le tester.
- (line 80) "Règle tes heures comme dans la leçon, avec ces appels et ces discussions en distribution immédiate." English: "Set your times as in the lesson, with those calls and chats immediate." « Distribution immédiate » is the name of an iPhone option for app notifications. It does not exist on Android, and calls are not set there, so an Android reader looks for a setting that does not exist. The English is a plain description. **Write:** Règle tes heures comme dans la leçon, en laissant ces appels et ces discussions arriver tout de suite.

These may stay, as ruled in round 1, because a possessive, a list of clock times or the sentence around them makes them clock times:

- « Choisis trois heures où tu es libre… Lina prend 7 h 30, 16 h et 19 h »
- « tes trois heures (de réception) » (`y2-m1-l1`, `y2-m1-l2`, `y2-m1-l3`, `y2-m4-l3`)
- the `y2-m1-l3` heading « Trois heures de réception. », followed by « trois fois par jour », and its table cell
