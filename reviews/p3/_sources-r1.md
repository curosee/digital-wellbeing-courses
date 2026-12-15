# p3: sources check, round 1

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p3-m1-l1 | pass | 8787ea36173513f7 | Minor: the MI review's "small benefits" lacks "in a few comparisons" |
| p3-m1-l2 | pass | 92350522a6eea2aa | No cited claim; "We found no study" is worded correctly |
| p3-m1-l3 | pass | 7f337171b11f46b4 | No cited claim |
| p3-m2-l1 | fail | 112bc4d052ffcb14 | The bar figure drops the second most common reason (anonymity, 24%) |
| p3-m2-l2 | fail | b3555c23a6b493e9 | "New accounts write ... report and block" has no card and is not marked as ours; "give these steps" and "screenshots of the account name" say more than the cards |
| p3-m2-l3 | fail | c08520d0af87d0f9 | Label `guideline` for an action that is ours ("show one chat"); the APA footnote points to a news release that lacks the advice quoted |
| p3-m2-l4 | pass | 3764fb0433da3856 | Thorn 68% / 41% checked against the PDF |
| p3-m3-l1 | pass | 1fe48906fe036d88 | Elias (news release) and Carter (abstract) are worded within what was read |
| p3-m3-l2 | fail | ed4022f3c874df3e | Hiniker footnote says "Read as the abstract", but the warning and routine findings are only in the news release |
| p3-m3-l3 | pass | 19ed09a92caabd27 | No cited claim |
| p3-m4-l1 | fail | 11f85bde6fc29a68 | The Bradshaw sentence does not say it was read as the accepted manuscript |
| p3-m4-l2 | pass | f20a9db9baccb08c | No cited claim |
| p3-m4-l3 | pass | 9e153cc82fed7c7c | Danish trial reported within its limits; `view` fits |

Sources opened for this check (December 2026): CEOP/NCA FMSE page, NCMEC sextortion page, Cybertip.ca sextortion page, the e-Enfance PDF, the INCIBE sexting page, the Take It Down home page and FAQ, the IWF Report Remove page, the AEPD priority channel page, the UNICEF sextortion and cyberbullying pages, the Thorn 2021 PDF, the EU Kids Online 2020 PDF, the Pew 2025 report, the Common Sense report page and its full PDF (via about.commonsensemedia.org), the Common Sense risk-assessment PDF, the UNICEF Guidance on AI and Children 3.0 PDF, the arXiv record for Sharma et al., the APA chatbot advisory (the EurekAlert release and the infocop.es PDF copy), the Huang 2024 full text, the MINT page, the NHS ADHD and autism pages, the UW news release for Hiniker 2016, the APA 2023 advisory PDF, and abstracts (via OpenAlex) for Elias 2019, Carter 2016, Thorell 2024, Hiniker 2016, Ophir 2023, Geurts 2025, Pedersen 2022, Schmidt-Persson 2024, Frost 2018 and Bradshaw 2025. ACM refused automated reading for Hiniker; its abstract was read at OpenAlex.

Points the brief asked me to judge specially:
- Law (module 2): the only sentence is p3-m2-l2 line 72, "Laws about such pictures differ by country." It names no country's law, and no lesson says a child "cannot get into legal trouble". Pass.
- No lesson prints a phone number. No "21 days". The "we found no study" sentences (m1-l1, m1-l2, m1-l3, m2-l4, m3-l1, m3-l2, m3-l3, m4-l1, m4-l2) all say "we found", never "no study exists".
- "The steps are the same when the picture is faked or AI-made": the only such sentence (m2-l2 line 57) is said as ours, and it covers the rule on copies only. Pass. (The UK and French pages do name AI-made images as a means of blackmail; see Cards to correct.)
- `p3-m2-l1` is `view`, and fear of losing the device is shown as a minority reason. Correct (19% and 15% in the Thorn survey), but see the figure finding.
- `p3-m3-l2` recalls the one study of warnings and routines as small and for under-6s, and is `view`. Correct, but see the footnote finding.
- `p3-m4-l3` is `view`. Correct: the action is counting again, and the trial's rule differs from the one taught.
- AI surveys: both are said to be US surveys (m2-l3 lines 30 and 32). Pass.
- Abstract-only cards: sharma-2023, elias-2019, carter-2016, thorell-2024 and hiniker-2016. Each sentence stays within what was read, except the Hiniker footnote (m3-l2).
- The handover's open point on help first for `p3-m2-l2` is the safety checker's to judge. I note it here in one line because the handover itself flags it.

## p3-m1-l1

Minor:
- (line 74) "A 2018 review of 104 reviews found small benefits, mostly measured within six months, for drinking, substance use and physical activity." The source found these benefits in only 11 of 155 comparisons, and found none in 16 others of moderate quality. The next sentence softens this, but the reader still meets "found small benefits" first. **Do:** "A 2018 review of 104 reviews found small benefits in a few comparisons, mostly measured within six months, for drinking, substance use and physical activity."

## p3-m1-l2

No cited claim. Line 81 ("We found no study that tested a parent's apology after a row about a screen.") is in the allowed form.

## p3-m1-l3

No cited claim. Line 53 is in the allowed form.

## p3-m2-l1

- (lines 43-59, figure) "Reasons given by young people who told no one" shows 62, 23, 19 and 15. In Fig 10 of the Thorn report, the second most common reason is "You worried your report would not be anonymous", at 24%. The figure leaves it out but keeps "embarrassed" (23%), so the ranking the reader sees is wrong. The label "Worried about losing a platform" also says more than the item, which was "worried about not being allowed to use a platform". **Do:** add the bar `- label: Worried the report would not be anonymous` / `value: 24` after the first bar. Rename the last bar to `Worried about not being allowed to use a platform`. Update `alt` to match. Add to the caption: "Ten reasons were offered; five are shown."

Minor:
- (line 4, summary) "Many children keep trouble online to themselves". The cards give about one in five (Europe) and one in four (US). **Do:** "About one child in five keeps trouble online to themselves, and a few of them fear trouble at home or losing access."
- (line 74) "**Save** the messages as screenshots, with names and dates." UNICEF says "collect evidence – text messages and screen shots of social media posts". It says nothing about names and dates. **Do:** "**Save** the messages and posts as screenshots."
- (line 79) "Do not write back in the chat, and do not contact the other children yourself." No card (UNICEF's answers do not say "do not reply", as the card notes). **Do:** add "That is our advice." after it, or cite a card that says it.

## p3-m2-l2

- (line 64) "**New accounts write.** Answer none. Add each name to your paper, then report and block." No footnote, and it is not marked as ours. None of the eight pages says anything about new accounts or about reporting again. Cybertip.ca names "creating several accounts" only as a tactic of blackmailers, with no advice. **Do:** "**New accounts write.** Answer none. Add each name to your paper, and report and block each account as in step five. The pages we read do not cover new accounts, so this step is ours."
- (line 53) "Police and child-protection bodies in the UK, the US, Canada and France give these steps." Several of the six steps are not in the cards. The first sentence is not on NCMEC's or Cybertip.ca's page. The rule on copies is ours (line 57 says so). "The same day", and line 59's "tonight ... otherwise first thing in the morning", are in none of them. NCMEC does not name the police. **Do:** "Police and child-protection bodies in the UK, the US, Canada and France give most of these steps.[^…four cards] Their order differs a little. "The first hour", "the same day" and the rule on copies are ours. None gives figures on what happens after paying."
- (line 57) "Bodies in Canada and France advise screenshots of the messages and of the account name." Cybertip.ca: "Screenshot all of the messages". e-Enfance: "faire des captures d'écran de la conversation et enregistrer toutes les informations concernant l'auteur". Neither advises a screenshot of the account name. **Do:** "Bodies in Canada and France advise screenshots of the messages, and the French one adds: write down everything you know about the account."

Minor:
- (line 55) "So nobody answers, and nobody tries to find the person." The second half has no card. **Do:** "So nobody answers the person."
- (line 70) Take It Down: the FAQ also says that the user is not told whether a copy was found. **Do (optional):** add "You are not told whether a copy was found."
- Label `guideline` holds: the core steps (pay nothing, stop contact, keep the proof, report, go to the police) are official advice from the UK police body and three national child-protection bodies, and the lesson's own parts are said to be ours.

## p3-m2-l3

- (line 8) `evidence: guideline`. The action in the goal is "Ask your child to show you one chat ... and say three facts". Line 50 says the opening move is our view. Fact 2 rests on an arXiv preprint read as its abstract. Fact 1 is guidance written for governments and companies. The APA advises parents only to "have open discussions" and to watch for changes. `docs/standard.md`: "Questions, cut-offs and rules of thumb of our own make the lesson a `view`, even when a guideline is quoted beside them." **Do:** `evidence: view`.
- (lines 44, 48, 118) "The American Psychological Association (November 2025) calls ..." / "The same advisory tells parents to talk openly ...". The footnote names the advisory, but its URL is the EurekAlert news release ("Artificial intelligence, wellness apps alone cannot solve mental health crisis", 13 November 2025). That release contains the "limited and unpredictable" sentence, but not the advice to parents. The parent advice (line 48) is in the advisory PDF, which the card says was read in a copy on infocop.es. I confirmed it there ("have open discussions with their families", "mentions of an AI friend, or social withdrawal", "qualified mental health professional, family doctor, or pediatrician"). **Do:** correct the card (below) and copy its new citation into the footnote. The sentences can stay as worded.

Minor:
- (line 36) "Few studies have followed under-18s over time." This claims that studies are scarce, and no review supports it. **Do:** "We found few studies that followed under-18s over time." The same goes for line 20 ("are still rare for under-18s" → "we found few for under-18s").
- (line 38) "had its own staff test three companion apps while posing as teenagers". The report says its test accounts were set up "for which we modeled multiple ages, from teens to adults". **Do:** "had its own staff test three companion apps, with test accounts of several ages, teenagers among them."
- (line 32) "Two in three found these talks less satisfying". In the report, the 67% is of all 1,060 respondents, not of users. "These talks" reads as users only. **Do:** "Two in three of all the teenagers asked found talks with a companion less satisfying than talks with real friends."
- Checked and correct: Pew (1,458, 64%, about three in ten daily); Common Sense (1,060; entertainment 30% of users first; 12% for emotional or mental health support; the caveat about conflating chatbots); Huang (3,843, China, 2022, direction from distress to use); UNICEF 3.0 ("explicitly disclose that they are not humans", "Guardrails are needed to limit access by younger users", and the "To ban or not to ban?" box, which takes no side); Sharma (five assistants; arXiv lists no journal, so "preprint" holds).

## p3-m2-l4

No problem. Line 59 matches the Thorn report: 68% said in theory they would tell a caregiver or peer, and 41% of those with an experience "have sought help from the people in their lives".

## p3-m3-l1

No problem. Elias: the abstract gives 356 grandparents and ages 2 to 7. The direction of the findings is from the news release, and the sentence says so. Carter: 20 studies, 125,198 children aged 6 to 19, the "access to (but did not use)" result, and a cross-sectional design. All are in the abstract.

## p3-m3-l2

- (lines 58, 127) The sentence says "which we read as a news release", but the footnote says "Read as the abstract." The Hiniker abstract (read at OpenAlex; ACM refused) does not report the two-minute warning or routines. It reports only that technology-mediated transitions went better and that families stop at "a natural stopping point". Both findings the lesson uses come from the UW news release of 5 May 2016 alone. The footnote names a document that does not hold the claim. **Do:** correct the card's citation (below) and copy it into the footnote here. The sentence itself can stay.

Minor:
- (line 32) "A 2024 review of 28 studies followed children over time." The studies followed children, not the review. **Do:** "A 2024 review looked at 28 studies that followed children over time."
- Checked and correct: Thorell (28 studies, reciprocal links, selection effects); Ophir (46 studies, "not sufficiently supported", "may prioritize screen activities to avoid social challenges"); NHS ADHD ("clear and simple instructions one at a time in a calm voice", "a to-do list and putting it somewhere easy to see", reviewed 19 March 2025); NHS autism ("let them know about changes as soon as you can", "introducing change slowly", reviewed 6 May 2026). Neither NHS page mentions screens, and the lesson says so.

## p3-m3-l3

No cited claim. Line 71 is in the allowed form.

## p3-m4-l1

- (line 77) "That comes from 238 studies of parenting in general, which you met in the second course." The card's citation says "Read as the authors' accepted manuscript", and `docs/standard.md` requires the sentence to say so too (p2-m1-l1 does: "which we read as the authors' manuscript"). **Do:** "That comes from a 2025 analysis of 238 studies of parenting in general, read as the authors' accepted manuscript, which you met in [the second course](...)."

Checked and correct: Geurts (315, a mean age of 13.4 and a range of 9 to 19, four waves six months apart, cut points 12.31 and 15.70, observational); APA 2023 ("In early adolescence (i.e., typically 10-14 years), adult monitoring ... autonomy may increase gradually as kids age and if they gain digital literacy skills").

## p3-m4-l2

No cited claim. Line 65 is in the allowed form.

## p3-m4-l3

No problem. Pedersen: 89 families, ≤3 hours a week, smartphones and tablets handed in, +44.8 minutes a day of non-sedentary leisure time against +1.0, no difference in sleep, two weeks with no follow-up. Schmidt-Persson: emotional and peer problems −1.03, parents knew their group. The exclusion of developmental disorders and the mean age of about 9 are in the cards' full-text notes. Line 112 (NHS) matches the page.

## Cards to correct

- **hiniker-2016**: the `citation` says "Read as the abstract", but the findings on the card (22%, two-minute warning, routine, WiFi) come only from the University of Washington news release. The abstract (OpenAlex) does not report them. **Correct to:** "... Proceedings of the 2016 CHI Conference on Human Factors in Computing Systems, 648-660. ACM. Read through the University of Washington news release of 5 May 2016, \"Two-minute warnings make kids' screen time tantrums worse\", and the abstract." Add to `notes`: the abstract says that families turn off screens when "technology presents a natural stopping point" and that "Technology-mediated transitions are significantly more successful than parent-mediated transitions". The same footnote is in p2-m3-l1 and p2-m3-l3: correct it there too.
- **apa-2025-chatbots-wellness-apps**: the `url` is the EurekAlert news release, which has the crisis sentence but not the advice to parents. **Correct:** set `url` to the copy read (https://www.infocop.es/wp-content/uploads/2025/11/health-advisory-ai-chatbots-wellness-apps-mental-health.pdf), and add to `citation`: "Read in a copy of the advisory hosted by the Spanish psychologists' council (infocop.es)." Keep the release in `notes`.
- **nca-ceop-2026-fmse-parents**: add to `finding`: the page says children may be "blackmailed with images that have been digitally manipulated or AI-generated". Add to `limits`: the page says nothing on new accounts or on reporting again.
- **c3p-2026-sextortion**: add to `limits`: the page advises screenshots of the messages only (not of the account name), and names "creating several accounts" as a tactic, with no advice about new accounts.
- **e-enfance-2026-extorsion-sexuelle**: add to `finding`: the sheet says the content used may be "générés par IA à partir d'une simple photo". Add to `notes`: the proof is "captures d'écran de la conversation" plus a written record of everything about the author, not a screenshot of the account name.
- **thorn-2021-responding-online-threats**: the first line of `supports` on reasons leaves out "worried the report would not be anonymous" (24%), the second most common reason. **Add it**, so that figures built from `supports` keep the ranking.
- **common-sense-2025-teen-ai-companions**: the `url` now redirects (301) to https://about.commonsensemedia.org/research/talk-trust-and-trade-offs-how-and-why-teens-use-ai-companions; update it. Add to `finding`: the 67% "less satisfying" has the base "All respondents (n=1,060)"; the reasons (entertaining 30%) have the base users (n=758).
