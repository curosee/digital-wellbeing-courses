# s1: language check fr, round 2

Checked after the fixes recorded in `reviews/s1/_translation-fr-fixes-r1.md`. I re-read every
changed passage beside the English, starting with safety and facts.
`node scripts/check.mjs --course s1 --translations` reports nothing for `fr` (0 errors, 0 warnings).

**Safety and facts.**

- **Fixed sentences.** All 12 lessons still hold the `fr` danger sentence and the row-`s` sentence
  byte for byte, once each, under `## Get help`.
- **The lessons' own `## Get help` sentences.** The rewritten ones in s1-m2-l2 (money spent on
  betting, games, in-app purchases) and s1-m4-l1 (« appelle une seule remarque », « suit vos
  déplacements ») are correct and keep every part of the English.
- **Doctor rule and markers.** The doctor rule is unchanged: 14 occurrences, as in the English.
  No Dani is left (Karim 13 times), « remplacement » appears 22 times, and the P/F/T marks are
  intact. No other language, placeholder, exclamation mark or dash appears.
- **Numbers.** Numbers, footnote marks, links, right answers and option order still match the
  English.

**Round-1 findings: every one is resolved in every place it occurred.**

- The bracket after « Prises en main » is gone, and « activations » appears nowhere.
- « arrête de noter » / « Arrêter de noter » is used in the lesson, the check item and the
  explanation. No « arrête ses notes » or « Les arrêter » is left.
- For "pattern", the course now says « ce qui revient » and « un schéma qui se répète », and no
  « tendance » is left.
- « paresseux » replaces « sans volonté » (its only place).
- « pas l'intention d'ouvrir », « ne suivent pas la bonne chose », « Cet essai peut aussi partir »
  and « Si ça ne marche pas » (now the site's `plan.fallback` label) are all in place. So are the
  minor points, including « examine » in all three places.

**The shortened alt texts and label.**

- **s1-m3-l1 alt.** It still names the cue, the urge and the result, and says what Adam opens.
  The title gives the lift. This is enough.
- **s1-m4-l2 label.** « Si ça ne marche pas : en plus petit » is natural French and matches the
  « version plus petite » of the text.
- **s1-m4-l1 alt.** It now carries "only in shared hours" (« mais seulement en sa présence »). To
  fit, it dropped its articles, and that reads as foreign (see below).

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| s1-m1-l1 | pass | None |
| s1-m1-l2 | pass | None |
| s1-m1-l3 | pass | None |
| s1-m2-l1 | pass | None |
| s1-m2-l2 | pass | None |
| s1-m2-l3 | pass | None |
| s1-m3-l1 | pass | None |
| s1-m3-l2 | pass | None (unchanged) |
| s1-m3-l3 | fail | « Il la laisse fermée » has no antecedent for « la » |
| s1-m4-l1 | fail | Figure alt drops its articles: « montre minutes par application, prises en main et heures » |
| s1-m4-l2 | pass | None |
| s1-m4-l3 | pass | None |

## s1-m3-l3

- (line 22) "Il se demande : « Ouvrir, ou laisser ? » Il la laisse fermée." English: "He leaves it." My round-1 wording caused this. Nothing feminine in the paragraph can be « la »: the app is not named there, « le téléphone » is masculine, and the nearest feminine noun is « la rue ». **Write:** « Il se demande : « Ouvrir, ou laisser ? » Il laisse l'application fermée. »

## s1-m4-l1

- (line 47) "alt: Deux colonnes. Le relevé montre minutes par application, prises en main et heures, rien sur les gens. Une personne voit le téléphone à table et si vous levez les yeux, mais seulement en sa présence." After a full verb, a list without articles is not French. The version below keeps every item, the blind spot and "only", in 198 characters. **Write:** « alt: Deux colonnes. Le relevé : les minutes par application, les prises en main, les heures, rien sur les gens. Une personne : le téléphone à table, si vous levez les yeux, mais seulement en sa présence. » Put the value in double quotes, because it holds colons (as in the s1-m3-l1 alt).
