# s3: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| s3-m1-l1 | pass | e79c0d4d0791c465 | Minor: "those apps" has nothing to refer back to |
| s3-m1-l2 | pass | 4dfbf5e7afc0ebf4 | None |
| s3-m1-l3 | pass | 852f62fd4fb14f65 | None |
| s3-m2-l1 | fail | 7310338f4a938336 | "Nearly all the studies in that review were single surveys" now follows the augner-2023 sentence, and that abstract states no design |
| s3-m2-l2 | pass | 24389ef8933f6b63 | Minor: "no study has tested" is an absence claim; "we found no study" is the form |
| s3-m2-l3 | pass | 747b331a71dc785b | None |
| s3-m3-l1 | pass | 9fcd864f2308cc6a | None |
| s3-m3-l2 | pass | 909de2bfca2d7ef3 | None |
| s3-m3-l3 | pass | efcd489bbf8c649b | Minor: the guess explanation says "No study has tested it for screens", but the body cites a trial of written plans for phone time |
| s3-m4-l1 | pass | fd906dc1fd744b45 | None |
| s3-m4-l2 | pass | 36f78356ba758129 | None |
| s3-m4-l3 | pass | 88ffa980e66b50e3 | None |

## Round 1 findings

- s3-m1-l1 (allcott-2022, "about 2,000 got a tool"): resolved. The tool is now given to "one group", and the 19 minutes in the final week match the paper ("the effect is still 19 minutes per day in the last week of period 5"). The 22 minutes and the full trial now live in s1-m2-l3, which the sentence links to. s1-m2-l3 tells the trial as "Some of them were given a tool …".
- s3-m1-l1 (manuscript note): resolved. The definition carries "Read as the authors' manuscript of 7 March 2022 …".
- s3-m1-l1 (minor, footnote in check 3): resolved.
- s3-m1-l2 ("adults", "the effects"): resolved ("619 smartphone users", "most effects"). The minor point about 32 articles is resolved too.
- s3-m2-l2 (APA footnote): resolved. The card's url is now the infocop.es PDF. I opened it: it is "APA Health Advisory on the Use of Generative AI Chatbots and Wellness Applications for Mental Health", and it holds both advice points ("It is strongly recommended that users share what GenAI tools or wellness apps they are using with their health providers"; "should be extremely cautious about sharing sensitive information and avoid entering personally identifiable details"). The footnote copies the new citation and url.
- s3-m2-l2 (heinz-2025): resolved. The paragraph and its source line are cut, so the lesson has four sources.
- s3-m2-l2 (label): resolved, `view`. Line 54 now says that the three things are ours or the APA's.
- s3-m2-l2 (minors, United States, 1,182 and 439): resolved. Both match the sources.
- s3-m3-l1 (confidence): resolved. Line 37 now has confidence in both null lists, as both abstracts do. Line 41 now reads "One points to giving up after the first slip, and the other to confidence that drops across later slips", which matches shiffman-1996 and kirchner-2012. Line 69 calls "I can start again" "our own question, and no study tested it". The guess no longer claims that lost confidence went with slipping sooner. The brockmeier confidence hint is cut. "Get back on track" and "drew on a model by Marlatt and Gordon (1985)" are fair to the abstracts.
- s3-m4-l3 (olson-2022): resolved by cutting the sentences and the source line. singh-2024 stands alone, correctly ("So day 60 is no finish line").
- Minors resolved: s3-m1-l3 (milkman "on top of reminders and points"), s3-m3-l3 (link to s1-m4-l2 for the plans), s3-m4-l2 ("We found none …"). s3-m2-l1 line 32 was reworded, but the new wording is the finding below.

## Cards

All four corrections were applied as written, and no other field changed (compared with the cards as read in round 1):

- `apa-2025-chatbots-wellness-apps`: citation, url and notes (the news release moved there, with what it lacks).
- `heinz-2025`: two sentences added to `limits`.
- `brailovskaia-2023`: two `supports` lines.
- `olson-2022`: the last `supports` line.

Footnotes: a script compared all 36 footnote definitions in the 12 lessons with their cards' `citation` plus `url`. All 36 match. Every cited id has a definition, and no definition is unused. `check.mjs`: 0 errors, 0 warnings.

## Recalls of s1 and s2 (checked against the lessons as revised)

- s3-m1-l1 → s1-m2-l3 (allcott trial), s1-m4-l2 ("the few studies that timed a new health habit", about two months), s2-m4-l3 (four set-ups on its paper), s2-m1-l1: each says what the linked lesson says.
- s3-m1-l3 → s1-m1-l3 (keep, adjust or drop; harkin-2016) and s1-m4-l2 (the plans trial): match.
- s3-m2-l1 → s1-m3-l2 (mood and escape motives, mostyn-sullivan-2023) and s1-m1-l2 (the first two questions): match.
- s3-m3-l2 → s1-m4-l1 (reporting progress to someone, its share uncertain): matches.
- s3-m3-l3 → s1-m4-l2 (a smaller version for hard days, a half tick, "a way to decide in advance", plans made no difference to phone time): matches.
- s3-m4-l1 → s2-m4-l1 (Maya proposed five evenings and a talk on Friday, and took Sam's no on shift changes): matches. So does the figure caption, "Steps two and four".
- s3-m4-l3 → s2-m4-l3 ("one date, four weeks from today"): matches.

## s3-m2-l1

- (line 32) "Nearly all the studies in that review were single surveys." Since the round 1 rewrite, the sentence comes straight after the augner-2023 meta-analysis, so "that review" reads as augner. That card is abstract-only, and its abstract gives no designs. The statement is true of mostyn-sullivan-2023 (43 of 44 cross-sectional), but that review is no longer named as a review in this paragraph. **Do:** "Nearly all the studies on reasons for phone use were single surveys, and the meta-analysis pools links." Or move the sentence directly after the mostyn-sullivan sentence (before "Problematic use" is a score …), as "Nearly all those studies were single surveys."

## Minor (no change required)

- s3-m1-l1 (line 50) "they still used those apps 19 minutes a day less": "those apps" has nothing to refer back to in this lesson. "the social media, video and browser apps it covered" would fix it.
- s3-m2-l2 (line 54) "no study has tested any of them for loneliness": an absence claim. "we found no study that tested any of them for loneliness". The APA advice in the bullets (lines 56 and 57) has its footnote one paragraph up, which is acceptable.
- s3-m3-l3 (line 20) "No study has tested it for screens". The body (line 54) cites a phone-time trial of written plans that included plans for obstacles. "We found no study of it for screens, and written plans did not reduce phone time in one trial" would agree with the body. Alternatively, "No study has tested a smaller version for screens" is narrower and true as far as we found.
