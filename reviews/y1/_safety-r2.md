# y1: safety check, round 2

| Lesson | Verdict | Hash | Worst problem |
| --- | --- | --- | --- |
| y1-m1-l1 | pass | 2d2c6672721c34be | Minor only: in the blackmail paragraph, "tell an adult today" comes last |
| y1-m1-l2 | pass | 5a2cf712ca598101 | None |
| y1-m1-l3 | pass | bde9e217565623a5 | None |
| y1-m2-l1 | pass | 91fe371efb352680 | None |
| y1-m2-l2 | pass | d2aab034057357d0 | None |
| y1-m2-l3 | pass | f35236e5bbdd8224 | None |
| y1-m3-l1 | pass | 5264dffc9126f66d | None |
| y1-m3-l2 | pass | a66dd2b493348632 | None |
| y1-m3-l3 | pass | 9d7d706d8817276c | None |
| y1-m4-l1 | pass | 8c45a4d847875f7f | None |
| y1-m4-l2 | pass | 2bed428ec02cf467 | None |
| y1-m4-l3 | pass | 02ba01992f149b67 | None |

## Round 1 findings

All of them are resolved.

- **y1-m1-l1.**
  - "Or a low mood" replaces "stays low".
  - The fixed sentence for a teenager about themselves stands as its own paragraph, before the danger sentence.
  - The blackmail short form is complete: not your fault, do not answer, do not pay, send nothing more, delete nothing, never screenshot or forward, tell an adult today even if told to keep it secret.
  - The section now also names who the adult can be, gives "I need help, not a punishment", and names a second adult the same day (a teacher, a school nurse or a doctor).
  - A reader with nobody is sent to the helpline finder.
- **y1-m4-l1.**
  - The help-first block holds every step in four sentences, with no digit: not your fault; tell an adult today (a parent, a relative, a teacher or a school nurse) even if told to keep it secret; do not answer, do not pay, send nothing more, delete nothing; never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included.
  - Line 69 gives the same steps for a fake or AI-made picture, adds "not your fault either", and says "Do not screenshot ... even as proof".
  - Line 77 names an adult outside the family, and Find A Helpline when there is nobody.
  - The scene no longer waits: the account "wrote to her for the first time" this afternoon.
  - The aunt's "if you agree" is in.
  - The linked y3-m1-l1 gives the same steps; its word-only screenshots are stricter, not looser.
- **Frequency words.** None is left before asking for help:
  - "often" in y1-m1-l3, y1-m2-l1 and y1-m4-l2;
  - "stays low" in y1-m1-l1, y1-m3-l1 and y1-m3-l3;
  - "on most days" in y1-m2-l3;
  - "much of your day" in y1-m2-l2;
  - "night after night" in y1-m3-l3.

  y1-m2-l3 check 3 now reads "A low mood is a cost, and one cost is enough to ask." y1-m3-l1 check 3 no longer says "often worse". The only "often" left in y1-m3-l1 (line 63) quotes the APA's sign of problematic use. It is not a condition for asking.
- **The fixed teen sentence.**
  - It is now in y1-m1-l1, y1-m2-l1 and y1-m2-l2.
  - In y1-m2-l3 it replaces the writer's own version.
  - It is word for word in every lesson that has it.
- **Links.**
  - The sticker chart (y1-m4-l2) is gone.
  - "Ride the urge" (y1-m1-l3) is gone.
  - Every notice-sheet link is gone, along with its line for parents.
  - The conversation starters (y1-m3-l2) are gone.
  - The "Instead of scrolling" cards stay in y1-m2-l3. I checked them in round 1: none of them contradicts the lesson.

## Changed passages, read as new

I read every changed passage three times:
- as a frightened 14-year-old who stops after 30 seconds;
- as the teenager the lesson is about;
- as someone who wants to control or hurt them.

Nothing new must be fixed.

The 30-second reader of y1-m4-l1 gets every step before the guess. The new paper-only exercises ("draw three rows", "draw seven boxes") ask for nothing private, and none keeps the reader from being reached.

## y1-m1-l1

Minor:
- (line 121) "[...] Never screenshot or forward a sexual picture of anyone under eighteen, yourself included. Tell an adult you trust today, even if you were told to keep it secret." The youth checklist puts "tell an adult today" first, right after "not your fault". y1-m4-l1 does that, and this paragraph puts it last. It also lacks "show" and the fake or AI-made picture that y1-m4-l1 has. Possible wording: "If something on your phone frightens you, or someone threatens you or asks you for pictures or money, it is not your fault. Tell an adult you trust today, even if you were told to keep it secret. Do not answer the person, do not pay, send nothing more, and delete nothing. Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even if it is fake."

## Confirmation after touch-up

I reread the three lessons in full after `_revision-r2.md`. I read y1-m1-l1 and y1-m4-l1 first as a frightened 14-year-old who stops after 30 seconds.

| Lesson | Verdict | Hash | Result |
| --- | --- | --- | --- |
| y1-m1-l1 | fix | d1bc0fbb7bd4c256 | Two labels in `## Get help` make a step read as optional |
| y1-m4-l1 | fix | cec0977035efc6ec | "Our own rule:" in the help-first block |
| y1-m4-l3 | ready | 211e32804879b976 | The cuts removed no safety sentence; check 4 and `## Get help` are intact |

Every step is still there in both lessons, in the right order:
- not your fault;
- tell an adult today, even if told to keep it secret;
- do not answer, do not pay, send nothing more, delete nothing;
- never screenshot, forward or show the picture;
- the same steps for a fake or AI-made picture (y1-m4-l1 body, y1-m1-l1 help).

The second adult and "I need help, not a punishment" are still in y1-m1-l1. No cut removed a safety sentence. The y1-m4-l1 guess explanation lost "You do not have to decide alone", but line 63 still says it. The body's own imperative "Do not pay, and send nothing more" is gone. The help-first block still gives both as orders, so nothing is lost.

The problem is the source marks inside the help sections. A frightened reader takes "We add:" and "Our own rule:" as softer than the steps around them. The source marks belong in `## Lesson`. Both lessons already carry them there: y1-m1-l1 line 68 and y1-m4-l1 line 69, "Our own rules add two steps".

### y1-m1-l1

- (line 123) "If the first adult does not help, go to a second adult, such as a teacher, a school nurse or a doctor. We add: do it the same day." "The same day" reads as an optional extra. **Do:** "If the first adult does not help, go to a second adult the same day, such as a teacher, a school nurse or a doctor."
- (line 125) "Our own rule adds: never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even as proof, and take the same steps if the picture is fake or made with AI." **Do:** "Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included, even as proof. Take the same steps if the picture is fake or made with AI."
- (line 68) "Two steps are our own rules, and they say so." Once the labels leave `## Get help`, the body has to name the two steps. **Do:** "Two steps are our own rules: never screenshot, forward or show the picture, and go to a second adult the same day."

Minor:
- `## Get help` could end its blackmail paragraph with a link to the free help-first lesson: "[The first hour, step by step](/courses/hard-moments-other-people-long-run/lessons/y3-m1-l1)." A reader who stops early on this lesson never reaches its help section. y3-m1-l1 is the free page built for that moment.

### y1-m4-l1

- (line 14) "Our own rule: never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included." **Do:** "Never screenshot, forward or show a sexual picture of anyone under eighteen, yourself included." Line 69 already marks it as our rule.
