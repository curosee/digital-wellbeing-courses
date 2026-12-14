# h1: language check fr, round 1

I read every English lesson and `course.yml` beside `translations/fr/h1/`. I started with the
safety sentences, then the facts, then read the French without the source.
`node scripts/check.mjs --course h1 --translations` reports nothing for `fr`. Its 4 errors are
all in `fa`, and its 5 notes are about English source cards.

Checks run on all 12 lessons:

- All 13 `source_hash` values match the English files.
- The danger sentence and the row `h` sentence of `docs/help-wording.md` are there byte for byte
  in all 12 lessons. The row `s` sentence is there byte for byte in `h1-m4-l1`, `h1-m4-l2` and
  `h1-m4-l3`, and nowhere else, as in the English.
- `h1-m1-l2` opens with `## Get help` before `## Your guess`, and the block is complete: the
  question to ask, the safe place first, the helpline for oneself when a partner controls, and
  "you may call even when you are not sure".
- The fear line at the top of `## Try it` is complete in all 9 lessons that have one, and it
  always uses the same pattern: « Si vous avez peur de la personne… », « … de ce que la personne
  ferait en trouvant… », « … de la façon dont la personne réagit… ».
- Footnote marks, links, the number of options, the place of `[x]`, the figure keys and their
  numbers all match the English.
- None of these appear in any `fr` file: Spanish, Arabic or Persian letters, a placeholder, a
  half-applied replacement, an exclamation mark, a dash used as punctuation, a double space, or a
  French punctuation mark missing its space.
- Names are the same across the course: Karim (for Dani), Sam, Sarah (for Sara), Inès, Adam, Léo,
  Maya, Lina, Omar, Nour. None of the English forms Dani, Sara, Ines or Leo is left.
- "The other person is an adult and decides" is never softened. Each description of control by a
  partner stays a description and a reason to seek help: « c'est du contrôle, même quand vous le
  faites par souci pour elle ». None of them turns into advice.

The problems are about language. Three of them change the meaning: a child left « sans soins »
(m1-l2, m3-l1), « l'expérience … s'arrête là » (m2-l3), and « les chiffres que vous attendez »
(m4-l3). One sentence makes a claim stronger than the English: « selon les études » (m2-l2).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor: the badge « Pied ferme » |
| h1-m1-l1 | pass | None |
| h1-m1-l2 | fail | « laissé sans soins » narrows "left without care" to medical care, in the figure of the four questions |
| h1-m1-l3 | fail | « Elle comptait l'heure perdue comme le seul fait d'Omar » reads as translated |
| h1-m2-l1 | fail | « le jeu d'un adulte n'est ni à vous ni à votre tante de le lui enlever » is not grammatical |
| h1-m2-l2 | fail | "studies suggest" became « selon les études », which states the finding more firmly |
| h1-m2-l3 | fail | « l'expérience avec cette personne s'arrête là » can be read as the relationship ending |
| h1-m3-l1 | fail | « laissé sans soins », and two sentences in a Check yourself explanation that are not French |
| h1-m3-l2 | fail | The CRAFT gloss « (à peu près : …) », « Dire une invitation », « tient debout avec lui ou sans lui » |
| h1-m3-l3 | pass | Minor: « Cette semaine a trois gestes » |
| h1-m4-l1 | fail | « ne sont pas à vous de les raconter » is not grammatical |
| h1-m4-l2 | fail | « pour qu'on vous regrette » suggests mourning, not being missed for an evening |
| h1-m4-l3 | fail | « les deux chiffres que vous attendez » means "that you are waiting for", not "that you expect" |

## course.yml

- Minor: (line 37) "Pied ferme". English: "Steady". « De pied ferme » means ready for a fight,
  which is the opposite of the module. The other badges are nouns (« Curiosité »). **Write:**
  « Constance »
- Minor: (line 23) "Pendant les trois derniers, essayez une réaction différente de votre part."
  « de votre part » adds nothing. **Write:** « Pendant les trois derniers, essayez une autre façon
  de réagir. »

## h1-m1-l1

No problem found. The fear line, the safety exception and the help sentences are complete. The
translator has kept « ce que l'écran a remplacé » for "what it pushed out" across the whole
course.

## h1-m1-l2

- (line 44) "Un enfant, ou un adulte qui ne s'en sort pas seul, laissé sans soins relève aussi de
  l'aide aujourd'hui." English: "A child, or an adult who cannot manage alone, left without care
  is help today too." « Sans soins » points to medical care. The English means nobody is looking
  after them, which is what makes it urgent. **Write:** « Un enfant, ou un adulte qui ne s'en sort
  pas seul, laissé sans personne pour s'occuper de lui relève aussi de l'aide aujourd'hui. »
- (line 12) "Si un ou une partenaire vérifie votre téléphone, suit vos déplacements ou vous tient
  à l'écart de vos amis ou de votre argent, appelez une ligne d'écoute pour vous-même." English:
  "keeps you from friends or money". « Tenir à l'écart de votre argent » is not said in French,
  and this is the help block a reader in danger reads first. Line 72 already says « couper de ses
  amis ou de son argent ». **Write:** « Si un ou une partenaire vérifie votre téléphone, suit vos
  déplacements, ou vous coupe de vos amis ou de votre argent, appelez une ligne d'écoute pour
  vous-même. »
- Minor: (line 30) "Sam ne vient plus à leur repas de chaque semaine". **Write:** « Sam ne vient
  plus à leur repas hebdomadaire ».

## h1-m1-l3

- (line 39) "Elle comptait l'heure perdue comme le seul fait d'Omar." English: "She had counted the
  lost hour as Omar's doing alone." This reads as translated. **Write:** « Elle mettait l'heure
  perdue sur le seul compte d'Omar. »
- (line 100) "« Mardi, 20 h 15. Il a été sur son téléphone pendant quarante minutes du repas. »"
  English: "He was on his phone for forty minutes of the meal." « pendant quarante minutes du
  repas » is not idiomatic. **Write:** « « Mardi, 20 h 15. Il a passé quarante minutes du repas
  sur son téléphone. » »
- Minor: (line 45) "choisissez une de vos réactions qui revient et qui vous fait vous sentir plus
  mal". **Write:** « choisissez une de vos réactions qui revient et qui vous laisse plus mal ».
- Minor: (line 113) "quand le téléphone est sorti". **Write:** « quand le téléphone est apparu sur
  la table ».

## h1-m2-l1

- (line 99) "Les études ne permettent ni l'une ni l'autre affirmation, et le jeu d'un adulte n'est
  ni à vous ni à votre tante de le lui enlever." English: "The studies allow neither claim, and an
  adult's game is not yours or your aunt's to take away." The second clause is not grammatical,
  and the first one is stiff. **Write:** « Les études ne permettent d'affirmer ni l'un ni l'autre,
  et ce n'est ni à vous ni à votre tante d'enlever son jeu à un adulte. »

## h1-m2-l2

- (line 26) "L'OMS ajoute que, selon les études, il ne touche qu'une petite proportion des personnes
  qui jouent." English: "WHO adds that studies suggest it affects only a small proportion of
  people who play." « Selon les études » drops the hedge in "suggest". **Write:** « L'OMS ajoute
  que les études laissent penser qu'il ne touche qu'une petite proportion des personnes qui
  jouent. »
- (line 93) "« Il joue comme ça depuis plus d'un an et il a manqué le travail, donc je pense que
  c'est un trouble du jeu vidéo. »" English: "and missed work". « Manquer le travail » is not
  idiomatic. The same calque is in m3-l1 and m4-l3. **Write:** « « Il joue comme ça depuis plus
  d'un an et il a manqué des jours de travail, donc je pense que c'est un trouble du jeu vidéo. » »
- Minor: (line 36) "nous avons lu les deux camps sous forme de résumé". **Write:** « nous avons lu
  les deux points de vue sous forme de résumé ».

## h1-m2-l3

- (line 46) "Vous dites « d'accord », et l'expérience avec cette personne s'arrête là." English:
  "and the experiment with this person ends there." In French, « l'expérience avec cette
  personne » reads first as "your experience of this person", as if the relationship ended. That
  is a wrong message in a lesson about respecting a no. m1-l3 calls these weeks « essai » and
  « exercice ». **Write:** « Vous dites « d'accord », et l'exercice s'arrête là avec cette
  personne. »
- Minor: (line 42) "[Ouvrir le dialogue](/printables/conversation-starters) propose d'autres
  premières questions." The title is the site's own (`.content`, fr), but on its own it reads as
  an instruction. The fr article `talk-about-screens-without-fighting` writes « nos cartes Ouvrir
  le dialogue ». **Write:** « Les cartes [Ouvrir le dialogue](/printables/conversation-starters)
  proposent d'autres premières questions. »
- Minor: (line 87) "« Merci. Tu en regardes aussi tard le soir ? »" « aussi tard » can read as "so
  late". **Write:** « « Merci. Tu en regardes aussi le soir, tard ? » »
- Minor: (line 93) "« Peut-être aussi un endroit où personne ne parle de travail. »" English:
  "where nobody asks about work". **Write:** « « Peut-être aussi un endroit où personne ne lui pose
  de questions sur le travail. » »
- Minor: (line 101) "Demandez qu'on vous montre une chose aimée". **Write:** « Demandez qu'on vous
  montre une chose que la personne aime ».

## h1-m3-l1

- (line 71) "Si un enfant est laissé sans soins, ou si quelqu'un est en danger cette nuit, vous
  agissez tout de suite". English: "If a child is left without care". This is the same problem as
  in m1-l2. **Write:** « Si un enfant est laissé sans personne pour s'occuper de lui, ou si
  quelqu'un est en danger cette nuit, vous agissez tout de suite, avec [votre feuille](…). »
- (line 114) "Ce que vous avez lu n'est pas à vous pour vous en servir ou le répéter." English:
  "What you read is not yours to use or to pass on." This is a calque and not French. **Write:**
  « Ce que vous avez lu, ce n'est pas à vous de vous en servir ni de le répéter. »
- (line 114) "Si vous avez peur de la réaction de votre partenaire à quoi que ce soit que vous
  dites, cherchez d'abord de l'aide pour vous-même." English: "If you fear your partner's reaction
  to anything you say". « quoi que ce soit que vous dites » is clumsy and needs the subjunctive.
  This is a safety sentence, so it must read at once. **Write:** « Si vous avez peur de la façon
  dont votre partenaire réagira à ce que vous direz, cherchez d'abord de l'aide pour vous-même. »
- (line 22) "Il commence le travail à l'entrepôt à six heures, et il l'a manqué deux fois ce
  mois-ci." English: "His shift at the warehouse starts at six, and he has missed it twice this
  month." « l'a manqué » refers back to « le travail », which is the calque from m2-l2. **Write:**
  « Il prend son poste à l'entrepôt à six heures, et il ne s'y est pas présenté deux fois ce
  mois-ci. »
- Minor: (line 122) "Si quelqu'un lit votre téléphone". **Write:** « Si quelqu'un fouille votre
  téléphone ».
- Minor: (line 79) "pendant le dernier mois". **Write:** « au cours du mois écoulé ».

## h1-m3-l2

- (line 5, and line 4) "Dire une invitation facile à refuser…" and "dites-en une cette semaine".
  English: "Say one invitation". In French you do not « dire » an invitation. **Write:** goal
  « Lancer une invitation facile à refuser, et faire la chose quand même si la réponse est non. »
  In the summary: « Écrivez trois invitations, lancez-en une cette semaine, et faites la chose
  quand même si la réponse est non. »
- (line 53) "Le Community Reinforcement and Family Training, appelé CRAFT (à peu près :
  renforcement par l'entourage et entraînement de la famille), est un programme issu du traitement
  de l'alcool et des drogues." « à peu près : » inside the parentheses reads as a note to the
  editor. « Entraînement de la famille » sounds like training a team. **Write:** « Le programme
  CRAFT (Community Reinforcement and Family Training, que l'on peut traduire par « renforcement
  communautaire et entraînement familial ») est issu du traitement de l'alcool et des drogues. »
- (line 53) "nous n'avons trouvé aucun test d'une seule phrase utilisée seule." Saying « seule »
  twice is clumsy. **Write:** « nous n'avons trouvé aucune étude qui teste une telle phrase à elle
  seule. »
- (line 39) "Maya ne répare pas devant l'évier, pendant que tous les deux sont blessés. […] et fait
  l'offre suivante sans prix attaché." « Réparer » needs an object, and « sans prix attaché » is a
  calque. **Write:** « Maya ne cherche pas à réparer sur le moment, devant l'évier, quand tous les
  deux sont blessés. Elle attend une heure calme, nomme son propre geste en une phrase, et fait
  l'offre suivante sans y mettre de prix. »
- (line 45) "« Je cuisine à sept heures » tient debout avec lui ou sans lui." « Tenir debout »
  means "is plausible", not "stands either way". **Write:** « « Je cuisine à sept heures » reste
  vrai avec lui ou sans lui. »
- Minor: (line 98) "fait sonner un « non » comme un refus de vous". **Write:** « fait passer un
  « non » pour un refus de votre personne ».
- Minor: (line 55) "deux essais de programmes fondés sur CRAFT". English: "two attempts".
  « Essais » can read as controlled trials. **Write:** « deux tentatives avec des programmes fondés
  sur CRAFT ».

## h1-m3-l3

- Minor: (line 34) "Cette semaine a trois gestes de ce genre." **Write:** « Cette semaine compte
  trois gestes de ce genre. »
- Minor: (line 56) "Maya garde le thé, et elle garde la chose qu'elle arrête." **Write:** « Maya
  garde le thé, et elle continue à ne plus lui rappeler son travail. »
- Minor: (line 84) "après une nuit tardive". **Write:** « après une nuit où elle s'est couchée
  tard ».

## h1-m4-l1

- (line 68) "Les secrets de la personne elle-même, comme une maladie ou une dette à son nom, ne sont
  pas à vous de les raconter." This is not grammatical; it is the same calque as in m3-l1.
  **Write:** « Les secrets de la personne elle-même, comme une maladie ou une dette à son nom, ce
  n'est pas à vous de les raconter. »
- Minor: (line 47) "Sa réparation est la demande qu'elle aurait pu faire en premier." **Write:**
  « Pour réparer, elle fait la demande qu'elle aurait pu faire en premier. »

## h1-m4-l2

- (line 57) "Vous ne sortez pas pour qu'on vous regrette, et vous n'attendez pas de oui." English:
  "You do not go in order to be missed". « Regretter quelqu'un » is said of someone who has left
  or died. **Write:** « Vous ne sortez pas pour manquer à la personne, et vous n'attendez pas de
  oui. »
- Minor: (line 4) "donnez-lui trois heures fixes dans les sept prochains jours". The French keeps
  the English "hour" for a slot, and « trois heures » can be read as a length of three hours. The
  lesson makes it clear later (« vingt minutes comptent »), so one change in the summary is
  enough. **Write:** « donnez-lui trois rendez-vous fixes d'une heure dans les sept prochains
  jours ».
- Minor: (line 51) "Elle a marché jusqu'au pont et elle est revenue, et elle a coché l'heure."
  **Write:** « Elle a marché jusqu'au pont, elle est revenue, puis elle a coché l'heure. »

## h1-m4-l3

- (line 37) "Écrivez les deux chiffres que vous attendez". English: "the two numbers you expect".
  « que vous attendez » means "that you are waiting for". **Write:** « Écrivez les deux chiffres
  auxquels vous vous attendez, puis les chiffres d'aujourd'hui sous la première paire, avec la
  date. »
- (line 85) "1. Écrivez les deux chiffres que vous attendez." This is the same problem. **Write:**
  « 1. Écrivez les deux chiffres auxquels vous vous attendez. »
- (line 102) "« Je vois qu'elle joue jusqu'à 2 h les veilles de travail, et qu'elle a manqué le
  travail deux fois. […] »" This uses « manquer le travail » again, and « veilles de travail » is
  unusual. **Write:** « « Je vois qu'elle joue jusqu'à 2 h les soirs où elle travaille le
  lendemain, et qu'elle s'est absentée du travail deux fois. Quant à savoir si c'est un trouble,
  seul un médecin pourrait le dire, avec elle. » »
- Minor: (line 67) "L'essentiel de ce qui a changé est de son côté à elle de la page." **Write:**
  « Sur la page, l'essentiel de ce qui a changé est du côté de Lina. »
- Minor: (line 122) "« Je lui laisse jusqu'à la fin du mois. »" **Write:** « « Je lui donne
  jusqu'à la fin du mois. » »
- Minor: (line 131) "C'est à moi de comparer ces chiffres". English: "The numbers are mine to
  compare" (only with my own first pair). **Write:** « Ces chiffres ne se comparent qu'aux miens :
  je regarde donc ce que l'inquiétude me coûte. »

## Translator's questions

- **CRAFT.** Yes, keep the English name once, because it is the name readers will find when they
  search. The gloss is understandable, but « à peu près : » must go, and « entraînement de la
  famille » sounds like coaching a team. I suggest « renforcement communautaire et entraînement
  familial », which some French-language addiction texts use. I did not find an official French
  name either. See m3-l2. m4-l2 then needs only « CRAFT ».
- **« addiction au smartphone ».** Keep it. It is the popular name, given in quotes, and that is
  how it is said in France, Belgium, Switzerland and Africa. Canadian readers know « smartphone »
  even when the OQLF recommends « téléphone intelligent ». p1 uses « smartphone » too.
- **« routeur » or « box ».** Keep « routeur ». « Box » is a word of France only. « Routeur » is
  correct and understood in Belgium, Switzerland, Canada and Africa.
- **« inquiétude au long cours ».** Keep it. It is clear, it reads naturally beside « aide
  aujourd'hui », and it is used the same way in all 13 places.
- **« à moi / à l'autre / à nous ».** Keep them. They are short and work as labels on paper.
  « À l'autre » also avoids choosing between « à lui » and « à elle ». They are used the same way
  in m3-l1, m3-l2, m3-l3 and m4-l3.
- **« l'heure de son travail » for "your shift".** In the figure and the table it is fine and
  understood everywhere. Only line 22 of m3-l1 has a problem: « il l'a manqué » (see m3-l1).
- **« ONU Femmes ».** This is the organisation's official French name. Keep it.
- **The doctor rule.** It is clear, and it follows the English in each lesson. Where the English
  is general (m1-l2 line 80, m2-l2 line 117), the French is general too: « Un coût qui touche le
  sommeil, le travail, les amitiés ou l'humeur suffit pour en parler à un médecin ». In both
  places the next sentence says whose decision it is: « La personne en décide pour elle-même, et
  vous en décidez pour vous-même » and « La même règle vaut pour vous ». Where the English says
  "your", the French says « votre sommeil » or « votre propre médecin »: m1-l1, m1-l3, m3-l2,
  m3-l3, m4-l1, m4-l2, m4-l3. No change needed.
- **Names.** Karim, Sarah, Inès and Léo are good choices for every French-speaking country, and
  each person has one name across the whole course. Sam, Adam, Maya, Lina, Omar and Nour are
  kept.
