# y1: language check fr, round 1

I read every English lesson and `course.yml` beside `translations/fr/y1/`. I started with the
safety sentences, then the facts, then the people and the terms, then read the French without the
source. `node scripts/check.mjs --course y1 --translations` reports nothing for `fr`. Its 6 errors
are all in `fa`, and its 14 notes are about English source cards.

Checks run on all 12 lessons and `course.yml`:

- All 13 `source_hash` values match the English files.
- The teen danger sentence is in all 12 lessons byte for byte. The teenager's own sentence is in
  the same 10 lessons as in the English (all but `y1-m1-l2` and `y1-m1-l3`). The sentence about a
  friend is in `y1-m4-l1` only, as in the English. All are byte for byte as in
  `docs/help-wording.md` (compared with a script), in the English order.
- `y1-m4-l1` opens with `## Get help` before `## Your guess`, as in the English. The other 11
  have it after `## Takeaway`.
- Footnote marks (same marks, same order, same sentences), links, the number of options, the place
  of `[x]`, figure types, keys, entries and numbers all match the English.
- No exclamation mark, no dash used as punctuation, no stray English, no emoji. Spaces before
  `? : ;` and inside « » follow the same convention as `translations/fr/p1/` and `s1/`.
- Names: Lina, Adam, Nour, Maya, Omar, Sara unchanged; Léo, Inès, Dany everywhere. No English form
  of Leo, Ines or Dani is left.
- Terms are the same in every lesson: « le relevé », « série de jours », « garder, ajuster ou
  arrêter » (as in `p1` and `s1`), [« Au lieu de faire défiler »](/printables/micro-alternatives)
  (the French title of the pocket aid), « Trouver de l'aide » and Si / Alors / Si ça ne marche pas
  (the site's own labels in `messages/fr.json`).
- The doctor rule. Wherever the English lists the four costs, the French has all four: « un coût
  qui touche ton sommeil, ta vie à l'école, tes amitiés ou ton humeur ». No condition of frequency
  appears anywhere.
- `y1-m2-l2` uses « en hausse / pareil / en baisse » in the goal, the lesson, the table, the
  exercise, the plan and the check questions. `y1-m2-l3` uses « mieux / pareil / moins bien » in
  all the same places, and in the echoes in `y1-m4-l2` and `y1-m4-l3`. The two never mix. The list
  title « me laisse moins bien » follows the English "leaves me worse". Every right answer still
  follows from its lesson.
- The reader is never given a gender: « reposé ou reposée », « endormi ou endormie », « un ami ou
  une amie », « l'infirmière ou l'infirmier de l'école », « on t'a demandé ».

## Rulings on the translator's unsure points

- **« tu n'as pas à attendre la fin des sept jours »** (`y1-m2-l3`). The English, "you do not need
  to finish the seven days first", is a permission too. The instruction to act now is « parles-en
  aujourd'hui… et consulte un médecin », earlier in the same paragraph, and that survives. The
  sentence is faithful. Tied to the action, it reads as one instruction and no longer as a separate
  permission, so I advise it under Minor. « N'attends pas le septième jour pour cela » in
  `y1-m4-l2` is right: there the English is itself a flat statement ("That does not wait").
- **The help block in `y1-m4-l1`.** Every step is there, in the English order: not your fault;
  tell an adult today, even if told to keep it secret; a second adult the same day; do not answer,
  do not pay, send nothing more, delete nothing; never screenshot, forward or show a sexual picture
  of anyone under eighteen, yourself included. The English holds them in four sentences, and the
  "help first" rule allows at most four. The French makes five. One sentence keeps « jamais » clear
  if the colon carries the last two verbs (wording below).
- **« le cousin aîné »** (`y1-m3-l1`). Nothing gives Dani's cousin a gender: not y1 (`_cast.md`:
  "an older cousin (neither named)"), not `courses/y2/`, not `courses/y3/`. The "older cousin" in
  `y3-m4-l3` Q3 is the reader's own, and the cousin in `y3-m1-l3` is Omar's. The generic masculine
  is fine. Note for the y3 translator: Omar's cousin is « mon cousin » in `y1-m3-l3`, so keep
  « son cousin » in `y3-m1-l3`. Maya's cousin who marries is « sa cousine », and Inès is a woman:
  nothing contradicts either.
- **« l'auteur principal »** (`y1-m2-l1`). Wrong: see the lesson. The card
  `evidence/sources/hartstein-2024.yml` says the quoted person is the co-first author Lauren
  Hartstein, a woman, quoted in a University of Colorado Boulder article. (A note for the English
  writer, not the translator: the card says "one of its first authors", and "the lead author" says
  a little more than the card does.)

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | Minor wording only |
| y1-m1-l1 | pass | Minor wording only |
| y1-m1-l2 | pass | Minor: one sentence built back to front |
| y1-m1-l3 | fail | « t'arrêter contre toutes à la fois » is a calque that is not French |
| y1-m2-l1 | fail | « L'auteur principal » makes a woman a man |
| y1-m2-l2 | fail | « Écris sur l'écran » reads as "write on the screen" |
| y1-m2-l3 | pass | Minor: tie "do not wait" to the action |
| y1-m3-l1 | pass | Minor: « vont bien plus souvent mal » makes the reader stumble |
| y1-m3-l2 | pass | Minor wording only |
| y1-m3-l3 | fail | « N'attends donc pas » translates "do not expect" as "do not wait" |
| y1-m4-l1 | fail | The help-first block has five sentences where the rule allows four |
| y1-m4-l2 | pass | None |
| y1-m4-l3 | pass | Minor wording only |

## course.yml

Minor:

- (line 10) « Repérer ce qui te laisse moins bien ». « laisser moins bien » is understood but
  clumsy. **Write:** « Repérer ce qui te fait te sentir moins bien, et quitter l'application quand
  c'est le cas »
- (line 50) « écris un plan si-alors pour lui ». « pour lui » is a calque of "for it". **Write:**
  « Choisis un changement, écris le plan si-alors qui va avec, et prends une note par jour pendant
  sept jours. »

## y1-m1-l1

Minor:

- (line 119) « Si cet adulte se fâche ou tend la main vers ton téléphone ». "Reaches for your
  phone" means "tries to take it". « tendre la main vers » is literal and gentler. **Write:** « Si
  cet adulte se fâche ou veut te prendre ton téléphone, dis : « J'ai besoin d'aide, pas d'une
  punition. » » The same in `y1-m4-l1` (lines 83 and 94): « veut me prendre mon téléphone »,
  « Ton adulte veut te prendre ton téléphone et dit : ».

## y1-m1-l2

Minor:

- (line 62) « Dans deux expériences, 2 733 élèves et étudiants américains de 13 à 19 ans ont
  participé. » The sentence is built back to front, and « fonctions de conception » is a calque of
  "design features". **Write:** « 2 733 élèves et étudiants américains de 13 à 19 ans ont
  participé à deux expériences. Certains ont lu un texte sur les fonctions que les réseaux sociaux
  intègrent à leur conception, et sur le fait d'être maître de son propre usage. »
- (line 70) « Adam décide donc avant de jouer ». "Decides about it" has lost its object.
  **Write:** « Une boîte payante coûte de l'argent : Adam décide donc s'il en achète une avant de
  jouer, et jamais pendant qu'un compte à rebours tourne. »

## y1-m1-l3

- (line 18) « Après vingt minutes, tu devrais t'arrêter contre toutes à la fois. » English: "After
  twenty minutes you would have to stop against all of them at once." « s'arrêter contre » does not
  exist in French. A reader stops at the sentence and does not get its meaning. **Write:** « Après
  vingt minutes, il faudrait lutter contre toutes à la fois pour t'arrêter. »
- (line 69) « quand elle voulait chaque ouverture ». English: "when she wanted every opening". This
  is a word-for-word calque, and a native reader finds it foreign. **Write:** « Lina ajuste : elle
  garde la pause les jours d'école et l'arrête le week-end, où elle avait envie d'ouvrir
  l'application chaque fois. »

Minor:

- (line 28) « Le choix clair d'arrêter faisait l'essentiel du travail. » This is a calque of "did
  most of the work". **Write:** « C'est surtout le choix clair d'arrêter qui comptait. L'attente
  aidait aussi. Un message seul, non. »

## y1-m2-l1

- (line 48) « L'auteur principal ajoute que cela ne veut pas dire que la lumière n'a aucun effet.
  […] Nous avons lu le résumé de la déclaration et une synthèse publiée par l'université de
  l'auteur principal. » English: "The lead author adds… a summary from the lead author's
  university." The card `hartstein-2024` names the quoted person: Lauren Hartstein, co-first
  author, a woman. The French makes her a man. **Write:** « L'autrice principale ajoute que cela ne
  veut pas dire que la lumière n'a aucun effet. Les données ne sont pas assez solides pour le
  dire.[^hartstein-2024] Nous avons lu le résumé de la déclaration et une synthèse publiée par
  l'université de cette autrice. » (« autrice » is accepted in France, Belgium, Switzerland and
  Québec. « auteure » would also do in Canada.)
- (line 52) « C'est une semaine et de jeunes adultes, donc cela ne règle pas grand-chose. »
  English: "That is one week and young adults, so it settles little." The French copies the English
  shorthand, and a native reader finds it foreign. **Write:** « L'essai n'a duré qu'une semaine,
  avec de jeunes adultes : il ne règle donc pas grand-chose. »

Minor:

- (line 54) « L'American Academy of Sleep Medicine, une société savante américaine de médecine du
  sommeil, conseille (2016) 8 à 10 heures ». A year in brackets after the verb copies English
  citation style. **Write:** « En 2016, l'American Academy of Sleep Medicine, une société savante
  américaine de médecine du sommeil, conseillait 8 à 10 heures de sommeil par période de 24 heures
  entre 13 et 18 ans. »

## y1-m2-l2

- (line 57) « Tu écris sur l'écran, jamais sur toi. » and (line 73) « Écris sur l'écran, par
  exemple « vidéos de matins parfaits ». » English: "You write about the screen and never about
  yourself." In French « écrire sur l'écran » first means "write on the screen", and the reader is
  holding one. **Write:** (line 57) « Tu écris ce que montrait l'écran, jamais quelque chose sur
  toi. » (line 73) « Écris ce que montrait l'écran, par exemple « vidéos de matins parfaits ».
  N'écris rien sur ton propre corps ou ton visage. »

Minor:

- (line 51) « L'American Psychological Association, l'association américaine de psychologie,
  conseille (2023) aux adolescents de limiter leur usage des réseaux sociaux pour se comparer aux
  autres ». The year sits in the wrong place, and « limiter… pour se comparer » can read as "limit
  it in order to compare". **Write:** « En 2023, l'American Psychological Association, l'association
  américaine de psychologie, a conseillé aux adolescents d'utiliser moins les réseaux sociaux pour
  se comparer aux autres, en particulier sur la beauté et l'apparence. »

## y1-m2-l3

Minor:

- (line 111) « …suffit pour demander de l'aide, et tu n'as pas à attendre la fin des sept jours. »
  This is faithful (see Rulings). Tied to the action, it reads as one instruction. **Write:** « …
  suffit pour demander de l'aide, sans attendre la fin des sept jours. »
- (line 92) « Le point de départ « ennui et tard » est celui à changer. » « celui à changer » is
  English word order. **Write:** « C'est le point de départ « ennui et tard » qu'il faut changer. »
- (line 4 and line 36) « ce qu'elles t'ont fait ». "How they left you" sounds like harm in this
  French. **Write:** « Le relevé compte tes minutes et ne peut pas dire dans quel état elles t'ont
  laissé ou laissée. » (line 36: « …et ne sait pas dans quel état elles t'ont laissé ou laissée. »)

## y1-m3-l1

Minor:

- (line 14) « les adolescents qui utilisent beaucoup les réseaux sociaux vont bien plus souvent
  mal ». This is correct French, but the reader first reads « vont bien » and has to go back.
  **Write:** « Il est fort : les adolescents qui utilisent beaucoup les réseaux sociaux vont mal
  beaucoup plus souvent. »
- (line 43) The label « Le cousin : on n'a rien trouvé » changes "studies found nothing" into "we
  found nothing". **Write:** « Le cousin : les études n'ont rien trouvé »
- (line 65) « des mots pour quand le reproche te vise toi » is spoken French. **Write:** « La
  prochaine leçon te donne des mots pour le jour où le reproche te vise. »

## y1-m3-l2

Minor:

- (line 29) « Ça a l'air beaucoup. » **Write:** « Ça paraît beaucoup. »
- (lines 40 and 93) « La conversation a changé » for "turned". **Write:** « La conversation a pris
  un autre tour quand le deuxième et le troisième fait sont arrivés. » and « C'est là que la
  conversation d'Omar a pris un autre tour. »

## y1-m3-l3

- (line 40) « N'attends donc pas une journée plus courte sur le téléphone. » English: "So do not
  expect a shorter day on the phone." « attendre » without « s' … à » means "wait for". This is
  the "expect" error that earlier French checks found. **Write:** « Ne t'attends donc pas à passer
  moins de temps sur ton téléphone. »

Minor:

- (line 18, line 40, line 106) « quelque chose à côté de quoi se placer », « se place à côté de
  lui », « se place à côté de cette ligne ». Read word for word from "stand next to", these
  sentences are stiff. This is the same family as « tenir debout ». **Write:** (line 18) « Elle
  donne au reste de la journée un point de comparaison. » (line 40) « Une fois qu'un usage est
  nommé le matin, tu vois le soir le reste de ta journée à côté de lui. » (line 106) « Écris le
  matin à quoi sert ton téléphone aujourd'hui : le soir, tu verras le reste de ton usage à côté de
  cette ligne. »
- (line 38) « L'essai le plus proche va contre un espoir. » **Write:** « L'essai le plus proche
  dément un espoir courant. »

## y1-m4-l1

- (line 12) The help-first block has five sentences: « Ne réponds pas, ne paie pas, n'envoie rien
  de plus et ne supprime rien. Ne fais jamais de capture d'écran […], ne la transfère jamais et ne
  la montre jamais. » English: four sentences, the fourth "Do not answer, do not pay, send nothing
  more, delete nothing, and never screenshot, forward or show a sexual picture of anyone under
  eighteen, yourself included." The block may hold at most four short sentences before the fixed
  ones (`standard.md`, Help first). Every step is there and in order. With the colon, one sentence
  keeps the three « jamais ». **Write:** « Ne réponds pas, ne paie pas, n'envoie rien de plus, ne
  supprime rien, et ne fais jamais de capture d'écran d'une image sexuelle d'une personne de moins
  de dix-huit ans, y compris de toi : ne la transfère jamais, ne la montre jamais. »

Minor:

- (line 47) « L'UNICEF (2026) conseille de choisir un moment ». English: "suggests". **Write:** « En
  2026, l'UNICEF suggère de choisir un moment où l'adulte peut te donner toute son attention, et de
  lui dire à quel point le problème est sérieux pour toi. »
- (lines 83 and 94) « tend la main vers » (see `y1-m1-l1`).

## y1-m4-l2

No problem found. « N'attends pas le septième jour pour cela » is right (see Rulings).

## y1-m4-l3

Minor:

- (line 18) « Il ne sait pas quelles minutes tu as décidées. » In French you decide « de »
  something, so this is a calque. **Write:** « Il ne sait pas lesquelles de ces minutes tu as
  choisies. »
