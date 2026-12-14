# y2: sources check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y2-m1-l1 | fail | baefdf5f1178fe3f | The switch-off result is used against switching everything off, without the authors' own caution that the study app imposed it |
| y2-m1-l2 | pass | 1552ef74ce3c33ed | None |
| y2-m1-l3 | fail | 28e8846bfa461f2d | "Fewer pickups" for three delivery times: the four-group test was only marginal (p = .059); the difference is an unadjusted pairwise test |
| y2-m2-l1 | fail | 21db58b5d38d4b46 | Links to the sleep check tool, which scores "night mode off" as a risk and tells the reader to turn night mode on; label `guideline` for an action whose time and place are ours |
| y2-m2-l2 | pass | ef0ac2e45c32efa9 | Minor only |
| y2-m2-l3 | pass | 6cf4a83ad71a58f4 | Minor only |
| y2-m3-l1 | pass | 0acbca7a71f80bfb | Minor only |
| y2-m3-l2 | fail | 80f21f4b665d281d | "No study has followed teenagers..." stated as fact in a check answer; Common Sense tests attributed to "its own staff" |
| y2-m3-l3 | pass | 9fc5d5b0c5bdd02c | None |
| y2-m4-l1 | fail | 2dc8f91a72d4ab4b | The family media plan trial "changed nothing measurable", but one secondary outcome did change; "moderate" is not the authors' word |
| y2-m4-l2 | pass | 07610b522931f5ee | Minor only |
| y2-m4-l3 | pass | da620acc5167c952 | None (no sources; numbers check out) |

Points asked about, in one line each: y2 does not cite `dekker-2025` (the "205 young adults" slip of the adult course is not here). No "23 minutes", no "21 days", no night mode in any lesson text (but see the tool linked in y2-m2-l1). Gaming disorder is named and not applied (y2-m4-l2). The settings are dated and generic except where a card says so (Scheduled Summary, Android Modes, Instagram mute and snooze, TikTok long press, YouTube history). y2-m3-l1 gives Instagram 2023 and TikTok 2020 with their years. y2-m4-l1 cites bradshaw-2025, geurts-2025 and moreno-2021. Labels: all `view` except y2-m2-l1 (see below). No lesson claims a randomized trial of "phone out of the bedroom" or of a screen-free hour in under-18s (y2-m2-l1 line 34, y2-m2-l3 line 32 say so correctly).

Sources opened for this check: fitz-2019 (full text, Table 2), allcott-2022 (authors' manuscript), dekker-2024 (repository PDF), zimmermann-2023, bartel-2019, carter-2016, stothart-2015, parry-2024, moreno-2021, geurts-2025, bradshaw-2025 (Europe PMC abstracts), he-2020 (PLoS full text), mark-2008 (author PDF), hartanto-2024 (repository record), fox-2023 (research centre page), angelini-2025 (Frontiers), the Apple and two Android help pages, Instagram 2023, TikTok 2020, YouTube help, cheng-2025, zhang-2026, de-freitas-2025 (arXiv), jiao-2026 (listing and abstract; the publisher page refused automated reading), APA release on EurekAlert, Common Sense release, Education Week, the CNIL page and poster PDF, stoilova-2023 (LSE record), brockmeier-2025 (TU Delft record), WHO gaming disorder page, RCPCH 2019 PDF, AAP release and HealthyChildren parent page. brosnan-2024: Europe PMC timed out; the sentence that uses it is a recall of y1 and matches the card's extracts.

## y2-m1-l1

- (line 32) "These were adults. The app fixed the three times, and nobody could change them." The guess (line 20) and check 1 (line 100) use the no-notifications group's anxiety as the reason not to switch everything off. The paper's authors say the study app locked that setting too, and that this lack of control may explain the anxiety; an earlier study in which people silenced their own phones found better attention (card `fitz-2019`, limits and supports line 6). The reader is told the result without the caution that weakens exactly the inference drawn from it. **Do:** "These were adults. The app fixed every setting, and nobody could change it. Its authors think this may be part of why the group with no notifications felt more anxious. We found no trial with teenagers, so three times that you choose yourself is our view, for you to test."

Minor:
- (line 30) "The three-batch group reported lower stress, better concentration and more control over the phone". Correct against Table 2 (omnibus tests p < .05 for each), but the paper says the tests were exploratory and not adjusted for multiple comparisons. Optional: add "by their own daily reports" after "reported".

## y2-m1-l2

No problems. fox-2023 (714 students, "over three-quarters", one best friend, not group chats) and angelini-2025 (1,185 students in Italy, disappointment beta 0.144, entrapment n.s. six months later) match their sources. The footnote for fox-2023 names the research centre summary that was read.

## y2-m1-l3

- (line 32) "| Three delivery times | Lower stress and fewer pickups than with notifications as usual[^fitz-2019] |". In fitz-2019 the four-group test on unlocks was only marginal (F(3,233) = 2.52, p = .059). The three-batch against control difference (37.2 against 57.3 a day, d = -0.60) comes from Table 2, which the authors title "unadjusted pairwise comparisons", and the note says the tests are not adjusted for multiple comparisons. "Fewer pickups" as a finding says more than the paper. It matters here because line 46 then tells the reader to read pickups as the number this setting moves. **Do:** "| Three delivery times | Lower stress than with notifications as usual. Possibly fewer pickups, but that result was not clear-cut[^fitz-2019] |". Leave line 46 as it is (choosing pickups as the number to read is our view and is fine).

Minor:
- (line 33) "About 2,000 adults in the United States used the limited apps 22 minutes a day less, over 12 weeks". Correct (manuscript: "reduced FITSBY screen time by 22 minutes per day (16 percent) over 12 weeks"); "53 minutes" is the limit tightness, also correct. Nothing to change.

## y2-m2-l1

- (line 70) "If you want a picture of your evening first, [the sleep and screens check](/tools/sleep-risk-calculator) shows the gap between your last screen and your bedtime." The linked tool adds 10 points to its "Sleep impact score" when night mode is off, lists "Night mode is off." as a factor, and gives the tip "Turn on night mode so it starts by itself every evening." (`messages/en.json`, `toolSleepRisk.result.factors.noFilter` and `tips.nightMode`; `src/lib/sleep-risk.ts`, `filterPoints`). This is Never-claim 6, and it contradicts the RCPCH guide this very lesson cites ("there is no evidence that these are effective", card `rcpch-2019-screen-time`) and `hartstein-2024` (no consensus on light). **Do:** cut the sentence and the link: "1. On paper, write three lines: my time, my place, my replacement." Relink only after the tool drops the night-mode factor and tip.
- (line 8) "evidence: guideline". The action taught is a time, a place out of reach of the bed and a replacement for "the last half hour" (goal, takeaway, line 38 to 40). The guidelines say an hour and screen-free bedrooms; the half hour, the place inside the room and the replacement are ours, and the lesson says so (line 34, "How to fit it to a shared room is our view"). docs/standard.md: "Questions, cut-offs and rules of thumb of our own make the lesson a `view`, even when a guideline is quoted beside them." The AAP is also read only through its parent page and news release (`opened: abstract`), and the RCPCH guide of 2019 has been archived by the College. **Do:** `evidence: view`. The text needs no change; line 30 still quotes both bodies with their years.

Minor:
- (line 28) "In the first course you saw that screen use once in bed was linked with less sleep." The same study found that screen use in the two hours before bed was not linked with most measures of sleep that night (card `brosnan-2024`), which bears on the half hour taught here and supports the lesson's focus on the bed. Optional: add "Screen use earlier in the evening was not linked with most measures of sleep."
- (line 96) "This is our view and no study tested it". **Do:** "This is our view, and we found no study that tested it".
- (line 30) "In its guide for parents it names bedrooms first, especially in the hour before bed." Correct: the HealthyChildren parent page (updated 3 June 2026) says "Bedrooms and mealtimes are great places to start—especially an hour before bed." The AAP news release does not mention bedrooms (see Cards to correct).

## y2-m2-l2

Minor:
- (line 91) "Alerts are what was shown to pull attention." One experiment, read as its abstract. **Do:** "Researchers disagree about a silent phone. Alerts pulled attention in one experiment."
- (line 95) "None of these studies was with pupils." The stothart-2015 abstract gives no ages (the lesson says so at line 28), so this cannot be said of it. **Do:** "None of these studies was about pupils revising."
- (line 32) "Another analysis found a small effect on one kind of memory task". The preprint abstract says "limited support for a negative albeit smaller than theorized" effect and gives no size. Acceptable; "a small effect" may stay.

## y2-m2-l3

Minor:
- (line 28) "Researchers had locked the phones for that time, and called each night to check." In he-2020 the lock was set on 17 of 19 phones (Huawei and Apple); the other two were told to switch off. **Do:** "Researchers had locked most of the phones for that time, and called each night to check."
- (line 28) "they fell asleep around 12 minutes sooner and slept around 18 minutes longer". These are changes within the group (the duration change was significant only within the group). Optional: add "than before".

## y2-m3-l1

Minor:
- (line 106) "By the platforms' own pages, what you like, search and follow is used to choose what you see.[^instagram-2023-ranking-explained][^youtube-2026-recommendations-help]" Neither cited page names accounts followed as a signal in the card's extracts; TikTok's 2020 page does ("accounts followed"). **Do:** add `[^tiktok-2020-for-you-recommendations]` to the footnotes of this sentence.
- (line 54) "Mute, where the app has it, hides the account's posts and leaves the follow in place." Supported by the Instagram page ("stop seeing what they share, but are hesitant about unfollowing them entirely"). Nothing to change.

## y2-m3-l2

- (line 101) "No study has followed teenagers with today's chatbots over time, so "dangerous" says more than the studies do." A claim that no study exists needs a review that looked; the body (line 38) correctly says "We found no study". **Do:** "We found no study that followed teenagers with today's chatbots over time, so "dangerous" says more than the studies do."
- (line 44) "Common Sense Media, an advocacy organisation in the United States, reported on tests by its own staff with teen accounts." The press release says the assessment was "conducted alongside Stanford Medicine's Brainstorm Lab for Mental Health Innovation" and does not say who ran the tests; Education Week says "researchers for the organizations". **Do:** "In a press release of November 2025, Common Sense Media, an advocacy organisation in the United States, reported on tests that it ran with a Stanford Medicine lab, using teen accounts."

Minor:
- (line 36) "In experiments with adults, a 15-minute chat with an AI companion lowered loneliness straight afterwards, and the study ended after one week." Two experiments are merged: one 15-minute session (study 3) and a separate one-week study (study 4), in which loneliness also fell in the control group. **Do:** "In experiments with adults, one 15-minute chat with an AI companion lowered loneliness straight afterwards. The longest of these experiments lasted one week."
- (line 137) The footnote cites the APA advisory, but its URL is the APA news release on EurekAlert (13 November 2025). The card says the advisory was read in full in a copy. **Do:** give the URL of the copy read, or add "and the APA's news release of 13 November 2025" to the citation (see Cards to correct).

## y2-m3-l3

No problems. The YouTube "may be used" and the Instagram 30-day snooze match their pages.

## y2-m4-l1

- (line 58) "In a 2021 trial with 1,520 parents and teenagers in the United States, a family media plan that was filled in once changed nothing measurable two months later." Two errors. The trial had 1,520 pairs (3,040 people). And one secondary outcome did change: teenagers in the plan group rated technology as slightly less important to them (card `moreno-2021`, difference -2.2, 95% CI -4.2 to -0.2). Also, about half gave no follow-up data. **Do:** "In a 2021 trial with 1,520 pairs of a parent and a teenager in the United States, a family media plan that was filled in once did not change how far teenagers said rules were followed, two months later."
- (line 58) "The link was moderate, and it is about parenting in general, not phones." "Moderate" is not the authors' word (the abstract gives r = 0.30 and 0.26 with no size label), and the sentence leaves out the limit that matters most: three quarters of the studies measured once, and the authors expect the link to run both ways. **Do:** "Most studies measured both at one moment, so the link may run both ways, and it is about parenting in general, not phones."

Minor:
- (line 56) "No study tested a request like Sara's". **Do:** "We found no study that tested a request like Sara's".
- (line 64) "Its authors conclude that they can help as one part of a family's approach, beside talking and agreed rules." The authors add "While further research is required to be confident of this conclusion" (card extract). **Do:** add "and they say this still needs more research."

## y2-m4-l2

Minor:
- (line 37) "If-then plans are little tested for phones." Uncited. Card `sheeran-2024` (opened full) says few studies have tested if-then plans for reducing smartphone use. **Do:** add `[^sheeran-2024]` after the sentence, with its source line.
- (line 60) "It is diagnosed in health care, never by a quiz". Our wording; the WHO page says the ICD is used by medical practitioners to diagnose. Acceptable as worded.

## y2-m4-l3

No sources. Numbers check against the cast and the first lesson: 88 to 81 is "seven fewer", 23.40 to 22.20 is "an hour and twenty minutes".

## Cards to correct

- `fitz-2019`: the finding says the three-batch group "unlocked the phone less (mean 37.2 against 57.3; d = -0.60)" without saying that the four-group test on unlocks was marginal (F(3,233) = 2.52, p = .059, "with marginal effects on ... the objectively-measured frequency of phone unlocks") and that the d comes from Table 2, "Omnibus effects of condition and unadjusted pairwise comparisons of each treatment with control". Add both to `finding` and qualify supports line 3: "The three-batch group may also have unlocked the phone less often (not clear-cut across the four groups)". Also note that the single-item anxiety test was marginal (p = .095) while the anxiety scale was significant (p = .025).
- `he-2020`: the lock was set with the phone's screen time function on the Huawei and Apple phones (17 of 19); the other participants were told to switch the phone off. Supports line 4 "researchers set a bedtime lock on the phones" should read "on most of the phones".
- `apa-2025-chatbots-wellness-apps`: the `url` is the APA news release on EurekAlert (13 November 2025, "Artificial intelligence, wellness apps alone cannot solve mental health crisis"), not the advisory; there "limited and unpredictable" is a quote of the APA's chief executive. Either set `url` to the copy of the advisory that was read (infocop.es PDF named in the notes) or add the release to `citation`.
- `aap-2026-digital-ecosystems`: the `url` (news release of 20 January 2026) does not contain the bedroom or hour-before-bed advice; that sentence is on the HealthyChildren parent page (checked: updated 3 June 2026, by Tiffany Munzer). Add to `notes` which page holds the extract "Bedrooms and mealtimes are great places to start".
