# h3: revision, round 4 (after `_score-r2-b.md`, with `_research-treatment-2026.md`)

I read the research note and all eight new cards before writing. No `## Get help` section, no help block that opens a lesson, no fear line, safety step or fixed sentence was touched. No card was changed; old cards that are now unused (`cowlishaw-2012`, `stevens-2019`, `king-2017` in h3-m1-l1; `bottel-2023`, `horita-2024` in h3-m1-l2) stay in the repository. `sync_definitions.py h3` run. `node scripts/check.mjs --course h3`: 0 errors, 0 warnings, 4 notes. Reading words at most 1,200 (h3-m4-l3 1,200, h3-m3-l2 1,190); every `## Lesson` is 450 to 600 words. `minutes` unchanged.

## 1. h3-m1-l1, what therapy can promise

- Gambling: now rests on `eriksen-2023` (29 randomised trials, read in full: less severe problems by the end of treatment, certainty low to very low, no reliable data on long-term effects) and `pfund-2023` (29 trials, read as its summary: no clear effect at follow-up, benefit probably overestimated). `cowlishaw-2012` is no longer needed and is gone from the lesson. The lesson does not say that the Cochrane review has not been updated, because no card says so.
- Figure: a timeline from the 2023 reviews, `source: eriksen-2023` (during therapy; end of therapy, less severe problems; months after, smaller effects, mostly not clear; later, not known). Caption: "Two reviews of 2023, each of 29 randomised trials. The reviewers rated the evidence low to very low."
- Motivational interviewing: the WHO sentence ("the most effective at present") is replaced. "The 2025 guideline for England offers group therapy of this kind first. It uses motivational interviewing, another talking method, to build commitment in someone who is unsure.[^nice-2025-gambling] On its own, that method showed no effect on how severe the problem was, in three trials.[^eriksen-2023]" (The WHO sentence on low uptake was cut for length; `who-2024-gambling` stays for the "six other people" sentence.)
- Gaming: "controlled trials now exist, and they are fewer and weaker". `harpas-2025` (21 controlled trials, read as its summary: fewer symptoms and less time spent gaming, still present 90 days later); `kim-2022-treatment` (17 controlled studies, teenagers and adults, read in full: most from Korea and China, self-report questionnaires only, none past six months, results "preliminary"); `chen-2023` (read in full: only seven randomised trials up to 2021, all at medium to high risk of bias); "We found no rating of how certain this evidence is." The old "gains no longer clear" and "could not tell whether people played less" are gone.
- Our view: "In trials it eased both problems by the end of treatment. We found no review that shows a benefit past six months, and a person may say no."
- Agreement across the lesson: summary ("eased problems by the end of treatment, on uncertain evidence and with no lasting benefit shown"), guess ("Therapy helped by the end of treatment in trials"), check question 2 ("The trials do not show that it lasts"; explanation cites `pfund-2023`) and takeaway ("In trials, therapy eased gambling and gaming problems by the end of treatment and promises nothing beyond that").
- Cut for length: "For camps and residential programmes, we found no controlled study." (not searched again), "She cannot make his appointment.", the WHO uptake sentence. No medication advice.

## 2. Other lessons that repeat the claims

- h3-m1-l2 (line 67, scorer change 6): the second telling cut to one sentence and a link: "For gambling, a 2020 review found that CRAFT got no more people into treatment than the comparison groups did,[^archer-2020] and [the second course](h2-m4-l1) gives what we found for gaming." `bottel-2023` and `horita-2024` no longer cited here. The second worked offer the scorer suggests was not added (it would restructure the lesson).
- h3-m4-l2 (guess: "has not been shown to work for gaming") agrees with h2-m4-l1 and is unchanged. No other lesson makes a claim about therapy.

## 3. h3-m4-l1

- Line 50 fixed: "In both trials a draw decided who cut."
- Line 30 fixed, from the card: "Most of them wanted to use their phone less, they were paid, and all used iPhones."

## 4. From the ten changes

- 3 (triplets, punchlines): h3-m1-l3 guess explanation is now "The call is about you and your sleep. It needs nobody's agreement, and you do not have to wait until things get worse."; h3-m4-l1 line 50 ends "The rest is our view: one night does not show that three weeks were not real." (the closing "Have your words ready..." cut). The triplet in h3-m1-l1 line 132 is in `## Get help` and was not touched.
- 5 (initials): h3-m3-l3 columns "Sentence and stop", "Answered later", "Said more" in the table, the worked example, `## Try it`, question 1, summary and goal; h3-m4-l2 marks "Said" and "Written" in the table, text, `## Try it` and question 3. "Is he lost?" became "Grandma says Dad does not see us any more. Is that true?"
- 7 (repeated case): h3-m3-l2 check question 2 is now a colleague who asks for details ("What exactly does he play, and for how long?"), answered with the form for adults.
- 8 (unmarked views, McGovern): "In our view, it is easier to hear..." (h3-m4-l2 line 54); "In our view, a sheet that counts another adult's acts becomes a file against them." (h3-m2-l3 question 2); h3-m1-l3 adds the card's finding: "Behavioural programmes given one to one to the relative often improved the relative's psychological outcomes, in five of seven trials."

## Skipped

- Changes 4 (open loops for every hand-over), 9 (figures of h3-m4-l3 and h3-m3-l1 as printable cards) and 10 (sources from Arabic- or Persian-speaking countries, a debt-advice fallback, a crisis line in h3-m4-l3's `## Get help`): they restructure lessons, need new sources, or touch `## Get help`.
- "Like a guest in his own home" (h3-m3-l2) and the triplet in h3-m1-l1's `## Get help`: not in the lead's list, or in a section not to be touched.

`_cast.md`: the count rule now names the three columns in words.

## After the sources confirmation (`_sources-r2.md`, "Confirmation after the fourth pass")

- [sources] h3-m1-l1: "The 2025 guideline for England, in its summary in the BMJ, offers group therapy of this kind first."
- [sources] h3-m1-l1: "In the 2023 review, three trials of that method on its own showed no clear effect on how severe the problem was."
- [sources] h3-m1-l1 caption: "The review we read in full rated the evidence low to very low."
- [sources] h3-m1-l1: "A 2025 analysis, read as its summary, pooled 21 controlled trials of several kinds of treatment, medicines among them. It found fewer symptoms..." (two sentences, for the sentence-length check). No advice on medicines.
- [sources] h3-m1-l1: "...all at medium to high risk of bias in how people were assigned to groups."
- [sources] h3-m1-l1 summary: "with no benefit shown past six months"; takeaway: "Therapy eased gambling and gaming problems in trials, with no benefit shown past six months, so list every door within your reach, for them and for you." (one sentence, under 30 words).
- Length of h3-m1-l1 kept at 600 by cutting "In trials it eased both problems by the end of treatment." (the takeaway and summary carry it), "with teenagers and adults", and two shorter phrasings. Guess, check questions 1 to 3 and explanations re-read: they agree with the text.
- [sources] h3-m4-l1: "In both trials a draw formed the groups. In the first, it decided who blocked at once and who waited two weeks. In the second, it decided who kept the limit." The two sentences that repeated the trials' designs were cut for length (581 words).
- [sources] Minor h3-m1-l3: "...reported better psychological wellbeing on at least one measure, in five of seven trials."
- Cards, as the check words them: `eriksen-2023` `supports` adds the motivational-interviewing line; `nice-2025-gambling` citation adds "Read as the accepted proof (University College London repository)." (footnote synced); `harpas-2025` first `supports` line names "treatments of several kinds, medicines among them"; `chen-2023` second `supports` line adds "in how people were assigned to groups"; `mcgovern-2021` `supports` adds the five-of-seven line.
- Not taken: the minor caption of h3-m4-l1 ("who agreed to block").
- Check: 0 errors, 0 warnings; every lesson at most 1,200 reading words; every `## Lesson` 450 to 600.

## After the third score (`_score-r3-b.md`, the ten changes)

1. h3-m1-l1 (summary, line 4; takeaway, line 126), now in the body's words. Summary: "In trials, therapy for gambling eased problems by the end of treatment, with no clear effect at follow-up. For gaming, treatment brought fewer symptoms, still present 90 days later; nothing is known past six months." Takeaway (one sentence, 28 words): "In trials, gambling therapy eased problems by the end of treatment but not clearly at follow-up, and gaming treatment helped until 90 days, so list every door within reach."
2. h3-m3-l1, safety text. Changed lines, for the safety check:
   - Figure (`timeline`): new item after "Stay": "Tonight: Help keep them safe" (NIMH's third step, in its order); `alt` "A line of six moments. Tonight, ask, stay, help keep them safe and get help. ..."; caption "Ask, stay, keep them safe, get help and stay in touch follow WHO and the US National Institute of Mental Health. Nothing about money tonight, asking again and the calm day are our view."
   - Lesson, NIMH sentence: "The US National Institute of Mental Health gives five steps to anyone who worries about someone. They are: ask, be there and listen without judging, help keep the person safe, help them connect with support, and stay in touch afterwards." (the card's `supports` line). No detail on means is given, because the card gives none.
   - "If the threat is against you": "You may wait to set it until you have a plan for your safety." became "Wait to set it until a helpline has helped you make a plan for your safety."
   - Plan line **Then:** "I ask my question, I stay with them, I help keep them safe, and we call the helpline on my paper."
   - Not touched: `## Get help` (the opening help block), the fear line, the fixed sentences, steps 1 to 4 of `## Try it`.
3. h3-m4-l1: takeaway "An old pattern may return, and you can answer it with one short sentence: ..."; caption "Group averages of the first group of one trial of 2025 with 467 adults. Only about one in four kept the block for ten of the fourteen days." (card: 119 of 467, 25.5%, at least 10 of 14 days).

Others of the ten taken (fact or framing, no added length):
- 10: h3-m4-l2 "A complaint can come in small words such as "for once" or "finally", or in a question."; h3-m2-l1 guess option "to avoid a fight"; h3-m4-l3 guess explanation "and the contact goes on in a smaller form" (the "not the same as" contrast dropped); h3-m4-l1 line 50 ends "The rest of this lesson is our view." (closing punchline cut).
- 7 (in part): h3-m4-l3 line 51 "Rosa may step back. She does it for her own strength, not to change Rami: we know of no study that shows stepping back changes the other person."
- 6 (in part): h3-m4-l2 no longer sends the reader to h3-m1-l2 for where CRAFT's results stop: "That course shows where the results stop", after the link to h2-m4-l1.

Skipped:
- 10, h3-m1-l1 "Each door has a column for them and a column for you": tried, but it took the lesson over 600 words; reverted.
- 4 (a tracking line in three skill lessons), 5 (a fallback without an own account or a debt service), 8 (printable cards and sheets), 9 (open questions in place of hand-overs), the rest of 6 (h3-m1-l3 evidence to one sentence) and of 7 (Lina as the review character): they add length, need new material or restructure lessons.

Check: 0 errors, 0 warnings; `sync_definitions.py h3` no change; reading words at most 1,191; every `## Lesson` 452 to 600.
