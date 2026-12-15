# y1: language check ar, round 2

I read `_translation-ar-fixes-r1.md`, then read every changed lesson again beside the English.

## Checks

- `node scripts/check.mjs --course y1 --translations --strict` gives no line about `ar`.
- Every `source_hash` matches its English file.
- The three fixed sentences, compared with a script, are byte for byte those of `docs/help-wording.md`:
  - the danger sentence, in all 12 lessons;
  - the teenager's own sentence, in the 10 lessons whose English has it;
  - the friend sentence, in `y1-m4-l1`.

## The sentence on pictures

The English says "yourself included" twice and "even as proof" twice, and the Arabic now matches it in every place.

- In `y1-m1-l1` line 121, both are rendered: «حتى لو كنت أنت من في الصورة، ولا حتى لإثبات ما حدث».
- In `y1-m4-l1`, line 12 has «حتى لو كنت أنت من في الصورة», and line 67 has «ولا حتى لإثبات ما حدث».

Both renderings are now unmistakable.

## The help block of y1-m4-l1

It still opens the lesson and is complete. It keeps these steps in the English order:

1. Not your fault.
2. Tell an adult today, even if you were told to keep it secret.
3. A second adult the same day.
4. Do not answer, do not pay, send nothing more, delete nothing, and never screenshot, forward or show a picture, yourself included.

After them come the three fixed sentences.

## The three problems from round 1

- **«أيّ خيار»:** each option names two features. So "which option names two features that take away a place to stop" asks what "which pair" asks, and the marked answer (the feed with no end and autoplay) still follows from the lesson.
- **«لا تأخذ الوقفة بعد»:** this is right in both places.
- **«بيت جدّ رامي وجدّته»:** it says what the English says. The grandparents are Dani's, the meal is at their home, and the uncle and the cousin are guests there.

## The other round 1 findings

All are resolved in every place they occurred.

- "Low mood" is now «مزاج سيئ» throughout `y1-m2-l2` and `y1-m2-l3`.
- "My adult" and "your adult" in `y1-m4-l1` are now «الشخص البالغ الذي اخترته».
- The editor's other edits change no agreement or meaning around them.

| Lesson | Verdict | Worst problem |
| --- | --- | --- |
| course.yml | pass | |
| y1-m1-l1 | pass | |
| y1-m1-l2 | pass | |
| y1-m1-l3 | fail | Line 22: my round 1 wording «من قبل» means "previously", not "already" |
| y1-m2-l1 | pass | |
| y1-m2-l2 | pass | |
| y1-m2-l3 | pass | |
| y1-m3-l1 | pass | |
| y1-m3-l2 | pass | |
| y1-m3-l3 | pass | |
| y1-m4-l1 | pass | |
| y1-m4-l2 | pass | |
| y1-m4-l3 | pass | |

## y1-m1-l3

- (line 22) «لينا في الحافلة، وإبهامها على تطبيق الفيديو من قبل.»
  - English: "Lina is on the bus, and her thumb is already on the video app."
  - At the end of a sentence, «من قبل» reads as "earlier" or "previously", so the sentence now says her thumb was on the app before. The mistake is mine, from round 1.
  - **Write:** «لينا في الحافلة، وإبهامها على تطبيق الفيديو بالفعل.»
