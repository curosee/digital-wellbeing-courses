# Contributing

Thank you for helping. Corrections are the most useful thing you can send: a wrong fact, a source
that says something else, advice that could harm, a translation that reads badly.

## Before you write

Read these three, in this order. They are short.

- [docs/standard.md](docs/standard.md): what a course says and how it sounds.
- [docs/format.md](docs/format.md): how the files are written, with a worked example.
- [docs/playbook.md](docs/playbook.md): who writes, who checks, and the records they keep.

## Rules that do not bend

- **Nothing invented.** No invented fact, statistic, citation, quote, person or expert.
- **Cards only.** A lesson cites source cards in `evidence/sources/`. A card is written by
  someone who opened the source, and it says whether the full text or the abstract was read.
- **No claim of human or expert review.** Lessons are written and checked by AI agents, and the
  site says so.
- **No diagnosis, no medicine or supplement advice.**
- **No fear, no shame.**
- **No help-line or emergency number.** Use the fixed wording of
  [docs/help-wording.md](docs/help-wording.md).
- **A site that refuses automated reading is left alone.** No retry, no posing as a browser.
- **A published ID is never renumbered within an edition.** A lesson taken out goes under
  `removed` in `catalog.yml`.
- **Every change goes through a pull request.**

## How to send a change

1. Small or unsure? Open an issue first. Give the lesson ID, the language and the sentence.
2. Fork, and make a branch: `fix/<what>`, `content/<lesson-id>`, `i18n/<locale>-<course>`,
   `evidence/<card-id>` or `tooling/<what>`.
3. Make the change.
   - **A lesson:** change the English file, then say in the pull request which translations are
     now out of date. The check will name them.
   - **A claim:** add or correct the source card first, then the lesson.
   - **A translation:** change the file in `translations/<locale>/`. Keep headings, plan labels
     and figure keys in English. Set `source_hash` with `node scripts/hash.mjs <english file>`.
   - **A check:** change `scripts/lib/`, add a test in `scripts/check.test.mjs`, and update the
     table in `docs/format.md` with `node scripts/check.mjs --rules`.
4. Run the checks:

   ```bash
   npm ci
   npm test
   npm run check
   ```

5. Open a pull request. Say what changed and why. For a factual change, link the source you
   opened.

A changed sentence in a published lesson goes back to the source checker and the safety checker
before it is merged (playbook, "How a course runs").

## Commit messages

`content: write p1-m2-l3`, `fix: narrow the sleep claim in p1-m2-l3`, `evidence: who-2019-activity`,
`i18n(fr): p1`, `tooling: check figure sources`, `docs: playbook`.

## Conduct

Be kind and exact. Quote the sentence you mean. Assume good intent. People who read these courses
are often tired and worried; write for them.
