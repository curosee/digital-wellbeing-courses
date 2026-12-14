#!/usr/bin/env node
// check: validates the course repository. Exits 1 on errors; warnings and notes are printed.
//
// Usage: node scripts/check.mjs [--course <id>] [--translations] [--json] [--strict] [--quiet]
//                               [--root <dir>] [--rules]
//   --course <id>    report one course only (with the catalogue and the cards it cites)
//   --translations   check translations too; this is on by itself once catalog.yml says
//                    `translations: required`
//   --json           print { findings: [{ file, line, rule, message, severity }], summary }
//   --strict         warnings fail too
//   --quiet          print errors and the summary only
//   --root <dir>     check another tree (the tests use scripts/fixtures/…)
//   --rules          print the table of every rule (docs/format.md copies it) and stop
//
// What is checked: scripts/lib/rules.mjs, one line per rule. How a lesson is written:
// docs/format.md.
import path from 'node:path';
import { parseArgs } from 'node:util';
import { TOOL_ROOT, checkRepo } from './lib/check.mjs';
import { rulesTable } from './lib/rules.mjs';

const { values: args } = parseArgs({
  options: {
    course: { type: 'string' },
    translations: { type: 'boolean', default: false },
    json: { type: 'boolean', default: false },
    strict: { type: 'boolean', default: false },
    quiet: { type: 'boolean', default: false },
    root: { type: 'string' },
    rules: { type: 'boolean', default: false },
  },
});

if (args.rules) {
  console.log(rulesTable());
  process.exit(0);
}

const root = args.root ? path.resolve(args.root) : TOOL_ROOT;
const { findings, summary } = checkRepo({ root, course: args.course ?? null, translations: args.translations ? true : null });
const failed = summary.errors > 0 || (args.strict && summary.warnings > 0);

if (args.json) {
  console.log(JSON.stringify({ findings, summary }, null, 2));
} else {
  const label = { error: 'error  ', warning: 'warning', note: 'note   ' };
  for (const finding of findings) {
    if (args.quiet && finding.severity !== 'error') continue;
    console.log(`${finding.file}:${finding.line}  ${label[finding.severity]}  ${finding.rule}  ${finding.message}`);
  }
  if (findings.length > 0) console.log('');
  const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;
  console.log(
    `check: ${plural(summary.errors, 'error')}, ${plural(summary.warnings, 'warning')}, ${plural(summary.notes, 'note')} in ${plural(summary.files, 'file')}` +
      `${args.course ? ` (course ${args.course})` : ''}; translations ${summary.translations ? 'checked' : 'not checked'}.`,
  );
  if (failed) console.log('Each line gives the file, the line, the rule and what to do. Rules: docs/format.md.');
}
process.exit(failed ? 1 : 0);
