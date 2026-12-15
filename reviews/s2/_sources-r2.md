# s2: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s2-m1-l1 | pass | 1c9f01cf8580a97f | None. 205 = 114 + 91 between groups; the unlock result carries its limit |
| s2-m1-l2 | pass | a74d20c27d47c88e | None |
| s2-m1-l3 | pass | 82a1a98efc9018ed | None |
| s2-m2-l1 | pass | e37efc6236d6a764 | None. `view`, and no place is claimed for any setting |
| s2-m2-l2 | pass | ef166c121e3828af | None. The Autoscroll sentence matches the card |
| s2-m2-l3 | pass | 5fd714714f37b07c | None that must be fixed (minor: menu words without a card) |
| s2-m3-l1 | pass | 6a3c611e7eed00ff | None. "Could not agree" replaces "no support" |
| s2-m3-l2 | pass | 0e98950b5d7b6e38 | None that must be fixed (minor: "on either phone" suggests an iPhone list that no card shows) |
| s2-m3-l3 | pass | 1f96940eea65bbb8 | None |
| s2-m4-l1 | pass | b008247a3e21e2d3 | None |
| s2-m4-l2 | pass | 27493707e2e8581c | None |
| s2-m4-l3 | pass | 7cbb6e3707488634 | None. pieh-2025 is gone; the count sentence claims nothing |

Every footnote definition in the 12 lessons is its card's `citation` plus `url`, exactly as written. Every footnote used is defined, and every definition is used (script check). `node scripts/check.mjs --course s2`: 0 errors, 0 warnings, 7 abstract notes. No new web calls: each changed sentence was checked against the cards and the sources opened in round 1.

## Round 1 findings

| Lesson | Round 1 finding | Now |
| --- | --- | --- |
| s2-m1-l1 | Dekker told as "205 switched off" | Resolved (line 34): "205 young adults, 114 switched every notification off for a week and kept to it, and the other 91 changed nothing". Pickups are compared with the other group ("no less often"), as in the thesis |
| s2-m1-l1 | Fitz unlocks (special point) | Resolved (line 32): "the test across all four groups was borderline, and this comparison was not corrected for the many tests". This matches F(3,233) = 2.52, p = .059 and Table 2's note |
| s2-m1-l1 | minor: unlocks wording | Resolved: "if it counts them", the same in s2-m4-l3 |
| s2-m1-l2 | minor: Olson strategy | Resolved: "unless they call" |
| s2-m2-l1 | label `trial` | Resolved: `view`. Line 56 gives the reason |
| s2-m2-l1 | Allcott omission | Resolved (line 52), word for word from the card |
| s2-m2-l1 | "look where your screen time report is" | Resolved: "if your phone or the app offers one". The pause step names no app and claims nothing about phones |
| s2-m2-l2 | Autoscroll | Resolved (line 45). "When it is on, the next short video starts by itself" matches "automatically advances to the next Short after the Short is finished". The defaults match the page as read in round 1 (phones off; "on by default for most users over 18" on computers and smart TVs) |
| s2-m2-l3 | minor: country; minor: guess explanation | Both resolved |
| s2-m3-l1 | summary "no support" | Resolved: "sleep experts could not agree about the light, and one trial found no gain from night mode" |
| s2-m3-l1 | question 1 explanation (design) | Resolved: "people who used night mode for a week slept no differently, as measured, from people who did not" |
| s2-m3-l1 | minor: lead author; subgroup; heading | All resolved |
| s2-m3-l3 | minor: subgroup | Resolved: "in the group as a whole" |
| s2-m4-l1 | minor: "same employees" | Resolved |
| s2-m4-l3 | Dekker 205 | Resolved (line 36): "the 114 who switched every notification off for a week picked up their phones no less often than the 91 who changed nothing" |
| s2-m4-l3 | report count | Resolved (line 34): no claim about what any report counts |
| s2-m4-l3 | pieh-2025 stretched | Resolved: the passage and its footnote are cut. Line 53 is our view, said as such, with a link to s3-m1-l1 |

## Changed sentences read as new

All of these hold against their cards: s2-m1-l1 lines 30 to 36 and 44 (trial times 9.00, 15.00, 21.00); s2-m2-l1 lines 52 to 56; s2-m2-l2 lines 39 and 45; s2-m2-l3 lines 20 and 28; s2-m3-l1 lines 4, 32, 34, 36 and 93; s2-m3-l3 line 35; s2-m4-l1 line 63; s2-m4-l3 lines 20, 34 and 36.

The recalls that now point to s1 (s1-m3-l1 for Dekker's pickups, s1-m2-l3 for Allcott, s1-m3-l3 for Grüning, s1-m2-l1 for Schaffner) each keep their own footnote here. s1-m3-l1 tells Dekker the same way (line 32, "Among those who kept them off").

Minor:
- s2-m2-l3 (line 61) "the word it uses: "grey", "greyscale" or "grayscale", "colour filters" or "color filters"". No card names these menu words. They are search hints, hedged by "Names differ by phone and by language", so the writer may keep them.
- s2-m3-l2 (line 36) "On either phone, look in the mode for the list of people and calls it lets through". The Apple card says only that Focus delays notifications, and nothing about a list of people. **Do (optional):** "In the mode, look for a list of people and calls it lets through". The test in step 4 covers the risk either way.

## Cards: corrections applied

- **dekker-2025**: `notes` changed as asked, and nothing else in the card changed. The edit left the next clause without its subject: "...did unlock less (see fitz-2019), and cites Liao and Sundar 2022 ..." now reads as if Fitz cites them. **Do:** "... (see fitz-2019). The paper also cites Liao and Sundar 2022 for the correlation (not opened)."
- **fitz-2019**: `limits` and `notes` changed as asked. The numbers match Table 2 and the text (F(3,233) = 2.52, p = .059; 46.04 against 57.3, d = -0.30; stress scale F = 3.62, p = .014). Nothing else changed.
- **hartstein-2024**: `citation`, `finding` and `supports` changed. Against the sources: the CU Boulder article is by a staff writer and quotes Hartstein as "the paper's co-first author", so "a university summary quoting one of its first authors" is right. The no-consensus sentences in `finding` are the article's own words, not hers, which is how the card puts them ("According to a university summary ..."). Two points remain:
  - `limits` still says "the lead author's university summary". **Do:** "a university summary quoting one of its first authors".
  - `supports` says "One of the panel's first authors". Hartstein is a first author of the statement, not "of the panel". **Do:** "One of the statement's first authors".
  - The new citation changes the definition that other courses copy (p2-m4-l1, y1-m2-l1, y1-m4-l3, per the editor's record). Those are outside s2, but they will now fail the definition check until they are synced.
- **dekker-2024**: `population` gained the sentence as asked. It repeats the recruitment clause already in the same field (minor). `supports` still says "84 young adults in the Netherlands", which the paper does not state. **Do:** "84 young adults, recruited through a university in the Netherlands,".
- **youtube-2026-autoplay-help**: `finding` changed as asked, and nothing else in the card changed.
- **olson-2022**: `finding` gained the strategy's wording and "65% at two weeks and 21% at six weeks, Table 5". This is checked against the Europe PMC full text read in round 1. In Table 5 (study 2), row 8 reads "0% 86% 65% 21%" under Already followed, Planned to follow, Followed at 2 weeks, Followed at 6 weeks. The quoted wording is exact. Nothing else changed.

## Cards to correct

- **dekker-2025**, `notes`: restore the subject of "cites Liao and Sundar 2022" (above).
- **hartstein-2024**, `limits`: "the lead author's university summary" → "a university summary quoting one of its first authors". `supports`: "One of the panel's first authors" → "One of the statement's first authors".
- **dekker-2024**, `supports`: "in the Netherlands" → "recruited through a university in the Netherlands". In `population`, drop the repeated recruitment clause (minor).
