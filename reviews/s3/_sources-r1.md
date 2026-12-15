# s3: sources check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s3-m1-l1 | fail | 72e076aa31ab7954 | "About 2,000 adults ... got a tool": only the Limit group (60%) got it; footnote drops the card's "Read as the authors' manuscript" |
| s3-m1-l2 | fail | 8b118e299fbdbd55 | brailovskaia-2023 is abstract-only and its abstract says "smartphone users", not "adults"; "the effects" should be "most effects" |
| s3-m1-l3 | pass | c80c9a77d2144726 | Minor only (lally-2010 numbers are all in the abstract) |
| s3-m2-l1 | pass | 9c591633eb66ffce | Minor only |
| s3-m2-l2 | fail | 5acd4b5247add5f7 | The APA footnote links to a news release that lacks two of the three APA claims in the lesson; heinz-2025 framed as pointing "the other way" with no guard against carrying it to companion apps; label `link` for an untested action |
| s3-m2-l3 | pass | 9a76aff949db7524 | None |
| s3-m3-l1 | fail | 2f8be5799307b7b0 | Both smoking abstracts say confidence after the first slip also did NOT predict a return; the lesson leaves confidence out of the null lists and then says both studies "point to ... lost confidence" |
| s3-m3-l2 | pass | 2f375df5d6e721e1 | Minor only |
| s3-m3-l3 | pass | eee36fecddea1d2b | Minor: the plans evidence is told only through the null trial |
| s3-m4-l1 | pass | cf63543c55f52f73 | None (ni-2025 is said to be couples, flatmates not studied: correct) |
| s3-m4-l2 | pass | 8ba672b1fb457e43 | Minor only |
| s3-m4-l3 | fail | 74f2798dbdc1b127 | olson-2022 "about half after six weeks" leaves out that the sample kept only students who had followed at least five of the ten changes (exploratory, 70 students) |

Points asked to judge specially:

- "21 days": not claimed anywhere. Habit time is singh-2024 (full text), "about two months, 4 to 335 days", adults starting a healthy action, stopping left out: correct in s3-m1-l1 and s3-m4-l3, and "day 60 is no finish line" is right. lally-2010 (abstract) is used only in s3-m1-l3: 96 volunteers, 12 weeks, one missed chance "did not materially affect": all three are in the abstract (checked at Crossref). The abstract gives no median; the lesson gives none from it.
- Break and rebound: castelo-2025 (467 adults, US and Canada, 314/161/265, calls and texts kept) and pieh-2025 (111 healthy students, Austria, two hours a day, three weeks, no difference from the second week after) checked against the papers. Said correctly, with who and how long.
- sheeran-2024 is not cited in s3. brockmeier-2025 (abstract) is cited three times and told correctly each time: 787 university students, three weeks, no effect on total phone time; the self-efficacy path in s3-m3-l1 is an indirect effect in the abstract and is said as a link. See the minor point under s3-m3-l3 for the review.
- Module 2 describes and says links as links ("was linked with", "predicted ... not proof of cause", "a score on a questionnaire, not a diagnosis"). No diagnosis.
- Preprints: fang-2025 and zhang-2026 are both said to be preprints (arXiv shows no journal reference for either, 2026-12-14). Who was studied is partly missing (see s3-m2-l2 Minor). heinz-2025 is not carried over in words, but see the finding.
- s3-m3-l1 names the idea as borrowed from research on relapse: yes. shiffman-1996 "comes near" a same-day restart in s3-m3-l3: right as softened.
- ni-2025: couples only; s3-m4-l1 says flatmates, friends and relatives were not studied. Correct.
- Labels: s3-m1-l1, s3-m1-l3, s3-m2-l1, s3-m4-l1 `view` are right. s3-m2-l2 `link`: see the finding.
- s3-m2-l2: five sources in 559 words. Cutting the heinz-2025 paragraph (the finding) brings it to four.
- The 17 abstract-only notes of `check.mjs`: every abstract-only sentence was checked against its abstract (Crossref, Europe PMC, NCBI, repository records). Two go past the abstract: brailovskaia-2023 ("adults", "the effects") and, by omission, shiffman-1996 and kirchner-2012 (confidence). heinz-2025 is marked `abstract` but was read as a news release, and the lesson says so.

## s3-m1-l1

- (line 50) "About 2,000 adults in the United States got a tool to set their own daily limits on some apps, and kept it for 12 weeks." The paper randomised participants to the Limit group with 60% probability ("We independently randomized participants to the Limit or Limit Control groups with 60 and 40 percent probability"). About 2,000 took part; only the Limit group got the tool. **Do:** "In a 2022 experiment with about 2,000 adults in the United States, those in one group got a tool to set their own daily limits on some apps, and kept it for 12 weeks."
- (line 136) The footnote of [^allcott-2022] lacks the card's "Read as the authors' manuscript of 7 March 2022 (second author's university page)." (`check.mjs` warning). **Do:** copy the citation from `evidence/sources/allcott-2022.yml`, then the url.
- Minor: (line 117, check 3) "In the few studies of habit time, the middle value was about two months." A number with no footnote in its paragraph. Add [^singh-2024].

## s3-m1-l2

- (line 34) "Of 619 adults, one group gave up the smartphone for a week and another cut one hour a day." The card is abstract-only, and the abstract says "smartphone users in Germany", with no ages. **Do:** "Of 619 smartphone users, one group gave up the smartphone for a week and another cut one hour a day."
- (line 34) "Four months on, the effects had held up better in the group that cut one hour." The abstract says "Most effects were stronger and remained more stable over 4 months in the reduction group". **Do:** "Four months on, most effects had held up better in the group that cut one hour."
- Minor: (line 30) "One pooled 32 trials with 5,544 students and adults." The abstract says "Thirty-two articles". Write "32 articles of trials", or leave it.
- Minor: (lines 20, 111, summary) "a full break does no better than a cut". In liu-2025 the full break's point estimate was higher than the limit's (0.223 against 0.121, difference not significant), and brailovskaia-2023 favoured the cut. "Did not do reliably better" is the exact form. Line 52 already says it that way; the takeaway can stay if the editor prefers its plainness.
- Minor: the label `guideline` holds for the choice the reader makes (systematic reviews compare a break with a cut). The rule "write what comes back on the last day" is ours, and line 56 says "We would". No change needed.

## s3-m1-l3

- Minor: (line 48) milkman-2021: the 9-cent reward was added on top of planning, reminders and points, and only 8% of programmes still worked in the four weeks after. The sentence is true as worded; a clause "on top of reminders and points" would stop a reader thinking a reward alone did it.

## s3-m2-l1

- Minor: (line 32) "Nearly all of these studies were single surveys." True of mostyn-sullivan-2023 (43 of 44 cross-sectional). The augner-2023 abstract does not give designs, and wolfers-2021 is a scoping review. **Do (optional):** "Nearly all the studies in the 2023 review were single surveys."
- Minor: (line 30) "mostly of students and young adults". The review's samples include 7 studies of school students and 7 of adolescents. Fine for this reader, but "mostly of students, some of them at school" is exact.

## s3-m2-l2

- (lines 50, 58, 59, 126) The footnote cites the APA advisory, but its link is the APA's news release on EurekAlert (13 November 2025). The news release has "should not ... substitute" and "limited and unpredictable". It does not have the two advice points the lesson gives: telling one's providers which tools one uses, and being "extremely cautious about sharing sensitive information". Both are in the advisory itself, which the researcher read in a PDF copy (infocop.es), and I checked them there. A reader who follows the link will not find them. **Do:** correct the card (below) and copy the new citation and url into the footnote of s3-m2-l2. The sentences can stay as worded.
- (line 52) "One 2025 trial points the other way for one kind of chatbot." The trial does not point against the advisory: it tested a supervised therapy chatbot against no access, and its researchers also call for clinician oversight. The paragraph also never says what the card's limits say: "the result does not transfer to general chatbots or companion apps". Omar, the scene and the exercise are about a companion app. **Do:** cut the paragraph (preferred: it brings the lesson to four sources and about 490 words). If it is kept, write: "One 2025 trial tested a different kind of chatbot. In it, 106 people with depression, anxiety or a risk of eating disorders used a therapy chatbot that a research team had built and supervised. After eight weeks they reported fewer symptoms than at the start, according to the university's news release. The researchers say that such therapy still needs oversight by clinicians. The trial says nothing about companion apps or general chatbots."
- (line 8) `evidence: link`. The action the lesson teaches (one person knows, one subject goes to a person, an end decided before the chat) was not tested. Lines 58 to 60 say so themselves ("We would go further", "This one is ours"). This is the reason stage 1 gave for moving s3-m2-l1 from `link` to `view`. The links (fang-2025, zhang-2026) are facts beside the action, not a test of it. **Do:** `evidence: view`.
- Minor: (line 30) "981 adults used the company's chatbot every day." Add who and where: "981 adults in the United States". (line 30) "A second preprint followed 439 users of one companion platform for about a year." The abstract gives 1,182 at the start and 439 a year later. **Do (optional):** "A second preprint surveyed 1,182 users of one companion platform, and 439 of them again about a year later."

## s3-m2-l3

No problem. fam-2025 (abstract): 26 studies, 24,798 people, both directions, small by beta, no ages: all as written.

## s3-m3-l1

- (line 37) "In 1996, among 133 people who slipped while quitting, self-blame and bad feelings after the first slip generally did not predict a return to smoking." The abstract's list of what "generally failed to predict progression to relapse" is "self-efficacy, attributions, and affective reactions to the lapse". Self-efficacy (confidence) is left out. **Do:** "In 1996, among 133 people who slipped while quitting, their confidence, self-blame and bad feelings after the first slip generally did not predict a return to smoking."
- (line 37) "In 2012, among 203 people, guilt and self-blame after the first slip again did not predict a return." The abstract: "Neither self-blame, self-efficacy, nor guilt following participants' first lapse predicted relapse." **Do:** "In 2012, among 203 people, guilt, self-blame and confidence after the first slip again did not predict a return."
- (line 43) "So the studies disagree about guilt, and two of them point to giving up and to lost confidence." Each points to one, and confidence only across later slips. Put this way, the reader thinks both studies found confidence after a slip to matter, when both found it did not after the first slip. **Do:** "So the studies disagree about guilt. One points to giving up after the first slip, and the other to confidence that drops across later slips."
- Minor: (line 115, check 3) "In two studies of people quitting smoking, guilt and self-blame after a first slip mostly did not predict going back.[^shiffman-1996]" The sentence covers two studies; put [^kirchner-2012] on it too.
- Minor: (line 35) "The authors credit the idea to Marlatt and Gordon (1985)." The abstract says the study was "guided in part by" their model. "The study drew on a model by Marlatt and Gordon (1985)" is closer.

## s3-m3-l2

- Minor: (line 56) "people who tried to put things right after a slip". The abstract says "restorative coping" and does not define it. The gloss is fair. Here and in s3-m3-l3, "tried to get back on track" is a little closer.

## s3-m3-l3

- Minor: (line 64) "The trial of written plans in seven days of ticks on paper found no drop in phone time." The plans evidence has its home in s1-m4-l2, which tells sheeran-2024 and brockmeier-2025 together: a small effect of if-then plans across many goals, none found for phone time. Here the reader gets only the null trial, while the card with the reduced version is itself a written if-then plan. **Do (optional):** add the link, "as [seven days of one swap](/courses/see-your-screen-use/lessons/s1-m4-l2) explains with the review of such plans". Do not re-teach the review here. If anyone adds it, it must be whole: a small effect, substantial publication bias, recording the plan went with a smaller effect and rehearsing it with a larger one, both in comparisons across studies.
- shiffman-1996 "comes near" a same-day restart: right, and properly softened. dai-2014 (abstract): web searches for "diet", gym visits and commitments, nothing on lasting: correct.

## s3-m4-l1

No problem. ni-2025 (52 studies, 58 samples, 19,698 adults in romantic relationships, rz = -0.219, mostly cross-sectional) and the UN Women page (dated 23 November 2026; monitoring, passwords, isolation) were checked against the sources.

## s3-m4-l2

- Minor: (line 57) "None followed adults who agreed on a phone rule and tested it." This is a claim of absence from a meta-analysis of correlates. "We found none that followed ..." is the safer form.

## s3-m4-l3

- (line 61) "In a 2022 trial in Canada, students chose from ten small changes to their phone. Six weeks later they still followed about half of them." The six-week figure (mean 5.55 of 10) comes from study 2. That study "included only participants who followed at least 5 strategies" (70 analysed), and the paper calls the six-week measure "exploratory". "About half" is close to the floor the selection set, so it says little about how much fades. Given as a reason for the 30 and 60-day dates, it overstates. **Do:** "In a 2022 trial in Canada with 70 students, those who had taken up at least five of ten small changes to their phone still followed about half of them six weeks later, in a check the authors call exploratory." Or cut the two sentences and keep singh-2024 alone.

## Cards to correct

- `apa-2025-chatbots-wellness-apps`: `url` is the EurekAlert news release (13 November 2025), which lacks the advice to tell providers which tools one uses and the advice on sensitive information. The text was read in the infocop.es PDF copy of the advisory. **Correct:** url to `https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf` (or the apa.org advisory page if it opens). Citation to end "Read in a copy of the advisory hosted by the Spanish Council of Psychologists (infocop.es)." Move the news release to `notes`.
- `heinz-2025`: `opened: abstract`, but the document read was the Dartmouth news release, and the citation says so. If the schema allows only `full` or `abstract`, add to `limits`: "opened: abstract here means a news release; treat it as weaker than an abstract." The release also calls the participants "diagnosed with ... an eating disorder" in one place and "at risk for eating disorders" in another. Note this in `limits`.
- `brailovskaia-2023`: the first `supports` line says "619 adults in Germany". The abstract (the only thing read) says "smartphone users in Germany" and gives no ages. **Correct:** "619 smartphone users in Germany". The second `supports` line should say "most effects", as the abstract does.
- `olson-2022`: the last `supports` line, "Six weeks later the students were still following about half of the changes." **Correct:** "In study 2, which kept only students who had followed at least five of the ten changes (70 analysed), students still followed about half of them six weeks later; the authors call the six-week measure exploratory."
