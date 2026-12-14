#!/usr/bin/env node
// new-lesson: writes the skeleton of a lesson, with the sections its format needs.
// Every line to write is marked TODO; the check fails until none is left.
//
// Usage: node scripts/new-lesson.mjs <lesson-id> <format> [--root <dir>]
//   <lesson-id>  like p1-m2-l3; the file goes to courses/p1/lessons/p1-m2-l3.md
//   <format>     see | skill | setup | verdict | experiment | review
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { TOOL_ROOT } from './lib/check.mjs';
import { FORMATS, REQUIRED_SECTIONS } from './lib/lesson.mjs';

const LESSON_SHAPE = {
  see: 'TODO A scene the reader lives. Then one idea, with a figure if it teaches. Then what to look for. Between three hundred and fifty and six hundred and fifty words.',
  skill: 'TODO A scene. Then a dialogue of several turns, with the turn that goes wrong and its repair. Then the two or three moves, named. Between three hundred and fifty and six hundred and fifty words.',
  setup: 'TODO Numbered steps for the setting, rule or routine. Then what to do when the app or the person does not cooperate. Between three hundred and fifty and six hundred and fifty words.',
  verdict: 'TODO The claim as people hear it. What was studied and what was not: who, how many, how strong the result is. What to do meanwhile. Between three hundred and fifty and six hundred and fifty words.',
  experiment: 'TODO What to try for 5 to 7 days. How to note it on paper. How to decide: keep, adjust or drop. Between three hundred and fifty and six hundred and fifty words.',
  review: 'TODO Recall of the course. The first measure, taken again. The next step. Between three hundred and fifty and six hundred and fifty words.',
};

const question = (n) => `${n}. TODO A question that tests the goal: what would you do, which sentence is better, what comes first
   - [ ] TODO a wrong answer
   - [x] TODO the right answer
   - [ ] TODO a wrong answer

   > TODO Why. Each explanation teaches.`;

const SECTIONS = {
  'Your guess': () => `## Your guess

TODO One question about the main point of the lesson

- [ ] TODO a wrong answer
- [x] TODO the right answer
- [ ] TODO a wrong answer

> TODO Why, in one or two sentences, without giving the whole lesson away.`,
  Lesson: (format) => `## Lesson

${LESSON_SHAPE[format]}`,
  'Try it': () => `## Try it

TODO One exercise, at most 200 words, done away from the lesson. Free, this week, no purchase.

**If:** TODO a moment the reader will meet

**Then:** TODO the one action

**If that fails:** TODO what to do when the app, the child or the day does not cooperate`,
  'Check yourself': (format) => `## Check yourself

${Array.from({ length: format === 'review' ? 5 : 3 }, (_, index) => question(index + 1)).join('\n\n')}`,
  Takeaway: () => `## Takeaway

TODO One sentence the reader could repeat to someone else.`,
};

/** The skeleton of a lesson file. */
export function skeleton(lessonId, format, today = new Date().toISOString().slice(0, 10)) {
  const withSources = format !== 'experiment' && format !== 'review';
  const sections = REQUIRED_SECTIONS[format].map((heading) => SECTIONS[heading](format));
  if (withSources) {
    sections.push(`## Sources

[^TODO-card-id]: TODO The citation and the url of the card, copied from evidence/sources/. One line per card; put the mark where the claim stands.`);
  }
  return `---
id: ${lessonId}
title: TODO A plain statement of what the lesson does or shows
summary: TODO One or two sentences for the course page
format: ${format}
goal: TODO One sentence that starts with a verb you can check (name, choose, say, plan, count)
minutes: 3
evidence: ${withSources ? 'link' : 'view'}
reviewed: ${today}
---

${sections.join('\n\n')}
`;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: args, positionals } = parseArgs({ options: { root: { type: 'string' } }, allowPositionals: true });
  const [lessonId, format] = positionals;
  const match = /^([a-z][0-9])-m[1-9][0-9]?-l[1-9][0-9]?$/.exec(lessonId ?? '');
  if (!match || !FORMATS.includes(format)) {
    console.error(`Usage: node scripts/new-lesson.mjs <lesson-id> <format>\n  <lesson-id>  like p1-m2-l3\n  <format>     ${FORMATS.join(' | ')}`);
    process.exit(2);
  }
  const root = args.root ? path.resolve(args.root) : TOOL_ROOT;
  const relative = path.join('courses', match[1], 'lessons', `${lessonId}.md`);
  const file = path.join(root, relative);
  if (existsSync(file)) {
    console.error(`new-lesson: ${relative} exists already. Nothing was written.`);
    process.exit(1);
  }
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, skeleton(lessonId, format));
  console.log(`new-lesson: wrote ${relative}`);
  console.log(`Next: list "${lessonId}" under its module in courses/${match[1]}/course.yml, replace every TODO, set evidence, then run: npm run check -- --course ${match[1]}`);
}
