# p2: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p2-m1-l1 | pass | 6c3d6265eef43166 | none |
| p2-m1-l2 | pass | 30446dc77a6654c5 | none |
| p2-m1-l3 | pass | 39179b5858ebc506 | none |
| p2-m2-l1 | pass | 07c0750a8bc1a900 | none |
| p2-m2-l2 | pass | ed99e49f4c85e605 | none |
| p2-m2-l3 | pass | 2cbbd73adf066e10 | Minor: "The trials we found" for one trial |
| p2-m3-l1 | pass | 0c9dc9df8733db33 | none |
| p2-m3-l2 | pass | f7e09e15b8e50e37 | none |
| p2-m3-l3 | pass | 6c89a54fff92d033 | none |
| p2-m4-l1 | pass | 72cecf164eb06400 | none |
| p2-m4-l2 | pass | 81aa356f98905868 | none |
| p2-m4-l3 | pass | 8c3ce39a2d0a5b43 | none |

Read first: `_sources-r1.md` and `_revision-r1.md`. No web calls this round. The one changed fact that needed the source again (who got the limit tool in `allcott-2022`) was checked in the copy of the manuscript I opened in round 1: "We independently randomized participants to the Limit or Limit Control groups with 60 and 40 percent probability". The 22 minutes is "relative to the Control group".

`node scripts/check.mjs --course p2` gives 0 errors, 0 warnings and 14 notes. All 31 footnote definitions in the course are their card's `citation` followed by its `url`, word for word. I checked this with a script. Every footnote has a reference and every reference has a definition.

## Round 1 findings

| Lesson | Round 1 finding | Now |
| --- | --- | --- |
| p2-m1-l1 | Link to the calm-limit-setter printable ("Five more minutes") | Resolved: the line is cut |
| p2-m1-l1 | (line 113) "no study has compared kinds of reasons" | Resolved (line 111): "we found no study that compared kinds of reasons" |
| p2-m1-l2 | Minor: "Almost every family" | Resolved: "Most families finished the plan". The body gives "About nine in ten" with its footnote |
| p2-m1-l3 | Minor: "The one trial" | Resolved (line 77): "The one trial of a family plan that we found" |
| p2-m2-l1 | `evidence: link` | Resolved: `view`. The body now says "The six and their order are ours" and "Two rules of this course are our view" |
| p2-m2-l1 | Minor: "help most" | Resolved: "can help" (guess), and "They may help … and the reviewers say this needs more research" (line 71, check 3) |
| p2-m2-l2 | A profile code claimed without a card | Resolved: "where the device or the app allows it. Search its help page for "profile lock"" (line 51). "Where you can" (line 69). Step 5: "We read no such page, so we cannot say which phones do it" |
| p2-m2-l3 | allcott: manuscript and who got the tool | Resolved (line 56): "which we read as the authors' manuscript" and "Only the limit group, 60% of them, got a tool … than the others". Matches the manuscript |
| p2-m2-l3 | allcott footnote | Resolved: it copies the card |
| p2-m2-l3 | Figure with mixed denominators | Resolved: two bars, 79 and 21, unit "percent of 736 reviews", which matches the paper. Alt text matches. The complaints are named in words without numbers (line 74), as the card's second supports line allows |
| p2-m3-l1 | Hiniker footnote "Read as the abstract" | Resolved: the footnote copies the corrected card and names the news release. Line 28 already said "We read the university's news release, not the paper" |
| p2-m3-l1 | Summary and guess turn parents' report into a finding | Resolved: "parents said endings were easier with a routine" (line 4) and "parents said a routine made endings easier. It was a small study of children under 6" (line 20) |
| p2-m3-l1 | "Nobody has studied older children" | Resolved (line 30): "We found no study of older children" |
| p2-m3-l1 | Minor: allowing for when parents warned | Resolved (line 30). This matches the release's quotation, now in the card's `limits` |
| p2-m3-l2 | "Nobody tested it on…" | Resolved (line 50): "Neither trial tested it on family arguments about screens, and we found no study that did" |
| p2-m3-l3 | Hiniker footnote | Resolved: it copies the corrected card |
| p2-m3-l3 | "nobody has studied a child of Maya's age" | Resolved (line 57): "Nobody has tested these four steps, which are ours, and we found no study of endings in a child of Sofia's age". Line 57 also says that parents said it, and that it was read in a news release |
| p2-m4-l1 | Minor: "Here the sources differ" | Resolved: cut. The New Zealand paragraph opens "One study differs" |
| p2-m4-l2 | "No trial has moved the phones out to see" | Resolved: "I know of no trial that moved the phones out to see" |
| p2-m4-l3 | The claim that allcott contradicted | Resolved (line 49): "In the experiment of the second module, adults whose own limits stayed on for 12 weeks still used their apps less in the last week.[^allcott-2022] We found no such test of a family set-up, at any age." The card supports it (19 minutes a day less in the last week; the tool kept for 12 weeks). The footnote is in the same paragraph and copies the card |
| p2-m4-l3 | Minor: "kept their phone time to two hours" | Resolved (line 47): "About half were asked to keep…". The card gives 58 of 111 |

A search of all twelve lessons finds no "nobody has studied", "no study has" or "no trial has" left. "Nobody has tested these four steps, which are ours" (`p2-m3-l3`) is true by definition, so it stays.

## Card corrections

- **`hiniker-2016`.** Applied exactly. The citation ends "Read through the University of Washington news release of 5 May 2016; the paper was not read."; `url` is the release; the DOI is in `notes` ("not read"); `limits` adds the release's quotation word for word, as I read it on the page in round 1. Comparing with my round 1 reading, the rest of the card is unchanged.
- **`ghosh-2018`.** Applied. `finding` and `notes` now give the denominators (79 and 21 of 736; themes of the 581 low-rated and the 155 high-rated reviews) with the paper's two quotations. No number changed. `finding` was rewritten around the denominators, and its content is otherwise the same.
- **`stoilova-2023`.** Applied exactly: one sentence added to `limits`, word for word as in the PDF I opened in round 1. The rest is unchanged.
- **`pieh-2025`.** Applied exactly: only the first supports line changed ("were asked either to keep … or to carry on as usual").
- **`allcott-2022`.** The card is unchanged. Both footnotes now copy it.

## Changed sentences read as new

- **`p2-m2-l1`, search words** (line 49): "child account", "purchase approval", "age rating", "bedtime", "location sharing" or "autoplay". These are offered as words to search, not as names of settings, after "we name no menu". No sentence says that a setting exists or where it is. The only dated claim is still the YouTube autoplay default, which matches its card. The figure's "An adult says yes before anything is bought" states an aim, and the plan lines cover a device without the setting. Keep.
- **`p2-m2-l1`** (line 73): "Two rules of this course are our view: no setting is hidden from the child, and no set-up reads a teenager's private messages." This is labelled as our view. Keep. Check 2's explanation (line 112), "None of the six reads your child's messages", describes the course's own six. Keep.
- **`p2-m2-l2`** (line 53): "search your phone's help page for "lock to one app". We read no such page, so we cannot say which phones do it." Honest, and it claims nothing. Keep.
- **`p2-m3-l1`, the worked case for a teenager** (line 81): "With a son of 16, the paper reads: "Two matches, and the second starts by 19.15. Then dinner, for all of us." He ends the match and puts the phone down himself." This is a scene in a `view` lesson. It cites no source and gives no hour by age: 19.15 is that family's time. The lesson already says "We found no study of older children" (line 30), so the case is not presented as tested. Keep.
- **`p2-m4-l1`** (lines 32 and 52): "a university news article that quotes one of its first authors" and "One of its first authors said". These match the changed `hartstein-2024` citation and the card's notes ("co-first author Lauren Hartstein"). Keep.
- **`p2-m4-l2`.** The new safety rule and the test of a call contain no claim from a source. "We found no trial that moved children's devices out of the bedroom" is unchanged. Keep.

## p2-m2-l3

Minor:
- (line 20) "The trials we found of limits that people set for themselves were in adults." The lesson cites one trial, `allcott-2022`. **Do:** "The one trial we found of limits that people set for themselves was in adults. The limits reduced use, but by less than the limits promised."

## Cards to correct

- **`hartstein-2024`** (minor, outside this round's corrections). The citation and `finding` now say "a university summary quoting one of its first authors", but `limits` still says "the lead author's university summary". **Correction:** in `limits`, write "the abstract and a university summary quoting one of its first authors".
