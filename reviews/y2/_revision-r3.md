# y2: revision, round 3 (after scorer B, `_score-r1-b.md`)

Revised on 2026-12-14. I made all ten changes the scorer listed, following the lead's decisions. I touched no `## Get help`
section, no safety step and no reachability test, and changed no card. `node scripts/check.mjs --course y2`: 0
errors, 0 warnings. Reading words are at most 1,200 in every lesson (largest 1,200, y2-m1-l3).
`## Lesson` runs from 390 to 593 words. Minutes are unchanged (69), so `hours` stays 1. y2 does not cite `harkin-2016` or
`frost-2018`.

## The ten changes

1. (y2-m1-l3, Zimmermann) fixed. The grey-screen paragraph now opens with the randomized trial, as the card has it: the grey screen cut screen time at once compared with people who only tracked their use; self-set limits cut it by less and more slowly; neither improved wellbeing or study results in the short term; "We read the abstract, which gives no ages." Dekker follows as "another study ... with no comparison group". "Every person in these studies was an adult" became "Three of these studies were with adults, and the fourth gives no ages." Every other sentence that says who a study's people were was checked against its card. These match: fitz, allcott, dekker, carter, brosnan, he, bartel, stothart, mark, hartanto, parry, fox, angelini, cheng, jiao, de-freitas, zhang, bradshaw, geurts, moreno, stoilova and brockmeier.
2. (y2-m2-l1, line 30) fixed. The RCPCH sentence is in the past tense ("also advised ... in 2019. The College has since archived that guide."). A new paragraph follows: "Experts do not agree about that hour. The researchers of the bedtime study, in New Zealand, wrote that keeping all screens out of the hour before bed seems neither achievable nor appropriate." The AAP sentence stays, and step 1 now says "The American advice says an hour". Carter: "20 studies from 2011 to mid-2015". The half hour stays our view.
3. (y2-m1-l3, line 30) fixed: "This result is less sure than the others. The researchers ran many tests, and this one only just passed, and only when two of the groups were compared." This stays true to `fitz-2019`, where the pairwise test passed and the four-group test did not.
4. Visuals fixed:
   - y2-m4-l2 gains a timeline of two evenings. A rule of 21.00 lands inside a match that started at 20.58. A last start before 20.30 ends by itself.
   - y2-m2-l2: the steps figure is replaced by a `compare` of Nour's first half hour against the same half hour prepared. Its times and outcomes are not in the list. The list now carries "log in, get the codes, download the files".
   - y2-m4-l1 gains a `compare` that shows the same request with nothing to check (comparison, promise, open end) against something to check. The text shows only one weak sentence.
   - y2-m1-l1: the timeline now shows where the alerts go: held, arriving together at 19.00, with the alarm and home calls ringing through.
   - y2-m4-l3: the timeline now tags each setting with its module, as the answer key for the recall.
5. (y2-m3-l2) fixed with near misses. Check 1: "It calms me down, so I keep it for nights when nobody is awake." Check 2: "Type the school's name only, because a school is not personal." The explanations were adjusted to match.
6. (y2-m3-l2, Try it) fixed. New step 6: "Keep the paper in sight. After seven days, ask: did I type anything from my third list? Did anything from my second list go only to a chatbot? Then keep, adjust or drop each rule."
7. (y2-m1-l1) fixed: "In the last lesson, four weeks from now, you write the same two lines and see which one moved." The aphorism after the figure became "Between deliveries, you can still open any app yourself."
8. Module hand-overs fixed. Each is now an open question from a character:
   - y2-m1-l3: Dani, "Why always after 21.30?"
   - y2-m2-l1: Nour, "How do I study with my phone nearby?"
   - y2-m2-l3: Maya, "Why does my feed still show me the same kind of video?"
   - y2-m3-l3: Sara, "How do I ask for that at home?"
9. Wording fixed. In y2-m3-l3 the mood rating is now "mood line" throughout, and the control is "remove", so "mark" no longer appears there. In y2-m1-l2, "Ring me" became "Call me".
10. Source wording fixed:
    - y2-m3-l2: the figure item reads "In tests with adults, tended to agree with the user." The alt text matches. "We found no such study in teenagers" is restored after Zhang.
    - y2-m3-l1, line 55: the long look is marked "Our view is that ...", and check 1 says "We would expect ..., though no page says so".

## Also

- y2-m4-l1: the Geurts sentence now names the outcome: involvement "did not change how the rules were linked with later problems with social media".

## Cuts made for length

None removed a fact with its footnote, a safety step or a decision rule:
- y2-m1-l3: "for yourself", a clause in check 3, and "change".
- y2-m2-l1: "Two more things belong here.", a shorter account of Nour telling her household, one item of the replacement list, the last sentence of the guess explanation, the step on the alarm, and the check 2 explanation.
- y2-m3-l2: the opening claim, the frame sentence and Leo's scene were tightened. "Findings on company differ." The check 1 explanation was shortened, and so was the start of Try it.

## Confirmation fixes (after the third pass)

- y2-m1-l3: the batching note now uses the sources check's wording. The two-group comparison showed the result, with no correction for many tests, and across all four groups it "fell just short". Five small trims keep it at 1,199 reading words: the strength sentence, the guess explanation, "him", Dani's adjustment and "Mid-week".
- y2-m2-l1: "archived" now carries `[^rcpch-2026-screen-time-resources]`, with its source line added. The New Zealand authors are given as writing that "advice to cut out all screens before bed seems neither achievable nor appropriate".
- y2-m3-l2:
  - The figure says "In tests, tended to agree with the user."
  - The check 1 near miss is now "Then nothing it says is worth reading, because it agrees with everyone.", and its explanation ends "That is a tendency, not agreement with everything."
  - The takeaway says "because in tests chatbots tended to agree and none replaces care". It was shortened so that it stays under 30 words.
  - Step 6 says "Keep the paper where you will see it and others will not."
- Minor fixes:
  - y2-m1-l1: the figure label is "Alerts held since 19.00 the evening before arrive." (60 characters at most).
  - y2-m3-l1: the alt says "Three of the steps name a move you can make."
  - y2-m4-l1: "I will be careful, I promise." in the figure, "One secondary result", and ", a weak measure".
- `fitz-2019`: the qualifier asked for in round 2 is already in `finding` and supports line 3. It was not changed again.

## After scorer B, round 2 (`_score-r2-b.md`, "The ten changes")

- (1) y2-m2-l3, he-2020: "Compared with how they slept before, they fell asleep about 12 minutes sooner and slept about 18 minutes longer, by their own sleep diaries. The other group got no instructions, and we did not read how much it changed." This matches the card: within-group changes, and the tables of group means were not read.
- (2) y2-m2-l1: "Not everyone agrees. The researchers of the bedtime study, in New Zealand, wrote in their own conclusion that ...". The remark is now named as one team's.
- (3) y2-m4-l1: the evidence paragraph is split into three (bradshaw, geurts, moreno) with plainer words ("put together", "But involvement was one question to parents, a weak measure", "One other result, not the main one, did change"). Every qualifier is kept. "Accepted manuscript" stays in the sentence, because `docs/standard.md` asks the sentence to say so.
- (4) y2-m1-l3: "This result is less sure. It showed up when two of the groups were compared. But the study ran many tests, and across all four groups the result fell just short." This is plainer, and it keeps both qualifiers from `fitz-2019`.
- Skipped:
  - (5) The quoted search words: replacing them costs clarity, and translators localise menu words already.
  - (6) and (7) Replacing the figures in y2-m4-l1 and y2-m2-l2: this restructures. The design check confirmed both figures as they stand.
  - (8) Splitting the first step and the Android paragraph in y2-m1-l1: this restructures the Try it.
  - (9) The other half of stoilova-2023: it would push y2-m4-l1 `## Lesson` over 600 words (597 now).
  - (10) The move/remove point and a slip line in the y2-m4-l2 figure: this restructures.
- No `## Get help` section, help block, safety step or fixed sentence was touched. Check: 0 errors, 0 warnings. Reading words are at most 1,198.
