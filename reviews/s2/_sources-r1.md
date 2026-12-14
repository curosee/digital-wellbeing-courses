# s2: sources check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s2-m1-l1 | fail | 760cd46afb534604 | "205 young adults switched every notification off": only 114 did, and 91 changed nothing |
| s2-m1-l2 | pass | 1995b366ff97b7c2 | None that must be fixed. Olson and UN Women checked against the sources |
| s2-m1-l3 | pass | 528986deb483501b | None. `view` is right |
| s2-m2-l1 | fail | eb5542fa538eb4eb | `evidence: trial`, but the step most readers will take (the lowest one) was never tested alone, the tested limit was stricter than a phone's own, and the scale and "one step up" rule are ours: `view` |
| s2-m2-l2 | fail | d91b27a7b2194be0 | "We could not confirm from help pages which of these apps have one": the cited YouTube card describes such a setting for its short videos (Autoscroll) |
| s2-m2-l3 | pass | f008e7a91f6dc188 | None that must be fixed. The paper does not say the 84 were "in the Netherlands" |
| s2-m3-l1 | fail | 947cf3a029e604b0 | The summary says light and night mode have "no support" for adults; the panel reached no agreement, which the lesson itself says is not "no effect" |
| s2-m3-l2 | pass | dc868f39e6751c2d | None. `view`, and both help-page claims are on the pages |
| s2-m3-l3 | pass | 47a8c933edb93ef3 | None that must be fixed. `view` is right |
| s2-m4-l1 | pass | 6cb0f56887a5f2ff | None. Kühner, Geldof and Eurofound checked against the sources |
| s2-m4-l2 | pass | e7dd221e2a1074bb | None |
| s2-m4-l3 | fail | e21ad5d91740cecd | The same "205 switched off" error; a sentence on what a phone's report counts has no source; the Austrian trial is made to show "what happens when nothing stays in place" |

## Special point: fitz-2019 against the note in dekker-2025

I opened both papers (Fitz et al. 2019 as the authors' PDF; Dekker 2025 as Chapter 2 of the 2026 UvA thesis, the card's repository link). **Both lessons are right. The card `dekker-2025` has to be corrected.**

- Fitz 2019, Table 2, unlocks measured by the phone: control 57.3 a day, three batches 37.2 (d = -0.60, p < .01), hourly 50.0 (d = -0.15), no notifications 46.04 (d = -0.30, not significant). The text says: "participants whose notifications were batched 3x/day unlocked their phones fewer times (d = −0.60)". One limit the card omits: the omnibus test across the four groups was only marginal ("objectively-measured frequency of phone unlocks (F3,233 = 2.52, p = .059)"), and the pairwise tests "are not adjusted for multiple comparisons".
- Dekker's chapter refers only to the **no-notifications group** of Fitz: "daily phone checking frequency was not significantly different in the group who turned off notifications compared to the group who received notifications as usual (Fitz et al., 2019)", and later "we replicate the null finding by Fitz et al. (2019)". This matches Fitz Table 2. The note on the `dekker-2025` card ("Fitz et al. 2019 also found no difference in daily checking") drops "in the group who turned off notifications" and so seems to contradict `fitz-2019`.
- So s2 is right when it says the three-batch group unlocked less (s2-m1-l1 line 30, s2-m4-l3 lines 20 and 36), and when it says switching everything off did not change pickups (Dekker). The writer may add "in a comparison that the authors did not correct for many tests" to the unlock sentence. That is minor, and it is not required.

## Special point: settings without a help-page card

Most setting sentences are generic or conditional ("if your phone has one", "search the settings for", "names differ"). The cited help-page claims (Scheduled Summary path, Android Silent, Android Bedtime mode with people and alarms, Netflix and YouTube autoplay) are on the pages as of today. Two sentences still say where a setting is, or what it does, without a card: s2-m2-l1 line 62 and s2-m4-l3 line 34 (findings below). "Some phones call them unlocks" (s2-m1-l1 line 80, s2-m4-l3 line 81) is a minor point.

## s2-m1-l1

- (line 32) "In a 2025 trial, 205 young adults switched every notification off for a week. They picked up their phones as often as before, and they worried more about missing something." Of the 205, 114 switched notifications off and 91 changed nothing (thesis ch. 2: "nintervention = 114, ncontrol = 91"). The result compares the groups, so it is not a before-and-after result. **Do:** "In a 2025 trial with 205 young adults, 114 switched every notification off for a week, and the others changed nothing. Those without notifications picked up their phones no less often than the others, and they worried more about missing something.[^dekker-2025]"
- Minor: the Dekker result counts only people who cut their notifications by at least 75% (114 of 158 kept). "who kept to it" after "114" would say so.
- Minor: (line 80) "Some phones call them unlocks." No card says this. It is part of the fixed measure, so change it in s2-m4-l3 line 81 too, or leave both as they are.

## s2-m1-l2

Minor: (line 51) "Telling others to expect slower replies was one of the ten." The strategy in Olson's table reads "Let your family, friends, or colleagues know that you will be replying less often unless they call you directly". This is the lesson's own fast route. "Telling others to expect slower replies unless they call was one of the ten" is closer to the source and helps the lesson.

## s2-m2-l1

- (front matter, line 8) `evidence: trial`. The action is "set one step of friction", starting with "the lowest step on the scale that you have not tried" (line 61). For most readers that step is off the first screen or logged out, which no trial tested alone (olson-2022, a set of ten). The limit in allcott-2022 was a study tool that "in most cases could not be immediately overridden, unlike the flexible limits in existing tools". The reader is told to use a phone's own limit, and the lesson's scene shows that kind failing. gruning-2023 is an uncontrolled field study plus an online experiment with video clips. The scale, its order and the three-passes rule are ours (line 32 says so). This is the same reason that failed p1-m1-l1. **Do:** set `evidence: view`. "What was tested" can stay as it is.
- (line 52) "If always kept, their limits would have saved 53 minutes, but people gave themselves extra time." The lesson leaves out a limit that matters to a reader who sets a limit alone. Allcott's surveys walked people through setting limits, and the authors "hypothesize that simply offering time limit functionality without walking through that process would have had smaller effects." **Do:** add after the sentence on built-in limits: "The study's surveys also helped people choose their limits, and the authors expect a limit set alone to do less.[^allcott-2022]"
- (line 62) "Or set a limit: look where your screen time report is." This says where a setting is, and no card supports it. **Do:** "Or set a daily limit, if your phone or the app offers one."

## s2-m2-l2

- (line 45) "Look for a switch in your short-video app too. We could not confirm from help pages which of these apps have one." The card `youtube-2026-autoplay-help`, which the lesson already cites, describes a setting for that service's short videos. The page (checked again today) says: "Autoscroll automatically advances to the next Short after the Short is finished", off by default on phones and tablets. **Do:** "Look for a switch in your short-video app too. One help page we read describes one, called Autoscroll there, which moves on to the next short video by itself.[^youtube-2026-autoplay-help] We could not check the other apps."
- Minor: (line 39) the 21 minutes are right. Schaffner's group sizes were 38 and 38, if the writer wants them.

## s2-m2-l3

- Minor: (line 28) "84 young adults in the Netherlands". The paper gives no country. It says only that people were recruited "through the online lab facilities of the university [of Amsterdam] and through the personal network of the first author". **Do:** "84 young adults, recruited through a university in the Netherlands,".
- Minor: (line 20) "In the studies below, friction cut use within the first week." That is true of the grey screen. In zimmermann-2023 self-set limits cut use "smaller and more gradual", and Leo uses a limit. **Do:** "In the studies below, a grey screen cut use within the first week, and self-set limits cut it more slowly."

## s2-m3-l1

- (line 4, summary) "For adults, neither part has support." The panel reached no agreement on light, and the lesson says that this "does not mean 'no effect'" (line 20). The handover's own rule is "write 'unsettled', never 'no effect'". "No support" says more than the card. **Do:** "For adults, sleep experts could not agree about the light, and one trial found no gain from night mode."
- (line 93) "In the one trial we could read, a week with night mode gave the same measured sleep as a week without it." The trial compared three groups of different people; nobody had one week with night mode and another without it (duraccio-2021 abstract: "randomly assigned to one of three conditions"). **Do:** "In the one trial we could read, people who used night mode for a week slept no differently, as measured, from people who did not."
- Minor: (line 32) "a summary from the lead author's university" and "The lead author says". The university page calls Hartstein "the paper's co-first author". **Do:** "one of its first authors" (twice).
- Minor: (line 34) "neither did an hour without the phone." This is true for the whole sample. The abstract's conclusion adds a subgroup, analysed afterwards, in which no phone was best. It may stay out, but "in the group as a whole" would make the sentence exact.
- Minor: (line 36) the US survey (zhong-2025) asked about any screen in the hour before bed, not the phone in bed. The sentence says "a screen", which is right. Only the bold heading over it says more.

## s2-m3-l2

Checked: Exelmans (abstract), Hughes (49 of 95; sleep not measured; 74.5% "would consider"), the Android modes page (Bedtime schedule, "Block or allow calls, messages, or conversations", "Block or allow alarms"), and the Apple page ("When you use Focus, it delays the delivery of notifications"). No problem.

## s2-m3-l3

Minor: (line 35) "an hour without the phone made no measurable difference to the sleep of young adults." This is true for the whole sample (see s2-m3-l1). Add "in the group as a whole". The facts about He 2020 (38, 30 minutes, four weeks, about 12 and 18 minutes, diaries, the lock and the nightly calls) are all in the paper.

## s2-m4-l1

Minor: (line 63) "The same employees reported somewhat better performance". A meta-analysis pools samples, and not every sample measured both. **Do:** "After-hours work was also linked with somewhat better performance".

## s2-m4-l3

- (line 36) "In the trial where 205 young adults switched every notification off, pickups did not change." Same error as s2-m1-l1. **Do:** "In a trial where 114 young adults switched every notification off for a week, they picked up their phones no less often than those who changed nothing.[^dekker-2025]"
- (line 34) "If your phone delivers a summary at set times, the count should have fallen." No card says what a phone's report counts when notifications go into a summary. The next sentence admits this ("We could not confirm what each phone counts"), and the handover says the same. **Do:** "Whether the count falls depends on what your report counts, and we could not confirm that for any phone. Write beside the number which version you use." Then cut "If you use the alarm version, with apps set to Silent, your report may still count silent notifications. We could not confirm what each phone counts."
- (line 53) "One trial shows what happens when nothing stays in place. In 2025 in Austria, 111 students either limited their phone time to two hours a day for three weeks or went on as usual." In pieh-2025 the students were asked to keep to two hours. A limiting tool was "recommended, but not obligatory", only 24 of 58 stayed under two hours in all three weeks, and after the three weeks "no further requirements were imposed". The trial did not record whether any setting stayed on, so it cannot show "what happens when nothing stays in place". **Do:** "One trial shows what happened when a limit set for a fixed time came to an end. In 2025 in Austria, 111 students were asked either to keep their phone time to two hours a day for three weeks, or to go on as usual." Keep the rest of the paragraph.

## Cards to correct

- **dekker-2025**, `notes`: replace "The paper states that Fitz et al. 2019 also found no difference in daily checking (see card fitz-2019)" with "The paper states that in Fitz et al. 2019 the group who turned notifications off did not differ from control in daily checking ('we replicate the null finding by Fitz et al. (2019)'); in Fitz, the three-batch group did unlock less (see fitz-2019)."
- **fitz-2019**, `finding` or `limits`: add "For unlocks the omnibus test across the four groups was marginal (F(3,233) = 2.52, p = .059); the three-batch difference from control is an unadjusted pairwise test. The no-notifications group's unlocks (46.0 against 57.3; d = -0.30) did not differ significantly from control." Also add to `notes`: the omnibus test for stress was F = 3.62, p = .014 (scale).
- **hartstein-2024**: the university summary calls Lauren Hartstein "the paper's co-first author", not the lead author. Change "the lead author's university summary" in `citation` (and in the lessons' footnote) to "a university summary quoting one of its first authors", and "lead author" in `finding` and `supports` to the same.
- **dekker-2024**, `population`: add "Country of residence not stated; recruited through the University of Amsterdam's online lab and the first author's network."
- **youtube-2026-autoplay-help**, `finding`: add "on computers and smart TVs Autoscroll is on by default for most users over 18".
- **olson-2022**, `finding`: the strategy is worded "Let your family, friends, or colleagues know that you will be replying less often unless they call you directly". In study 2, 65% followed it at two weeks and 21% at six weeks (Table 5).

## Sources opened

Fitz 2019 (authors' PDF, full text), Dekker 2025 (UvA thesis chapter 2, full text), Olson 2022 (Europe PMC full text), UN Women page, Allcott 2022 (authors' manuscript), Grüning 2023 (Europe PMC full text), Netflix and YouTube help pages, Schaffner (arXiv abstract), Dekker 2024 (UvA PDF), Hartstein (Europe PMC abstract and the CU Boulder summary), Duraccio and Zhong (Europe PMC abstracts), Hjetland (Europe PMC full text), He 2020 (Europe PMC full text), Kühner 2023 (LMU repository PDF), Geldof 2026 (Frontiers full text, first part), Eurofound 2021 (publication page and search snippet: "As of August 2021, just six countries"), Apple Scheduled Summary page, Android notifications card (not re-opened), Android Modes page. The Pieh 2025 card was checked against its extracts only. Its extracts support the corrections above.
