# h2: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h2-m1-l1 | pass | 73ec967266262d61 | None. The UN Women footnote is gone, no fact left without a card |
| h2-m1-l2 | pass | 588c9489277bd237 | None. "We found no study" fixed |
| h2-m1-l3 | pass | 6a575b0fda3e1643 | None |
| h2-m2-l1 | pass | af651392642c227e | None. "11 of its 155 comparisons" matches frost-2018 |
| h2-m2-l2 | pass | b1be9348c22e753b | None |
| h2-m2-l3 | pass | 09f9fe0c9e73b13f | None. Footnote pages 972-999 |
| h2-m3-l1 | pass | 45a6a2658181a2f7 | None. The CRAFT sentence now says it aims at his drinking (meyers-2011 extract) |
| h2-m3-l2 | pass | 32307dde3d23fa82 | None. Moreno paragraph unchanged |
| h2-m3-l3 | pass | 24c4cf2b8e2bbf22 | None |
| h2-m4-l1 | fail | d1fda6305bc1f27c | Line 39: "Every listener worked in health or social care" contradicts the next sentence (students) and zhu-2024 |
| h2-m4-l2 | pass | 565cd88eaaaa5370 | None |
| h2-m4-l3 | pass | 883f419222676ae7 | None. Check 4 now "We found no study of it between relatives about screens" |

No new web calls. Checked against the cards and against what I opened in round 1 (the Europe PMC abstracts of all reviews, and the full texts of meyers-2011, beck-2023 and zhu-2024). All 15 footnote definitions in h2 were compared by script with their cards: each is the card's `citation` followed by its `url`, character for character, and every footnote mark has a definition. Every lesson is `view`.

## Round 1 findings

- h2-m4-l1, label: `view`. Resolved.
- h2-m4-l1, "nobody tested" (lines 4, 20, 80, 97): now "we found no test of", "between relatives or for screens" in the summary and "between relatives about screens" in the other three, and in line 39. Resolved.
- h2-m4-l3, check 4: "We found no study of it between relatives about screens." Resolved.
- h2-m4-l1, "trained professional" (line 39): partly resolved, see below.
- h2-m4-l1, archer paragraph: the three unverified details are gone, also from check 2. CRAFT is named in full ("community reinforcement and family training"), and what the relative is taught comes from meyers-2011 (talk positively, reward the wanted behaviour, look after their own life, risk of violence first), all in that card's `supports`. Resolved.
- h2-m4-l1, archer footnote: says "Read as the authors' accepted manuscript." Resolved.
- h2-m4-l1, "we found two attempts" and "no clear difference from a waiting list, and it was too small to show one": resolved, both within the cards.
- h2-m4-l1, figure: the left column now has "A trained helper with a patient, or a therapist with a relative", "A short visit, or a programme of several sessions", "Mostly drinking, drugs, smoking, exercise; two attempts on internet use" and "Counted: a habit, or entry to treatment". The caption and `alt` match. Resolved.
- Minor points (h2-m1-l2, h2-m2-l1, h2-m2-l3, h2-m3-l1, the zhu, cahill and takeaway wording in h2-m4-l1): all applied as written, and each new sentence matches its card.

## h2-m4-l1

- (line 39) "Every listener worked in health or social care. In the trials on activity, they ranged from students to experienced psychologists.[^zhu-2024]" The zhu-2024 card (limits, as corrected) says the deliverers "ranged from undergraduate students to experienced psychologists". Students in a trial do not work in health or social care, so the first sentence is not true for zhu-2024, and the second sentence contradicts it. frost-2018 and beck-2023 support it for their own reviews only. **Do:** "Every listener was a helper in a health programme. In the trials on activity, they ranged from students to experienced psychologists.[^zhu-2024]"

Read as new, and kept: line 37 ("health workers, mostly doctors and nurses", beck-2023 extract; "with low certainty", zhu-2024 finding); line 43 (meyers-2011 `supports` 1, 3 and 4; "The aim is that the person enters treatment" fits the meyers-2011 full text, "CRAFT was designed to address this problem by targeting people who refuse to seek treatment", and archer-2020's title); line 45 (see below); line 51 (cahill-2010 abstract: "Four trials, which directly compared ..."); check 2, option "mostly with a therapist", and its explanation (archer-2020 finding and abstract: individual, group and workbook formats; entry "reported by CSOs").

## Cards

- `beck-2023`: only the citation pages ("28(4), 972-999") and one sentence added to `notes` changed. As asked.
- `frost-2018`: only "They can make a talk go better;" cut from the last `supports` line (the two halves joined with a semicolon). As asked.
- `zhu-2024`: only `limits` changed, to the wording asked for. As asked.
- `archer-2020`: the citation ends "Read as the authors' accepted manuscript."; nothing else changed. The new url and the three extracts were not applied, because the sources refuse automated reading (accepted).

**Does `archer-2020` as it stands support every sentence that cites it in h2?** Yes. "14 studies with 691 relatives": extract 1. "About twice as many people entered treatment as in the comparison groups": extract 2. "12 of the 14 studies were rated weak": extract 5. "For gambling, CRAFT did no better than the comparison groups": extract 4. "Entry was reported by the relative" and "individual or group sessions, or works through a book": the card's finding and limits, and the abstract confirms both (opened in round 1). "Which we read in the authors' accepted manuscript": the citation. The card still lists two `supports` lines that no extract backs ("In the randomized comparisons ...", "attending at least one session"), and one about "eight to 12 sessions". h2 no longer uses any of them. They stay open for h1 and h3 until a researcher who can open the manuscript adds the extracts.

Minor (card, not blocking): the `supports` line of `zhu-2024` still says "raised physical activity a little". The lesson no longer uses "a little", and the card's own finding (SMD 0.45, 1,323 steps a day) argues against it.

## Confirmation after the third pass

Read against `_score-r1-b.md` (dimensions 1 and 2; changes 1, 2, 5, 6 and 8) and `_revision-r3.md`. One web call, the Cochrane evidence page for CD004492, which shows the pub4 version with "The latest search was in August 2010". All 15 footnote definitions are again equal, character for character, to their card's `citation` plus `url`, and every mark has its definition. Every lesson is `view`.

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| h2-m1-l1 | pass | 1f4413b72f166bca | None. "Can go wrong", "We think ... obey or refuse", and "Everything at once" everywhere ("flood" appears nowhere in h2) |
| h2-m1-l2 | fail | ea360ad2a69e3485 | The summary, the guess and the figure still state as fact what line 57 calls our view |
| h2-m1-l3 | pass | fc44f9f64fe908fb | None. Links to h2-m4-l1 |
| h2-m2-l1 | pass | 0dcc2c51a1119073 | None. Frost is told whole and matches the card |
| h2-m2-l2 | pass | 4e0bf43ffd17fb4a | None |
| h2-m2-l3 | pass | 646a3a64535304ba | None |
| h2-m3-l1 | pass | 63d441d426f62c08 | None. Links to h2-m4-l1 |
| h2-m3-l2 | pass | 0a4d69512ba435f5 | None. Links to h2-m4-l1 |
| h2-m3-l3 | pass | beb3ba03201e24ae | None. Links to h2-m4-l1 |
| h2-m4-l1 | fail | 0499fb758b40c9be | The new limit sentence says no test of "the shared moment" was found between relatives about screens, but moreno-2021 is one; cahill-2010 given with no age |
| h2-m4-l2 | pass | ea5db2c9aad71568 | None. Links to h2-m4-l1 |
| h2-m4-l3 | pass | c55c317d3d2ebdb7 | None. The scale figure is gone; check 4 says "I know of no study ... between relatives about screens" |

**Confirmed against the cards.** h2-m2-l1 line 75 tells the Frost review whole and matches `frost-2018`: 11 of 155 comparisons with moderate-quality evidence of a small benefit, for drinking, drug use and physical activity, mostly within six months; most of the evidence low or very low; "no study between relatives and none about screens". h2-m1-l2 line 57 reads "We found no study of what such a sentence does in real talks between two adults about screens". That is narrow enough to stand beside the written-scenario studies the scorer names. The other lessons now say "our view" and link to h2-m4-l1. In h2-m4-l1, no sentence or check rests on the three details removed from `archer-2020`: "twice", "one session" and "eight to 12" appear nowhere in h2. The new compare figure in h2-m1-l2 has a dated fact, a feeling word and a question that allows "no". The figure in h2-m4-l3 is removed.

### Must fix

- **h2-m4-l1 (line 39)** "Nor did we find one for the other moves of this course: the opening line, practice on small subjects, the limit, the shared moment, the timed talk." "One" means a test between relatives about screens. `moreno-2021`, which h2-m3-l2 cites, is such a test for a written family plan between parents and teenagers, and it found no effect. An examiner who reads both lessons sees the sentence contradicted. **Do:** "Nor did we find one for the other moves of this course: the opening line, practice on small subjects, the limit, the timed talk, or a shared moment between two adults. All are our view."
- **h2-m4-l1 (line 51)** "A Cochrane review of 41 trials on stopping smoking found ... We read its abstract." The lesson gives no age. The review's latest search was in August 2010 (abstract and Cochrane page), and pub4 is still the current version. **Do:** "A Cochrane review of 41 trials on stopping smoking, last searched in 2010, found no clear advantage when the same help was matched to a stage. Only four of the trials compared this directly. Its authors add that help should not be kept from people who seem not ready. We read its abstract, and we found no newer version.[^cahill-2010]" The card must change to match (below).
- **h2-m4-l1 (line 37)** "The review in module 2 found small, mostly short benefits." This is the shape the scorer marked down in h2-m2-l1: it drops "in a few comparisons, on moderate evidence". **Do:** "The review in module 2 found small, mostly short benefits in only a few of its comparisons, and most of its evidence was weak."
- **h2-m1-l2**, the central device stated as fact outside line 57. (line 4, summary) "A first sentence with "you always" starts a defence." **Do:** "We think a first sentence with "you always" starts a defence." (line 14, guess) "Which first sentence is most likely to get an answer?" No study backs a likelihood. **Do:** "Which first sentence leaves her friend the most room to answer?" (line 42, figure caption) "Each line on the right repairs the line beside it." The column title "Starts a defence" is a claim. **Do:** "Our own examples, not a study. Each line on the right repairs the line beside it."

### Minor (an examiner may mark these, but the scorers' rule does not)

- **h2-m4-l1 (line 45)** "For alcohol and drugs, between 40% and 86% of people entered treatment." The card lists this under `supports` and in its finding, but no extract carries it, and the abstract does not state it. Its status is the same as the three details that were removed. "Entered treatment" also goes undefined. **Do**, if the lead wants every archer sentence on an extract: "Taken together, the studies found CRAFT twice as effective as the comparison groups at getting the person into treatment, as the relative reported it." Extract 2 holds this word for word, and the abstract says entry was "reported by CSOs". The card's notes would then have to stop forbidding "twice", see below.
- **h2-m1-l1 (line 59)** "They answer the word "always" and not the bill." **h2-m1-l1 (line 24)** and **h2-m3-l2 (line 14)** "the best chance". Each is the course's view, said as fact. **Do:** "They may answer the word "always" and not the bill."; leave the guess stems or write "the most room".

### Cards to correct

- `cahill-2010`: in `limits`, replace "whether a newer version exists was not checked" with "The Cochrane evidence page (opened 2026-12-14) shows this pub4 version, with a 2022 issue date and the latest search in August 2010; no newer version was found."
- `archer-2020`: the `notes` forbid saying that CRAFT about doubled treatment entry, yet extract 2 says word for word "Meta-analysis found CRAFT to be twice as effective as controls/comparison groups", and the Europe PMC abstract opened in round 1 says the same. What could not be verified is only that the doubling held in the randomized comparisons. **Do:** narrow the note to "in the randomized comparisons", and add the supports line "Taken together, the review found CRAFT twice as effective as control or comparison groups at bringing the person into treatment, as the relative reported it." A researcher may add the abstract sentence as an extract: "The main outcome of IP treatment entry rate reported by CSOs up to 12 months after starting CRAFT".

## Card check: unwomen-2026-signs-relationship-abuse

I opened the page once at the card's `url` on 2026-12-14. The site allowed automated reading. h2-m3-l1 hash: see the line below this section.

- **Title and date:** "FAQs: The signs of relationship abuse and how to help", 23 November 2026. Both match the card's citation.
- **Extracts:** all seven appear word for word on the page.
  - "monitor where you are and who you are with at all times"
  - "that you reply right away to their texts, emails, and calls" (the page's sentence begins "You partner insists", sic)
  - "your passwords to social media sites, email, and other accounts"
  - "prevent or discourage you from seeing friends, family, or going to work or school"
  - "attempt to control how you spend money" (the page goes on "and your use of medications or birth control")
  - "Unless you strongly believe that your friend's life is in danger, avoid taking actions without their consent." (in the section on helping a friend)
  - "If your life is in danger, call the police if you believe it is safe to do so."
- **Who the signs are about:** the list is introduced as signs of "an abusive relationship" and mostly speaks of "your partner". The card's `population` ("abuse by a partner") is right.
- **The lesson sentence** (h2-m3-l1, line 65): "UN Women lists demanding a partner's passwords, keeping them from friends and controlling their money among the signs of abuse." Each part is on the page:
  - "demands to know your passwords"
  - "prevent or discourage you from seeing friends"
  - "attempt to control how you spend money"

  It names a partner, as the page does. The sentence that follows marks the extension to every adult at home as our view. The page does not list looking at a partner's phone, and the lesson does not attribute that example to UN Women. One small tightening is advised, not required: "controlling their money" is a little broader than the page's "attempt to control how you spend money". **Do** (optional): "... keeping them from friends and controlling how they spend money among the signs of abuse."
- **Card:** one change is needed. In `limits`, replace "Quotes on this card came through a page reader that returns short fragments; spot-check them against the page before publication." with "The seven extracts were checked word for word against the page on 2026-12-14 (h2 sources check)." Nothing else in the card needs to change.
- **Record:** `reviews/h2/h2-m3-l1.md` still names the old card. Line 25 lists `unwomen-2025-types-of-violence` under "Sources used", and the lesson no longer cites it. Line 27 lists `unwomen-2026-signs-relationship-abuse` as "Read and not cited". **Do:** replace the line 25 row with `unwomen-2026-signs-relationship-abuse` | full | the lesson's sentence with its line (65), and remove `unwomen-2026-signs-relationship-abuse` from line 27. Move `unwomen-2025-types-of-violence` to "Read and not cited", or drop it.
h2-m3-l1 hash: a72e84321b3a2fbb
