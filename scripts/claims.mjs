#!/usr/bin/env node
// claims: prints the claims register of a course, the list a source checker works through.
// One row per sentence that carries a footnote mark or a number, and one per figure with a
// source. The register is generated from the lessons and the cards; never write it by hand.
//
// Usage: node scripts/claims.mjs [--course <id>] [--write] [--root <dir>]
//   (no flag)        CSV on standard output, all courses
//   --course <id>    one course only
//   --write          write reviews/<course>/_claims.csv for each course instead
//
// Columns: course, lesson, line, section, sentence, cards, opened, note.
//   cards   the card ids of the sentence (or of its paragraph), separated by spaces
//   opened  each card's `opened` value: `full` or `abstract` (or `no card`)
//   note    `footnote elsewhere in the paragraph` or `NO FOOTNOTE`, when the sentence holds a
//           number and no mark of its own
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { TOOL_ROOT, checkRepo } from './lib/check.mjs';
import { figureTexts, unitsOf } from './lib/lesson.mjs';
import { claimNumbers, splitSentences, withoutMarks } from './lib/text.mjs';

const HEADER = ['course', 'lesson', 'line', 'section', 'sentence', 'cards', 'opened', 'note'];
const marksIn = (value) => [...value.matchAll(/\[\^([^\]\s]{1,80})\]/g)].map((match) => match[1]);
const cell = (value) => (/[",\n]/.test(String(value)) ? `"${String(value).replace(/"/g, '""')}"` : String(value));

/** The rows of one course: arrays in the order of HEADER. */
export function claimsOf(course, cards) {
  const opened = (ids) => ids.map((id) => `${id}=${cards.get(id)?.data?.opened ?? 'no card'}`).join(' ');
  const rows = [];
  for (const module of course.modules) {
    for (const lessonId of module.lessons) {
      const lesson = course.lessons?.get(lessonId);
      if (!lesson?.body) continue;
      for (const section of lesson.body.sections) {
        if (section.heading === 'Sources' || section.heading === 'Get help') continue;
        for (const unit of unitsOf(section.lines)) {
          const unitMarks = [...new Set(marksIn(unit.text))];
          for (const sentence of splitSentences(unit.text)) {
            const own = [...new Set(marksIn(sentence.text))];
            const numbers = claimNumbers(sentence.text, { big: section.heading === 'Lesson' });
            if (own.length === 0 && numbers.length === 0) continue;
            const ids = own.length > 0 ? own : unitMarks;
            const note = own.length > 0 ? '' : unitMarks.length > 0 ? 'footnote elsewhere in the paragraph' : 'NO FOOTNOTE';
            const shown = withoutMarks(sentence.text).replace(/\s+/g, ' ').replace(/\s+([.?!,;:])/g, '$1').trim();
            rows.push([course.folder, lessonId, unit.lineAt(sentence.start), section.heading, shown, ids.join(' '), opened(ids), note]);
          }
        }
        const figure = section.heading === 'Lesson' ? lesson.body.figure : undefined;
        if (figure?.data && typeof figure.data === 'object') {
          const source = typeof figure.data.source === 'string' ? [figure.data.source] : [];
          const numbers = figureTexts(figure.data).flatMap((value) => claimNumbers(value));
          if (source.length > 0 || numbers.length > 0 || figure.data.type === 'bars') {
            rows.push([course.folder, lessonId, figure.line, 'Lesson (figure)', `Figure: ${figure.data.title ?? ''}`, source.join(' '), opened(source), source.length > 0 ? '' : 'NO FOOTNOTE']);
          }
        }
      }
    }
  }
  return rows.sort((a, b) => a[1].localeCompare(b[1], 'en', { numeric: true }) || a[2] - b[2]);
}

export const toCsv = (rows) => [HEADER, ...rows].map((row) => row.map(cell).join(',')).join('\n') + '\n';

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { values: args } = parseArgs({
    options: { course: { type: 'string' }, write: { type: 'boolean', default: false }, root: { type: 'string' } },
  });
  const root = args.root ? path.resolve(args.root) : TOOL_ROOT;
  const { courses, cards } = checkRepo({ root });
  const chosen = courses.filter((course) => course.data && (!args.course || course.folder === args.course));
  if (args.course && chosen.length === 0) {
    console.error(`claims: there is no course "${args.course}" under ${path.join(root, 'courses')}`);
    process.exit(1);
  }
  if (args.write) {
    for (const course of chosen) {
      const file = path.join(root, 'reviews', course.folder, '_claims.csv');
      mkdirSync(path.dirname(file), { recursive: true });
      const rows = claimsOf(course, cards);
      writeFileSync(file, toCsv(rows));
      console.log(`claims: ${rows.length} rows in ${path.relative(root, file)}`);
    }
  } else {
    process.stdout.write(toCsv(chosen.flatMap((course) => claimsOf(course, cards))));
  }
}
