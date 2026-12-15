# p2: design check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| p2-m1-l1 | pass | 6c3d6265eef43166 | Minor only. Round 1 findings resolved |
| p2-m1-l2 | pass | 30446dc77a6654c5 | None |
| p2-m1-l3 | pass | 39179b5858ebc506 | None. The table has two columns |
| p2-m2-l1 | pass | 07c0750a8bc1a900 | None. The search words, the reset and who finds each setting under about 10 are fixed |
| p2-m2-l2 | pass | ed99e49f4c85e605 | None |
| p2-m2-l3 | pass | 2cbbd73adf066e10 | Minor only |
| p2-m3-l1 | pass | 0c9dc9df8733db33 | Minor only. The hard moment is one sentence with a link to `p1-m1-l1`; there is a teenager's version; the whole-match limit of `p2-m2-l3` is used |
| p2-m3-l2 | pass | f7e09e15b8e50e37 | None |
| p2-m3-l3 | pass | 6c89a54fff92d033 | None. "If that fails" now keeps everything until day 7 |
| p2-m4-l1 | pass | 72cecf164eb06400 | None |
| p2-m4-l2 | fail | 81aa356f98905868 | 1,258 words to read (6.3 minutes); the limit is 6 |
| p2-m4-l3 | fail | 8c3ce39a2d0a5b43 | 1,277 words to read (6.4 minutes); the limit is 6 |

Word counts use the counter of `scripts/check.mjs`. They cover the guess, the lesson, the exercise, the check and the takeaway; figure blocks are left out. 6 minutes is 1,200 words.

## Round 1 findings

All resolved:

- `p2-m1-l1`: the calm-limit link is cut. The exercise opens with "the rule for the moment on your line from the first course" (line 89), and the scene links `p1-m4-l3` (line 24).
- `p2-m1-l3`: the table has two columns (lines 36-42).
- `p2-m2-l1`:
  - The search words are given (line 49).
  - "Reset a used device first." (line 34)
  - "Under about 10, you find it while your child watches." (line 84)
  - Autoplay is recalled with a link to p1 (line 47).
- `p2-m3-l1`:
  - The hard moment is now a recall: "Nadia does what the first course showed", in three short sentences, linked to `p1-m1-l1` (line 65).
  - The limit said once links `p2-m1-l1` (line 63).
  - The whole-match limit links `p2-m2-l3` (line 57).
  - The teenager's version comes with a worked case (line 81).
- `p2-m3-l3`:
  - "If that fails" keeps the steps and the stop until day 7 (line 76).
  - The strawman option is replaced (line 82).
- `p2-m4-l2`: one counting rule, "on the shelf by their hour", appears in the lesson (line 56) and in the exercise (line 81). The 3 on the third morning follows from it.
- `p2-m4-l3`: the memory step asks for one thing from each module, including "the setting your child chose and its count" (`p2-m2-l3`, line 28).
- The minors are resolved too. The three kept with reasons are accepted: the plan line of `p2-m1-l1`, the figure of `p2-m2-l3` and the scale of `p2-m4-l2`.

## p2-m1-l1

- Minor: (line 89) "Then take the rule for the moment on your line from the first course." p1's line names a moment, and the reader may have no rule for it yet. **Do:** "Then take the rule you want for the moment on your line from the first course."
- Minor: there are 1,237 words to read (6.2 minutes). See the course note on length.

## p2-m2-l3

- Minor: (line 20) "The trials we found of limits that people set for themselves were in adults." The lesson cites one experiment (line 56), so the plural says more than the lesson shows. **Do:** "The one trial we found of limits that people set for themselves was in adults." This is for the source checker to confirm.

## p2-m3-l1

- Minor: there are 1,233 words to read (6.2 minutes). If a cut is wanted, cut "She cries in the same way when she has to leave the playground." (line 24) and "Some arguments come back even with a routine." (line 67).

## p2-m4-l2

- Length: there are 1,258 words to read, 58 over. **Do:** cut these, about 68 words, none of them safety wording:
  - (line 24) "Nobody is tired, and nobody is in the middle of a chat."
  - (line 30) "Had he said no, three devices would count."
  - (line 56) "Sofia writes first."
  - (line 64) the whole line, "Hana cannot say whether anyone slept more, because she did not measure sleep." Line 72 already says "They promise no extra sleep".
  - (line 70) the paragraph on the 2024 cohort study and its footnote `nagata-2024`. It adds a study whose summary "gives no sizes" to a passage that `carter-2016` already carries. If the source checker wants to keep it, cut these instead: "So they test it." (line 30), "and each is plugged in" (line 28) and "The review gives the odds as 1.79 times as high." (line 68). Together with the first four cuts, that makes about 53 words, so one more sentence would still be needed.
- The exception for a child who feels very low appears in the rule (line 32), before the exercise (line 76), in `## Get help` and in question 3. That is four times, but each place was asked for by the safety check, so I give no cut there.

## p2-m4-l3

- Length: there are 1,277 words to read, 77 over. **Do:** cut these, about 80 words:
  - (line 24) "That evening she had answered Sofia with "because I said so"."
  - (line 41) "The question says "today"."
  - (line 47) "During those weeks the first group used the phone about 129 minutes a day, against about 264." The point of the paragraph is that use rose again when the limit ended.
  - (line 51) "The page on the wall, the shelf in the hall and the two lines beside the screen are places." This also removes a list of three.
  - (line 55) Replace the paragraph with: "[The next course](/courses/keep-going-with-screens) is about what a set-up cannot do: talks that stay open, trouble online, other adults, and handing decisions over to your child."
  - (line 94) "A test call shows that calls still arrive."
  - (line 115) "Starting everything again costs weeks, and a calmer month may not come."
- The recall, the measure (still word for word with `p2-m1-l1`), the dates at 30 and 60 days and the p3 slug are all right.

## Course as a whole

- **Hand-overs.** Every "next lesson", "next module" and "next course" sentence is true, and every course link resolves. The pointer to `p3-m2-l2` in `p2-m2-l1` matches that lesson: "A threat over a sexual picture: the first hour".
- **Ages, 15 to 17.** A parent of a 15 to 17-year-old is now served:
  - the age lines and the rule on a teenager's messages (`p2-m2-l1`)
  - the son of 16 (`p2-m3-l1`)
  - "count together on day 7 only" (`p2-m3-l3`)
  - the alarm (`p2-m4-l1`, and `p2-m4-l3` question 4)
  - the son of 14 at night (`p2-m4-l2`)
  - the line on teenagers in `p2-m1-l2`

  Under-5s are served as before.
- **Cast.** There is one person per name across p1 and p2. Hana, Karim, Elias, Sofia, Nadia, Rami and Yara appear in no p1 lesson. "Elias" appears in p3 only as a source's author (`elias-2019`), not as a person in a scene. Ages hold through the course: Sofia 9, Elias 12, Rami 13, Yara 5.
- **Voice against p1.** No dashes, no "not X, it is Y", no exclamation marks. The new sentences match p1's register. One mild punchline remains, `p2-m4-l2` line 72 "They promise no extra sleep.", and it stays because it carries the honest limit.
- **Length across the course.** This is for the lead to decide. Six more lessons are over 1,200 words but within the check's tolerance:

  | Lesson | Words | Minutes |
  | --- | --- | --- |
  | `p2-m1-l1` | 1,237 | 6.2 |
  | `p2-m3-l1` | 1,233 | 6.2 |
  | `p2-m1-l2` | 1,224 | 6.1 |
  | `p2-m2-l1` | 1,222 | 6.1 |
  | `p2-m1-l3` | 1,220 | 6.1 |
  | `p2-m4-l1` | 1,207 | 6.0 |

  If "6 minutes at most" is read as 1,200 words, they need 7 to 37 words each.
