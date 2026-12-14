# h1: fr fixes after language check, round 1

Applied from `_language-fr-r1.md`, including the rulings on the translator's questions. Kept as ruled: CRAFT with its English name once (m3-l2) and only « CRAFT » in m4-l2, « addiction au smartphone », « routeur », « inquiétude au long cours », « à moi / à l'autre / à nous », « l'heure de son travail », « ONU Femmes », the doctor rule (unchanged in every lesson), and the names. The fixed sentences under `## Get help` and the fear lines at the top of `## Try it` were not touched. The help block that opens h1-m1-l2 changed only where the checker named a fault (« vous coupe de vos amis ou de votre argent »). In h1-m3-l1, only the lesson's own first sentence under `## Get help` changed (« fouille »).

`node scripts/check.mjs --course h1 --translations`: 0 errors, 0 warnings (all languages; 5 notes on English source cards).

## Applied

- course.yml: Minor badge « Constance »; Minor « essayez une autre façon de réagir ».
- h1-m1-l1: no change (pass, none asked).
- h1-m1-l2: figure caption with « laissé sans personne pour s'occuper de lui » (see below); help block « suit vos déplacements, ou vous coupe de vos amis ou de votre argent »; Minor « repas hebdomadaire ».
- h1-m1-l3: « Elle mettait l'heure perdue sur le seul compte d'Omar. »; check option « Il a passé quarante minutes du repas sur son téléphone. »; Minor « qui vous laisse plus mal », « quand le téléphone est apparu sur la table ».
- h1-m2-l1: « Les études ne permettent d'affirmer ni l'un ni l'autre, et ce n'est ni à vous ni à votre tante d'enlever son jeu à un adulte. »
- h1-m2-l2: « les études laissent penser qu'il ne touche qu'une petite proportion »; « il a manqué des jours de travail »; Minor « les deux points de vue ».
- h1-m2-l3: « et l'exercice s'arrête là avec cette personne »; Minor « Les cartes [Ouvrir le dialogue](…) proposent », « Tu en regardes aussi le soir, tard ? », « personne ne lui pose de questions sur le travail », « une chose que la personne aime ».
- h1-m3-l1: « laissé sans personne pour s'occuper de lui »; « Ce que vous avez lu, ce n'est pas à vous de vous en servir ni de le répéter. »; « Si vous avez peur de la façon dont votre partenaire réagira à ce que vous direz »; « Il prend son poste à l'entrepôt à six heures, et il ne s'y est pas présenté deux fois ce mois-ci. »; Minor « fouille votre téléphone », « au cours du mois écoulé ».
- h1-m3-l2: goal « Lancer une invitation… », summary « lancez-en une cette semaine »; CRAFT sentence as written (English name once, no « à peu près », « renforcement communautaire et entraînement familial »); « aucune étude qui teste une telle phrase à elle seule »; Maya at the sink as written; « reste vrai avec lui ou sans lui »; Minor « fait passer un « non » pour un refus de votre personne », « deux tentatives avec des programmes fondés sur CRAFT ». Also, not named by the checker: the check explanation's « tient debout toute seule » ("stands by itself") became « se suffit à elle-même », the same « tenir debout » misreading the checker named at line 45.
- h1-m3-l3: Minor « Cette semaine compte trois gestes », « elle continue à ne plus lui rappeler son travail », « après une nuit où elle s'est couchée tard ».
- h1-m4-l1: « ce n'est pas à vous de les raconter »; Minor « Pour réparer, elle fait la demande… ».
- h1-m4-l2: « Vous ne sortez pas pour manquer à la personne »; Minor summary « trois rendez-vous fixes d'une heure »; Minor « jusqu'au pont, elle est revenue, puis elle a coché l'heure ».
- h1-m4-l3: « les deux chiffres auxquels vous vous attendez » (lines 37 and 85); check option « les soirs où elle travaille le lendemain, et qu'elle s'est absentée du travail deux fois »; Minor « Sur la page, l'essentiel de ce qui a changé est du côté de Lina. », « Je lui donne jusqu'à la fin du mois. », « Ces chiffres ne se comparent qu'aux miens ».

## Not applied as written, and why

- h1-m1-l2, figure `caption`: with the checker's sentence the caption has 208 characters; the format allows 200. Written: « Un seul oui, ou un doute, suffit pour « aide aujourd'hui ». Un enfant, ou un adulte qui ne s'en sort pas seul, laissé sans personne pour s'occuper de lui relève aussi de l'aide aujourd'hui. » (189). The checker's phrase is kept word for word, the same as in h1-m3-l1; "If you are unsure, count it as a yes" is folded into the first sentence (« ou un doute »), with the same meaning as step 1 of `## Try it`.

## Round 2 (from `_language-fr-r2.md`)

- Applied as written: h1-m4-l3 check option « Je ne compare ces chiffres qu'à mes premiers chiffres : … »; Minor h1-m1-l3 « rien dit pendant le repas »; Minor h1-m2-l3 takeaway « ce qu'elle choisit ». Check: 0 errors, 0 warnings.
