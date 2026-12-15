# s3: language check fr, round 1

Checked: `translations/fr/s3/course.yml` and the 12 lessons, each beside its English. The fixed
sentences under `## Get help` were compared with `docs/help-wording.md` by tool (exact line match,
`grep -xF`): the danger sentence and the sentence for an adult about themselves stand once each, in
this order, in all 12 lessons, as in the English. `s3-m4-l1` opens with `## Get help` before the
guess, as the English does, with four short sentences of its own, all complete. Footnote marks: the
same marks in the same order in every lesson. Numbers: all match (only time and ordinal formats
differ). Names: Léo 16, Inès 6, Mehdi 4 (no Karim left in s3, none in a figure, table or question),
Nadia, Hana, Rosa, Ali, Lina, Adam and Maya as in the English and as in the French s1 and s2; Ali is
a man of 27 and the third flatmate; Sam stays Maya's manager (« sa responsable ») of s2. Links: every
link to s1, s2 or s3 that quotes a lesson title uses the French title of that lesson; none differs.

`node scripts/check.mjs --course s3 --translations`: 0 errors, 0 warnings, 14 notes, all
`card.abstract-cited` on English files. No line about `fr`.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: badge « Toujours debout »; « tiennent dans la semaine » |
| s3-m1-l1 | fail | « tenir » used for "fit" next to the term « tient »; heading « Ce qui compte comme tenir » |
| s3-m1-l2 | pass | |
| s3-m1-l3 | fail | « les changements qui tiennent sur votre liste » reads as "that fit on your list" |
| s3-m2-l1 | pass | Minor only |
| s3-m2-l2 | fail | APA sentence: « une crise limitée et imprévisible » makes the crisis limited, not the ability |
| s3-m2-l3 | pass | Minor only |
| s3-m3-l1 | fail | "routine" and "old pattern" both « habitude »; "binge eating" as « boulimie »; "We would expect" calque |
| s3-m3-l2 | fail | « Maya reprend sa réplique » does not say that she takes her line back |
| s3-m3-l3 | pass | "routine" as « habitude » (global fix below) |
| s3-m4-l1 | pass | Minor only |
| s3-m4-l2 | pass | Minor only |
| s3-m4-l3 | pass | "routine" as « habitude » (global fix below) |

## Global: "routine"

The English has two words: a **routine** (a change made on purpose, such as the phone outside the
bedroom) and a **habit** or **the old pattern** (what the change works against). The French gives
both as « habitude », and in `s3-m3-l1` the two meet in one definition: « Un retour à l'ancienne
habitude, c'est un changement qui ne tient plus [...] ou l'habitude a été gardée moins de quatre
jours ». The reader cannot tell which « habitude » is kept and which comes back. « routine » is
natural French for this. Change "routine" to « routine » in every place the English says routine
(s3-m1-l1 lines 50, 58, 79, 103, 108, 119; s3-m3-l1 lines 25, 92, 95, 97; s3-m3-l2 line 12;
s3-m3-l3 lines 48, 75; s3-m4-l3 line 37), and keep « habitude » for "habit". The examples are given
under each lesson.

## Rulings on the translator's open points

- **« vos relations » in the doctor rule: keep it.** The English differs by course: s1 says
  "friends" (« vos amitiés » in the French s1), s2 says "your friendships" (« vos amitiés »), s3 says
  "relationships" in all ten places. « vos relations » says what the s3 English says, and the wider
  word fits a course that speaks of partners. If the catalogue wants one wording, that is a change to
  the English first; the French follows.
- **Chatbot: the catalogue should use « robot conversationnel » (and « compagnon virtuel » for an
  AI companion), and `translations/fr/y2/` (also `t1-m3-l2` line 113) should change « assistant
  d'IA » to match.** The English says "chatbot" in both s3 and y2. « robot conversationnel » is the
  general French term, understood in every French-speaking country, and covers both a general chatbot
  and a companion app. « assistant d'IA » names one kind of product only, and the site itself calls
  its own helper « l'assistant CuroSee » (`messages/fr.json`): lessons that warn about chatbots must
  not use the word the site uses for its own helper. y2 should also write « compagnon virtuel » where
  it now has « compagnon d'IA ».
- **« repas du soir » for "dinner": keep it.** It is what the French s1 already uses (s1-m1-l1,
  s1-m1-l2, s1-m4-l2, s1-m4-l3), and « dîner » means lunch in Belgium, Switzerland, Canada and parts of
  Africa. **« repas du matin » for "breakfast"** is understood but stilted; « petit-déjeuner » has no
  regional clash (only « déjeuner » has) and reads naturally everywhere. Minor: s3-m4-l2 line 29,
  **Write:** « Samedi, petit-déjeuner ».
- **« touché le bouton qui donne plus de temps » (s3-m1-l3 line 34): faithful, keep it.** The s2
  English says "taps the button that gives him more time" for the same act, and the French s2 (s2-m2-l1
  line 12) has the same words. A quoted label « plus de temps » would name a button that phones label
  differently.
- **The reader's word as a noun (« solitude », « colère », « fatigue, solitude, ennui, inquiétude,
  tristesse »): natural, keep it.** A French reader writes "Mardi 19 h 10 [...] : solitude" without
  effort, and the nouns carry no gender. One consequence to fix in s3-m2-l3 (below): the card heading
  and the instruction should take the same shape.

## course.yml

- Minor: (line 19) "Toujours debout". English: "Still standing". The badge is about the changes that
  still stand, and the course's word for that is « tenir »; « Toujours debout » says the reader is
  still on their feet. **Write:** « Ça tient toujours ».
- Minor: (line 4) "les deux premières tâches prennent quelques minutes et tiennent dans la semaine de
  sa tâche de sept jours". English: "fit in the week of its seven-day task". « tenir » is the course
  term for a change that holds; here it means "fit". **Write:** « les deux premières tâches prennent
  quelques minutes et trouvent leur place dans la semaine de sa tâche de sept jours ».

## s3-m1-l1

- (line 56) "### Ce qui compte comme tenir". English: "What counts as standing". Not French: « tenir »
  cannot be the object of « compter comme ». **Write:** « ### Quand un changement tient ».
- (line 70) "Les deux premières tâches d'un module prennent quelques minutes et tiennent dans la
  semaine de sa tâche de sept jours." English: "fit in the week of its seven-day task". The lesson
  has just defined « tient » as "still stands"; two lines later the same verb means "fit". **Write:**
  « Les deux premières tâches d'un module prennent quelques minutes et trouvent leur place dans la
  semaine de sa tâche de sept jours. »
- (line 58) "Une habitude aussi, comme le téléphone hors de la chambre la nuit. Dans ce cours, un
  changement tient encore si le réglage est activé aujourd'hui, ou si vous avez gardé l'habitude au
  moins quatre jours sur les sept derniers." English: "So is a routine [...] if you kept the routine".
  See Global. **Write:** « Une routine aussi, comme le téléphone hors de la chambre la nuit. Dans ce
  cours, un changement tient encore si le réglage est activé aujourd'hui, ou si vous avez gardé la
  routine au moins quatre jours sur les sept derniers. » Same change at lines 50 (« un réglage ou une
  routine, gardés en place »), 79 (« gardé la routine »), 103 (« une routine indique »), 108 (« la
  routine compte donc comme ne tenant plus ») and 119 (« de vos réglages et de vos routines »).
- Minor: (line 50) "Penser que cela aide est notre avis." English: "That it helps is our view."
  Stiff calque; the same pattern returns in s3-m3-l2 line 54 and s3-m4-l1 line 72. **Write:** « Que
  cela aide, c'est notre avis. »
- Minor: (line 76) "Ne réparez rien aujourd'hui". English: "Repair nothing today". **Write:** « Ne
  corrigez rien aujourd'hui » (and « ne rien corriger pour l'instant » at line 97, « Ne corrigez
  rien » in s3-m4-l3 line 73).

## s3-m1-l2

No problem found. The sentences about staying reachable (lines 60, 74, 100 to 105) are complete and
in the English order; the doctor sentence is an instruction with no condition of time.

## s3-m1-l3

- (line 68) "Prenez les changements qui tiennent sur votre liste de la première leçon". English:
  "Take the changes that stand on your list from the first lesson". « tenir sur une liste » reads as
  "fit on a list", so it is not clear what holds. **Write:** « Prenez, sur votre liste de la première
  leçon, les changements qui tiennent encore ».
- Minor: (line 62) "tard, en état de fatigue, après une journée difficile". English: "late, tired,
  after a hard day". **Write:** « tard, la fatigue, une journée difficile ».
- Minor: (line 46) "noter ses progrès par écrit a aidé les gens". English: "Written records helped
  people". The s1 term for a record is « relevé ». **Write:** « tenir un relevé écrit a aidé les
  gens » (and at line 103 « tenir un relevé a aidé les gens »).

## s3-m2-l1

- Minor: (line 30) "une partie du lien est construite dans la mesure elle-même". English: "part of
  the link is built into the measure". Calque. **Write:** « une partie du lien tient à la mesure
  elle-même ».
- Minor: (line 64) "Elle remonte donc en arrière." Pleonasm. **Write:** « Elle remonte donc le fil. »
- Minor: (lines 4, 58, 98) "une façon juste de faire face". English: "a fair way to cope". « juste »
  can read as "barely". **Write:** « une façon acceptable de faire face ».

## s3-m2-l2

- (line 48) "Il juge leur capacité à aider quelqu'un sans danger pendant une crise limitée et
  imprévisible." English: "It calls their ability to help someone safely in a crisis limited and
  unpredictable." By word order the adjectives attach to « crise »: the French says the crisis is
  limited and unpredictable, and loses the warning. **Write:** « Il juge limitée et imprévisible leur
  capacité à aider quelqu'un sans danger pendant une crise. »
- (line 54) "Nous irions plus loin : une personne de votre vie sait que vous lui parlez." English:
  "one person in your life knows that you talk to it." « lui » reads as that person, so the sentence
  says the person knows you talk to them. **Write:** « Nous irions plus loin : une personne de votre
  entourage sait que vous parlez à ce robot. »
- (lines 4, 33, 87) "un usage plus grand allait avec un moins bon état". English: "more use went
  with feeling worse". « un moins bon état » is vague (health? condition?) and does not say "feeling".
  **Write:** « un usage plus important allait avec le fait de se sentir moins bien » (alt text, line
  33: « plus d'usage allait avec le fait de se sentir moins bien »).
- (line 67) "Si vous pensez à vous faire du mal, dites-le toujours à une personne, aujourd'hui même."
  English: "Thoughts of hurting yourself always go to a person, today." The English states a rule
  with no condition; after « Si », « toujours » can read as "still" or "anyway". **Write:** « Des
  pensées de vous faire du mal se disent toujours à une personne, et aujourd'hui même. »
- Minor: (line 48) "L'American Psychological Association (APA), une association de psychologues des
  États-Unis, a publié". English: "The American Psychological Association (APA) published". The gloss
  is accurate but is not in the English. **Write:** « L'American Psychological Association (APA) a
  publié un avis en novembre 2025. »
- Minor: (line 28) "avaient un moins bon bien-être". English: "had lower wellbeing". **Write:**
  « avaient un bien-être plus faible ».
- Minor: (line 72) "C'est vous qui décidez de ce que la personne entend." English: "You decide how
  much the person hears." **Write:** « C'est vous qui décidez de ce que la personne en apprend, et
  jusqu'où. »

## s3-m2-l3

- Minor: (lines 14 to 16, 24, 64) The card says « Quand la solitude vient », and the instruction says
  to write « Quand vient » and your word. With the noun form, the instruction gives "Quand vient
  colère". **Write** (line 64): « En haut, écrivez « Quand vient » et votre mot de la première leçon de
  ce module, avec son article : « Quand vient la solitude », « Quand vient la colère ». », and on
  the card « Quand vient la solitude » (lines 14 to 16 and 24).

## s3-m3-l1

- (line 65) "Nous nous attendrions à une semaine difficile, ou à un changement de routine". English:
  "We would expect a hard week, or a changed routine". The "expect" calque: in French this says we
  would be waiting for a hard week. The English means "most likely". **Write:** « Le plus souvent, ce
  sera une semaine difficile, ou un changement d'organisation, comme de nouveaux horaires, un voyage
  ou des invités à la maison. »
- (lines 31, 33) "les crises de boulimie" / "50 femmes qui avaient des crises de boulimie". English:
  "binge eating" / "50 women who binge ate". The source card says these women did not purge;
  « boulimie » names bulimia, a different disorder. **Write:** « portent sur les crises
  d'hyperphagie et sur l'arrêt du tabac » and « Une étude de 1994 a suivi 50 femmes qui avaient des
  crises d'hyperphagie. »
- (line 25) "Un **retour à l'ancienne habitude**, c'est un changement qui ne tient plus [...]. Le
  réglage est désactivé, ou l'habitude a été gardée moins de quatre jours sur les sept derniers."
  English: "or the routine was kept on fewer than four". The kept « habitude » and the old « habitude »
  are one word for two opposite things (see Global). **Write:** « Le réglage est désactivé, ou la
  routine a été gardée moins de quatre jours sur les sept derniers. » Same change at line 92 (« Votre
  routine est « pas de téléphone aux repas » »), 95 (« parce qu'une routine doit tenir tous les
  jours ») and 97 (« la routine tient donc »).

## s3-m3-l2

- (line 38) "Maya reprend sa réplique avec une question, et Lina recommence avec un fait." English:
  "Maya takes her line back with a question". « reprendre sa réplique » reads as "repeat" or "resume"
  her line; the repair, which is the point of the dialogue, is lost. **Write:** « Maya retire ce
  qu'elle a dit et pose une question, et Lina recommence avec un fait. »
- Minor: (line 12) "son habitude du soir s'est arrêtée". English: "her night routine has stopped".
  **Write:** « sa routine de la nuit s'est arrêtée ».
- Minor: (line 54) "Penser que trois phrases aident pour une habitude d'écran est notre avis."
  **Write:** « Que trois phrases aident pour une habitude d'écran, c'est notre avis. »

## s3-m3-l3

- (line 48) "une habitude tient si vous l'avez gardée au moins quatre jours". English: "a routine
  stands". See Global. **Write:** « une routine tient si vous l'avez gardée au moins quatre jours sur
  les sept derniers ». And line 75: « Si une routine n'a tenu que certains jours ».
- Minor: (line 96) "pour tenir à la fin d'une journée comme celle-ci". English: "so that it fits at
  the end of a day like this one". « tenir » again for "fit". **Write:** « pour trouver sa place à la
  fin d'une journée comme celle-ci ».
- Minor: (line 48) "pour que le chiffre d'aujourd'hui puisse se mettre à côté du premier". English:
  "so that today's number can stand beside your first one". **Write:** « pour que le chiffre
  d'aujourd'hui puisse se comparer au premier ».

## s3-m4-l1

- Minor: (line 66) "ne garde son téléphone à sa place". English: "holds their phone for them". « à
  sa place » reads as "instead of them" or "in its place". **Write:** « ne garde son téléphone pour
  lui ».
- Minor: (line 72) "Penser qu'une proposition marche mieux qu'un reproche est notre avis." **Write:**
  « Qu'une proposition marche mieux qu'un reproche, c'est notre avis. »
- Minor: (line 40) "avec la sonnerie". English: "with the sound on". **Write:** « avec la sonnerie
  activée ».

## s3-m4-l2

- Minor: (line 57) "nous ne promettons aucun résultat sur la façon dont vous vous entendrez".
  English: "we promise no result for how you get on". « vous entendre » narrows it to how you get
  along with each other. **Write:** « et nous ne vous promettons aucun résultat ».
- Minor: (line 29) "Samedi, repas du matin". See rulings. **Write:** « Samedi, petit-déjeuner ».

## s3-m4-l3

- (line 37) "ou si vous avez gardé l'habitude au moins quatre jours sur les sept derniers". English:
  "if you kept the routine". See Global. **Write:** « ou si vous avez gardé la routine au moins quatre
  jours sur les sept derniers ».
- Minor: (line 95) "un usage plus grand allait avec un peu plus de solitude, sans cause connue".
  English: "cause unknown". **Write:** « un usage plus important allait avec un peu plus de solitude,
  sans que l'on sache ce qui cause quoi ».
