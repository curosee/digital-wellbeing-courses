# p1: fixes to the French translation after language check fr, round 1

Applied from `reviews/p1/_language-fr-r1.md`, against the English lessons. All the corrections marked
**Write:** and all the `Minor:` points are applied. None broke a rule of the format. After the
edits, `node scripts/check.mjs --course p1 --translations` reports 0 errors and 0 warnings, and
nothing for `fr`.

The doctor rule now uses the checker's wording in all 8 lessons where it occurs: « un coût qui touche
le sommeil, la vie à l'école, les amitiés ou l'humeur ». In m2-l1 the short form is « un coût qui
touche le sommeil ». `course.yml` does not contain the rule. « accro » (the checker's preferred
choice, question 4) is used in both m1-l3 and m4-l3.

## Applied, by file

- course.yml: goal 6 now reads « Compter les jours où il y a eu une dispute … et évaluer votre inquiétude … ».
- p1-m1-l1: « fil(s) d'actualité » (line 28, Takeaway, and also the summary; see below); « un moment pour s'arrêter » / « suppriment ce moment » (lines 26, 28, 39, 105); « rappelez l'accord » (line 90) and « Vous rappelez l'accord une seule fois » (line 119); minors: « garder ce point d'arrêt, l'ajuster ou l'abandonner », « Nous n'avons trouvé qu'un seul essai… », the two-numbers paragraph.
- p1-m1-l2: doctor rule; « réelle ou truquée »; minors: « Si votre enfant semble très abattu… », « fait de sa réponse votre projet à vous », « Une compétence qui progresse », « Pour réparer, trois gestes. »
- p1-m1-l3: doctor rule (lines 64, 77, 118); « passion » instead of « jeu passionné » everywhere, including the figure's `title` and `from`; « continuer à les utiliser … décrocher à l'école »; « de façon aussi équitable »; « il dure normalement depuis au moins 12 mois »; minors: « au médecin de Sam », « Ce garçon est accro. »
- p1-m1-l4: « N'attendez pas la fin des cinq jours » with the doctor rule; « J'ai rappelé l'accord une fois » (lines 22 and 46); the sentence to the child (line 38); minor: « décidez du sort de l'observation elle-même ».
- p1-m2-l1: doctor rule (check option and Get help); « une passion d'un problème »; « comptent dans ce temps »; minors: « l'année n'est pas indiquée sur le document », « Idem », « groupe de discussion », « Commission française d'experts », « Collège royal » capitalised.
- p1-m2-l2: doctor rule; « C'est l'heure du petit-déjeuner »; « la plupart des soirs » (question 2); minors: Surgeon General gloss, « un moral bas », check option 3, « chez le médecin de Sam », « vient de nous ».
- p1-m2-l3: doctor rule (lines 100, 115); « La séance sert justement à voir cet écart »; minors: « vient à table », « je lisais en attendant le repas du soir ».
- p1-m3-l1: minors: goal « un moment passé avec votre enfant », « portaient sur / porte sur », « La plupart d'entre nous ont », figure alt « à 5 % près dans 3 ».
- p1-m3-l2: minors: « Je répare cela plus tard … à un message du travail », « Un donnant-donnant », « respectez la fin annoncée ».
- p1-m3-l3: minors: « et ne vous demande aucune promesse pour le reste de la journée », « même si quelque chose sonne » (not a fixed sentence of `docs/help-wording.md`), « un endroit fixe est plus facile à respecter ».
- p1-m4-l1: minors: « en arrière-plan », « Noter le téléphone » (two check options). The note about « Planning familial » concerns the site's `messages/fr.json`, not the lesson. Not changed here.
- p1-m4-l2: « on convient donc du point d'arrêt » with « de moment pour s'arrêter »; « N'attendez pas la fin des sept jours » with the doctor rule; minors: « les deux moments à regarder en premier », « porte une croix quatre jours sur sept » / « porte un carré cinq jours sur sept ».
- p1-m4-l3: « a interrompu un temps passé avec votre enfant »; « les fils d'actualité »; doctor rule with « tout comme un enfant qui n'arrive souvent pas à s'arrêter »; « Écrivez les deux dates à venir … »; minors: question 1 of the recount, « le compte de ce soir est le premier », « ont résumé la conclusion du rapport : … », « Elle est accro. »

## Beyond the letter of the check

- p1-m1-l1 summary: « un fil sans dernière page » became « un fil d'actualité sans dernière page ». The
  summary is shown alone on the course page, so it is the reader's first mention of the term (the
  checker's rule: name it in full at the first mention).
- p1-m2-l2 line 63: the link text « en parler à son médecin » became « en parler au médecin de Sam ».
  This is the same ambiguity (whose doctor?) that the checker fixed in the next sentence of that
  paragraph.

## Not applied

Nothing. No correction broke a length, shape or reserved-key rule. None of them says something the
English does not.
