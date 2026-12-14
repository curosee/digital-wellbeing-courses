# y1: sources check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y1-m1-l1 | fail | 2d2c6672721c34be | The new blackmail steps in `## Get help` cite no card, and the step that is ours is not said to be ours |
| y1-m1-l2 | pass | 5a2cf712ca598101 | None |
| y1-m1-l3 | pass | bde9e217565623a5 | None |
| y1-m2-l1 | pass | 91fe371efb352680 | Minor: "the lead author", while the card's citation now says "one of its first authors" |
| y1-m2-l2 | pass | d2aab034057357d0 | Minor: check 1 says that the time of day "says less", which no study tested |
| y1-m2-l3 | pass | f35236e5bbdd8224 | None |
| y1-m3-l1 | pass | 5264dffc9126f66d | None |
| y1-m3-l2 | pass | a66dd2b493348632 | None |
| y1-m3-l3 | pass | 9d7d706d8817276c | None |
| y1-m4-l1 | fail | 8c45a4d847875f7f | Two steps (no screenshot of a picture "even as proof"; police "the same day") are on no card and are not marked as ours |
| y1-m4-l2 | pass | 2bed428ec02cf467 | None |
| y1-m4-l3 | pass | 02ba01992f149b67 | None |

Read for this round: `_revision-r1.md`, all twelve lessons in full, and the cards `spicer-2021`, `gruning-2023`, `hartstein-2024`, `sheeran-2024`, `dekker-2025` and `youtube-2026-autoplay-help`. The last four were changed today after round 1, by another course's editor; only `hartstein-2024` touches y1 wording. No new web call was needed: every changed sentence is checked against the card extracts and against the pages and PDFs opened in round 1. `node scripts/check.mjs --course y1`: 0 errors, 0 warnings. A script compared every footnote definition in y1 with its card: each is exactly the card's `citation`, a space and its `url`, and every footnote used is defined.

## Round 1 findings

| Lesson | Finding | Status |
| --- | --- | --- |
| y1-m1-l1 | "thirteen short lessons" | Resolved: "twelve" (line 64) |
| y1-m1-l2 | loot boxes in teenagers | Resolved (line 60). "Two surveys of teenagers found the same link, and in one of them it was more than twice as strong as in adults" matches the accepted manuscript ("Two surveys of adolescent loot box behaviour established links with PG ... and in one, the link was more than twice as strong as with adults") |
| y1-m1-l3 | urge-surfing link | Resolved: the link is cut |
| y1-m2-l1 | label | Resolved: `evidence: view`, and line 68 adds "The note and the morning number are our own way of looking. The panel agreed on what matters, and it did not advise any note." |
| y1-m4-l1 | "do not pay, send nothing more" | Resolved (line 67). `c3p-2026-sextortion` is cited for "never to pay and never to send more images" (card: "Never pay money and never send additional nudes"). NCMEC is cited for blame, for "going along with the demands or paying rarely stops the blackmail" ("Cooperating or paying rarely stops the blackmail") and for "delete nothing" ("DO NOT DELETE your profile or messages"). The source line is added |
| y1-m4-l2 | sticker chart | Resolved: the link is cut, and "Draw seven boxes on paper" is used instead |
| y1-m4-l2 | `sheeran-2024` | Resolved: "The authors write that few studies have tested such plans for cutting down phone use", as the card's extract says. "For your phone and your age, we know of no test of such a plan" is right |
| y1-m4-l3 | "three hours" | Resolved: "the study that found a link above three hours a day tested no limit.[^riehm-2019]" The sentence claims no origin for the popular figure |
| Minors | all | Resolved as asked, or kept where I asked to keep them: "this 2021 review"; the online experiment with video clips; "167 students aged 18 to 24 at one US university"; "signs of problematic use"; "social media is the cause"; the guess explanation of y1-m3-l1 cut; "We know of no study that tested it" (y1-m3-l2 line 20); "787 university students"; `[^sanders-2024]` in check 3 of y1-m4-l3; `[^ncmec-2026-sextortion]` after "delete nothing" |

## Cards

- `spicer-2021`: applied as asked. The extract "Thirteen (93%) studies established positive associations, with a moderate weighted effect size of r = 0.27." is added. The supports gain the adolescent sentence. Citation, url, population, finding, limits and notes are unchanged.
- `gruning-2023`: applied exactly. The finding now reads "a delay that the paper gives as 10 seconds and, in the field procedure, as 'a few seconds'", and both extracts are added word for word as in the full text. Nothing else changed apart from that phrase, compared with the version read in round 1.
- `hartstein-2024`: changed today, but not by the y1 revision. The citation now ends "Read as the abstract and a university summary quoting one of its first authors". The finding and one supports line now say "one of its first authors". The y1 footnotes follow the new citation. The limits field still says "the lead author's university summary".

## y1-m1-l1

- (line 121) "If something on your phone frightens you, or someone threatens you or asks you for pictures or money, it is not your fault. Do not answer the person, do not pay, send nothing more, and delete nothing. Never screenshot or forward a sexual picture of anyone under eighteen, yourself included." These are steps that organisations give, and this lesson cites no card for them. This lesson is the free home of the rule, so the reader may never see the sources in y1-m4-l1. The cards say each step except one:
  - "not your fault": NCMEC ("the blackmailer is to blame, not you").
  - "do not answer, do not pay, send nothing more": Cybertip.ca ("Immediately stop talking to them", "Never pay money and never send additional nudes").
  - "delete nothing": NCMEC ("DO NOT DELETE your profile or messages").
  - "never screenshot or forward": on no card.

  **Do:** "… it is not your fault.[^ncmec-2026-sextortion] Do not answer the person, do not pay, and send nothing more.[^c3p-2026-sextortion] Delete nothing.[^ncmec-2026-sextortion] Our own rule adds: never screenshot or forward a sexual picture of anyone under eighteen, yourself included." Add the two source lines.

Minor:
- (line 119) "If the first adult does not help, go to a second adult the same day". The second adult is on a card (NeedHelpNow: "consider turning to another safe or supportive adult"), and "the same day" is ours. **Do:** add `[^c3p-2026-needhelpnow]` after "the same day", or leave it as an instruction.

## y1-m2-l1

Minor:
- (line 50) "The lead author adds …" and "a summary from the lead author's university". The card now says "one of its first authors", and the Colorado page calls Hartstein "the paper's co-first author". "Lead author" for the first-named author is not wrong, but the lesson and its footnote now use different words. **Do:** "One of its first authors adds …" and "a summary from her university". Or leave the lesson as it is and restore "lead author" in the card.

## y1-m2-l2

Minor:
- (line 94) "The time of day and the minutes say less: in the experiments the content made the difference." The experiments compared kinds of content and did not study the time of day. **Do:** "The minutes say less: in the experiments the content made the difference."

## y1-m4-l1

- (line 69) "Do not screenshot, copy, forward or show any picture, even as proof. … With your adult, report the account, and go to the police or the child-protection service of your country the same day." The first sentence is on no card. The cards speak only of screenshots of messages (NeedHelpNow; UNICEF even advises collecting screenshots of posts as evidence of bullying), and `c3p-2026-sextortion` notes that nothing tells anyone to save the image. "The same day" is also ours. Neither step is marked as ours, while the sentence on AI pictures between them is ("We give the same steps"). Reporting the account is on NCMEC ("REPORT the account via the platform's safety feature"). **Do:** "Two more steps are our own rules: do not screenshot, copy, forward or show any picture, even as proof; and go with your adult to the police or the child-protection service of your country the same day. We give the same steps when the picture is fake or made with AI, and that is not your fault either. With your adult, report the account.[^ncmec-2026-sextortion]"

Minor:
- (line 67) "Do not pay, and send nothing more. Its tipline, Cybertip.ca, …": "Its" refers back two sentences, to the Canadian Centre. **Do:** "The Centre's tipline, Cybertip.ca, …".
- (line 14) The help-first block repeats the steps without footnotes. The body now sources them, so this is acceptable as a summary. If the y1-m1-l1 fix above is made, use the same words here ("Our own rule adds: never screenshot …").

## Changed sentences checked as new, no problem

- y1-m4-l1, line 61: UNICEF "starts with help from someone you trust"; NeedHelpNow "another safe adult". Line 63: Thorn "most … felt that it was not a big deal" (62%).
- y1-m4-l3, check 3: "A 2024 review of reviews found a small link with depression" matches Sanders (r = 0.12, "small"; an umbrella review of meta-analyses).
- y1-m2-l1: the Duraccio sentences and "Nour's night … was shorter than that" (6 h 40 against 8 to 10).
- y1-m3-l3, check 3 and the body; y1-m3-l1, line 63; y1-m2-l3, lines 30 and 36 to 38.

## Cards to correct

- `hartstein-2024`: limits still say "Only the abstract and the lead author's university summary were read". **Do:** "Only the abstract and a university summary quoting one of its first authors were read", in line with the citation.
- `spicer-2021`: the new supports line has no extract behind it word for word. **Do:** add "Two surveys of adolescent loot box behaviour established links with PG (Kristiansen and Severin, 2020; Zendle, Meyer and Over, 2019), and in one, the link was more than twice as strong as with adults (Zendle, Meyer and Over, 2019)." and "age groups (including younger adolescents (Kristiansen and Severin, 2020), older adolescents (Zendle, Meyer and Over, 2019) and adults)". Both are from the accepted manuscript, opened in round 1.
