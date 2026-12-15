# p2: language check ar, round 2

Checked: the fixes recorded in `_translation-ar-fixes-r1.md`, against `_language-ar-r1.md`. Every line of `translations/ar/p2/` was compared with the translator's first version, so every changed line was found, not only the listed ones. Each changed lesson was then read again beside its English.

`node scripts/check.mjs --course p2 --translations`: no line about `ar` (0 errors, 0 warnings, 13 notes on English source cards).

Safety, checked again with a tool and by reading: under `## Get help` the danger sentence and the parent's sentence match `docs/help-wording.md` byte for byte in all 12 lessons. No line under `## Get help` changed. The doctor rule is still the Arabic p1 sentence in every lesson, with no condition of frequency. None of the changed lines touches the safety sentences: no device pulled from a child's hands, never on a teenager's own phone, the phone always free to reach help, and help from outside the family when anyone at home is afraid are all still in place. People and names are unchanged.

## Round 1 findings, each place

- **The reversed reason (p2-m1-l3, line 67).** It now reads «لا يستطيع أحد أن يقول ما الغرض من القاعدة، أو هناك قاعدة أخرى تؤدي عملها بالفعل». The two reasons to drop a rule now stand side by side, as in the English. The «أنّ» construction occurred only here. Resolved.
- **«مخطوطة».** Fixed in p2-m1-l1 (line 55) and p2-m2-l3 (line 54). No other occurrence in the course. Both sentences still read correctly, with the subject after the inserted clause: «جمع تحليلٌ ... نتائج 238 دراسة», «شارك نحو 2,000 بالغ». Resolved.
- **«من قبل» for "already".** Fixed in p2-m3-l2 (line 33, «انتهت مبارياته الأربع.»). The «من قبل» left in p2-m2-l1 (line 88, twice) and p2-m4-l2 (lines 37, 42, 44) means "earlier" or "before", which is what the English says there. Resolved.
- **«ترتيب» for a device's settings.** Fixed in p2-m2-l1 (lines 71 and 110). No other «ترتيب» in the course stands for a device's settings. Every other occurrence means either one of the six household set-ups (course.yml, p2-m1-l1, p2-m4-l3) or "order". Resolved.
- **«أصلًا».** Both occurrences are gone (p2-m1-l3, lines 67 and 71).
- **The odds ratio (p2-m4-l2, line 64).** «أرجحيّة ... 1.79 ضعف أرجحيّتها عند غيرهم» keeps the odds ratio, and «ضعف» says "times as high". Resolved.

## Rulings on the editor's points

**1. The added sentence in p2-m4-l2 (line 64):** «وهذا لا يعني أن عدد من قلّ نومهم بينهم كان 1.79 ضعف عددهم بين غيرهم.» Clear and correct. «بينهم» and «بين غيرهم» set the two groups against each other as the sentence before does. «قلّ نومهم» repeats «قلة النوم». At 15 words it is short enough, and it gives the same clarification as the fr and es lines. Keep it on one condition: the English line ("which is not the same as 1.79 times as many children") lands. Until then it is a sentence the source does not have. When the English changes, its `source_hash` changes, and this file must be brought up to the new hash.

**2. The figure label in p2-m4-l2 (line 46):** «في الطرف الآخر من الغرفة، بعيدًا عن اليد» (40 characters). Acceptable. «بعيدًا عن اليد» is shorter than the idiom «بعيدًا عن متناول اليد», but it reads at once next to the alt. The place now has the same name in the label, the alt, p2-m4-l1 and p2-m4-l3.

**3. «ترتيب» meaning "order" in p2-m2-l1** (line 24 «بهذا الترتيب», line 45 «الستة وترتيبها», line 82 «بترتيب الشكل»). Leave them. Since lines 71 and 110 were fixed, this lesson never uses «ترتيب» for a set-up. "In this order" next to a numbered list of settings cannot be read as a set-up. My round 1 lines on «ترتيب» covered only the places where the two senses meet.

## Changed lessons, read again

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | None |
| p2-m1-l1 | pass | None |
| p2-m1-l2 | pass | None |
| p2-m1-l3 | pass | None |
| p2-m2-l1 | pass | None |
| p2-m2-l2 | pass | None |
| p2-m2-l3 | pass | None |
| p2-m3-l1 | pass | None |
| p2-m3-l2 | pass | None |
| p2-m3-l3 | pass | Not changed |
| p2-m4-l1 | pass | None |
| p2-m4-l2 | pass | None (see ruling 1) |
| p2-m4-l3 | pass | Not changed |

Every corrected line agrees with the words around it:

- «كل من في صفّي يلعب» (p2-m1-l1, line 30).
- «لن تُعاقَب على شيء.» (p2-m3-l2, line 79) is in the masculine, the generic form of the other plan lines.
- «فلا نعرف أن الضوء غير ضارّ، ولم يثبت أنه ضارّ.» (p2-m4-l1, line 95) still says that neither claim is known.
- «تُوقِّعون» (p2-m1-l3, line 79).
- The goal commas (course.yml line 12, p2-m4-l2 line 5) leave the sense unchanged.

No new problem was found.
