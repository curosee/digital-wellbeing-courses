// Every rule the check runs: a stable id, a default severity and one line for docs/format.md.
// A rule id never changes once a record or a CI log may quote it. Add rules; do not rename them.
//
// Severity: `error` fails the check, `warning` is printed and passes, `note` is a listing for a
// checker (it is never a fault). `draft` marks the course-shape rules that drop to a warning while
// course.yml says `draft: true`.

/** @typedef {{ id: string, severity: 'error' | 'warning' | 'note', group: string, draft?: true, text: string }} Rule */

/** @type {Rule[]} */
export const RULES = [
  // ------------------------------------------------------------------------------- structure
  { id: 'catalog.missing', severity: 'error', group: 'Structure', text: '`catalog.yml` exists and is valid YAML' },
  { id: 'catalog.schema', severity: 'error', group: 'Structure', text: '`catalog.yml` holds `edition`, `locales` (with `en`), `courses`, `removed`, an optional `translations`, and nothing else' },
  { id: 'catalog.course-missing', severity: 'error', group: 'Structure', text: 'Every course in `catalog.yml` has a `courses/<id>/course.yml`' },
  { id: 'catalog.course-unlisted', severity: 'error', group: 'Structure', text: 'Every course folder is listed in `catalog.yml`, unless its course.yml says `draft: true`' },
  { id: 'catalog.removed', severity: 'error', group: 'Structure', text: 'An ID under `removed` is no longer used by any course, module, lesson or challenge' },
  { id: 'course.yaml', severity: 'error', group: 'Structure', text: '`course.yml` is valid YAML' },
  { id: 'course.schema', severity: 'error', group: 'Structure', text: '`course.yml` has every key, of the right type, and no other key' },
  { id: 'course.id', severity: 'error', group: 'Structure', text: 'The course `id` matches `^[a-z][0-9]$` and its folder name' },
  { id: 'course.module-id', severity: 'error', group: 'Structure', text: 'Module IDs are `<course>-m<n>`, counted up from 1; a gap is allowed only for an ID under `removed`' },
  { id: 'course.lesson-id', severity: 'error', group: 'Structure', text: 'Lesson IDs are `<module>-l<n>`, counted up from 1, each listed once; a gap is allowed only for an ID under `removed`' },
  { id: 'course.challenge-id', severity: 'error', group: 'Structure', text: 'A challenge ID is `<module>-ch<n>` of its own module' },
  { id: 'course.unique', severity: 'error', group: 'Structure', text: 'Slugs, aliases and badge codes are unique across all courses' },
  { id: 'course.lesson-missing', severity: 'error', group: 'Structure', text: 'Every lesson listed in `course.yml` has a file `lessons/<lesson-id>.md`' },
  { id: 'course.lesson-unlisted', severity: 'error', group: 'Structure', text: 'Every file in `lessons/` is a lesson listed in `course.yml`' },
  { id: 'course.unexpected-file', severity: 'error', group: 'Structure', text: 'A course folder holds `course.yml` and `lessons/` only' },
  { id: 'course.draft', severity: 'error', group: 'Structure', text: 'A course listed in `catalog.yml` is not a draft' },
  { id: 'course.module-count', severity: 'error', draft: true, group: 'Structure', text: 'A course has 4 modules' },
  { id: 'course.lesson-count', severity: 'error', draft: true, group: 'Structure', text: 'A module has 3 or 4 lessons' },
  { id: 'course.module-end', severity: 'error', draft: true, group: 'Structure', text: 'The last lesson of modules 1 to 3 has the format `experiment`' },
  { id: 'course.end', severity: 'error', draft: true, group: 'Structure', text: 'The last lesson of the course has the format `review`' },
  { id: 'course.format-run', severity: 'warning', group: 'Structure', text: 'No module uses the same format three times in a row' },

  // ---------------------------------------------------------------------------------- lesson
  { id: 'lesson.frontmatter', severity: 'error', group: 'Lesson', text: 'The file starts with YAML front matter between two `---` lines' },
  { id: 'lesson.schema', severity: 'error', group: 'Lesson', text: 'Front matter has `id`, `title`, `summary`, `format`, `goal`, `minutes`, `evidence`, `reviewed`, valid, and no other key' },
  { id: 'lesson.id', severity: 'error', group: 'Lesson', text: 'The front matter `id` is the file name' },
  { id: 'lesson.goal-verb', severity: 'error', group: 'Lesson', text: 'The goal starts with a verb you can check: not understand, learn, know, be aware, appreciate or explore, and not "To", "You will" or a noun phrase' },
  { id: 'lesson.minutes', severity: 'error', group: 'Lesson', text: '`minutes` is a whole number from 2 to 6' },
  { id: 'lesson.minutes-words', severity: 'warning', group: 'Lesson', text: '`minutes` fits the words to read at 200 words a minute (within 15%, or the nearest whole minute)' },
  { id: 'lesson.heading-unknown', severity: 'error', group: 'Lesson', text: 'Every `##` heading is one of the seven reserved headings, spelled exactly' },
  { id: 'lesson.heading-order', severity: 'error', group: 'Lesson', text: 'Reserved headings come in the fixed order, each once. `## Get help` may stand first instead (help first)' },
  { id: 'lesson.heading-level', severity: 'error', group: 'Lesson', text: 'No `#` heading, no `####` or deeper, `###` only inside `## Lesson`, no `---` or `===` line and no `-` or `=` line under text, no heading indented or inside a blockquote or a list, no text before the first heading' },
  { id: 'lesson.section-required', severity: 'error', group: 'Lesson', text: 'The sections the format requires are there and not empty' },
  { id: 'lesson.sources-required', severity: 'error', group: 'Lesson', text: '`## Sources` is there when the body has a footnote mark or `evidence` is not `view`' },
  { id: 'lesson.words', severity: 'error', group: 'Lesson', text: '`## Lesson` has 350 to 650 words' },
  { id: 'lesson.bounds', severity: 'error', group: 'Lesson', text: 'The limits of the site hold: body 60 000 characters, question 400, option 300, explanation 1000, plan line 400, takeaway 500, source entry 1000, 8 check questions, 40 sources' },
  { id: 'lesson.html', severity: 'error', group: 'Lesson', text: 'No raw HTML' },
  { id: 'lesson.fence', severity: 'error', group: 'Lesson', text: 'The only fenced block is a `figure`, and it is closed' },
  { id: 'lesson.image', severity: 'error', group: 'Lesson', text: 'No image; a picture is a `figure` block' },
  { id: 'lesson.link', severity: 'error', group: 'Lesson', text: 'A link goes to an `https://` address, or to a site path that exists (`/courses/<slug>/lessons/<lesson-id>`)' },
  { id: 'lesson.todo', severity: 'error', group: 'Lesson', text: 'No `TODO` left from the skeleton' },
  { id: 'guess.shape', severity: 'error', group: 'Lesson', text: '`## Your guess` is one question, a task list of 2 to 4 options, then a blockquote that explains' },
  { id: 'guess.answer', severity: 'error', group: 'Lesson', text: '`## Your guess` has exactly one option marked `[x]`' },
  { id: 'check.count', severity: 'error', group: 'Lesson', text: '`## Check yourself` has 3 questions (5 in a `review` lesson)' },
  { id: 'check.shape', severity: 'error', group: 'Lesson', text: 'Each check question is a numbered item with an indented task list of 2 to 4 options and an indented blockquote that explains' },
  { id: 'check.answer', severity: 'error', group: 'Lesson', text: 'Each check question has exactly one option marked `[x]`' },
  { id: 'tryit.plan', severity: 'error', group: 'Lesson', text: '`## Try it` has exercise text and ends with `**If:**`, `**Then:**`, `**If that fails:**`, in this order, each once and not empty' },
  { id: 'tryit.words', severity: 'error', group: 'Lesson', text: 'The exercise in `## Try it` (without the three plan lines) has at most 200 words' },
  { id: 'takeaway.one-sentence', severity: 'warning', group: 'Lesson', text: '`## Takeaway` is one sentence' },
  { id: 'figure.count', severity: 'error', group: 'Lesson', text: 'At most one figure, inside `## Lesson`' },
  { id: 'figure.schema', severity: 'error', group: 'Lesson', text: 'The figure is valid YAML with the keys, counts and lengths of its type, and no other key' },
  { id: 'dialogue.form', severity: 'error', group: 'Lesson', text: 'In a dialogue blockquote, every line starts with `**Name:**` and has text after it' },

  // -------------------------------------------------------------------------------- sourcing
  { id: 'source.footnote-undefined', severity: 'error', group: 'Sourcing', text: 'Every footnote mark has a definition under `## Sources`' },
  { id: 'source.footnote-unused', severity: 'warning', group: 'Sourcing', text: 'Every definition under `## Sources` is used by a mark or by the figure' },
  { id: 'source.card-missing', severity: 'error', group: 'Sourcing', text: 'Every footnote ID is a card in `evidence/sources/`' },
  { id: 'source.sources-form', severity: 'error', group: 'Sourcing', text: '`## Sources` holds only footnote definitions, each ID once, and no definition stands elsewhere' },
  { id: 'source.definition-url', severity: 'error', group: 'Sourcing', text: 'A definition carries the `url` of its card' },
  { id: 'source.definition-citation', severity: 'warning', group: 'Sourcing', text: 'A definition repeats the `citation` of its card' },
  { id: 'source.number-unsourced', severity: 'error', group: 'Sourcing', text: 'A paragraph of `## Lesson` with a percentage, an "N in M", a count of people or a number of 3 digits or more (not a year or a clock time) carries a footnote mark' },
  { id: 'source.number-outside-lesson', severity: 'warning', group: 'Sourcing', text: 'A percentage, an "N in M" or a count of people outside `## Lesson` carries a footnote mark too' },
  { id: 'source.figure-source', severity: 'error', group: 'Sourcing', text: 'A `bars` figure, or any figure whose text holds such a number, has a `source`; the `source` is defined under `## Sources`' },
  { id: 'source.evidence-type', severity: 'error', group: 'Sourcing', text: '`evidence: trial` or `guideline` cites at least one card of type `study`, `review` or `guideline`' },
  { id: 'source.book-as-proof', severity: 'warning', group: 'Sourcing', text: 'A `book` card is not cited in a sentence with "shows", "proves" or "found"' },
  { id: 'card.schema', severity: 'error', group: 'Sourcing', text: 'A source card is valid YAML with every key, of the right type, and no other key' },
  { id: 'card.id', severity: 'error', group: 'Sourcing', text: 'A card `id` matches `^[a-z0-9]+(-[a-z0-9]+)*$` and its file name' },
  { id: 'card.url', severity: 'error', group: 'Sourcing', text: 'A card `url` is an `https://` address' },
  { id: 'card.extract-words', severity: 'error', group: 'Sourcing', text: 'Each extract of a card has at most 60 words' },
  { id: 'card.unused', severity: 'warning', group: 'Sourcing', text: 'Every card is cited by a lesson (whole-repo runs only)' },
  { id: 'card.abstract-cited', severity: 'note', group: 'Sourcing', text: 'Lists each lesson that cites a card opened as an abstract, for the source checker' },

  // --------------------------------------------------------------------------------- wording
  { id: 'wording.banned-claim', severity: 'error', group: 'Wording', text: 'None of: "8 seconds" near "attention", "goldfish", "dopamine", "detox", "21 days", "rewire", "hijack", "96, 144 or 150 times a day"' },
  { id: 'wording.label', severity: 'error', group: 'Wording', text: 'No label on a person: "addict" or "addicted" outside a quotation, "zombie", "glued", "hooked", "junkie"' },
  { id: 'wording.vague-source', severity: 'error', group: 'Wording', text: 'None of: "studies show", "research shows", "research suggests", "experts agree"' },
  { id: 'wording.filler', severity: 'error', group: 'Wording', text: 'None of: "in this lesson we will", "it is important to remember", "the dangers of screens", "before it is too late"' },
  { id: 'wording.blue-light', severity: 'warning', group: 'Wording', text: '"Blue light" is flagged for the source checker (once per lesson)' },
  { id: 'wording.addiction', severity: 'warning', group: 'Wording', text: '"Addiction" or "addictive" outside a quotation is flagged: only as the reader\'s own question or a source\'s word (once per lesson)' },
  { id: 'wording.exclamation', severity: 'error', group: 'Wording', text: 'No exclamation mark' },
  { id: 'wording.emoji', severity: 'error', group: 'Wording', text: 'No emoji' },
  { id: 'wording.dash', severity: 'error', group: 'Wording', text: 'No em dash, and no en dash between spaces' },
  { id: 'wording.hyphen-dash', severity: 'warning', group: 'Wording', text: 'No hyphen between spaces and no `--` used as a dash' },
  { id: 'wording.contrast-tic', severity: 'warning', group: 'Wording', text: '"This is not X. It is Y." appears at most once in a lesson' },
  { id: 'wording.long-sentence', severity: 'warning', group: 'Wording', text: 'No sentence over 30 words' },
  { id: 'wording.average-sentence', severity: 'warning', group: 'Wording', text: 'Sentences of `## Lesson`, `## Try it` and `## Takeaway` average 20 words or fewer' },

  // ------------------------------------------------------------------------------------ help
  { id: 'help.number', severity: 'error', group: 'Help', text: 'No digits in `## Get help` and no phone or help-line number anywhere in a lesson' },
  { id: 'help.wording', severity: 'error', group: 'Help', text: '`## Get help` holds the fixed sentence of its language from `docs/help-wording.md`' },
  { id: 'help.footnote', severity: 'error', group: 'Help', text: 'A `## Get help` that comes first (help first) carries no footnote mark' },
  { id: 'help.first-shape', severity: 'error', group: 'Help', text: 'A `## Get help` that comes first holds paragraphs, plain lists and inline text only: no heading, blockquote, task list, table, code, image, rule, hard break, nested list or indented line' },

  // ---------------------------------------------------------------------------- translations
  { id: 'translation.missing', severity: 'error', group: 'Translations', text: 'Every English `course.yml` and lesson has a file in each locale of `catalog.yml`' },
  { id: 'translation.orphan', severity: 'error', group: 'Translations', text: 'Every translation file has an English file, in a locale of `catalog.yml`' },
  { id: 'translation.schema', severity: 'error', group: 'Translations', text: 'A translated lesson has front matter `id`, `title`, `summary`, `goal`, `source_hash`, `translated`, and no other key' },
  { id: 'translation.course', severity: 'error', group: 'Translations', text: 'A translated `course.yml` holds the text fields and `source_hash` only, with the same modules, goals, badges and challenges' },
  { id: 'translation.hash', severity: 'error', group: 'Translations', text: '`source_hash` is the hash of the English file as it is now' },
  { id: 'translation.headings', severity: 'error', group: 'Translations', text: 'The same reserved headings as the English lesson, `## Sources` apart, and `## Get help` in the same place (first, or after `## Takeaway`)' },
  { id: 'translation.sources', severity: 'error', group: 'Translations', text: 'No `## Sources` section and no footnote definition' },
  { id: 'translation.guess', severity: 'error', group: 'Translations', text: 'The same number of guess options, with `[x]` in the same place' },
  { id: 'translation.check', severity: 'error', group: 'Translations', text: 'The same number of check questions and options, with `[x]` in the same places' },
  { id: 'translation.figure', severity: 'error', group: 'Translations', text: 'The same figure: keys in English, same `type`, counts, numbers, `source`, caption or not, and place' },
  { id: 'translation.footnotes', severity: 'error', group: 'Translations', text: 'The same footnote marks' },
  { id: 'translation.plan', severity: 'error', group: 'Translations', text: 'The plan keys stay in English: `**If:**`, `**Then:**`, `**If that fails:**`' },
  { id: 'translation.shape', severity: 'error', group: 'Translations', text: 'The same number of `###` headings, table rows and dialogue lines in `## Lesson`' },
  { id: 'translation.length', severity: 'warning', group: 'Translations', text: 'The translation has between 60% and 170% of the English word count' },
];

export const RULE_BY_ID = new Map(RULES.map((rule) => [rule.id, rule]));

/** The Markdown table of every check, as docs/format.md prints it (`node scripts/check.mjs --rules`). */
export function rulesTable() {
  const rows = ['| Rule | Level | What it checks |', '| --- | --- | --- |'];
  let group = '';
  for (const rule of RULES) {
    if (rule.group !== group) {
      group = rule.group;
      rows.push(`| **${group}** | | |`);
    }
    const level = rule.draft ? 'error (warning in a draft)' : rule.severity;
    rows.push(`| \`${rule.id}\` | ${level} | ${rule.text} |`);
  }
  return rows.join('\n');
}
