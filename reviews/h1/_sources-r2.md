# h1: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h1-m1-l1 | pass | 51eab42572ccb943 | None |
| h1-m1-l2 | pass | 47fb8c7d9edd8704 | None. `view`, "This sort is our own"; dazzi wording narrowed |
| h1-m1-l3 | pass | f74e9c76aff77c6e | None. Private records now stated |
| h1-m2-l1 | pass | cd5019b8ab2a77ac | None. "a simple model of our own" in text, title, caption and summary |
| h1-m2-l2 | pass | b9f0c896aef5475f | None. `view`, "in our reading", "our own wording", "We could not open a study" |
| h1-m2-l3 | pass | 146cb05c1029507b | None |
| h1-m3-l1 | pass | bc1218cc89032bb3 | None |
| h1-m3-l2 | fail | 0e0c220dacf4ab69 | "to choose a good moment to suggest treatment" is footnoted to meyers-2011, which does not say it (my round 1 wording; the source is hellum-2021) |
| h1-m3-l3 | pass | fac23bbf78c5cca7 | None |
| h1-m4-l1 | pass | 64f6226ff22cb28e | None |
| h1-m4-l2 | pass | d95d2b7fd8db4e43 | None |
| h1-m4-l3 | pass | 2a7352aaa80754a3 | None. No footnote left; `## Sources` removed; label `view` |

Round 1 findings, all checked:

- h1-m1-l2: `evidence: view` (line 8); "This sort is our own, and each question rests on a source" (line 40) is true: dying (WHO), violence (UN Women), control (UN Women, WHO), debt (Citizens Advice). Dazzi sentence (line 64) now "found no study that showed a clear rise in such thoughts after asking". Resolved.
- h1-m1-l3: line 78 "and least when the record stayed private, as yours does" (harkin-2016: private d+ 0.19 against 0.47 reported and 0.55 public). Resolved.
- h1-m2-l1: line 32 "We use a simple model of our own"; figure title "Our model of heavy use as coping"; caption "Our own model, and no finding about any one person"; summary "a model of our own". The new line 32 sentence "One overview of that field, read as its abstract, maps this research" fits wolfers-2021 (three research lines, no verdict). Resolved.
- h1-m2-l2: `evidence: view`; "So, in our reading, a doctor is the person to ask" (line 34); "The answer below is our own wording, built on WHO's page"; line 62 "We could not open a study that counts how many gaming problems ease without treatment." Minor (line 60) taken. Resolved. The cut of "Of the 29, 11 advised WHO" (design) loses a limit of castro-calvo-2021 but no claim depends on it.
- h1-m3-l2: CRAFT's aim is now told ("does not pressure the person to enter treatment"; "CRAFT invites a person to treatment, and this lesson moves the idea to a shared meal"); gambling result added with archer-2020; the link to h2-m4-l1 resolves (course `talking-with-an-adult-about-screens`, lesson title "What these listening skills were tested for", which gives the full archer-2020 account). Resolved, with the two new problems below.
- h1-m4-l1: line 32 "Most were run in the United States, mostly with women, and partners were the largest group." Matches mcgovern-2021 as checked against the publisher in round 1. Resolved.

Footnotes: every footnote definition in the 12 lessons equals its card's `citation` followed by its `url` (26 definitions compared by script, 26 exact). No footnote without a definition and no unused definition. `node scripts/check.mjs --course h1`: 0 errors, 0 warnings, 5 notes (abstract-only cards).

## h1-m3-l2

- (line 55) "A therapist teaches a relative to talk positively, to reward the behaviour they want to see more of, and to choose a good moment to suggest treatment. ... [^meyers-2011]" The third part is not in meyers-2011: I re-opened its full text (Europe PMC, PMC3860533, both parts) and it says nothing about when or how the relative suggests treatment; it refers readers to the CRAFT books. This was my wording in round 1, and I put it under the wrong card. The source is hellum-2021 ("Suggesting treatment for the IP: Planning the best time for suggesting treatment"; card `supports`: "In CRAFT, suggesting treatment is something the relative plans for a well-chosen moment."). **Do:** put a footnote after that sentence: "...and to choose a good moment to suggest treatment.[^hellum-2021]", and add under `## Sources`: `[^hellum-2021]: Hellum R, Bilberg R, Bischof G, Nielsen AS. (2021). How concerned significant others experience Community Reinforcement and Family Training (CRAFT) - a qualitative study. BMC Family Practice, 22, 241. https://doi.org/10.1186/s12875-021-01596-5` (the card's citation and url, as in h1-m4-l2). The `[^meyers-2011]` footnote stays at the end of the paragraph's next two sentences.
- (line 57) "In two small tries for gaming and internet use, programmes based on CRAFT showed no effect". bottel-2023 had no comparison group, so it could not show an effect or its absence; horita-2024 was too small and found no difference in the teenagers' internet use. "Showed no effect" reads as a finding that it does not work. The cards support "has not been shown to work" (horita-2024, bottel-2023 `supports`). **Do:** "In two small tries for gaming and internet use, programmes based on CRAFT did not show that they work, and for gambling they got no more people into treatment than comparison groups.[^bottel-2023][^horita-2024][^archer-2020]"

## Changed sentences read as new (no problem found)

- h1-m1-l2 (line 14, Get help) "ask them in plain words" (WHO advises asking; the plain-words wording is advice, not a quoted claim). (line 46) caption: a child or a dependent adult left without care counts as help today: part of the sort we call our own. (line 78) "Keep every letter about the loan. If it was a partner you fear, call a helpline for violence at home before you report it or raise it." Our advice, after the footnote; agrees with Citizens Advice ("If the person who gambles makes you feel anxious or threatened, it might be domestic abuse and you can get help").
- h1-m2-l1 (line 32) as above.
- h1-m3-l3 (line 42) "It is never money, the internet or care that the person relies on": a rule of ours, no claim.
- h1-m4-l3 question 1 and the recall table: recall of h1-m2-l2, no claim beyond it.
- h1-m1-l1, h1-m2-l3, h1-m3-l1, h1-m4-l2: changes are safety and design wording; no new fact, number or reassurance.

## Cards

Each correction of round 1 was applied as written, and no other field of the five cards changed:

- `archer-2020`: `citation` ends "Read as the authors' accepted manuscript." Nothing else changed.
- `horita-2024`: `limits` add the sentence exactly. Nothing else changed.
- `dazzi-2014`: `limits` add the sentence exactly. Nothing else changed.
- `fam-2025`: `limits` add the sentence exactly. Nothing else changed.
- `mcgovern-2021`: full author list in `citation`; `population` adds the sentence; `limits` drop "The page listed only the first authors." and add which points were checked.

## Cards to correct

Minor, none blocks a lesson:
- `mcgovern-2021`: `population` now says the USA share twice ("34 of 58 trials were from the USA." and the added sentence). **Do:** cut the first one.
- `dazzi-2014`: `supports` still says "found no study in which asking people about suicidal thoughts raised those thoughts", stronger than the abstract. **Do:** "A 2014 review found no study that showed a statistically significant rise in suicidal thoughts after people were asked about them."
