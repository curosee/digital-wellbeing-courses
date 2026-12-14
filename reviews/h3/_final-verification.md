# h3: final verification before translation

Scope: `git diff 159ed6f..HEAD -- courses/h3 evidence/sources` (identical to `h3-r4-all.diff`), read against `_revision-r4.md`, `_score-r3-b.md`, the last sections of `_sources-r2.md` and `_safety-r2.md`, and the cards. Every changed lesson was read whole. No web call.

`node scripts/check.mjs --course h3`: 0 errors, 0 warnings, 4 notes (abstract-cited: pfund-2023, harpas-2025, miller-1999, garea-2021). The five fixes below were applied to a scratch copy and the check run again: 0 errors, 0 warnings, every count still in range.

| Lesson | Verdict | Hash | Reading words | `## Lesson` words |
| --- | --- | --- | --- | --- |
| h3-m1-l1 | fix | ba7b48dd8b5d9a71 | 1,165 | 600 |
| h3-m1-l2 | fix | 05a33b6f61ced19e | 1,133 | 571 |
| h3-m1-l3 | ready | 38141de72e75f49e | 1,076 | 546 |
| h3-m2-l1 | ready | 096a5a9031c28772 | 1,169 | 600 |
| h3-m2-l2 | ready | c316619adf10f032 | 1,090 | 554 |
| h3-m2-l3 | ready | 825e690a5b87104e | 1,053 | 516 |
| h3-m3-l1 | fix | 3f5cbf141d34ff9d | 1,184 | 593 |
| h3-m3-l2 | ready | ebedbb6e068206c1 | 1,190 | 599 |
| h3-m3-l3 | fix | 5245448630710384 | 1,060 | 490 |
| h3-m4-l1 | fix | ea87ce221c2d8cdb | 1,073 | 573 |
| h3-m4-l2 | ready | c5fe85474132c555 | 993 | 452 |
| h3-m4-l3 | ready | bb71b50f198ec60b | 1,191 | 492 |

## What holds

- **Protected text.** No `## Get help` section changed in any lesson (compared section by section with `159ed6f`). The opening help block of h3-m3-l1 is unchanged. Every line with "afraid", "fear", "frighten" or "unsafe" is unchanged. Each fixed sentence (danger, `h`, the self sentence in h3-m1-l3, the two labelled child sentences in h3-m3-l2) matches `docs/help-wording.md` byte for byte (compared with a script). The h3-m3-l1 plan line **Then:** is listed in the record. "Wait to set it until a helpline or a doctor has helped you..." is not a protected sentence. It comes from `_safety-r2.md` (commit 73dd1d9), but the record still quotes the older wording; see the notes.
- **h3-m1-l1 body.** Each sentence is on its own card: eriksen-2023 (29 RCTs, read in full, mostly CBT, less severe by the end of treatment, low to very low certainty, no reliable long-term data, MI alone with no clear effect in three trials); pfund-2023 (29 trials, abstract, no clear effect at follow-up, probably overestimated); nice-2025-gambling (group CBT first, MI for commitment in someone unsure); harpas-2025 (abstract, 21 controlled trials, several kinds of treatment with medicines among them, still present 90 days later); kim-2022-treatment (full, 17 controlled studies, most from Korea and China, self-report only, none past six months, "preliminary"); chen-2023 (full, seven RCTs to 2021, risk of bias in assignment). "We found no rating of how certain this evidence is" is true of all three gaming cards. Nothing credits the gaming result to therapy alone ("treatment" in the summary and the takeaway), and there is no advice on medicines. The guess, its explanation, the figure (items, alt and caption), check question 2 and its explanation, and the takeaway all say what the body says. Every right answer still follows, and every wrong answer stays wrong.
- **h3-m3-l1.** The five-step sentence copies the NIMH card's `supports` line. The figure items (ask, stay, help keep them safe, get help, stay in touch) and the plan line follow the same order. The check questions do not contradict them.
- **h3-m4-l1.** The participants line, "about one in four ... at least ten of the fourteen days", the bars (314, 161, 265) and "group averages of the first group" all match castelo-2025. The 111 students, the split into halves and "no longer differed from the second week" match pieh-2025. "An old pattern may return" stays within the trials.
- **Cards.** eriksen, chen, harpas, nice and mcgovern each claim no more than what was opened. The `supports` lines of the two abstract cards (harpas, pfund) repeat the abstract's own findings, and harpas says the abstract does not tell whether the effects compare treatment with control or before with after. Every footnote definition matches its card (the check compares them).
- **Consistency.** Ages and lives agree across h3: Lina 38 and Omar 41; Karim 58 and Noah 29; Elias 38, Nadia 36 and Mila 9; Rosa 52 and Rami 49. The joint-account rule (balance and bills only, and the look stops on objection) is the same in h3-m2-l1 and h3-m2-l3. The links in changed passages say what the linked lessons say. h2-m4-l1 covers gambling (archer-2020) and internet use ("not shown to work for gaming or internet use"), and h1-m4-l1 holds the McGovern evidence.

## Fixes

### 1. h3-m1-l1, line 4 (summary)

Sentence: "For gaming, treatment brought fewer symptoms, still present 90 days later; nothing is known past six months."

What is wrong: this says more than the body and the cards. The body says "We found no review that shows a benefit past six months". kim-2022-treatment shows that no study up to October 2022 followed people past six months. harpas-2025 searched to 2025 but was read as the abstract, which gives only the 90-day follow-up. "Nothing is known" is a claim about all research. The cards support only "we found nothing".

Replacement: "For gaming, treatment brought fewer symptoms, still present 90 days later; we found nothing past six months."

Effect: 0 reading words (front matter). The summary stays at 299 characters.

### 2. h3-m1-l2, line 67

Sentence: "For gambling, a 2020 review found that CRAFT got no more people into treatment than the comparison groups did,[^archer-2020] and [the second course](...) gives what we found for gaming."

What is wrong: the cut dropped "We read it in the authors' manuscript." The `archer-2020` citation says "Read as the authors' accepted manuscript". `docs/standard.md` (Evidence) says the sentence must say so too, as h2-m4-l1 does for the same review.

Replacement (two sentences, so that neither is over 30 words): "For gambling, a 2020 review, read in the authors' manuscript, found that CRAFT got no more people into treatment than the comparison groups did.[^archer-2020] [The second course](/courses/talking-with-an-adult-about-screens/lessons/h2-m4-l1) gives what we found for gaming."

Effect: +4 words by the check's count. `## Lesson` goes from 571 to 575, and reading words from 1,133 to 1,137.

### 3. h3-m3-l1, line 60 (figure caption)

Sentence: "Ask, stay, keep them safe, get help and stay in touch follow WHO and the US National Institute of Mental Health."

What is wrong: the step is "help keep them safe" in the card, the five-step sentence, the figure's own item and the plan line. Only the caption drops "help". A frightened reader is then made responsible for the person's safety, which the guidance does not ask.

Replacement: "Ask, stay, help keep them safe, get help and stay in touch follow WHO and the US National Institute of Mental Health."

Effect: 0 reading words (the figure block is not counted).

### 4. h3-m3-l3, lines 32 and 44 (table headers)

Sentence: `| Letter | You made a mark when |` and `| Letter | Marks | What Nadia remembers |`

What is wrong: the letters S, T and M were replaced by three column names, but both headers still say "Letter". The lesson then names a thing it no longer has, and translators will carry the error into four languages.

Replacement: `| Column | You made a mark when |` and `| Column | Marks | What Nadia remembers |`

Effect: 0 words.

### 5. h3-m4-l1, line 50

Sentence: "In the second, it decided who kept the limit."

What is wrong: the draw decided who was given the limit, not who kept it. pieh-2025 says only 24 of 58 stayed under two hours in all three weeks. In this lesson, "kept" means "complied": "kept the block" in line 30 and in the caption. So the sentence reads as though the draw decided who complied.

Replacement: "In the second, it decided who had the limit."

Effect: 0 words.

## Notes (not blocking)

- h3-m3-l1's summary ("Ask directly, stay, and get help today") and takeaway ("ask directly, stay and get help today"), and h3-m4-l3's check question 3 ("What is the order?"), leave out "help keep them safe". None of them is wrong, but the course's review question no longer gives the full order. The opening help block also leaves it out, and it is protected.
- h3-m1-l1, line 49: the NICE sentence says "in its summary in the BMJ", while the card was read as the accepted proof. The sources confirmation accepted this wording. "In the 2023 review" (MI) could be either of the two 2023 reviews. The footnote settles it.
- h3-m4-l1 caption: "kept the block for ten of the fourteen days" drops the "at least" that line 30 keeps.
- `_revision-r4.md` does not record the last two commits. 73dd1d9 added "or a doctor" in h3-m3-l1. d7ef778 set the final takeaway of h3-m1-l1. Both come from `_safety-r2.md` or follow it, but the record quotes earlier wordings.
