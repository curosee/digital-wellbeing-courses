# p3: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p3-m1-l1 | fail | 837ac911e67c0188 | The new help block gives the steps for a threat, with no card in the lesson and nothing marked as ours |
| p3-m1-l2 | pass | ffa158e9db31b0a2 | No cited claim |
| p3-m1-l3 | fail | 2cc504a5583aeb7d | Same help block as p3-m1-l1; the lesson has no sources at all |
| p3-m2-l1 | pass | 37e37d4a882dfa9e | Figure now has the 24% bar; minor: the no-screenshot condition in step 2 is ours but not said |
| p3-m2-l2 | fail | 664665952f411870 | The sentence on fake or AI-made pictures carries two footnotes, but the cards do not say the rule holds for such pictures |
| p3-m2-l3 | pass | 44121f1ce79a0607 | `view`; the APA footnote now names the infocop.es copy that holds the advice |
| p3-m2-l4 | pass | 5ac435b32cc20708 | No change to the cited claim |
| p3-m3-l1 | pass | 48f308b0e5952e35 | Carter is now a recall with a link; it is within the abstract |
| p3-m3-l2 | fail | 656df2c9253433ea | The shortened Hiniker recall drops the ages (1 to 5) in a lesson about a child of 9 |
| p3-m3-l3 | pass | 690fee65b66403ef | No cited claim |
| p3-m4-l1 | pass | df79b4bc76a1f72b | Bradshaw sentence now says "read as the authors' accepted manuscript" |
| p3-m4-l2 | pass | 2cfe7fe868234c09 | The short form in the help block links the six steps |
| p3-m4-l3 | pass | 90ebf12db2d298c8 | No change to the cited claims |

Method. I read `_revision-r1.md` and every lesson in full. A script compared each footnote definition with its card's `citation` and `url`: all 35 match, and every footnote used is defined. `node scripts/check.mjs --course p3` reports 0 errors and 0 warnings, plus 5 notes for cards opened as abstracts. I compared the seven changed cards with the pages I opened in round 1 and with my round-1 copies of the cards. No web call was needed. I also read the site article `/articles/child-blackmailed-online` in the compiled content (`curosee.com/.content/compiled/bodies/articles/child-blackmailed-online.en.json`), to check what the free-module help blocks link to.

## Round 1 findings

- `p3-m2-l1` figure: resolved. The bar "Feared the report would not be anonymous" (24) comes second. The last label is shortened, and the alt text spells it out. The caption says five of ten reasons are shown.
- `p3-m2-l2` line 53: resolved (now line 61, "give most of these steps"). "The first hour", "the same day" and the rule on copies are said to be ours.
- `p3-m2-l2` line 57: resolved (now line 65). It now matches Cybertip.ca (messages) and e-Enfance ("captures d'écran de la conversation et enregistrer toutes les informations concernant l'auteur").
- `p3-m2-l2` line 64 (new accounts): resolved (now line 70). It is said to be ours, and the c3p and nca cards now record that their pages say nothing on new accounts.
- `p3-m2-l3` label: resolved (`view`).
- `p3-m2-l3` APA footnote: resolved. The citation names the infocop.es copy, and the url is that copy, which holds the advice to parents. The release is in `notes`.
- `p3-m3-l2` Hiniker footnote: resolved. It names the UW news release of 5 May 2016, and the url is the release. A new problem in the shortened sentence is listed below.
- `p3-m4-l1` Bradshaw: resolved.
- Minors of round 1: resolved, except Take It Down "you are not told whether a copy was found", which was optional and left out for length. The new "Two in three of all the teenagers asked" (m2-l3) matches the card's base (n=1,060).

## Cards changed

Each change matches the page I opened in round 1, and nothing else in these cards changed:

- `nca-ceop-2026-fmse-parents`: the AI sentence in `finding` matches the page ("blackmailed with images that have been digitally manipulated or AI-generated"). The new-accounts line in `limits` matches the page.
- `c3p-2026-sextortion`: the `limits` addition matches the page (screenshot the messages only; "Creating several accounts" named as a tactic).
- `e-enfance-2026-extorsion-sexuelle`: the `finding` and `notes` additions match the PDF ("générés par IA à partir d'une simple photo"; the proof wording).
- `thorn-2021-responding-online-threats`: the reasons line in `supports` now has 24% for anonymity, as in Fig 10.
- `common-sense-2025-teen-ai-companions`: the new url is the address the old one redirects to. The bases (n=1,060 and n=758) match the report.
- `apa-2025-chatbots-wellness-apps` and `hiniker-2016`: the citations name the documents read.

Minor: `hiniker-2016` keeps `opened: abstract`, although its citation says that only the news release was read. Leave it if the format has no value for a news release.

## p3-m1-l1

- (line 141 of `## Get help`) "If there is a threat over a picture, or an adult has asked for pictures or secrets, stay with your child and tell them that it is not their fault. Nobody answers the person, pays or deletes anything. Do not screenshot, copy, forward or show the picture, even if it is fake or made with AI. Report the account, and go to the police or the child-protection service of your country today."
  - These are claims about what to do, and the lesson cites no card for them (its only sources are MINT and Frost).
  - The parts that are ours are not marked: staying with the child, "today", the rule on copies with its extension to fakes, and the use for an adult asking with no threat.
  - The linked article supports the steps and cites the UK (NCA/CEOP) and US (NCMEC) pages, but an article is not a card. In `p3-m2-l1`, `p3-m2-l4`, `p3-m4-l2` and `p3-m4-l3` the same short form is fine, because they link `p3-m2-l2`, where every step is cited or marked as ours.

  **Do:** before the article link, add: "These steps follow police and child-protection bodies in the UK and the US. Staying with your child, "today" and the rule on copies, fakes included, are ours." Then keep: "[What to do in the first hour](/articles/child-blackmailed-online) is open to everyone."

## p3-m1-l2

No cited claim. The new sentence in `## Try it` is safety wording, with no fact to check.

## p3-m1-l3

- (`## Get help`, the third paragraph) is the same block as in p3-m1-l1, and this lesson has no sources at all. **Do:** the same sentence as in p3-m1-l1.
- (line 77) The exception "Copy, forward or show no picture." is ours, and it is covered once the help block says so.

## p3-m2-l1

The figure, the Thorn sentence, Smahel and UNICEF are as in round 1, and correct.

Minor:
- (line 76) "If a sexual picture is on the screen, take no screenshot: write the names, account names, dates and words of the threat on paper." This stands in the list that follows "UNICEF advises ...", but it is not UNICEF's advice. It is the course's rule on copies, which `p3-m2-l2` says is ours. **Do:** "If a sexual picture is on the screen, take no screenshot (our rule, as in the next lesson): write the names, account names, dates and words of the threat on paper."

## p3-m2-l2

- (line 65) "The UK and French bodies warn that it may be faked or made with AI, and the rule holds for such a picture too.[^nca-ceop-2026-fmse-parents][^e-enfance-2026-extorsion-sexuelle]"
  - The first half is on both cards: NCA, "digitally manipulated or AI-generated"; e-Enfance, "générés par IA".
  - The second half is not on either card. The rule on copies is ours (line 61), and NCA "does not tell parents whether or not to look at, copy or forward the image".
  - With both footnotes at the end of the sentence, the reader takes the extension as the bodies' advice.

  **Do:** "The UK and French bodies warn that the picture may be faked or made with AI.[^nca-ceop-2026-fmse-parents][^e-enfance-2026-extorsion-sexuelle] Our rule on copies holds for such a picture too."

Checked and correct:
- The help-first block (line 14). Each step is either cited in the lesson text (not their fault: NCA, e-Enfance; no answer, no payment, nothing deleted: NCA, Cybertip.ca, e-Enfance; report the account: NCMEC) or said to be ours at line 61 ("the same day", the rule on copies). The fake/AI extension is fine once line 65 is fixed. "Stay with your child" is plain safety advice.
- Line 38. "Many are boys aged 14 to 17" renders "a large proportion of cases involve male victims aged 14-17".
- Lines 63 and 114. These match NCA and Cybertip.ca.
- Lines 69, 70, 71 and 74. Each is cited or said to be ours. INCIBE's "the school may help" matches "puede ser de utilidad".
- Line 78. Take It Down matches the FAQ: "anywhere in the world", not uploaded, anonymous, no encrypted platforms, no other sites.
- Line 80. The law sentence names no country's law and sends the reader to their own country's police or child-protection service.
- Label `guideline`. The action, listing the six steps on a card, rests on official advice. The card itself is said to be our view (line 28).

## p3-m2-l3

Resolved. The guess option and check option 1 still read "Few studies have followed ..." (lines 17 and 78). Minor: these are answer options, and the explanation and the passage now say "we found". Change them only if the length allows ("We found few studies that followed ...").

## p3-m2-l4

No problem. Thorn's 68% and 41% are unchanged and correct.

## p3-m3-l1

No problem. Line 46 recalls Carter as a link "from studies that cannot show cause", and links `p2-m4-l2`, which cites the same card. That is within the abstract.

## p3-m3-l2

- (line 58) "In [the small study of endings](...) of the second course, which we read as a news release, a two-minute warning went with more upset.[^hiniker-2016]" The shortened recall drops who was studied. The release is about children aged 1 to 5. Luca is 9, so a reader will take the finding as one about children his age. **Do:** "In [the small study of endings](...) of the second course, with children aged 1 to 5, which we read as a news release, a two-minute warning went with more upset.[^hiniker-2016]"

Checked and correct: Thorell (the review "looked at 28 studies that followed children over time"), Ophir, NHS ADHD, NHS autism.

## p3-m3-l3

No cited claim.

## p3-m4-l1

Resolved. Geurts and APA 2023 are unchanged and correct.

## p3-m4-l2

No cited claim. The short form in `## Get help` links `p3-m2-l2`.

## p3-m4-l3

No problem. The Danish trial passage is unchanged and correct. The short forms at line 103 (check explanation) and line 134 (help) follow `p3-m2-l2`, which line 134 links.

## Cards to correct

None needed. See the minor point on `hiniker-2016` `opened` above.
