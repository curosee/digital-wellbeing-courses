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
