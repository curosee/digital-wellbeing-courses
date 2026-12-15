# p1: language check fr, round 1

Checked against the English lessons and `course.yml`, `docs/standard.md`, `docs/help-wording.md`
and the site's `messages/fr.json`. `node scripts/check.mjs --course p1 --translations` reports no
line for `fr`.

The fixed help sentences under `## Get help` are word for word those of `docs/help-wording.md` in
all 13 lessons. They stand where the English has them, and the self-harm sentence appears exactly
where the English has it. Numbers, years, footnote marks, links, right answers and option order
match the English everywhere. Nothing is added, dropped or made stronger, apart from one
explanation (m2-l2, question 2). The site's terms are used as on the site: « Feuille
d'observation » and its columns, « Carte des écrans » with its columns, slots and marks,
« Trouver de l'aide », « Ouvrir le dialogue », « Calculateur de temps d'écran », « Planning
familial du temps d'écran », and « garder, ajuster ou arrêter ».

The fails come from a few phrases that repeat across lessons. One search-and-replace pass fixes
most of them:

- **« un coût pour le sommeil, l'école, les amis ou l'humeur »** (8 lessons). In French, « un coût
  pour X » names who pays, so « un coût pour les amis » reads as a cost that the friends pay. Everywhere, **write:**
  « un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur ». The rule sentence
  becomes: « Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en
  parler au médecin de votre enfant. »
- **« les fils » for "feeds"** (m1-l1, m4-l3). The plural reads as "sons". Write « les fils
  d'actualité ». Also use « fil d'actualité » at the first mention in m1-l1.
- **« jeu passionné » for "keen play"** (m1-l3, m2-l1). It reads as if the game itself were
  passionate. Write « passion »: « distinguer une passion d'un problème ».
- **« Ne terminez pas d'abord les cinq / sept jours si… »** (m1-l4, m4-l2). This is a calque, and a
  reader can take it as "do not finish". Write « N'attendez pas la fin des cinq / sept jours si… ».
- **« dire l'accord »** (m1-l1, m1-l4). Write « rappeler l'accord ».

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | fail | Goal 6: « Compter les jours avec une dispute » is a calque |
| p1-m1-l1 | fail | Takeaway: « les fils ne s'arrêtent pas » reads as "the sons do not stop" |
| p1-m1-l2 | fail | « Un coût pour … les amis … » (the help rule) |
| p1-m1-l3 | fail | « un coût pour … », and « jeu passionné » throughout, figure included |
| p1-m1-l4 | fail | « Ne terminez pas d'abord les cinq jours » together with « un coût pour … » |
| p1-m2-l1 | fail | « Un seul coût pour … les amis … », « jeu passionné » |
| p1-m2-l2 | fail | « un coût pour … », « C'est le repas du matin » |
| p1-m2-l3 | fail | « un coût pour … », « C'est à cet écart que sert la séance » |
| p1-m3-l1 | pass | Minor only |
| p1-m3-l2 | pass | Minor only |
| p1-m3-l3 | pass | Minor only |
| p1-m4-l1 | pass | Minor only |
| p1-m4-l2 | fail | « le point d'arrêt se convient » is ungrammatical |
| p1-m4-l3 | fail | « où votre téléphone a interrompu » has no object; « les fils » |

## course.yml

- (line 11) "Compter les jours avec une dispute au moment d'arrêter un écran, et noter votre inquiétude, au début puis de nouveau à la fin". English: "Count the days with an argument about stopping a screen, and rate your worry, at the start and again at the end". « les jours avec une dispute » is a calque. « noter » can mean "write down" as well as "rate". **Write:** « Compter les jours où il y a eu une dispute au moment d'arrêter un écran, et évaluer votre inquiétude, au début puis de nouveau à la fin »

## p1-m1-l1

- (line 123) "La lecture automatique et les fils ne s'arrêtent pas d'eux-mêmes : …". English: "Autoplay and feeds do not stop by themselves". The plural « les fils » reads as "the sons". **Write:** « La lecture automatique et les fils d'actualité ne s'arrêtent pas d'eux-mêmes : convenez donc du point d'arrêt avec votre enfant avant d'allumer l'écran, et désactivez la lecture automatique là où l'application le permet. »
- (line 28) "Dans un fil, de nouvelles vidéos…". English: "In a feed". Name the thing in full the first time. **Write:** « Dans un fil d'actualité, de nouvelles vidéos ou publications arrivent à mesure que l'on fait défiler l'écran, et il n'y en a jamais de dernière. »
- (lines 26, 28, 39, 105) "un endroit où s'arrêter", "Deux fonctions enlèvent cet endroit", "Voici un endroit où s'arrêter", "enlèvent l'endroit où s'arrêter". English: "a place to stop", "take that place away". « endroit » is a place in space, and a last minute is a moment in time. « enlever un endroit » is foreign. **Write:** (26) « Chacun donne à un enfant un moment pour s'arrêter. » (28) « Deux fonctions suppriment ce moment. » (39) « Le générique commence. Voici un moment pour s'arrêter. » (105) « La lecture automatique et le fil sans fin suppriment le moment où s'arrêter. »
- (line 90) "Si votre enfant continue après le point d'arrêt, dites l'accord une seule fois." English: "say the agreement once". **Write:** « Si votre enfant continue après le point d'arrêt, rappelez l'accord une seule fois. »
- (line 119) "L'accord se dit une seule fois." English: "The agreement is said once." **Write:** « Vous rappelez l'accord une seule fois. »
- Minor: (line 90) "Gardez le même point d'arrêt pendant trois soirs, puis décidez : garder, ajuster ou arrêter." Coming right after « point d'arrêt », « arrêter » can be read as "stop the screen". **Write:** « Gardez le même point d'arrêt pendant trois soirs, puis décidez : garder ce point d'arrêt, l'ajuster ou l'abandonner. »
- Minor: (line 50) "Nous avons trouvé un seul test de la désactivation de la lecture automatique." **Write:** « Nous n'avons trouvé qu'un seul essai qui teste la désactivation de la lecture automatique. »
- Minor: (line 74) "écrivez combien des sept derniers jours ont connu une dispute … vous compterez les deux de nouveau". **Write:** « Sur papier, écrivez pendant combien des sept derniers jours il y a eu une dispute au moment d'arrêter un écran. » and « Gardez ce papier : vous noterez de nouveau ces deux chiffres dans la dernière leçon, dans quatre à cinq semaines. »

## p1-m1-l2

- (line 116) "Un coût pour le sommeil, l'école, les amis ou l'humeur suffit pour en parler au médecin de votre enfant." English: "A cost to sleep, school, friends or mood is enough to ask your child's doctor." « un coût pour les amis » reads as a cost that the friends pay. **Write:** « Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler au médecin de votre enfant. »
- (line 114) "Ne faites aucune capture d'écran d'une image sexuelle d'un enfant, vraie ou fausse, …". English: "real or fake". For an image, « fausse » may read as "mistaken" and does not clearly cover a made-up picture. **Write:** « Ne faites aucune capture d'écran d'une image sexuelle d'un enfant, réelle ou truquée, ne la copiez pas, ne la transférez pas et ne la montrez à personne : notez les noms, les dates et ce qui a été dit. »
- Minor: (line 116) "Un enfant qui semble très abattu ou très inquiet est une raison suffisante." **Write:** « Si votre enfant semble très abattu ou très inquiet, c'est une raison suffisante. »
- Minor: (line 99) "transforme sa réponse en un projet à vous". **Write:** « fait de sa réponse votre projet à vous ».
- Minor: (line 31) "Une compétence qui grandit". **Write:** « Une compétence qui progresse ».
- Minor: (line 51) "La réparation tient en trois gestes." **Write:** « Pour réparer, trois gestes. »

## p1-m1-l3

- (lines 64, 77, 118) "un coût pour le sommeil, l'école, les amis ou l'humeur". Same problem as in m1-l2. **Write:** (64) « La règle : un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler au médecin de votre enfant. » (77) « Sous « à quel coût », soulignez chaque coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur. » (118) « Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler au médecin de votre enfant. »
- (lines 18, 34, 38, 41, 103, 114) "un jeu passionné", "Du jeu passionné à une raison de consulter", "from: Jeu passionné". English: "keen play". The adjective attaches to the game, so it reads as "a passionate game". **Write:** (18) « Les heures seules ne permettent pas de distinguer une passion d'un problème, et le fait de jouer pour se sentir mieux non plus. » (34) « …ne permet pas de distinguer un problème d'une passion. Ils ont estimé qu'une description fondée sur la perte de contrôle et sur des dommages réels a des chances d'éviter de qualifier de trouble une simple passion. » (38) « title: De la passion à une raison de consulter » (41) « from: Passion » (103) « Jouer pour se détendre ne permet pas de distinguer un problème d'une passion, … » (114) « Les heures seules ne permettent pas de distinguer une passion d'un problème : regardez si votre enfant peut s'arrêter, et parlez-en à un médecin dès que vous voyez un coût. »
- (line 56) "On y trouve le fait d'utiliser alors qu'on veut arrêter, …, et de perdre des relations importantes ou sa scolarité." « utiliser » needs an object, and « perdre sa scolarité » is not said. **Write:** « On y trouve le fait de continuer à les utiliser alors qu'on veut arrêter, de mentir pour garder l'accès, et de perdre des relations importantes ou de décrocher à l'école. »
- (line 28) "devraient un jour être classées avec la même équité que le jeu vidéo". English: "should one day be classified as fairly as gaming". **Write:** « devraient un jour être classées de façon aussi équitable que le jeu vidéo ».
- (line 26) "et il aura normalement duré au moins 12 mois". English: "and would normally have lasted for at least 12 months". The future perfect reads as a guess about the future, not as the diagnostic condition. **Write:** « et il dure normalement depuis au moins 12 mois ».
- Minor: (line 68) "elle en parlera à son médecin" (whose doctor: Sarah's or Sam's?). **Write:** « elle en parlera au médecin de Sam dès qu'un coût apparaîtra ».
- Minor: (line 22) "« Ce garçon est dépendant. »" See the translator's questions below: « Ce garçon est accro. »

## p1-m1-l4

- (line 106) "Ne terminez pas d'abord les cinq jours si vos notes montrent un coût pour le sommeil, l'école, les amis ou l'humeur, …". English: "Do not finish the five days first if…". This is a calque, and it can be read as "do not finish". It also has « un coût pour ». **Write:** « N'attendez pas la fin des cinq jours si vos notes montrent un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur, ou un enfant qui devient agressif quand un écran doit s'éteindre. Un coût suffit pour en parler au médecin de votre enfant. »
- (lines 22, 46) "J'ai dit l'accord une fois." English: "I said the agreement once." **Write:** « J'ai rappelé l'accord une fois. »
- (line 38) "« Pendant cinq jours, j'écris un moment d'écran par jour, pour mieux le comprendre. Tu peux le lire. »" Neither « le » has a clear antecedent. **Write:** « Pendant cinq jours, je note un moment d'écran par jour, pour mieux comprendre. Tu peux lire ce que j'écris. »
- Minor: (line 55) "Puis décidez pour l'observation elle-même." **Write:** « Puis décidez du sort de l'observation elle-même. »

## p1-m2-l1

- (line 90) "Un seul coût pour le sommeil, l'école, les amis ou l'humeur." **Write:** « Un seul coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur. »
- (line 102) "un coût pour le sommeil suffit pour consulter". **Write:** « Faites de même si votre enfant dort mal : un coût qui touche le sommeil suffit pour consulter. »
- (line 94) "distinguer un jeu passionné d'un problème". **Write:** « Les heures seules ne permettaient pas de distinguer une passion d'un problème. »
- (line 33) "Le travail scolaire et les devoirs comptent". English: "School work and homework count", which means they count towards the limit. In French « comptent » reads as "matter". **Write:** « Le travail scolaire et les devoirs comptent dans ce temps »
- Minor: (line 32) "(le document n'imprime aucune année)". **Write:** « (l'année n'est pas indiquée sur le document) »
- Minor: (line 35) "De même". **Write:** « Idem »
- Minor: (line 22) "Dans le groupe de messages des parents de sa classe". **Write:** « Dans le groupe de discussion des parents de sa classe »
- Minor: (line 34) "Commission d'experts française". **Write:** « Commission française d'experts » (and « Commission française » in line 60 stays as it is).
- Minor: (lines 36 and 42) "le collège royal" and then "Le Collège royal". Use the capital in both places.

## p1-m2-l2

- (line 113) "Un coût pour le sommeil, l'école, les amis ou l'humeur suffit pour en parler au médecin de votre adolescent." **Write:** « Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler au médecin de votre adolescent. »
- (line 22) "C'est le repas du matin." English: "It is breakfast." Nobody says « repas du matin ». « petit-déjeuner » is clear in every region. **Write:** « C'est l'heure du petit-déjeuner. »
- (line 93) "Ça a duré plus longtemps que je ne voulais, presque tous les soirs." English: "most nights". « presque tous » says more than the English. **Write:** « Ça a duré plus longtemps que je ne voulais, la plupart des soirs. »
- Minor: (line 54) "le Surgeon General, le médecin-chef de la santé publique des États-Unis". See the translator's questions. **Write:** « L'avis de 2023 du Surgeon General, principal porte-parole du gouvernement des États-Unis pour la santé publique, dit que… »
- Minor: (line 48) "des problèmes comme l'anxiété et l'humeur basse". **Write:** « des problèmes comme l'anxiété et un moral bas »
- Minor: (line 101) "Demander quelle chose il changerait à son téléphone." **Write:** « Lui demander ce qu'il changerait à son téléphone, s'il ne pouvait changer qu'une chose. »
- Minor: (line 63) "Elle demande un rendez-vous chez son médecin" (whose doctor?). **Write:** « Elle demande un rendez-vous chez le médecin de Sam, dit à Sam pourquoi, et apporte ses notes. »
- Minor: (line 42) "Une mise en garde est de nous." **Write:** « Une mise en garde vient de nous. »

## p1-m2-l3

- (lines 100, 115) "est un coût pour le sommeil" and "un coût pour le sommeil, l'école, les amis ou l'humeur". **Write:** (100) « Ne pas pouvoir s'endormir sans écran est un coût qui touche le sommeil, et consulter un médecin n'a pas à attendre : … » (115) « Une réponse sur votre feuille peut montrer un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur. »
- (line 107) "C'est à cet écart que sert la séance." « servir à » does not take « écart » this way. **Write:** « La séance sert justement à voir cet écart. »
- Minor: (line 54) "Avant, je lisais avant le repas du soir." The double « avant » is clumsy. **Write:** « La lecture. Avant, je lisais en attendant le repas du soir. »
- Minor: (line 24) "vient au repas du soir quand c'est fini". **Write:** « vient à table quand c'est fini ».

## p1-m3-l1

- Minor: (line 30) "La plupart d'entre nous avons un chiffre en tête". **Write:** « La plupart d'entre nous ont un chiffre en tête ».
- Minor: (line 35, alt) "à moins de 5 pour cent de lui dans 3". **Write:** « à 5 % près dans 3 ».
- Minor: (line 12) "Les deux premiers modules regardaient les écrans de votre enfant. Celui-ci regarde votre propre téléphone." **Write:** « Les deux premiers modules portaient sur les écrans de votre enfant. Celui-ci porte sur votre propre téléphone. »
- Minor: (line 5) "a interrompu un temps avec votre enfant". **Write:** « a interrompu un moment passé avec votre enfant ».

## p1-m3-l2

- Minor: (line 95) "Je répare plus tard … Je répondais au travail". **Write:** « Je répare cela plus tard, à un moment calme : « Tu avais raison ce matin. Je t'ai répondu sèchement. Je répondais à un message du travail, et j'ai dépassé ce que j'avais dit. » »
- Minor: (line 104) "Un échange, ou une question qui contient un verdict". In this context « échange » reads as "a conversation". **Write:** « Un donnant-donnant, ou une question qui contient un verdict, … »
- Minor: (line 77) "Puis tenez la fin annoncée". **Write:** « Puis respectez la fin annoncée ».

## p1-m3-l3

- Minor: (line 36) "L'expérience vous demande de déplacer un objet une fois par jour, et aucune promesse pour le reste de votre journée." **Write:** « L'expérience vous demande de déplacer un objet une fois par jour, et ne vous demande aucune promesse pour le reste de la journée. »
- Minor: (line 107) "restez à portée de main de l'enfant, quelle que soit la chose qui sonne". **Write:** « restez à portée de main de l'enfant, même si quelque chose sonne. »
- Minor: (line 42) "une place est plus facile à tenir qu'une promesse de résister". **Write:** « un endroit fixe est plus facile à respecter qu'une promesse de résister ».

## p1-m4-l1

- Minor: (line 63) "la télévision allumée en fond". **Write:** « la télévision allumée en arrière-plan ».
- Minor: (lines 110, 111) "Écrire le téléphone". **Write:** « Noter le téléphone ».
- Note for the site, not the lesson: (line 84) « Le planning familial du temps d'écran » is the site's name. In France « le Planning familial » is also the name of a well-known family-planning organisation. The full name avoids the clash, but the site's short label « Planning familial » (`messages/fr.json`, line 27) does not.

## p1-m4-l2

- (line 106) "rien à l'écran n'offre d'endroit où s'arrêter : le point d'arrêt se convient donc avant de lancer quoi que ce soit." « convenir de » cannot be made passive with « se ». **Write:** « Avec la lecture automatique activée, rien à l'écran n'offre de moment pour s'arrêter : on convient donc du point d'arrêt avant de lancer quoi que ce soit. »
- (line 121) "Ne terminez pas d'abord les sept jours si la page montre un coût pour le sommeil, l'école, les amis ou l'humeur." **Write:** « N'attendez pas la fin des sept jours si la page montre un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur. Un coût suffit pour en parler au médecin de votre enfant. »
- Minor: (line 109) "« Elle nous montre quels deux moments regarder en premier, rien de plus. »" **Write:** « Elle nous montre les deux moments à regarder en premier, rien de plus. »
- Minor: (line 48) "Le créneau de la soirée a une croix quatre jours." **Write:** « Le créneau de la soirée porte une croix quatre jours sur sept. » and « Le créneau du matin porte un carré cinq jours sur sept : … »

## p1-m4-l3

- (line 32) "Vous avez nommé trois moments où votre téléphone a interrompu." English: "when your phone interrupted". « interrompre » needs an object. **Write:** « Vous avez nommé trois moments où votre téléphone a interrompu un temps passé avec votre enfant. »
- (line 98) "La lecture automatique et les fils ne s'arrêtent pas d'eux-mêmes". **Write:** « La lecture automatique et les fils d'actualité ne s'arrêtent pas d'eux-mêmes : l'arrêt vient donc de l'extérieur. Convenez-en avant d'allumer l'écran. »
- (line 134) "Un coût pour le sommeil, l'école, les amis ou l'humeur suffit …, et un enfant qui souvent ne peut pas s'arrêter suffit aussi." **Write:** « Un coût qui touche le sommeil, la vie à l'école, les amitiés ou l'humeur suffit pour en parler au médecin de votre enfant, tout comme un enfant qui n'arrive souvent pas à s'arrêter. Vous n'avez pas besoin d'attendre. »
- (line 81) "Écrivez les dates dans 30 jours et dans 60 jours." This can be read as "write the dates in 30 days' time". **Write:** « Écrivez les deux dates à venir : aujourd'hui plus 30 jours, et aujourd'hui plus 60 jours. Gardez le papier avec la carte. »
- Minor: (line 41) "Combien des sept derniers jours ont connu une dispute au moment d'arrêter un écran ?" **Write:** « Pendant combien des sept derniers jours y a-t-il eu une dispute au moment d'arrêter un écran ? »
- Minor: (line 112) "les Académies nationales des États-Unis ont donné sa conclusion." **Write:** « …les Académies nationales des États-Unis ont résumé la conclusion du rapport : les preuves ne suffisent pas… »
- Minor: (line 44) "le compte de ce soir est votre premier". **Write:** « le compte de ce soir est le premier ».
- Minor: (line 100) "« Elle est dépendante. »" Keep it the same as m1-l3. See the translator's questions.

## Translator's questions

1. **Goals as infinitives after « À la fin, vous saurez : ».** Keep them. « vous saurez nommer… » is
   correct French. The infinitive also fits the course page label « Ce que vous allez apprendre »
   (« apprendre à nommer »). An imperative would not follow « vous saurez : ». The capital initial is
   fine because the goal stands on its own line. All 13 lesson goals and the 6 course goals are
   consistent. Note that the translated example in `docs/format.md` (line 684) uses an imperative,
   « Décidez avec votre enfant… ». The docs example should change, not this course.
2. **"drop" as « arrêter », "the stop" as « point d'arrêt ».** Keep both. « Garder / Ajuster /
   Arrêter » is printed on the notice sheet that readers hold, so the lessons must use the same
   words. « point d'arrêt » is natural and is used consistently, and « l'arrêt » for the act of
   stopping is also right. There is one clash, in m1-l1 line 90: there « arrêter » follows « le même
   point d'arrêt » and can be read as "stop the screen". That lesson does not use the sheet, so write
   « garder ce point d'arrêt, l'ajuster ou l'abandonner » there.
3. **« Montre-moi ce qu'il y a de mieux » for "Show me the best part".** Keep it. It is natural
   spoken French, and it works for a game, a series and a feed alike. « ton passage préféré » only
   fits a story. « ce que tu préfères » would repeat the open question that follows (« Qu'est-ce que
   tu aimes le plus là-dedans ? »). The Takeaway's « ce qu'elle a de mieux » matches.
4. **"addicted" as « dépendant ».** This is acceptable and not a fail: it is correct and understood
   everywhere. But a grandmother at the table says « accro », and « accro aux écrans » is what a
   parent types into a search, which is what Sara does next. The standard allows the word as a
   relative's quoted speech. « accro » is informal, but it is in every dictionary and is used in all
   francophone regions. Preferred: « Ce garçon est accro. » (m1-l3) and « Elle est accro. » (m4-l3).
   Whichever you choose, use the same word in both lessons.
5. **Figure label « Arrêt souvent dur, pas encore de coût ».** Keep it. In « c'est dur d'arrêter »,
   « dur » is plain everyday French, not slang, and the alt text says « difficile ». Every other
   wording under 40 characters drops either « souvent » or « encore », and both words carry meaning.
6. **"a cost to … is enough to ask a doctor" as « un coût pour … suffit pour en parler au
   médecin ».** Keep « suffit pour en parler au médecin ». Change « un coût pour ». In French
   « un coût pour X » names who pays: « un coût pour les amis » reads as a cost that the friends bear,
   and « coût de la scolarité » suggests school fees. Use « un coût qui touche le sommeil, la vie à
   l'école, les amitiés ou l'humeur » everywhere. This keeps the course's word « coût » (« À quel
   coût ? », the figure, « soulignez chaque coût »), keeps "enough" as « suffit », and makes no claim
   about cause. The fixes are listed lesson by lesson above.
7. **Surgeon General as « médecin-chef de la santé publique ».** Change the gloss (minor).
   « médecin-chef » is not the title French uses for this office, and it suggests the head of a
   hospital department. Keep "Surgeon General" and gloss it as « principal porte-parole du
   gouvernement des États-Unis pour la santé publique ».
8. **The 5 Cs.** Keep them as they are. The English name appears once, with French glosses in
   brackets, and French is used afterwards. « Ce que l'écran remplace » for "Crowding out" is right.
   It matches `course.yml` and m2-l1 (« Regardez donc d'abord ce que l'écran remplace »), and it even
   starts with a C.
9. **Meals as « repas du soir / du matin / de midi ».** « repas du soir » is the right choice,
   because dîner and souper mean different meals in different regions. « repas de midi » is fine.
   « repas du matin » is not said anywhere: use « petit-déjeuner », which every region understands,
   including Quebec, where « déjeuner » alone means breakfast. « repas du soir » appears six times.
   Where the meal does not matter, « à table » or « le repas » reads more lightly (for example m2-l3,
   line 24).
