# p1: sources check, round 3

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p1-m1-l1 | pass | 84f43a07dfb780eb | None |
| p1-m1-l2 | pass | 47e20bcb04189e4e | None that must be fixed |
| p1-m1-l3 | pass | bea880e836b1ed3d | None that must be fixed. The sentence on teenagers says more than the review's note does |
| p1-m1-l4 | pass | 8200e23e7acbc116 | None |
| p1-m2-l1 | fail | 4e0f57ea888e45ea | Check 1: the answer marked right dates the end of the two-hour advice to 2026. No card says so, and the Academy's 2016 statement is described as already dropping it |
| p1-m2-l2 | pass | 342ed2e4c3e67ec4 | None that must be fixed. The figure is a fair picture; the label "Everything else" is the weak point |
| p1-m2-l3 | pass | 62e514d957bc9910 | None that must be fixed. The round-2 failure is resolved |
| p1-m3-l1 | pass | cba083d5a2095c00 | None |
| p1-m3-l2 | pass | e069402a8ef66858 | None |
| p1-m3-l3 | pass | ab2bc5be102b5051 | None |
| p1-m4-l1 | pass | 2fd5cfc55570c7b7 | None |
| p1-m4-l2 | pass | 07ffc8d0eb4ca743 | None |
| p1-m4-l3 | pass | 4e7c3200b52805d7 | None |

Twelve lessons pass and one fails, on one line of one check question.

How this round was done: `node scripts/claims.mjs --course p1` (54 rows), every lesson read in full, the 32 cited cards read in full, each claim sentence compared with its card as it stands now. All 38 footnotes are identical to their card's `citation` and `url` (compared by script), every footnote is used and every mark is defined. 12 web requests, listed at the end, only for what is new since round 2. No git command was run and nothing but this file was written.

## Round 2, problem by problem

| Lesson | Round 2 problem | Now |
| --- | --- | --- |
| p1-m2-l3 (fail) | The "Child" question was not the Academy's | Line 42: "1. Child: who is my child, and how does this activity affect them?" This keeps the sense of the card's extract ("Who is your child, what is their personality? And how does this influence what media they are attracted to, and how it affects them?"). Line 38 says "in our words". Resolved |
| p1-m1-l1 | "about two weeks" | Line 52 "Over 10 to 17 days". Resolved |
| p1-m1-l2 | News release not named; "will not show you" | Line 63 "In the news release for their 2024 report"; line 77 "may not show you". Resolved |
| p1-m1-l3 | "no official body sets a threshold" | Line 60 "neither body sets a threshold for asking". Resolved |
| p1-m2-l1 | "The bodies that give no number" | Line 96 "In 2019 the UK's Royal College pointed to what a screen replaces". Resolved |
| p1-m2-l2 | Report given as read; two missing footnotes; "most parents" | Line 48 "we read its news release", line 54 "The same news release"; `[^tolboll-2026]` on line 20 and `[^riehm-2019]` on line 93; the sentence is cut. Resolved |
| p1-m3-l2 | A fact with no card | Line 67 "We think that". Resolved |
| p1-m4-l1 | Elias: "screen time", "We found one study" | The passage and its footnote are cut. Moot |
| p1-m4-l3 | "at the population level" dropped; "not a tested method" | Line 113 "across the whole population"; line 120 "We found no study that tested it." Resolved |
| Cards | `elias-2019`, `aap-2026-five-cs` advised | Both corrected as asked |

## Labels and "we found none"

Labels: `view` in nine lessons, `guideline` in p1-m2-l1 (the action is to say a named body's advice with its year) and p1-m2-l3 (the five questions are the Academy's; see the minor point there), `link` in p1-m2-l2 and p1-m3-l1 (both say that cause is not shown). All fit the action taught.

"We found none" sentences, all worded as what we found, and none contradicted by a card in `evidence/sources/`: p1-m1-l1 line 52 (`hiniker-2016` and `ruiz-2024` did not test switching autoplay off), p1-m1-l2 line 63, p1-m1-l4 line 32, p1-m2-l1 line 48 (Iran), p1-m2-l3 line 36, p1-m3-l2 line 67, p1-m3-l3 line 44 (`mcdaniel-2023` is a pilot with no comparison group), p1-m4-l1 line 59, p1-m4-l2 lines 64 and 115 (in `olson-2022` and `zimmermann-2023` the tracking-only group was the control, so neither shows what a record does by itself), p1-m4-l3 line 120.

## Figures

| Lesson | Figure | Numbers | Verdict |
| --- | --- | --- | --- |
| p1-m1-l1 | timeline | Clock times of the scene only | keep |
| p1-m1-l3 | scale | Positions on the line; caption says "Our own picture, not a test" | keep |
| p1-m2-l2 | bars, `orben-2019` | 0.4 from the card; 99.6 is 100 minus 0.4 | keep; see below |
| p1-m3-l1 | bars, `parry-2021` | 23, 3, 23 of 49, all in the card's extracts | keep |
| p1-m3-l2 | compare | None | keep |
| p1-m4-l3 | timeline | Sara's own counts (5 of 7 and 7; 4 of 7 and 6), the same as lines 24 and 50, and as her four crosses in p1-m4-l2 | keep |

## p1-m1-l1

Nothing to fix.

## p1-m1-l2

No problem that must be fixed.

Minor:
- (line 63) "One finding is close to it." The release names a possible benefit "suggested by research". It is not a result with a size. **Do:** optional, "One statement is close to it."

## p1-m1-l3

No problem that must be fixed. The new paragraph on line 30 was checked in the commentary's full text: the authors write that the proposed taxonomy "would level the playing field" so that help "could equally be obtained for excessive gaming as for other types of excessive internet use". "Argue that other kinds of heavy internet use should one day be classified as fairly as gaming" is a fair summary. The new sentence "The two were only weakly linked" (line 34) is in the manuscript: "positive, but small (r = 0.25, 95% CI [0.20, 0.29], p < 0.001)".

Minor:
- (line 34) "It had too few studies of teenagers to report on them separately." The card's extract ("This analysis did not include the adolescent population group as only two effect sizes were available") is a note to the test by population of the usage correlations. The manuscript ran no test by population for the "problematic use" correlation, so it does not say how many teenage samples that result had. **Do:** "It gives no separate result for teenagers."
- (line 105) "More hours than someone else, or play to relax, cannot tell a problem from keen play." The experts said this about play to escape or to lift mood. For hours the cards say "weakly linked", and WHO still advises watching the time spent (line 58). **Do:** "Play to relax cannot tell a problem from keen play, and more hours than someone else say little."

## p1-m1-l4

Nothing to fix.

## p1-m2-l1

- (line 79, with the question on line 77) "That advice was replaced in 2026. Their guide for parents has no daily number." The friend's advice is "two hours a day". No card says that the two-hour advice stood until 2026. `aap-2026-digital-ecosystems` says the 2026 statement replaces prior guidance. `aap-2026-five-cs` says only "the two-hour limit recommended in the past". A search result describes the Academy's 2016 statement for school-age children as already replacing the two-hour figure with no single limit. The copy of that statement refused to open, so this is could not verify, and the cards are not enough to keep the year. The lesson teaches that the year matters, and the answer marked right gives one that is unsupported. **Do:** replace the option with: "That is old advice. Their 2026 guide for parents has no daily number." The explanation on line 82 stays as it is.

The new card `rcpch-2026-early-years-consultation` was opened (four reads of one page). Title, body, the month and the three extracts are word for word. The table (line 38) and line 44 say no more than the page: "RCPCH supports the WHO recommendation (PDF) of screen time use for children under 5, which suggests time limits for no more than 1 hour per day of screen time for children aged 2 to 4 years." The page has no sentence on older children, so "For older children, its position today may differ from 2019" is the right caution. The page shows no date; "February 2026" is the page's own "In February 2026, we responded".

Minor:
- (line 67) "American Academy of Pediatrics, 2026: no daily hour limit." The card supports this for the guide for parents, as the table (line 37) and line 79 say. **Do:** "American Academy of Pediatrics, 2026, guide for parents: no daily hour limit."
- (line 44) On the College's page the sentence on WHO is the first item of a list of resources that follows "RCPCH does not currently formally endorse resources on screen time, however". **Do:** optional, after "ages 2 to 4.": "It endorses no screen time resource formally."

## p1-m2-l2

No problem that must be fixed.

The figure (lines 30 to 42). It is a fair picture of "explaining at most 0.4% of the variation in well-being", and it may stay.
- What is right: of 100 parts of the differences between adolescents, at most 0.4 moved together with technology use, and the rest is then at least 99.6 by arithmetic. The title says "differences between adolescents". The first label says "went with", a link word, and names technology use, not social media. "At most" and "at least" are kept. The caption says how the card was read, says that the second bar is a subtraction, and says "A small part is not proof of safety". Lines 28, 48 and 56 say the same in words.
- Does it say "caused by other things"? Nearly. "Everything else" names the remainder as a set of other things. The abstract says nothing about the remainder, which also holds chance and the error of the questionnaires. **Do** (advised, not required): label "Did not go with technology use, at least"; in `alt`, "The part that did not go with technology use, at least 99.6 of 100."
- Does the size prove safety? The 0.4 bar is almost invisible beside 99.6, and that is the abstract's own point ("negative but small"). The last sentence of the caption is what stops the wrong reading. It must stay in every language.
- One reading the figure cannot stop: "0.4% of my child's wellbeing". The bars describe the spread across 355,358 adolescents. Line 56 says so ("an average over thousands of teenagers cannot say how Sam is doing"). **Do:** optional, end the caption with "It describes a whole group, not one teenager."

Minor:
- (line 44) "so part of this link is built into the measure". The caution is marked as ours, and no source measured that part. **Do:** "so part of this link may be built into the measure".

## p1-m2-l3

No problem that must be fixed. Rows 2 to 5 were compared with the card's extracts and keep their sense.

Minor:
- (line 60) "With a child under about 6 [...] From about 6". The sitting, the sheet and the two ages are ours, under `evidence: guideline`, and the standard makes cut-offs of our own a `view`. One sentence settles it. **Do:** on line 52, after "your child answers with you.": "The sitting and the ages below are our way of using the five, not the Academy's."

## p1-m3-l1

Nothing to fix. "The link was moderate, and most of the studies asked their questions once" (line 56): the summary of the article confirms 53 studies, 60,555 participants, a mean age of 13.84 and r = 0.296. The full text did not answer (two tries), so the 46 cross-sectional studies and the sentence on Chinese participants were not opened again. The card's extract "the reliance on cross-sectional studies in the analyzed literature" is enough to keep the sentence as worded. "Moderate" is our word for r = 0.296, used as on line 32 for r = 0.38.

Minor:
- (line 20) The explanation of the guess gives a study's finding with no footnote. **Do:** add `[^parry-2021]`, as p1-m2-l2 does on its line 20.

## p1-m3-l2

Nothing to fix.

## p1-m3-l3

Nothing to fix.

## p1-m4-l1

Nothing to fix.

## p1-m4-l2

Nothing to fix.

## p1-m4-l3

Nothing to fix.

## Web checks (12 requests)

| Source | Opened | Result |
| --- | --- | --- |
| `rcpch-2026-early-years-consultation` | The College's page, 4 reads (the reader returns short quotes) | Title "Early years screen time and usage: consultation response". "In February 2026, we responded to a Department for Education consultation on screen time usage for the under 5’s age group." "This call for evidence sought information the panel should consider when producing the new guidance." The three extracts are word for word. No date of publication or update. The page links the full response as a file ("Early years screen time and usage call for evidence: RCPCH response (February 2026)"), which was not opened. Also on the page: "As with all ages, for the 0-5 age group, screen time can displace positive activities." |
| `parry-2021` | Accepted manuscript, University of Bath, as text | The r = 0.25 sentence is word for word. The adolescent sentence is a note to Extended Data Figure 3 (usage correlations by population). The note to Extended Data Figure 1 (accuracy) drops the adolescent, general and unknown groups, with two, one and three effect sizes |
| `elhai-2020` | Full text, Europe PMC (one address gave an error first) | Title, three authors, 2020, 9(4), 924-927. The fairness argument and "only a minority will experience excessive overuse that adversely affects their functioning" are there |
| `zhang-2025` | Record with the summary, Europe PMC. Full text: no answer at Europe PMC, an empty page at the journal | Numbers of the summary match the card. Full-text extracts: could not verify this round |
| Academy's advice before 2026 | One search; the copy of the 2016 statement it listed refused (HTTP 403) | Result only: the 2016 statement for school-age children set no single limit in place of two hours a day; the 2016 statement for ages 0 to 5 gave one hour for ages 2 to 5. Not opened, so "could not verify" |

## Cards to correct

Required: none.

Advised:

- `parry-2021`. The sixth extract is the note to Extended Data Figure 3, the test by population of the usage correlations. Say so in `limits`, and add that no test by population was run for the "problematic use" correlation. Reword the sixth `supports` line: "The review gives no separate result for teenagers: in its tests by population the adolescent group was left out, with only two effect sizes."
- `rcpch-2026-early-years-consultation`. Add two extracts: "In February 2026, we responded to a Department for Education consultation on screen time usage for the under 5’s age group." and "As with all ages, for the 0-5 age group, screen time can displace positive activities." Add to `limits`: the sentence on WHO is the first item of a list of resources "which paediatricians may wish to refer to", after "does not currently formally endorse resources on screen time, however"; the full response is a file linked on the page and was not opened. Add to `notes`: extracts verified on 14 December 2026 in the third sources check of p1.
- `elhai-2020`. Add the extract behind the last sentence of `finding`, in the two pieces the reader returned: "this taxonomy would level the playing field such that treatment resources and health insurance funding" and "could equally be obtained for excessive gaming as for other types of excessive internet use."
- `aap-2026-digital-ecosystems` and `aap-2026-five-cs`. Add to `notes`: neither page says when the two-hour figure ended. Do not write that it stood until 2026. The third `supports` line of the first card ("its 2016 hour limits are history") is about 2016 and names no figure.
- `zhang-2025`. Add to `notes`: the summary was verified on 14 December 2026; the full-text extracts could not be opened again that day.
