# y2: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y2-m1-l1 | fail | 4ee2cd66af63daeb | The new Android step silences every caller not on the list, the lesson says so, and the exercise does not have the reader save the numbers home may call from |
| y2-m1-l2 | pass | 3446f7ae88f87513 | None |
| y2-m1-l3 | pass | a24a1749d4fd0d90 | Minor: the test call comes one step before the setting is switched on |
| y2-m2-l1 | pass | 260732f1e7d44bd6 | None |
| y2-m2-l2 | pass | 682e51f4f302e43a | None |
| y2-m2-l3 | pass | 979778f49e7f75c3 | None |
| y2-m3-l1 | pass | 5e39843bb36da670 | None |
| y2-m3-l2 | pass | 24002fd9b327fa59 | None |
| y2-m3-l3 | pass | d5e6429dacb7329a | None |
| y2-m4-l1 | pass | f0ec99137cbe3698 | Minor: the guess marks "ask Grandfather" wrong just below a help block that names a grandparent |
| y2-m4-l2 | pass | baeddee3ed1f3c63 | None |
| y2-m4-l3 | pass | f0fe1e07fb8b7eeb | None |

## Round 1 findings

| Lesson | Finding | Now |
| --- | --- | --- |
| y2-m1-l1 | Fallback silences "the two apps that send the most" | Resolved (line 92: "The app through which my family or my school reaches me stays on.") |
| y2-m1-l1 | Check 1 has no exception | Resolved (lines 98 and 101) |
| y2-m1-l1 | Try it names nobody before the setting goes on; it tests a call only | Resolved (steps 2 to 4: who and how, keep immediate, a call and a message while the setting is on) |
| y2-m1-l1 | Teen sentence missing | Resolved (line 129) |
| y2-m1-l2 | Teen sentence missing | Resolved (lines 134 and 136, with the friend sentence). Muting comes after step 2 has the urgent route agreed and tried; "silence the whole app" now has the exception (line 77) |
| y2-m1-l3 | Teen sentence missing | Resolved (line 116). Reachability: step 2 |
| y2-m2-l1 | Link to the sleep tool | Resolved (cut; no `/tools/` or `/print` link left in y2) |
| y2-m2-l1 | "on most nights" | Resolved (line 112) |
| y2-m2-l1 | Own friend sentence | Resolved (line 118, the fixed sentence after the lead-in) |
| y2-m2-l1 | Teen sentence missing | Resolved (line 116). Reachability: step 2 names who, step 4 tests before step 6 "tonight" |
| y2-m2-l2 | "you feel that you cannot go on" | Resolved (cut; line 115 has the fixed sentence) |
| y2-m2-l2 | No check that a call from home rings | Resolved (Try it step 2; lesson step 2 warns about the side switch) |
| y2-m2-l3 | "on most of them", "on most nights" | Resolved (lines 105 and 90) |
| y2-m2-l3 | Teen sentence missing | Resolved (line 111). Reachability: step 2 |
| y2-m3-l1 | "take up much of your day" | Resolved (line 114, "worry you") |
| y2-m3-l2 | Try it tells the reader to delete past chats | Resolved (line 84: "leave it out from now on ... If a chat frightened you or felt wrong, keep it, and show it to an adult you trust today.") |
| y2-m3-l3 | "take up much of your day" | Resolved (line 109) |
| y2-m4-l1 | Help for fear at home in the wrong place | Resolved (`## Get help` first: four sentences, the danger sentence, the teen sentence; Try it opens with the gate, line 76; line 68 separates telling an adult from asking for a yes) |
| y2-m4-l1 | Minor: conversation starters | Resolved (link cut) |

A search of all twelve lessons for "most", "often", "much of", "for weeks" and "for months" finds no condition of frequency before asking for help.

## y2-m1-l1

- (line 37, new) "On such a phone, turn your three times into quiet hours: set the mode to run between your times". Line 38 adds: "Anything that you did not allow waits, and that can include a call from a number you have not saved." Followed to the letter, the reader is silenced from 19.00 to 7.30 every night, and through school hours, for every caller not on the list. That includes a parent calling from a work phone or a borrowed phone, and a school office. The test in step 4 passes with the saved number of someone at home, so it gives false confidence. The lesson names the gap, and the exercise does not close it. **Do:** Try it step 2: "Under them, write who must reach you at any hour, such as your family or your school, and how. Save every number they may call from, such as a parent's work phone or the school office."
- Minor: (line 37) On Android the mode also has to let the alarm through, which y2-m2-l1 relies on at night. You could add "Check that your alarm still rings." to the lesson or to y2-m2-l1 step 4.

## y2-m1-l3

- Minor: (lines 70 to 71) Step 2 asks for a call "while they are on" before step 3 says "Before you switch the setting on". Move the test sentence into step 3, after the setting is switched on: "Switch the setting on. If you chose delivery times, ask someone at home to call you once, and check that it rings."

## y2-m4-l1

First reading, as a 14-year-old who is afraid at home and stops after 30 seconds. The first lines say that this lesson is for a home where asking is safe, to skip the exercise, and to tell another adult today, with five examples. They say "even if you were told to keep it secret" and "You are not in trouble for telling", then give the danger sentence and the teen sentence. A reader who stops there has a way forward that does not pass through the parent. Read by a controlling parent, the lesson gives nothing to use: the four parts are open, and the parent's no stands.

- Minor: (line 26) The guess marks "Then I will ask Grandfather. He understands me." wrong, eight lines after the help block names a grandparent. Line 68 separates the two, but the reader who stops early never reaches it. You could add to the explanation (line 28): "Telling a grandparent that you are afraid at home is different: the help above says how."

## y2-m4-l3

The new scene (line 24, a passenger on the bus reading her second delivery, then the phone goes into her bag) opens no gap: calls from home ring all day (figure, line 37). Check 1 (lines 105 and 107) keeps the exception for the app home and school use.
