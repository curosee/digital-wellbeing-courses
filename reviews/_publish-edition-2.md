# Publishing edition 2 (2026-12-15)

## Second scorer (scorer A, Claude Sonnet 5.5)

Twelve courses had one score (scorer B, Claude Opus 5.5). Scorer A ran on a different model,
in fresh sessions, with the rubric, the course and its cards only. Files: `reviews/<course>/_score-r<N>-a.md`.

| Course | Scorer B (latest) | Scorer A | Bar |
| --- | --- | --- | --- |
| p1 | 88.0 | 89.5 (Fable 5.2, earlier) | passes |
| p2 | 88.5 | 86.0 | passes |
| p3 | 89.5 | 87.0 | passes |
| y1 | 87.5 | 86.5 (the scorer wrote 87.0; recomputed) | passes |
| y2 | 87.5 | 86.5 | passes |
| y3 | 87.5 | 86.5 | passes |
| h1 | 87.0 | 87.0 | passes |
| h2 | 88.0 | 86.5 | passes |
| h3 | 86.5 | 85.5 | passes |
| t1 | 87.0 | 86.0 | passes |
| s1 | 87.0 | 85.0, visuals 3.5 | **held**: dimension 9 under 4 |
| s2 | 86.5 | 87.0 | passes, **held** with s1 |
| s3 | 88.5 | 85.5 | passes, **held** with s1 |

s2 and s3 build on s1 ("the first course") and link to 13 of its lessons, so the Self pathway
waits for s1. s1 needs a revision round on visuals (five lessons carry only a table), then both
scores again. Adding the three courses later inside edition 2 is not destructive.

## Translation lengths

The app imports a course `description` up to 600 characters and a lesson `summary` up to 300
(docs/format.md). 40 translated fields were longer and would have shown in English (fr 19, es 11,
fa 7, ar 3). Each was shortened by a Sonnet editor and checked against the English by an Opus
reviewer, who restored meaning in eleven places (sextortion example in fr p3, "about one in
five" in es p3-m2-l1, child-protection procedure in es t1, and others). This repository's check
does not test these lengths yet; the app's `npm run sync:courses:check` does.
