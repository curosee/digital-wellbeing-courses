# p1: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | pass | 0110039c62395915 | None that must be fixed |
| p1-m1-l2 | pass | 38cffcce3c6bba15 | None that must be fixed. The sentence on the Academies' report does not say that the news release was read |
| p1-m1-l3 | pass | 70ee483223575f5a | None that must be fixed. "No official body sets a threshold" says more than the two bodies read |
| p1-m1-l4 | pass | 45596ebc19f69860 | None |
| p1-m2-l1 | pass | ba3f18ba6cab99f8 | None that must be fixed |
| p1-m2-l2 | pass | 2d78baf98e933a87 | None that must be fixed. Three sentences give the Academies' report as read; the news release was read |
| p1-m2-l3 | fail | 089dc56d11abb248 | The "Child" question is not the Academy's: the page asks who the child is and how media affects them, the lesson asks how the child is today, under `evidence: guideline` |
| p1-m3-l1 | pass | 8e4e49c0ce9e6c77 | None |
| p1-m3-l2 | pass | 678f79954f9d6fcc | None |
| p1-m3-l3 | pass | 409dbe1d6b506eb7 | None |
| p1-m4-l1 | pass | d0d232e8462beebe | None that must be fixed. The abstract ties the two findings to watching, not to all screen time |
| p1-m4-l2 | pass | caf3bd61ae8e2005 | None |
| p1-m4-l3 | pass | e5ed425fdaa9d6e5 | None that must be fixed |

Twelve lessons pass and one fails. Every first-round problem and every "Cards to correct" item is resolved. All 44 footnotes are identical to their card's `citation` and `url` (compared by script). No invented source, number or quote was found.

How this round was done: `node scripts/claims.mjs --course p1` (59 rows), every lesson read in full, all 36 cited cards read in full, and 18 web requests to open indexes and open copies (listed at the end). No git command was run, so "no correction changed a finding or number" was checked by comparing each number in the cards and lessons with the numbers the first round recorded from the sources, not with a diff. All of them are the same.

## Round 1, problem by problem

| Lesson | Round 1 problem | Now |
| --- | --- | --- |
| p1-m1-l1 | `evidence: trial` | `evidence: view` (line 8); line 56 says the agreed stop is our view. Resolved |
| p1-m1-l1 | "four in five" wider than the sentence | Paragraph and footnote cut. Resolved |
| p1-m1-l1 | AAP footnote names papers not read | Line 139 names the news release and the parent page. Resolved |
| p1-m1-l3 | `evidence: guideline` | `evidence: view` (line 8); line 60 says the questions and the rule are ours. Resolved |
| p1-m1-l3 | "two of three" rule with no source | Gone from lines 66, 81, 85 and the checks. Resolved |
| p1-m1-l3 | Takeaway made 12 months a wait | Line 116 has no time condition; line 28 says the 12 months are not a waiting time. Resolved |
| p1-m1-l3 | "a new job" | Line 36 "a promotion at work or new friends". Resolved, and the extract is now verified in the full text |
| p1-m1-l3 | Teenagers' higher figures left out | Line 30. Resolved |
| p1-m2-l1 | AAP footnote; WHO footnote; "homework included" | Lines 134, 129 and 36; line 42 says "In a news release". All three resolved |
| p1-m4-l1 | Elias cited as an article, release read | Lines 72 and 137. Resolved; the abstract is verified below |
| p1-m4-l3 | "in its guide for parents" dropped; two footnotes | Lines 37, 144 and 145. Resolved |

Round 1 minors: all applied, or declined in `_revision-r1.md` with a reason that holds. Of those declined, "38 countries" (p1-m1-l2 line 63) is now verified: the accepted manuscript says "with a total of 38 countries represented".

Round 1 "Cards to correct": `aap-2026-digital-ecosystems` (citation, url), `who-2019-under5` (citation), `elias-2019` (citation, population, extract, limits), `radesky-2022` (first `supports` line), `panova-2018` (third `supports` line) are corrected as asked. The advised corrections (`schaffner-2025`, `parry-2021`, `heitmayer-2021`, `dekker-2025`, `harkin-2016`, `bradshaw-2025`, `aep-2025-plan-digital-familiar`, `loid-2020`, `kim-2022`) are made.

Labels: `view` in nine lessons, `guideline` in p1-m2-l1 (the action is to say a named body's advice), `link` in p1-m2-l2 and p1-m3-l1 (the best evidence for where to look is link studies, and both lessons say cause is not shown). All fit the action. p1-m2-l3: see below.

"We found none" sentences: p1-m1-l1 lines 54 and 56, p1-m1-l2 line 63, p1-m1-l4 line 32, p1-m2-l1 line 67, p1-m2-l3 line 36, p1-m3-l2 line 43, p1-m3-l3 line 44, p1-m4-l1 lines 68 and 72, p1-m4-l2 lines 50 and 98 are all worded as what we found. Two are not: p1-m1-l3 line 60 and p1-m4-l3 line 120 (both minor, below).

## p1-m1-l1

No problem that must be fixed.

Minor:
- (line 54) "Over about two weeks". The card gives 10 to 17 days, and 10 to 12 days for over 90% of the participants. **Do:** optional, "Over 10 to 17 days".

## p1-m1-l2

No problem that must be fixed.

Minor:
- (line 63) "A 2024 report of the US National Academies names staying connected with friends and family among the possible benefits". Only the news release was read. The footnote says so and the sentence does not (standard, "Sources", third point). **Do:** "In the news release for their 2024 report, the US National Academies name staying connected with friends and family among the possible benefits of social media for adolescents."
- (line 76) "A child who is punished for showing will not show you the next time." A prediction with no card. **Do:** "may not show you the next time".

## p1-m1-l3

No problem that must be fixed.

Minor:
- (line 60) "no official body sets a threshold for asking". A claim about all bodies; two were read. **Do:** "Both are ours, not a test from WHO or the APA, and neither body sets a threshold for asking."

## p1-m1-l4

Nothing to fix.

## p1-m2-l1

No problem that must be fixed.

Minor:
- (line 115) "The bodies that give no number point to what a screen replaces." The cards support this for the Royal College (2019) and, in `aap-2026-five-cs`, for the Academy. The French card has no such line. **Do:** "The Royal College (2019), which gives no number, points to what a screen replaces."

## p1-m2-l2

No problem that must be fixed. The Surgeon General's sentence (line 44), "could not verify" in round 1, is now verified word for word.

Minor:
- (lines 36 and 42) "It concluded that there is not enough evidence", "The Academies point out", "The National Academies also name benefits". The news release was read, not the report. **Do:** add after the first sentence of line 36: "We read its news release, not the report."
- (lines 20 and 109) The guess explanation and the explanation of question 2 give a study's finding with no footnote. **Do:** add `[^tolboll-2026]` to line 20 and `[^riehm-2019]` to line 109, as p1-m4-l3 does in its checks.
- (line 26) "as most parents hear it". "Most" has no source. **Do:** "as parents often hear it".

## p1-m2-l3

- (line 42, with line 38 "in our words") "Day 1. Child: how is my child today?" This is not the Academy's question. The parent page, opened for this check, says under Child: "Who is your child, what is their personality? And how does this influence what media they are attracted to, and how it affects them?" The Academy asks who the child is and how media affects them. The lesson asks how the child is on one day. The other four questions keep the source's sense (Content, Calm, Crowding out and Communication were compared with the page). The heading says "Five questions from one body" and the label is `guideline`, so the reader takes all five for the Academy's. The standard asks for a definition in the source's sense, and a question of our own makes a lesson a `view`. **Do:** put the source's sense back in the row, with cells taken from lines 26 and 28: "| Day 1. Child: who is my child, and how does this activity affect them? | Laughs, stops when her part is done | Silent, close to tears when it ends |". Or keep the row and say so in line 38: "For Child, the Academy asks who your child is and how media affects them. We ask about one day." With the second choice one of the five questions is ours, and the label needs the lead's decision.

## p1-m3-l1

Nothing to fix.

## p1-m3-l2

No problem that must be fixed.

Minor:
- (line 43) "A child is told to stop many times a day and seldom sees an adult stop". Written as a fact, with no card. **Do:** optional, "We think that a child is told to stop many times a day and seldom sees an adult stop".

## p1-m3-l3

Nothing to fix.

## p1-m4-l1

No problem that must be fixed. The abstract was opened: the card's new `population` and extract are word for word (below).

Minor:
- (line 72) "instructions from the parents did not go with less screen time. Rules that the grandparents set themselves did." The abstract ties both to watching: "Non-interactive media use was explained by place and duration of care, number of parents' instructions, [...] and grandparents' mediation efforts. Interactive media use was explained by duration of care and grandparent's sex". "Screen time" is the release's wider word. **Do:** "By the grandparents' own account, instructions from the parents did not go with less time watching videos or television. Rules that the grandparents set themselves did."
- (line 72) "We found one study". The card's notes name a second survey, of US grandparents (2025), that could not be opened. **Do:** "We could read one study:".

## p1-m4-l2

Nothing to fix. The new words "and smaller after a correction for missing studies" are in the manuscript (0.40, and 0.19 after trim and fill).

## p1-m4-l3

No problem that must be fixed.

Minor:
- (line 113) "concluded that the evidence is not enough to say that social media causes changes in adolescent health". The release says "at the population level", and p1-m2-l2 line 36 keeps it. **Do:** add "across the whole population".
- (line 120) "This is our view, not a tested method." Says that no test exists. **Do:** "This is our view. We found no study that tested it."

## Web checks (18 requests)

| Source | Opened | Result |
| --- | --- | --- |
| `elias-2019` | Abstract, OpenAlex record of the DOI | Title, three authors, 2019, 13(4), 472-483 match. "The study was based on an online survey of 356 grandparents of children aged 2–7, who reported taking care of their grandchildren at least once a week." The card's `population` repeats it. Extract "The study shows that children spend about half of the time under their grandparents' watch using various media." is word for word. The abstract gives no direction for the two findings, as the card says |
| `elias-2019` | Rutgers news release, 9 July 2019 | "This, ironically, leads to more screen time viewing." word for word. "Grandparents who set strict rules [...] succeed in reducing their grandchildren's screen time." Four hours, two hours, 98, 106 and 143 minutes and 22 percent match the card |
| `us-surgeon-general-2023-social-media` | Summary, Europe PMC (PMID 37721985); two earlier tries gave an error and no hit | The sentence of p1-m2-l2 line 44 is word for word |
| `panova-2018` | Full text, Europe PMC (PMC6174603) | "or they may indicate a promotion at work, new friends, etc." and both conclusions word for word |
| `bradshaw-2025` | Abstract (OpenAlex) and the accepted manuscript (OSF) | 238 studies, r = 0.30, "a total of 38 countries represented", 182 cross-sectional |
| `harkin-2016` | Accepted manuscript, White Rose | 138, d+ = 0.40, 0.19 after trim and fill, studies of children left out, 0.43 against 0.29 for recording |
| `tolboll-2026` | Full text, Europe PMC | 72 reviews, ages 10 to 24, all four extracts. Problematic use is "characterized by compulsive behavior and its interference with basic daily functioning", so the gloss in p1-m2-l2 line 32 keeps the source's sense |
| `dekker-2025` | Abstract, OpenAlex | N = 205, one week, no effect on checking or screen time |
| `wegmann-2026` | Abstract, OpenAlex | "Current evidence does not support problematic smartphone use as a distinct behavioural addiction." |
| `schaffner-2025` | arXiv record | Title, eight authors, 76 users in the US, less daily watching with autoplay off. The 21 minutes are in the full text, not the abstract |
| `aap-2026-digital-ecosystems` | Parent page, HealthyChildren.org | Last updated 3 June 2026. No daily number of hours or minutes. The only time named is "an hour before bed" |
| `aap-2026-five-cs` | Parent page, HealthyChildren.org | Last updated 6 January 2026. "moving beyond the 2-hour rule". The five prompts: see p1-m2-l3 |
| `stevens-2021` | Abstract, OpenAlex | All numbers and "Adolescent samples [...] were significant predictors of higher prevalence" |
| `kim-2022` | OpenAlex | No abstract in the record. Not checked again; round 1 verified it |

## Cards to correct

Required: none.

Advised:

- `elias-2019`. Add the abstract's sentence as an extract: "Non-interactive media use was explained by place and duration of care, number of parents’ instructions, bringing a mobile device to the grandparent’s home, having the television on in the background, and grandparents’ mediation efforts." Add to `limits`: the abstract ties parents' instructions and grandparents' mediation to non-interactive use (watching) only. In `notes`, "so only one short quote is given" is out of date; add that the abstract was opened at OpenAlex on 14 December 2026.
- `aap-2026-five-cs`. Extract 2 is half of the prompt. Add the rest: "And how does this influence what media they are attracted to, and how it affects them?" Add a `supports` line: "Under 'Child', the AAP asks who the child is, and how that shapes the media they are drawn to and how it affects them."
- `us-surgeon-general-2023-social-media`, `panova-2018`, `bradshaw-2025`. No correction. Each may note that the extract was verified on 14 December 2026 (sources named in the table above).

## Outside this role

- `courses/p1/course.yml` has `hours: 1`. `_revision-r1.md` says it was set to 4. For the lead.
