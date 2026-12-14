# p1: sources check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | fail | 8abfe930ff8747ca | `evidence: trial` rests on a trial of 76 adults; the action taught (a parent adds a stop for a child) is untested. Also the "four in five" figure is given a narrower meaning than the study's, and the AAP footnote cites papers that were not read |
| p1-m1-l2 | pass | 94605b26acd27c6b | None that must be fixed |
| p1-m1-l3 | fail | e412a7bb6387138e | `evidence: guideline` on three questions and a "two of three" rule that are the authors' own; the takeaway turns WHO's 12 months for a diagnosis into a wait before seeking help |
| p1-m1-l4 | pass | 832ff4284feac193 | None. No source cited, label `view` is right |
| p1-m2-l1 | fail | cec553d32f366623 | Two footnotes name documents that were not read: the AAP papers (the claims come from a news release and a parent page) and the WHO guideline (the figures come from WHO's news release). Every figure, name and year is right |
| p1-m2-l2 | pass | b1537386de3aa9e3 | None that must be fixed. Every link has the right direction and no sentence claims cause |
| p1-m2-l3 | pass | e5a945d7ccb5a032 | None. `evidence: guideline` fits here |
| p1-m3-l1 | pass | e4baba27233a48a3 | None. 47, 49, 3, 23 and 23 are all in the source |
| p1-m3-l2 | pass | 5ae6f6dee7ec55ed | None |
| p1-m3-l3 | pass | 2a88747fa50e61fc | None that must be fixed. "Tested once" needs "that we know of" |
| p1-m4-l1 | fail | c51bbb99f5a04721 | The grandparents study is cited as a journal article, and only a university news release was read. Its abstract is readable and adds the sample: 356 grandparents, an online survey |
| p1-m4-l2 | pass | 77a450beb87db6a4 | None |
| p1-m4-l3 | fail | 125ed8c29aa035ca | "No daily hour limit for any age" drops the words "in its guide for parents"; the same two footnotes as p1-m2-l1 |

Eight lessons pass and five fail. Four of the five failures share one cause: a footnote that names a document that was not read (three lessons share the AAP card). These are corrected in the cards, under "Cards to correct" at the end. No invented source, number or quote was found: every card's title, authors and year match the source, and every number in a lesson is in its source.

How the sources were opened for this check: each card's `url`, once, about 60 requests in all. Where a publisher refused (akjournals.com and onlinelibrary.wiley.com with HTTP 403, nature.com with a sign-in page, the NCBI Bookshelf with a browser check) it was left alone, and the abstract was read in an open index (OpenAlex, Semantic Scholar, Europe PMC) to check the title, authors, year and the abstract's numbers. PDF files were read as text. Where a claim rests on a full text that could not be opened again, the lesson's section says so and says whether the card's extracts are enough.

## p1-m1-l1

Opened: `radesky-2022` (JAMA Network Open, full text), `schaffner-2025` (arXiv full text, the version the card read; an open index for the data of the published version), `aap-2026-digital-ecosystems` (the AAP news release of 20 January 2026 and the parent explainer, both in full), both help pages. Titles, authors, years and all six numbers match the cards.

- (line 8) `evidence: trial`. Not honest for the action. The goal is "add one stopping point with your child tonight". The one trial is of 76 adults who switched autoplay off on their own account. No child, no parent acting for a child, no agreed stop, no timer and no feed was tested, and the lesson says so itself on line 57 ("We know of no test with children or teenagers, and none on a feed") and line 72 ("this is our view"). The AAP release asks companies, not parents, to switch autoplay off. The site would show "trial" on an action that no trial tested. **Do:** `evidence: view`. Keep the evidence passage as it is.
- (line 55) "About four in five had at least one feature that prolongs play or pushes purchases, such as a countdown." The figure is wider than the sentence. In the article, 26 of 133 apps (19.6%) had none of the 11 coded features, and three of the 11 are advertising features (roadblock advertisements, timed advertisements, advertisements with rewards). So "four in five" means prolonging play, pushing purchases or advertising. The article's figure for the point of this lesson is 86 of 133 apps (64.7%) with at least one feature that prolongs play. **Do:** "About two in three had at least one feature that prolongs play, such as a countdown." (Or keep four in five and write "that prolongs play, pushes purchases or presses advertising on the child".)
- (lines 57 and 135) "In a 2026 news release, the American Academy of Pediatrics asked companies to switch autoplay off by default." The sentence is right and matches the release word for word ("Include safety and privacy features as the default setting, including turning off autoplay", under "The AAP also calls for product manufacturers to"). The footnote is wrong for it: it cites the policy statement and the technical report in Pediatrics with the DOI, and the card says neither was read in full and that publications.aap.org refused. The footnote must name the document read. **Do:** keep the sentence. Correct the card's `citation` and `url` as written under "Cards to correct", then copy them into this footnote.

Minor:
- (line 57) "the group with autoplay off watched about 21 minutes less a day". Both groups watched more than before the study; 21 minutes is the difference between the groups, measured against each person's earlier viewing. **Do:** add "than the other group". The 76 were also "moderate to heavy" users: "76 adults who used one series app often" would be exact.
- (line 134) The paper was read as the authors' preprint (arXiv:2412.16040), and the footnote cites the published version, which the card says was not read. Same work, same authors, same title. **Do:** add "Read as the authors' preprint, arXiv:2412.16040." to the card's citation.
- (line 20) "Some apps have no such setting". No card confirms an app without such a switch (the note of `youtube-2026-autoplay-help` says the claim is not confirmed for any named app). **Do:** "If your child's app has no such setting, this lesson covers that too."

## p1-m1-l2

Opened: `nasem-2024-social-media` (the Academies' news release, full; the footnote says the report was read through it), `bradshaw-2025` (abstract in an open index; the card read the accepted manuscript). 238 studies, r = 0.30, and the wording on friends and family match. `evidence: view` is right: the lesson says the method is its own view.

No problem that must be fixed.

Minor:
- (line 63) "children whose parents listened to their view and involved them in decisions reported higher wellbeing". The card says the samples run from children to college students, and that few of the studies of well-being covered children aged 11 and under. Lina is 11. **Do:** "children and young people whose parents listened".
- (line 63) "an analysis of 238 studies from 38 countries". "38 countries" is not in the abstract (which gives 238 studies, 1,040 effect sizes and 126,423 participants). It rests on the card's reading of the accepted manuscript, which was not opened for this check. The card's record is enough to keep it.

## p1-m1-l3

Opened: `who-2020-gaming-disorder` (WHO page, full), `stevens-2021`, `kim-2022`, `wegmann-2026` (abstracts, all numbers match), `apa-2023-social-media` (the PDF, full: the six signs and the screening recommendation match), `elhai-2020` and `castro-calvo-2021` (publisher refused, HTTP 403; the open copies at Europe PMC were read, and the card's extracts are there word for word, including "11 of the 29 experts"), `panova-2018` (publisher refused; abstract read in an open index, which matches the card).

- (line 8) `evidence: guideline`. The facts are well sourced, but the label is for the action, and the action is the authors' own: line 62 says "The questions are ours. They are not a test from WHO or from the APA", and the rule "two of three, then the doctor this week" is in no card. WHO's page advises people who game to be alert to their time and to changes in health and social life; the APA asks that adolescents be screened for six signs. Neither advises these three questions or this rule. A reader who sees "guideline" on the site will take the three questions for an official check. **Do:** `evidence: view`.
- (lines 81 and 85 to 87) "If no answer or one answer worries you, keep the paper and answer again in a month. If two or three worry you, do not wait for the month." A threshold with no source, given as a rule, and its first half is a reassurance ("one worry: wait a month") that no card supports. Line 62 marks the questions as ours but nothing marks the rule. **Do:** start the paragraph with "No official body sets a threshold for this. We would use this rule:". The safety checker should say whether one worrying answer on cost can wait a month.
- (line 116) "Heavy use becomes a reason to seek help when your child often cannot stop, for months, at a cost to sleep, school or friends". WHO's "at least 12 months" is a condition for the diagnosis, not for seeking help; WHO's advice is to be alert to "any changes" in health and social life. The takeaway also contradicts the lesson's own `## Get help` ("for several weeks") and its exercise (two weeks, "this week"). **Do:** "Heavy use becomes a reason to seek help when your child often cannot stop and it costs sleep, school or friends, whatever the number of hours."
- (line 38) "more time on a phone can also mean a new job or new friends". The card's extract says "a promotion at work, new friends, etc." A promotion is not a new job. The sentence is in the body of the paper, which could not be opened (the publisher refused, and the open copy did not load), so the extract itself could not be verified; it is enough for the sentence once the sentence follows it. **Do:** "can also mean a promotion at work or new friends".
- (line 32) "put gaming disorder at about 1 to 3 people in 100, with the lower figures in the more careful studies". The numbers are right (3.05% and 1.96%; 3.3%, 2.4% and 1.4%). Left out, and stated in both abstracts: studies of adolescents gave higher figures (Stevens: "Adolescent samples ... were significant predictors of higher prevalence"; Kim: mean age "negatively associated"). The reader is the parent of a child or teenager. **Do:** add after the sentence: "Studies of teenagers gave higher figures than studies of adults."

Minor:
- (line 34) "For phones and social media, no diagnosis exists." The card (a 2020 commentary) says neither ICD-11 nor DSM-5 has a diagnosis "specifically for" internet or smartphone use disorder, "at the present time". DSM-5-TR (2022) was not opened. **Do:** "no diagnosis of their own exists", which is what the card states.
- (line 38) "29 international experts agreed". The card's limit is left out: 11 of the 29 sat on WHO's advisory group for this diagnosis. **Do:** optional, "29 international experts, 11 of them advisers to WHO on this diagnosis, agreed".
- (line 32) The figure 1.4% in `kim-2022` is a statistical correction for missing studies, not a result of "more careful studies". "About 1 to 3" still holds as a range.

## p1-m1-l4

No footnote and no number. `evidence: view` is right, and line 32 says so in words. Nothing to fix.

Minor:
- (line 99) "see the doctor if two answers worry you" repeats the rule of p1-m1-l3. If that rule is reworded there, reword it here.

## p1-m2-l1

Opened, body by body: WHO (publication page and the news release of 24 April 2019), Canada (statement page), Saudi Arabia (the PDF, read as text), Spain (the journal article page and the association's own family site), France (the PDF, read as text), AAP (news release and parent page in full, both abstracts), RCPCH 2019 (the PDF, read as text), RCPCH 2026 (the page). One search for national advice from Iran found none, as the lesson says.

Result, one by one. All match the page and the card:

| Body | Lesson says | Page says | Verdict |
| --- | --- | --- | --- |
| WHO, 2019 | Under 1: not recommended. Age 1: no sedentary screen time. Ages 2 to 4: no more than one hour, less is better | "Screen time is not recommended."; "For 1-year-olds, sedentary screen time ... is not recommended."; "no more than 1 hour; less is better" (ages 2, and 3 to 4). No "per day" on the page, none in the lesson | keep |
| Canadian Paediatric Society, 2023 | None under 2 apart from video calls with caring adults; about one hour or less a day from 2 to 5 | Same words. Posted 24 November 2022, journal 2023, 28(3):184-192 | keep |
| Saudi Public Health Authority, 2021 | Follows WHO for young children; 6 to 17: no more than two hours of leisure screen time through the day | "Limit sedentary recreational screen time to no more than 2 h throughout the day" under "Children and adolescents (6-17 years old)". The document prints no year; the PDF is dated 2021 | keep |
| Spain's paediatric association, 2025 | Zero up to 6, except social contact with an adult present; under one hour 7 to 12; under two hours 13 to 16; homework included | Table 3 of the article, and the association's own site: "Menos de una hora (incluyendo el tiempo escolar y los deberes)" | narrow, below |
| French commission, 2024 | No screens under 3; advised against up to 6; no phone before 11, no internet phone before 13, no social networks before 15; any threshold in hours would be arbitrary; proposals, not law | All five passages found word for word in the PDF | keep |
| AAP, 2026 | No daily hour limit in its guide for parents; the statement replaces earlier guidance; screen-free bedrooms and mealtimes | Parent page: no number; "Bedrooms and mealtimes are great places to start". News release: "The statement and technical report replace prior AAP guidance" | keep the sentences, correct the footnote |
| RCPCH, 2019 and 2026 | 2019: evidence for a threshold weak, no cut-off; displacement the main likely link. 2026: guide archived, newer pages set no cut-off | Word for word in the 2019 PDF. 2026 page: "has therefore been archived", "does not currently formally endorse resources on screen time" | keep |

`evidence: guideline` is right: the action is to say what a named body advises.

- (lines 38, 63 and 132) The three AAP sentences are right, and the footnote is wrong for them. It cites the policy statement and the technical report. The card says the full papers were not read. "No daily hour limit ... in its guide for parents" and "bedrooms and mealtimes" come from the parent page on HealthyChildren.org; "replaces its earlier guidance" comes from the news release. None of the three is in the abstracts. **Do:** correct the card's `citation` and `url` as under "Cards to correct", then copy them into the footnote.
- (lines 30 and 127) WHO's figures are right. The footnote cites the guideline with the address of the publication page, and that page states no figure. The card says the recommendation chapters did not open and that the figures were read in WHO's news release of 24 April 2019. **Do:** add the news release to the card's `citation` as under "Cards to correct", then copy it into the footnote.
- (line 32) "less than one hour from 7 to 12 and less than two hours from 13 to 16, homework included". The source counts school work too: "(including schoolwork and homework)", and on the association's site "el tiempo escolar y los deberes". **Do:** "school work and homework included".

Minor:
- (line 96) "The American Academy of Pediatrics no longer gives hour limits." Wider than what was read: the full statement was not opened. **Do:** "The American Academy of Pediatrics replaced its earlier guidance in 2026. Its 2026 guide for parents has no daily number." The same care for line 84 and the figure is not needed: both give the year and "no daily hour limit", which the parent page supports.
- (line 130) The footnote for Spain shows five authors and no body. A reader cannot see that this is the association. **Do:** add the committee to the card's citation (see "Cards to correct").
- (line 32) "Saudi Arabia's Public Health Authority (2021)". The document prints no year of its own (its committee is named "2020"). 2021 is the date of the PDF and of the committee's paper. Keep, and keep the caution in the card.

## p1-m2-l2

Opened: `tolboll-2026` and `riehm-2019` (abstracts in an open index; both match the cards, including 72 reviews, ages 10 to 24, 6,595, ages 12 to 15, waves 2013 to 2016), `nasem-2024-social-media` (news release, full), `apa-2023-social-media` (PDF, full). `orben-2019` and `sanders-2024`: nature.com sends an automated reader to a sign-in page, so the abstracts were read at Europe PMC, and they match the cards word for word (355,358; "at most 0.4% of the variation"; 102 meta-analyses; r = 0.12; 95 of 102). Could not verify: `us-surgeon-general-2023-social-media` (the NCBI page answers with a browser check and was left alone). The card's extract is word for word the sentence the lesson uses on line 46, and the card says it comes from the summary, so the sentence can stay as worded.

Every link, its size and its direction:

| Line | Sentence | Source | Size and direction | Verdict |
| --- | --- | --- | --- | --- |
| 30 | Technology use "linked with slightly lower well-being", "at most 0.4% of the differences" | Orben 2019, abstract | Negative, at most 0.4% of variation. Technology, not social media: the lesson says "technology use" | keep |
| 32 | "a small link between social media use and depression"; 95 of 102 at medium-to-high risk of bias | Sanders 2024, abstract | r = 0.12, more use with more depression | keep |
| 34 | Amount of use: "weak and inconsistent links"; problematic use: "consistently linked with poorer mental health" | Tølbøll 2026 | As in the abstract. No pooled size is given, and the lesson gives none | keep |
| 38 | "not enough evidence to say that social media causes changes in adolescent health"; "poorer health may also change how young people use social media" | National Academies, release | As in the release | keep |
| 40 | More than three hours: "more likely to report problems such as anxiety and low mood" a year later than those reporting no use | Riehm 2019 | Adjusted ratios 1.60 and 1.78 (anxiety and low mood alone), 2.01 and 2.44 (with behaviour problems too). Direction right. Size not given | keep, see Minor |
| 109 | "Use that is hard to control was linked with poorer mental health more steadily than hours were" | Tølbøll 2026 | As in the abstract | keep |

Sentences about cause: lines 4, 17, 20, 38, 100, 102 and 120 all say that cause is not shown. The only causal sentences are the headline on line 24 and the claim on lines 26 and 97, each given as what people say. "Never claim" no. 5 is not made. `evidence: link` is honest.

No problem that must be fixed.

Minor:
- (line 40) The size of the three-hour link is left out, and it is not small: 1.6 to 2.4 times, against teenagers who reported no use at all. The lesson's word "small" is never applied to this study, so nothing is wrong. **Do:** optional, "they were about one and a half to two times as likely to report".
- (line 34) "Problematic use was consistently linked with poorer mental health." The card's own caution is left out: the questionnaires for problematic use already ask about distress and lost control, so part of the link is built in. The caution is the card writer's, not the author's. **Do:** optional, one sentence marked as ours.
- (line 74) "points the same way as the advice in the last lesson". The last lesson (p1-m2-l1) is about hours by body. The matching advice is in p1-m1-l3, which the next sentence names. **Do:** "points the same way as the third lesson of the first module".

## p1-m2-l3

Opened: `aap-2026-five-cs`, both pages (the AAP page, last updated 9 December 2026, and the parent page, last updated 6 January 2026). The five names, the five age groups (0 to 18 months up to 15 to 17 years), the three quoted prompts, the Calm and Crowding Out sentences and the heading "moving beyond the 2-hour rule" are all on the pages, word for word. The quoted prompts are on the parent page only, which the footnote names.

`evidence: guideline` fits. The action is to describe one activity with the five questions of a named body, and the body publishes them for that use. The framework is not tested, and line 36 says so ("The pages we read give no evidence that using them changes anything for a child"). The label would stop being honest if that sentence were cut.

No problem that must be fixed.

Minor:
- (line 34) The standard asks for the body and the year. **Do:** "The American Academy of Pediatrics publishes the "5 Cs of media use" (pages of 2026)".
- (line 130) "five questions describe it better than a count does" is the authors' view, and line 36 covers it. Keep.

## p1-m3-l1

Opened: `parry-2021` (the authors' accepted manuscript at the University of Bath, the version the card read, as text), `toledo-vargas-2025`, `mallawaarachchi-2024`, `zhang-2025` (abstracts in an open index; titles, authors, years and every number match the cards).

The five numbers from `parry-2021`, each found in the manuscript:

| Number | Lesson (lines 32 to 47) | Manuscript | Verdict |
| --- | --- | --- | --- |
| 47 | "collected 47 reports" | "47 records were included in the final sample" | keep |
| 49 | "In 49 comparisons of a group's average estimate with its average log" | "Of the 49 included comparisons" | keep |
| 3 | "within 5% of the log in 3" | "only three (6.12%) mean self-reported media use estimates fell within 5% of the logged mean" | keep |
| 23 | "In 23 it was higher than the log" | "over- (k = 23, 46.94%)" | keep |
| 23 | "in 23 it was lower" | "under- (k = 23, 46.94%)" | keep |

3 + 23 + 23 = 49. The figure, its caption and its unit repeat the same numbers. "The review could not say that people usually guess too low, or too high" is the manuscript's own conclusion ("the evidence is insufficient to conclude whether estimates are typically under- or over-reported"). The lesson says "a group's average", which is what was compared.

The three reviews of parents: 21 studies and "slightly lower" (r = -0.14) and "slightly more" (r = 0.13 and 0.15) match the abstract; "slightly poorer behaviour and social skills" (r = -0.11, 6 studies) matches; 53 studies and a mean age of 13.84 match. "Small" is said only of the links in young children (line 54), which is right: the link in the third review is r = 0.30 and the lesson does not call it small. `evidence: link` is honest.

No problem that must be fixed.

Minor:
- (line 56) "most of them in China". The card's extract says "The predominance of Chinese participants in the sample". **Do:** "most of the participants in China", here and in p1-m3-l2 line 41.
- (line 115) The paper was read as the accepted manuscript, and the footnote cites the printed version behind a sign-in page. **Do:** see "Cards to correct".

## p1-m3-l2

One card, `zhang-2025`, checked as above. The sentence on line 41 says what the abstract says, gives the age and the place, and says that the review cannot say which comes first. `evidence: view` is right, and lines 20 and 43 say that the method is untested.

No problem that must be fixed.

Minor:
- (line 41) "most studies were in China": as under p1-m3-l1.

## p1-m3-l3

Opened: `apple-2026-scheduled-summary-help` (Settings, Notifications, Scheduled Summary; the user sets the times: as the lesson says), `google-2026-android-modes-help` (first sentence, the choice of people and the set period: as the lesson says), `heitmayer-2021` (the abstract in an open index and the record at LSE Research Online: N = 37, 89% started by users), `dekker-2025` (abstract: N = 205, one week, no effect on checking or screen time), `fitz-2019` (abstract: n = 237, three batches a day, lower stress, more attentive; none: more anxiety). The countries of the 37, "India" and "two weeks" are in the cards' extracts from the full texts and not in the abstracts; the cards are enough for them.

`evidence: view` is right. The lesson says that the first option has no trial and that the trial of the second option was about the adults' own day.

No problem that must be fixed.

Minor:
- (line 40) "The second option was tested once." A claim about all research. **Do:** "was tested once that we know of", as in p1-m1-l1.
- (line 40) The lesson's option is "at times you choose" and, on Android, silence for a period. In the trial the study's app fixed the three times (9.00, 15.00, 21.00) and locked the settings, and the authors give the lack of control as a possible reason for the anxiety in the group with no notifications. **Do:** optional, add "The study's app set the three times."
- (line 38) "In most filmed cases the phone was on silent, or too far away". Keep: this limit is the one a reader needs, and it is stated.

## p1-m4-l1

Opened: `madigan-2020` and `mallawaarachchi-2024` (abstracts: 42 studies; background television r = -0.19 from 5 studies; r = -0.10 in the 2024 review: all match), `elias-2019` (the Rutgers news release of 9 July 2019 in full, and the article's abstract in an open index).

- (lines 64 and 126) The footnote cites the journal article. The card says that only a university news release was read, and still records `opened: abstract`. The lesson says so in words ("We read only a news release"), but the footnote must name what was read. The abstract can be read in an open index, and it was read for this check. It confirms the place, the ages and "about half of the time", and adds what the lesson lacks: "an online survey of 356 grandparents". The direction of the two findings on instructions and on the grandparents' own rules is in the news release only ("This, ironically, leads to more screen time viewing"; grandparents who set strict rules "succeed in reducing" screen time). **Do:** correct the card as under "Cards to correct" and copy the citation into the footnote. Then write line 64 as: "We found one study: an online survey of 356 grandparents in Israel who look after grandchildren aged 2 to 7. By their own account, about half of a typical four-hour visit was spent on screens. Instructions from the parents did not go with less screen time. Rules that the grandparents set themselves did. We read the abstract and a news release, not the paper, and they cannot say why."

Minor:
- (line 60) "No study has tested a map like this one." A claim about all research, and no review looked. **Do:** "We know of no study that tested a map like this one."
- (line 62) "The link was small and rests on 5 studies." r = -0.19. "Small" is fair. Keep.

## p1-m4-l2

Opened: `loid-2020`, `harkin-2016`, `singh-2024` (abstracts in open indexes; 73 people in three groups at random, 138 studies with d = 0.40, four studies with medians of 59 to 66 days and a range of 4 to 335 days: all match). "The trials left children out", "screen use was not among the goals" and "left out studies about stopping a behaviour" are in the cards' extracts from the full texts. `evidence: view` is right: the lesson promises no effect from marking.

No problem that must be fixed.

Minor:
- (line 52) "The effect was small to medium." The card adds that the effect was about half as large (d = 0.19) after the authors corrected for studies that may be missing. **Do:** optional, "The effect was small to medium, and smaller after a correction for missing studies."
- (line 50) "They did not use their phones less." Right for the group that got notices. The abstract gives no separate result for the group that only tracked. The lesson does not claim one. Keep.

## p1-m4-l3

Cards checked under the lessons that first use them. Lines 106 and 113 repeat p1-m1-l3 and p1-m2-l2 correctly. `evidence: view` is right for a review.

- (line 37) "the American Academy of Pediatrics (2026) gives no daily hour limit for any age". The card supports this only with the words "in its guide for parents": the parent page was read, the full statement was not. p1-m2-l1 line 38 keeps those words; this line drops them. **Do:** "and the American Academy of Pediatrics (2026) gives no daily hour limit for any age in its guide for parents."
- (lines 142 and 143, the footnotes for WHO and the AAP) The same two footnotes as in p1-m2-l1 name documents that were not read. **Do:** copy the corrected citations from the cards once they are corrected.

## Cards to correct

Required before publication:

- `aap-2026-digital-ecosystems`. The `citation` names the policy statement and the technical report, and the `url` is the DOI of a page that refused. Read in full were the news release and the parent page; the two papers were read as abstracts. Every sentence the lessons take from this card comes from the release or the parent page. **Correction:** keep the paper as the work and add what was read, in the pattern of `nasem-2024-social-media`: "... Pediatrics, 157(2), e2025075320. Read through the AAP's news release of 20 January 2026, "American Academy of Pediatrics Calls for Creating a Child-Friendly Digital World", and its parent page "Helping Kids Thrive in a Digital World: AAP Policy Explained" (HealthyChildren.org, last updated 3 June 2026); the papers themselves as abstracts only." Set `url` to the news release: https://www.aap.org/en/news-room/news-releases/aap/2026/american-academy-of-pediatrics-calls-for-creating-a-child-friendly-digital-world/ . Both pages were opened for this check and say what the card says.
- `who-2019-under5`. The `url` (the publication page) states no figure; the figures were read in WHO's news release. **Correction:** add to `citation`: "Figures read in WHO's news release of 24 April 2019, "To grow up healthy, children need to sit less and play more"."
- `elias-2019`. `opened: abstract` is not what the card describes (a university news release only). The abstract is readable in open indexes. **Correction:** add to `population`: "an online survey of 356 grandparents of children aged 2 to 7, who reported taking care of their grandchildren at least once a week"; add the abstract's sentence as an extract: "The study shows that children spend about half of the time under their grandparents' watch using various media."; add to `citation`: "Read as the abstract and through the Rutgers University news release of 9 July 2019, "Too Much Screen Time for the Kids? Grandparents May Also Be Complicit"."; say in `limits` that the direction of the findings on parents' instructions and on grandparents' rules is in the release only, and that screen time was reported by the grandparents.
- `radesky-2022`, first `supports` line: "at least one design feature that prolongs play or pushes purchases". The 80% counts all 11 coded features, three of them advertising features. **Correction:** "at least one of the coded manipulative design features (prolonging play, pushing purchases or advertising); about two in three (64.7%) had at least one that prolongs play, and 55.6% at least one that pushes purchases."
- `panova-2018`, third `supports` line: "a new job or new friends". The extract says "a promotion at work, new friends, etc." **Correction:** "a promotion at work or new friends".

Advised:

- `schaffner-2025`, `parry-2021`, `heitmayer-2021`, `dekker-2025`, `harkin-2016`, `bradshaw-2025`. Each was read as a preprint, an accepted manuscript or a thesis chapter (the notes say so), while `citation` and `url` name the published version, which was not opened. `docs/format.md` defines `url` as the page that was opened. **Correction:** add "Read as the authors' accepted manuscript" (or "preprint, arXiv:2412.16040") to each `citation`, so that the footnote says it.
- `aep-2025-plan-digital-familiar`. The `citation` shows five authors and no body. **Correction:** add "; Comité de Promoción de la Salud, Asociación Española de Pediatría". Add to `notes`: the same lines stand on the association's own site on 14 December 2026 ("Menos de una hora (incluyendo el tiempo escolar y los deberes)"), and the article's conclusions call them "proposed revisions".
- `loid-2020`, second `supports` line ("tracking and seeing one's own numbers did not, by itself, reduce phone use"). The abstract reports only on the notices. No lesson of p1 uses the line. **Correction:** cut it.
- `kim-2022`, third `supports` line ("The more careful the study, the smaller the figure: estimates range from about 1 to about 3 in 100"). The 1.4% is a statistical correction for missing studies, not a result of more careful studies. **Correction:** "from about 1.4% after a correction for missing studies to about 3%".
