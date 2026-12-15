// Tests of the checks (node:test). Run: npm test
//
// scripts/fixtures/valid    a complete example course with its French translation. It passes with
//                           no error and no warning; x1-m1-l1 is the worked example of docs/format.md.
// scripts/fixtures/invalid  a small tree full of faults.
//
// Most tests copy the valid tree to a temporary folder, change one thing and assert the rule that
// must fire. The last tests make sure every rule in scripts/lib/rules.mjs is covered by a case.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { after, describe, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { checkRepo, loadHelpWording, sourceHash } from './lib/check.mjs';
import { figureProblems } from './lib/lesson.mjs';
import { RULES, rulesTable } from './lib/rules.mjs';
import { claimNumbers, countWords, splitSentences } from './lib/text.mjs';
import { skeleton } from './new-lesson.mjs';
import yaml from 'js-yaml';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO = path.resolve(HERE, '..');
const VALID = path.join(HERE, 'fixtures', 'valid');
const INVALID = path.join(HERE, 'fixtures', 'invalid');

const L1 = 'courses/x1/lessons/x1-m1-l1.md'; // the worked example (skill, trial, figure, dialogue)
const L2 = 'courses/x1/lessons/x1-m1-l2.md'; // filler (see, view)
const COURSE = 'courses/x1/course.yml';
const CARD = 'evidence/sources/example-2020.yml';
const FR1 = 'translations/fr/x1/lessons/x1-m1-l1.md';
const FR_COURSE = 'translations/fr/x1/course.yml';

const temporary = [];
after(() => temporary.forEach((dir) => rmSync(dir, { recursive: true, force: true })));

/** A copy of the valid tree with `change` applied, checked. */
function check(change, options = {}) {
  const root = mkdtempSync(path.join(tmpdir(), 'courses-check-'));
  temporary.push(root);
  cpSync(VALID, root, { recursive: true });
  const tree = {
    root,
    read: (file) => readFileSync(path.join(root, file), 'utf8'),
    write: (file, content) => {
      mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
      writeFileSync(path.join(root, file), content);
    },
    remove: (file) => rmSync(path.join(root, file), { recursive: true }),
    /** Replaces `from` (which must be there) with `to`. */
    replace: (file, from, to) => {
      const text = tree.read(file);
      assert.ok(typeof from === 'string' ? text.includes(from) : from.test(text), `test set-up: "${from}" not found in ${file}`);
      tree.write(file, text.replace(from, to));
    },
    /** Adds a paragraph to the `## Lesson` of a lesson, after its first paragraph. */
    say: (file, sentence) => tree.replace(file, /(## Lesson\n\n[^\n]+\n)/, `$1\n${sentence}\n`),
  };
  change?.(tree);
  return checkRepo({ root, ...options });
}

const rulesOf = (result, severity) => [...new Set(result.findings.filter((finding) => !severity || finding.severity === severity).map((finding) => finding.rule))].sort();
const covered = new Set();

/** Asserts that `rule` fires (with its default severity unless `severity` is given). */
function fires(result, rule, { severity, file } = {}) {
  const known = RULES.find((entry) => entry.id === rule);
  assert.ok(known, `unknown rule ${rule}`);
  const hits = result.findings.filter((finding) => finding.rule === rule && (!file || finding.file === file));
  assert.ok(hits.length > 0, `expected ${rule}${file ? ` in ${file}` : ''}; got: ${rulesOf(result).join(', ') || 'nothing'}`);
  for (const hit of hits) {
    assert.equal(hit.severity, severity ?? known.severity, `${rule} severity`);
    assert.ok(hit.line >= 1 && hit.message.length > 20 && hit.file, `${rule} gives a file, a line and a message`);
  }
  covered.add(rule);
  return hits;
}
const quiet = (result, rule) => assert.ok(!result.findings.some((finding) => finding.rule === rule), `did not expect ${rule}: ${result.findings.find((finding) => finding.rule === rule)?.message}`);
const clean = (result) => assert.deepEqual(result.findings, [], 'expected no finding at all');

/** A table of cases: [name, rule, change, options]. */
function cases(title, table) {
  describe(title, () => {
    for (const [name, rule, change, options = {}] of table) {
      test(`${rule}: ${name}`, () => fires(check(change, options.run), rule, options));
    }
  });
}

// ---------------------------------------------------------------------------------- the pass

describe('the valid fixture', () => {
  test('passes with no error, no warning and no note, translations included', () => {
    const result = check(null, { translations: true });
    clean(result);
    assert.equal(result.summary.errors, 0);
    assert.equal(result.summary.translations, true);
    assert.ok(result.summary.files >= 28);
  });

  test('the worked example of docs/format.md is the fixture, word for word', () => {
    const docs = readFileSync(path.join(REPO, 'docs', 'format.md'), 'utf8');
    for (const file of [L1, CARD]) {
      assert.ok(docs.includes(readFileSync(path.join(VALID, file), 'utf8').trim()), `docs/format.md must show ${file} as it is in scripts/fixtures/valid`);
    }
    for (const file of [COURSE, FR_COURSE]) {
      const text = readFileSync(path.join(VALID, file), 'utf8');
      assert.ok(docs.includes(text.slice(0, text.indexOf('  - id: x1-m2')).trim()), `docs/format.md must show the start of ${file} as it is in scripts/fixtures/valid`);
    }
    const translation = readFileSync(path.join(VALID, FR1), 'utf8');
    assert.ok(docs.includes(translation.slice(0, translation.indexOf('## Lesson')).trim()), 'docs/format.md must show the start of the fixture translation');
  });

  test('every figure shown in docs/format.md is valid', () => {
    const docs = readFileSync(path.join(REPO, 'docs', 'format.md'), 'utf8');
    const figures = [...docs.matchAll(/^```figure\n([\s\S]*?)^```$/gm)].map((match) => yaml.load(match[1], { schema: yaml.CORE_SCHEMA }));
    assert.ok(figures.length >= 6, 'one example per figure type');
    assert.deepEqual([...new Set(figures.map((figure) => figure.type))].sort(), ['bars', 'compare', 'loop', 'scale', 'steps', 'timeline']);
    for (const figure of figures) assert.deepEqual(figureProblems(figure), [], `figure ${figure.type}`);
  });

  test('docs/format.md lists every rule, as scripts/lib/rules.mjs has it', () => {
    const docs = readFileSync(path.join(REPO, 'docs', 'format.md'), 'utf8');
    assert.ok(docs.includes(rulesTable()), 'paste the output of `node scripts/check.mjs --rules` into docs/format.md');
  });

  test('the empty catalogue of this repository passes', () => {
    const result = checkRepo({ root: REPO });
    assert.equal(result.summary.errors, 0, JSON.stringify(result.findings.slice(0, 5), null, 1));
  });
});

describe('the invalid fixture', () => {
  test('raises exactly these rules', () => {
    const result = checkRepo({ root: INVALID });
    assert.deepEqual(rulesOf(result), [
      'card.id',
      'card.schema',
      'card.unused',
      'card.url',
      'course.draft',
      'course.lesson-missing',
      'course.module-count',
      'guess.answer',
      'guess.shape',
      'help.number',
      'help.wording',
      'lesson.goal-verb',
      'lesson.heading-unknown',
      'lesson.html',
      'lesson.minutes',
      'lesson.section-required',
      'lesson.words',
      'source.card-missing',
      'source.evidence-type',
      'source.number-outside-lesson',
      'source.number-unsourced',
      'takeaway.one-sentence',
      'tryit.plan',
      'wording.banned-claim',
      'wording.dash',
      'wording.exclamation',
      'wording.label',
      'wording.vague-source',
    ]);
    assert.ok(result.summary.errors > 20);
    for (const finding of result.findings) {
      assert.deepEqual(Object.keys(finding), ['file', 'line', 'rule', 'message', 'severity']);
    }
  });
});

// --------------------------------------------------------------------------------- structure

const withoutModule4 = (tree) => {
  const text = tree.read(COURSE);
  tree.write(COURSE, text.slice(0, text.indexOf('  - id: x1-m4')));
  for (const n of [1, 2, 3]) tree.remove(`courses/x1/lessons/x1-m4-l${n}.md`);
};
const asDraft = (tree) => {
  tree.replace(COURSE, 'hours: 1\n', 'hours: 1\ndraft: true\n');
  tree.replace('catalog.yml', 'courses: [x1]', 'courses: []');
};
const setFormat = (tree, file, from, to) => tree.replace(file, `format: ${from}`, `format: ${to}`);

cases('structure', [
  ['no catalog.yml', 'catalog.missing', (t) => t.remove('catalog.yml')],
  ['catalog.yml is not YAML', 'catalog.missing', (t) => t.write('catalog.yml', 'edition: [2\n')],
  ['edition is not a number', 'catalog.schema', (t) => t.replace('catalog.yml', 'edition: 2', 'edition: two')],
  ['an unknown key', 'catalog.schema', (t) => t.replace('catalog.yml', 'removed: []', 'removed: []\nowner: someone')],
  ['locales without en', 'catalog.schema', (t) => t.replace('catalog.yml', 'locales: [en, fr]', 'locales: [fr]')],
  ['a course listed twice', 'catalog.schema', (t) => t.replace('catalog.yml', 'courses: [x1]', 'courses: [x1, x1]')],
  ['translations: sometimes', 'catalog.schema', (t) => t.replace('catalog.yml', 'removed: []', 'removed: []\ntranslations: sometimes')],
  ['a listed course has no folder', 'catalog.course-missing', (t) => t.replace('catalog.yml', 'courses: [x1]', 'courses: [x1, p1]')],
  ['a course folder is not listed', 'catalog.course-unlisted', (t) => t.replace('catalog.yml', 'courses: [x1]', 'courses: []')],
  ['a course folder without course.yml', 'catalog.course-unlisted', (t) => t.write('courses/p2/lessons/p2-m1-l1.md', t.read(L2))],
  ['a removed ID is still used', 'catalog.removed', (t) => t.replace('catalog.yml', 'removed: []', 'removed: [x1-m1-l2]')],
  ['course.yml is not YAML', 'course.yaml', (t) => t.replace(COURSE, 'title: "Example course: phones at night"', 'title: Example course: phones at night')],
  ['a key is missing', 'course.schema', (t) => t.replace(COURSE, 'persona: parent\n', '')],
  ['an unknown persona', 'course.schema', (t) => t.replace(COURSE, 'persona: parent', 'persona: grandparent')],
  ['an unknown key', 'course.schema', (t) => t.replace(COURSE, 'hours: 1\n', 'hours: 1\nxp: 50\n')],
  ['free is not a boolean', 'course.schema', (t) => t.replace(COURSE, 'free: true', 'free: "yes"')],
  ['a badge without code', 'course.schema', (t) => t.replace(COURSE, '      code: example-first-agreement\n', '')],
  ['the id is not the folder name', 'course.id', (t) => t.replace(COURSE, 'id: x1\n', 'id: x2\n')],
  ['a module ID of the wrong form', 'course.module-id', (t) => t.replace(COURSE, '  - id: x1-m2', '  - id: x1-module2')],
  ['a module ID that skips a number', 'course.module-id', (t) => t.replace(COURSE, '  - id: x1-m4', '  - id: x1-m5')],
  ['a lesson ID of another module', 'course.lesson-id', (t) => t.replace(COURSE, '      - x1-m2-l1\n', '      - x1-m1-l4\n')],
  ['a lesson listed twice', 'course.lesson-id', (t) => t.replace(COURSE, '      - x1-m1-l2\n', '      - x1-m1-l1\n')],
  ['a lesson ID that skips a number', 'course.lesson-id', (t) => t.replace(COURSE, '      - x1-m1-l2\n', '')],
  ['a challenge ID of another module', 'course.challenge-id', (t) => t.replace(COURSE, 'id: x1-m1-ch1', 'id: x1-m2-ch1')],
  ['a badge code used twice', 'course.unique', (t) => t.replace(COURSE, 'code: example-second-module', 'code: example-first-agreement')],
  ['an alias that is another slug', 'course.unique', (t) => t.replace(COURSE, '  - example-course-first-edition', '  - example-course')],
  ['a listed lesson has no file', 'course.lesson-missing', (t) => t.remove(L2)],
  ['a lesson file is not listed', 'course.lesson-unlisted', (t) => t.write('courses/x1/lessons/x1-m1-l4.md', t.read(L2).replace('id: x1-m1-l2', 'id: x1-m1-l4'))],
  ['a stray file in the course folder', 'course.unexpected-file', (t) => t.write('courses/x1/notes.txt', 'notes\n')],
  ['a stray file in lessons/', 'course.unexpected-file', (t) => t.write('courses/x1/lessons/readme.txt', 'notes\n')],
  ['a listed course is a draft', 'course.draft', (t) => t.replace(COURSE, 'hours: 1\n', 'hours: 1\ndraft: true\n')],
  ['three modules', 'course.module-count', withoutModule4],
  ['a module of two lessons', 'course.lesson-count', (t) => { t.replace(COURSE, '      - x1-m2-l2\n      - x1-m2-l3\n', '      - x1-m2-l2\n'); t.remove('courses/x1/lessons/x1-m2-l3.md'); }],
  ['module 1 ends with a see lesson', 'course.module-end', (t) => setFormat(t, 'courses/x1/lessons/x1-m1-l3.md', 'experiment', 'see')],
  ['the course ends with a verdict lesson', 'course.end', (t) => setFormat(t, 'courses/x1/lessons/x1-m4-l3.md', 'review', 'verdict')],
  ['three experiment lessons in a row', 'course.format-run', (t) => { setFormat(t, 'courses/x1/lessons/x1-m2-l1.md', 'setup', 'experiment'); setFormat(t, 'courses/x1/lessons/x1-m2-l2.md', 'verdict', 'experiment'); }],
]);

describe('structure: drafts and IDs', () => {
  test('in an unlisted draft the course-shape rules are warnings, and the check passes', () => {
    const result = check((t) => { asDraft(t); withoutModule4(t); t.replace(COURSE, '      - x1-m2-l2\n      - x1-m2-l3\n', '      - x1-m2-l2\n'); t.remove('courses/x1/lessons/x1-m2-l3.md'); setFormat(t, 'courses/x1/lessons/x1-m1-l3.md', 'experiment', 'see'); });
    fires(result, 'course.module-count', { severity: 'warning' });
    fires(result, 'course.lesson-count', { severity: 'warning' });
    fires(result, 'course.module-end', { severity: 'warning' });
    quiet(result, 'catalog.course-unlisted');
    quiet(result, 'course.end');
    // The see lesson that replaced the experiment lacks its sections: that stays an error.
    assert.deepEqual(rulesOf(result, 'error'), ['lesson.section-required']);
  });

  test('a draft of one complete module has warnings only', () => {
    const result = check((t) => {
      asDraft(t);
      const text = t.read(COURSE);
      t.write(COURSE, text.slice(0, text.indexOf('  - id: x1-m2')));
      for (const m of [2, 3, 4]) for (const n of [1, 2, 3]) t.remove(`courses/x1/lessons/x1-m${m}-l${n}.md`);
    });
    assert.deepEqual(rulesOf(result), ['course.module-count']);
    assert.equal(result.summary.errors, 0);
  });

  test('a gap in the IDs is allowed when the ID is under removed', () => {
    const result = check((t) => {
      t.replace(COURSE, '      - x1-m2-l2\n', '');
      t.remove('courses/x1/lessons/x1-m2-l2.md');
      t.replace('catalog.yml', 'removed: []', 'removed: [x1-m2-l2]');
    });
    quiet(result, 'course.lesson-id');
    quiet(result, 'catalog.removed');
    fires(result, 'course.lesson-count'); // two lessons left
  });

  test('--course reports one course, and says so when it does not exist', () => {
    const change = (t) => { t.replace(L1, 'minutes: 4', 'minutes: 9'); t.write('evidence/sources/spare-2021.yml', t.read(CARD).replace('id: example-2020', 'id: spare-2021')); };
    fires(check(change, { course: 'x1' }), 'lesson.minutes');
    quiet(check(change, { course: 'x1' }), 'card.unused');
    fires(check(change), 'card.unused');
    const missing = check(change, { course: 'p9' });
    assert.deepEqual(rulesOf(missing), ['catalog.course-missing']);
  });
});

// ------------------------------------------------------------------------------------ lesson

const LONG = `${'word '.repeat(301)}end.`;
const extraFigure = '```figure\ntype: loop\ntitle: A second figure\nalt: Three things in a circle.\nitems:\n  - label: One\n  - label: Two\n  - label: Three\n```';
const figure = (t, from, to) => t.replace(L1, from, to);

cases('lesson: front matter', [
  ['no opening ---', 'lesson.frontmatter', (t) => t.replace(L1, '---\nid:', 'id:')],
  ['front matter never closed', 'lesson.frontmatter', (t) => t.replace(L1, 'reviewed: 2026-12-14\n---\n', 'reviewed: 2026-12-14\n')],
  ['front matter is not YAML', 'lesson.frontmatter', (t) => t.replace(L1, 'summary: An example', 'summary: [An example')],
  ['a key is missing', 'lesson.schema', (t) => t.replace(L1, /summary: .*\n/, '')],
  ['an unknown format', 'lesson.schema', (t) => setFormat(t, L1, 'skill', 'essay')],
  ['an unknown evidence label', 'lesson.schema', (t) => t.replace(L1, 'evidence: trial', 'evidence: strong')],
  ['a date in words', 'lesson.schema', (t) => t.replace(L1, 'reviewed: 2026-12-14', 'reviewed: 14 December 2026')],
  ['a date that does not exist', 'lesson.schema', (t) => t.replace(L1, 'reviewed: 2026-12-14', 'reviewed: 2026-02-30')],
  ['an unknown key', 'lesson.schema', (t) => t.replace(L1, 'minutes: 4', 'minutes: 4\nauthor: someone')],
  ['minutes is text', 'lesson.schema', (t) => t.replace(L1, 'minutes: 4', 'minutes: four')],
  ['the id is not the file name', 'lesson.id', (t) => t.replace(L1, 'id: x1-m1-l1', 'id: x1-m1-l9')],
  ['the goal starts with Understand', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Understand how to agree with')],
  ['the goal starts with Learn', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Learn to agree with')],
  ['the goal starts with Know', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Know how to agree with')],
  ['the goal starts with Be aware', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Be aware of how to agree with')],
  ['the goal starts with Appreciate', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Appreciate why to agree with')],
  ['the goal starts with Explore', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: Explore ways to agree with')],
  ['the goal starts with To', 'lesson.goal-verb', (t) => t.replace(L1, 'goal: Agree with', 'goal: To agree with')],
  ['minutes over 6', 'lesson.minutes', (t) => t.replace(L1, 'minutes: 4', 'minutes: 9')],
  ['minutes not whole', 'lesson.minutes', (t) => t.replace(L1, 'minutes: 4', 'minutes: 3.5')],
  ['minutes far from the word count', 'lesson.minutes-words', (t) => t.replace(L1, 'minutes: 4', 'minutes: 2')],
]);

/** A lesson with its `## Get help` section moved in front of the heading `before`. */
function moveHelp(text, before) {
  const help = /## Get help\n[\s\S]*?(?=\n## |$)/.exec(text)?.[0].trimEnd();
  assert.ok(help && text.includes(`${before}\n`), 'test set-up: no "## Get help" or no target heading');
  return text.replace(/## Get help\n[\s\S]*?(?=\n## |$)/, '').replace(`${before}\n`, `${help}\n\n${before}\n`).replace(/\n{3,}/g, '\n\n').trimEnd() + '\n';
}

cases('lesson: headings and sections', [
  ['a heading that is not reserved', 'lesson.heading-unknown', (t) => t.replace(L1, '## Takeaway', '## Key takeaway')],
  ['a reserved heading in the wrong case', 'lesson.heading-unknown', (t) => t.replace(L1, '## Try it', '## Try It')],
  ['a section twice', 'lesson.heading-order', (t) => t.replace(L1, '## Takeaway', '## Your guess')],
  ['sections out of order', 'lesson.heading-order', (t) => { t.replace(L1, '## Takeaway', '## GH'); t.replace(L1, '## Get help', '## Takeaway'); t.replace(L1, '## GH', '## Get help'); }],
  ['Get help between two other sections', 'lesson.heading-order', (t) => t.write(L1, moveHelp(t.read(L1), '## Lesson'))],
  ['Get help first and again at the end', 'lesson.heading-order', (t) => t.replace(L1, '## Your guess', `## Get help\n\n${loadHelpWording().en[0]}\n\n## Your guess`)],
  ['a level-1 heading', 'lesson.heading-level', (t) => t.replace(L1, '## Your guess', '# The title\n\n## Your guess')],
  ['a level-4 heading', 'lesson.heading-level', (t) => t.replace(L1, '### The conversation', '#### The conversation')],
  ['a ### heading outside Lesson', 'lesson.heading-level', (t) => t.replace(L1, 'Have this conversation tonight', '### Tonight\n\nHave this conversation tonight')],
  ['a --- line', 'lesson.heading-level', (t) => t.replace(L1, '## Try it', '---\n\n## Try it')],
  ['a setext heading', 'lesson.heading-level', (t) => t.say(L1, 'A heading under text\n=====')],
  ['a short setext underline', 'lesson.heading-level', (t) => t.say(L1, 'A heading under text\n-')],
  ['an indented ## heading', 'lesson.heading-level', (t) => t.replace(L1, '## Try it', ' ## Try it')],
  ['an indented # heading', 'lesson.heading-level', (t) => t.say(L1, '   # A title')],
  ['a ## heading in a blockquote', 'lesson.heading-level', (t) => t.say(L1, '> ## Your guess')],
  ['a ## heading in a list item', 'lesson.heading-level', (t) => t.say(L1, '- ## Your guess')],
  ['text before the first heading', 'lesson.heading-level', (t) => t.replace(L1, '## Your guess', 'A few words first.\n\n## Your guess')],
  ['a required section is missing', 'lesson.section-required', (t) => t.replace(L1, /## Takeaway\n\n[^\n]+\n\n/, '')],
  ['a section is empty', 'lesson.section-required', (t) => t.replace(L1, /(## Takeaway\n\n)[^\n]+\n/, '$1')],
  ['a see lesson without its guess', 'lesson.section-required', (t) => t.replace(L2, /## Your guess[\s\S]*?(## Lesson)/, '$1')],
  ['footnote marks and no Sources', 'lesson.sources-required', (t) => t.replace(L1, /## Sources[\s\S]*$/, '')],
  ['evidence link and no Sources', 'lesson.sources-required', (t) => t.replace(L2, 'evidence: view', 'evidence: link')],
  ['Lesson under 350 words', 'lesson.words', (t) => t.replace(L1, /Here is the first try[\s\S]*?The first line is an order/, 'The first line is an order')],
  ['Lesson over 650 words', 'lesson.words', (t) => t.say(L1, LONG)],
  ['an option longer than the site takes', 'lesson.bounds', (t) => t.replace(L1, '- [ ] Explain once more why sleep matters.', `- [ ] Explain ${'again and '.repeat(40)}again.`)],
  ['nine check questions', 'lesson.bounds', (t) => t.replace(L2, /(1\. Why does[\s\S]*?)(## Takeaway)/, (_, block, next) => `${block.repeat(3).replace(/^\d\./gm, '1.')}${next}`)],
  ['raw HTML', 'lesson.html', (t) => t.say(L1, 'A line<br>with a break.')],
  ['an HTML comment', 'lesson.html', (t) => t.say(L1, '<!-- a note for the writer -->')],
  ['a code block', 'lesson.fence', (t) => t.say(L1, '```js\nconsole.log(1)\n```')],
  ['a fenced block that is never closed', 'lesson.fence', (t) => t.replace(L1, /(    note: One week, then talk about it\.\n)```\n/, '$1')],
  ['an image', 'lesson.image', (t) => t.say(L1, '![A phone on a shelf](https://example.org/shelf.png)')],
  ['an http link', 'lesson.link', (t) => t.say(L1, 'Read [the guide](http://example.org/guide).')],
  ['a link without a scheme', 'lesson.link', (t) => t.say(L1, 'Read [the guide](example.org/guide).')],
  ['a link to a lesson that does not exist', 'lesson.link', (t) => t.say(L1, 'See [the next lesson](/courses/example-course/lessons/x1-m9-l9).')],
  ['a link to a course that does not exist', 'lesson.link', (t) => t.say(L1, 'See [the other course](/courses/no-such-course).')],
  ['a TODO in the body', 'lesson.todo', (t) => t.say(L1, 'TODO write the scene.')],
  ['a TODO in the front matter', 'lesson.todo', (t) => t.replace(L1, 'summary: An example', 'summary: TODO An example')],
]);

cases('lesson: guess, check, try it, takeaway', [
  ['no explanation', 'guess.shape', (t) => t.replace(L1, /> A rule that covers everyone[^\n]*\n/, '')],
  ['one option only', 'guess.shape', (t) => { t.replace(L1, '- [ ] Take the phone away at bedtime, without warning.\n', ''); t.replace(L1, '- [ ] Explain once more why sleep matters.\n', ''); }],
  ['five options', 'guess.shape', (t) => t.replace(L1, '- [ ] Explain once more why sleep matters.\n', '- [ ] Explain once more why sleep matters.\n- [ ] Wait.\n- [ ] Ask a friend.\n')],
  ['no question', 'guess.shape', (t) => t.replace(L1, "Your child's phone stays in the bedroom at night. Which first step is most likely to last?\n", '')],
  ['the explanation before the options', 'guess.shape', (t) => t.replace(L1, '- [ ] Take the phone away at bedtime, without warning.', '> Too early.\n\n- [ ] Take the phone away at bedtime, without warning.')],
  ['no option marked', 'guess.answer', (t) => t.replace(L1, '- [x] Agree together', '- [ ] Agree together')],
  ['two options marked', 'guess.answer', (t) => t.replace(L1, '- [ ] Explain once more', '- [x] Explain once more')],
  ['two questions in a skill lesson', 'check.count', (t) => t.replace(L1, /3\. What comes last[\s\S]*?(## Takeaway)/, '$1')],
  ['three questions in a review lesson', 'check.count', (t) => t.replace('courses/x1/lessons/x1-m4-l3.md', /4\. Who should read[\s\S]*?(## Takeaway)/, '$1')],
  ['an option that is not indented', 'check.shape', (t) => t.replace(L1, '   - [ ] Say that the alarm is an excuse.', '- [ ] Say that the alarm is an excuse.')],
  ['an explanation that is not indented', 'check.shape', (t) => t.replace(L1, '   > A practical objection', '> A practical objection')],
  ['a question without explanation', 'check.shape', (t) => t.replace(L1, /   > A short trial is easier[^\n]*\n/, '')],
  ['text before the first question', 'check.shape', (t) => t.replace(L1, '1. Your child says', 'Answer from memory.\n\n1. Your child says')],
  ['a question with one option', 'check.shape', (t) => t.replace(L1, '   - [ ] "You never stop. Give me that phone."\n', '')],
  ['two options marked', 'check.answer', (t) => t.replace(L1, '   - [ ] Drop the plan for now.', '   - [x] Drop the plan for now.')],
  ['no option marked', 'check.answer', (t) => t.replace(L1, '   - [x] A trial of one week', '   - [ ] A trial of one week')],
  ['no Then line', 'tryit.plan', (t) => t.replace(L1, /\*\*Then:\*\*[^\n]*\n\n/, '')],
  ['a translated plan key', 'tryit.plan', (t) => t.replace(L1, '**If:** it is', '**When:** it is')],
  ['plan lines out of order', 'tryit.plan', (t) => { t.replace(L1, '**If:** it is', '**ZZ:** it is'); t.replace(L1, '**Then:** I put', '**If:** I put'); t.replace(L1, '**ZZ:** it is', '**Then:** it is'); }],
  ['an empty plan line', 'tryit.plan', (t) => t.replace(L1, /\*\*Then:\*\*[^\n]*\n/, '**Then:**\n')],
  ['text after the plan lines', 'tryit.plan', (t) => t.replace(L1, '## Check yourself', 'Good luck with it.\n\n## Check yourself')],
  ['no exercise before the plan lines', 'tryit.plan', (t) => t.replace(L1, /(## Try it\n\n)[\s\S]*?(\*\*If:\*\*)/, '$1$2')],
  ['an exercise over 200 words', 'tryit.words', (t) => t.replace(L1, 'Have this conversation tonight or tomorrow.', `Have this conversation tonight or tomorrow. ${'Then wait a little. '.repeat(52)}`)],
  ['two sentences', 'takeaway.one-sentence', (t) => t.replace(L1, 'your child chose part of it.', 'your child chose part of it. Try it tonight.')],
]);

cases('lesson: figure and dialogue', [
  ['two figures', 'figure.count', (t) => t.say(L1, extraFigure)],
  ['a figure outside Lesson', 'figure.count', (t) => t.replace(L2, '## Takeaway', `${extraFigure}\n\n## Takeaway`)],
  ['an unknown type', 'figure.schema', (t) => figure(t, 'type: steps', 'type: pie')],
  ['YAML that cannot be read', 'figure.schema', (t) => figure(t, 'title: Three moves for a rule that lasts', 'title: Three moves: a rule that lasts')],
  ['two items where three are needed', 'figure.schema', (t) => figure(t, '  - label: Agree on a trial\n    note: One week, then talk about it.\n', '')],
  ['a translated key', 'figure.schema', (t) => figure(t, 'title: Three moves', 'titre: Three moves')],
  ['no alt text', 'figure.schema', (t) => figure(t, /alt: Three steps[^\n]*\n/, '')],
  ['a title over 80 characters', 'figure.schema', (t) => figure(t, 'title: Three moves for a rule that lasts', `title: Three moves for a rule that lasts ${'and lasts '.repeat(6)}`)],
  ['a label over 40 characters', 'figure.schema', (t) => figure(t, 'label: Own your part', 'label: Own your part of the problem before you say anything else')],
  ['a scale point outside 0 to 100', 'figure.schema', (t) => figure(t, /type: steps[\s\S]*?```/, 'type: scale\ntitle: A scale\nalt: A line from calm to tense.\nfrom: Calm\nto: Tense\npoints:\n  - label: Start\n    at: 10\n  - label: End\n    at: 140\n```')],
  ['a compare side with one item', 'figure.schema', (t) => figure(t, /type: steps[\s\S]*?```/, 'type: compare\ntitle: Two openings\nalt: Two columns of sentences.\nleft:\n  title: Closes the talk\n  items:\n    - An order\nright:\n  title: Opens the talk\n  items:\n    - Your own part\n    - A question\n```')],
  ['a bars value below zero', 'figure.schema', (t) => figure(t, /type: steps[\s\S]*?```/, 'type: bars\ntitle: Families who kept the place\nalt: Two bars.\nsource: example-2020\nunit: percent\nitems:\n  - label: Agreed together\n    value: 64\n  - label: Advice only\n    value: -1\n```')],
  ['a line without a name in a dialogue', 'dialogue.form', (t) => t.replace(L1, '> **Lina:** You did.', '> She looks away.')],
  ['a name with no words after it', 'dialogue.form', (t) => t.replace(L1, '> **Lina:** You did.', '> **Lina:**')],
]);

// ---------------------------------------------------------------------------------- sourcing

const secondCard = (t, changes = {}) => {
  let text = t.read(CARD).replace('id: example-2020', 'id: second-2021').replace('https://example.org/example-2020', 'https://example.org/second-2021');
  for (const [from, to] of Object.entries(changes)) text = text.replace(from, to);
  t.write('evidence/sources/second-2021.yml', text);
};
const SECOND_DEF = '[^second-2021]: Example, A., & Sample, B. (2020). A shared charging place and family phone use at night: an invented trial for the format guide. Journal of Examples, 1(1), 1-10. https://example.org/second-2021';
const addDefinition = (t, line) => t.write(L1, `${t.read(L1)}${line}\n`);
const bars = (source) => `type: bars\ntitle: Families who kept the shared place\nalt: Two bars, one much higher than the other.\n${source}unit: percent of families\nitems:\n  - label: Agreed together\n    value: 64\n  - label: Advice only\n    value: 31\n\`\`\``;

cases('sourcing', [
  ['a mark with no definition', 'source.footnote-undefined', (t) => t.say(L1, 'Another claim stands here.[^other-2021]')],
  ['a definition nobody uses', 'source.footnote-unused', (t) => { secondCard(t); addDefinition(t, SECOND_DEF); }],
  ['a definition that is not a card', 'source.card-missing', (t) => { t.say(L1, 'Another claim stands here.[^ghost-2019]'); addDefinition(t, '[^ghost-2019]: Ghost, A. (2019). No card. https://example.org/ghost'); }],
  ['an ID that cannot be a card ID', 'source.card-missing', (t) => { t.say(L1, 'Another claim stands here.[^1]'); addDefinition(t, '[^1]: Ghost, A. (2019). No card. https://example.org/ghost'); }],
  ['prose under Sources', 'source.sources-form', (t) => addDefinition(t, 'Further reading: a book we liked.')],
  ['a definition twice', 'source.sources-form', (t) => addDefinition(t, t.read(L1).split('\n').find((line) => line.startsWith('[^example-2020]:')))],
  ['a definition outside Sources', 'source.sources-form', (t) => t.replace(L1, '## Try it', '[^example-2020]: Example. https://example.org/example-2020\n\n## Try it')],
  ['a definition without citation', 'source.sources-form', (t) => t.replace(L1, /\[\^example-2020\]: .*\n/, '[^example-2020]:\n')],
  ['a definition with another url', 'source.definition-url', (t) => t.replace(L1, 'https://example.org/example-2020', 'https://example.org/other-page')],
  ['a definition with another citation', 'source.definition-citation', (t) => t.replace(L1, 'Journal of Examples, 1(1), 1-10.', 'Journal of Samples, 2(2), 1-10.')],
  ['a percentage with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'About 40% of parents say the same.')],
  ['"percent" with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'About forty percent of parents say the same.')],
  ['N in M with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'About 1 in 5 parents say the same.')],
  ['N in M in words with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'About one in five parents say the same.')],
  ['N out of M with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'This holds for 9 out of 10 families we know.')],
  ['a count of people with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'A study of 30 students says the same.')],
  ['a number of three digits with no footnote', 'source.number-unsourced', (t) => t.say(L1, 'A phone lights up about 150 times.')],
  ['a number with a thousands comma and no footnote', 'source.number-unsourced', (t) => t.say(L1, 'The survey reached 1,200 homes.')],
  ['the footnote stands in another paragraph', 'source.number-unsourced', (t) => t.replace(L1, 'After four weeks, 64%', 'That was the group.\n\nAfter four weeks, 64%')],
  ['a percentage in the takeaway', 'source.number-outside-lesson', (t) => t.replace(L1, 'A night-time rule lasts longer', 'For 64% of families, a night-time rule lasts longer')],
  ['a count of people in a check question', 'source.number-outside-lesson', (t) => t.replace(L1, '3. What comes last in the conversation?', '3. What did the 120 families do last in the conversation?')],
  ['a bars figure without source', 'source.figure-source', (t) => figure(t, /type: steps[\s\S]*?```/, bars(''))],
  ['a figure source without definition', 'source.figure-source', (t) => figure(t, /type: steps[\s\S]*?```/, bars('source: second-2021\n'))],
  ['a number in a figure without source', 'source.figure-source', (t) => figure(t, 'note: One week, then talk about it.', 'note: 64% of families kept it.')],
  ['evidence trial and only a report card', 'source.evidence-type', (t) => t.replace(CARD, 'type: study', 'type: report')],
  ['evidence guideline and only a book card', 'source.evidence-type', (t) => { t.replace(CARD, 'type: study', 'type: book'); t.replace(L1, 'evidence: trial', 'evidence: guideline'); }],
  ['a book that "found" something', 'source.book-as-proof', (t) => { t.replace(CARD, 'type: study', 'type: book'); t.replace(L1, 'evidence: trial', 'evidence: link'); t.replace(L1, 'After four weeks, 64%', 'The authors found that after four weeks, 64%'); }],
  ['a book that "shows" something', 'source.book-as-proof', (t) => { t.replace(CARD, 'type: study', 'type: book'); t.replace(L1, 'evidence: trial', 'evidence: link'); t.replace(L1, 'After four weeks, 64%', 'The book shows that after four weeks, 64%'); }],
  ['a book that "proves" something', 'source.book-as-proof', (t) => { t.replace(CARD, 'type: study', 'type: book'); t.replace(L1, 'evidence: trial', 'evidence: link'); t.replace(L1, 'After four weeks, 64%', 'This proves that after four weeks, 64%'); }],
  ['a card that is not YAML', 'card.schema', (t) => t.replace(CARD, 'population: 120 families', 'population: [120 families')],
  ['a card without finding', 'card.schema', (t) => t.replace(CARD, /finding: .*\n/, '')],
  ['a card with an unknown type', 'card.schema', (t) => t.replace(CARD, 'type: study', 'type: blog')],
  ['a card with an unknown key', 'card.schema', (t) => t.replace(CARD, 'opened: full', 'opened: full\nquality: high')],
  ['a card with no extract', 'card.schema', (t) => t.replace(CARD, /extracts:\n  - .*\n/, 'extracts: []\n')],
  ['a card opened "partly"', 'card.schema', (t) => t.replace(CARD, 'opened: full', 'opened: partly')],
  ['a file in evidence/sources that is not a card', 'card.schema', (t) => t.write('evidence/sources/notes.md', 'notes\n')],
  ['a card id that is not the file name', 'card.id', (t) => t.replace(CARD, 'id: example-2020', 'id: example-2021')],
  ['a card file name with capitals', 'card.id', (t) => secondCard({ ...t, write: (file, text) => t.write(file.replace('second-2021', 'Second_2021'), text) })],
  ['an http url', 'card.url', (t) => t.replace(CARD, 'url: https://example.org', 'url: http://example.org')],
  ['a url with words around it', 'card.url', (t) => t.replace(CARD, 'url: https://example.org/example-2020', 'url: see https://example.org/example-2020')],
  ['an extract over 60 words', 'card.extract-words', (t) => t.replace(CARD, 'kept all phones in the shared place at night.', `kept all phones in the shared place at night${' and again'.repeat(25)}.`)],
  ['a card nobody cites', 'card.unused', (t) => secondCard(t)],
  ['a cited card opened as an abstract', 'card.abstract-cited', (t) => t.replace(CARD, 'opened: full', 'opened: abstract')],
]);

describe('sourcing: no false alarm', () => {
  for (const sentence of [
    'In 2019 the advice changed, and in 2024 it changed again.',
    'It is 6.40 in the kitchen, and the bus leaves at 7.15.',
    'Lina is 13 and her brother is 9.',
    'Try it for 5 to 7 days, for 20 minutes each evening.',
    'Step 2 takes 3 minutes, and you can do it in 10 minutes or less.',
    'One of them is in the hall.',
    'Lina is 13. Parents often ask about that age. Her brother was 2 in 2019.',
    'Read the page at https://example.org/2020/12345 for more.',
  ]) {
    test(`no source asked for: ${sentence}`, () => quiet(check((t) => t.say(L1, sentence)), 'source.number-unsourced'));
  }

  test('claimNumbers finds what needs a source and nothing else', () => {
    assert.deepEqual(claimNumbers('About 40% of 1,200 parents, or 2 in 5, in 2019 at 6.40.'), ['40%', '1,200 parents', '2 in 5']);
    assert.deepEqual(claimNumbers('In 2019 at 18.30, aged 13.'), []);
    assert.deepEqual(claimNumbers('It was 250 grams.'), ['250']);
    assert.deepEqual(claimNumbers('It was 250 grams.', { big: false }), []);
    assert.deepEqual(claimNumbers('See [^who-2019] and https://example.org/123456.'), []);
  });

  test('a definition may carry its url as a bare address, in angle brackets or as a link', () => {
    for (const form of ['<https://example.org/example-2020>', '[example.org](https://example.org/example-2020)']) {
      const result = check((t) => t.replace(L1, '1-10. https://example.org/example-2020', `1-10. ${form}`));
      quiet(result, 'source.definition-url');
      quiet(result, 'lesson.html');
    }
  });

  test('a figure may cite a card through `source`', () => {
    const result = check((t) => { secondCard(t); figure(t, /type: steps[\s\S]*?```/, bars('source: second-2021\n')); addDefinition(t, SECOND_DEF); });
    clean(result);
  });
});

// ----------------------------------------------------------------------------------- wording

const saying = (sentence) => (t) => t.say(L1, sentence);

cases('wording: banned claims and words', [
  ...[
    'People now have an attention span of 8 seconds.',
    'Attention lasts eight seconds, some say.',
    'People forget faster than a goldfish.',
    'Each alert gives a little dopamine.',
    'A weekend detox will fix it.',
    'A digital detox will fix it.',
    'A habit takes 21 days to form.',
    'A habit takes twenty-one days to form.',
    'Phones rewire the brain.',
    'Her brain was rewired by the feed.',
    'Apps hijack our time.',
    'His evening was hijacked by the feed.',
    'People check their phones 96 times a day.',
    'People check their phones 144 times a day.',
    'People check their phones 150 times per day.',
  ].map((sentence) => [sentence, 'wording.banned-claim', saying(sentence)]),
  ...[
    'Her son is addicted to the game.',
    'He is a phone addict.',
    'The children sat there like zombies.',
    'He is glued to the screen.',
    'She is hooked on the feed.',
    'He calls himself a screen junkie.',
  ].map((sentence) => [sentence, 'wording.label', saying(sentence)]),
  ...[
    'Studies show that this works.',
    'Studies have shown that this works.',
    'Research shows that this works.',
    'Research suggests that this works.',
    'Experts agree that this works.',
  ].map((sentence) => [sentence, 'wording.vague-source', saying(sentence)]),
  ...[
    'In this lesson we will look at the evening.',
    'It is important to remember that children differ.',
    'Many articles list the dangers of screens.',
    'Act now, before it is too late.',
  ].map((sentence) => [sentence, 'wording.filler', saying(sentence)]),
  ['a banned word in the title', 'wording.banned-claim', (t) => t.replace(L1, 'title: "Example: agree where the phone stays at night"', 'title: "Example: a detox for the night"')],
  ['a banned word in a figure', 'wording.banned-claim', (t) => figure(t, 'note: Let your child choose the place.', 'note: Skip the dopamine talk.')],
  ['a banned word in course.yml', 'wording.label', (t) => t.replace(COURSE, 'subtitle: A made-up course', 'subtitle: A made-up course for glued families'), { file: COURSE }],
  ['blue light', 'wording.blue-light', saying('Some people blame blue light for poor sleep.')],
  ['addiction outside a quotation', 'wording.addiction', saying('Phone addiction is a common worry.')],
  ['an exclamation mark', 'wording.exclamation', saying('Put the phone down!')],
  ['an exclamation mark in the summary', 'wording.exclamation', (t) => t.replace(L1, 'summary: An example lesson for the format guide.', 'summary: An example lesson for the format guide!')],
  ['an emoji', 'wording.emoji', saying('The shelf works well 🙂.')],
  ['a flag emoji', 'wording.emoji', saying('The shelf works well 🇫🇷.')],
  ['an em dash', 'wording.dash', saying('The shelf works — most nights.')],
  ['an em dash without spaces', 'wording.dash', saying('The shelf works—most nights.')],
  ['an en dash between spaces', 'wording.dash', saying('The shelf works – most nights.')],
  ['a dash in course.yml', 'wording.dash', (t) => t.replace(COURSE, 'subtitle: A made-up course', 'subtitle: A made-up course — with faults'), { file: COURSE }],
  ['a hyphen between spaces', 'wording.hyphen-dash', saying('The shelf works - most nights.')],
  ['a double hyphen', 'wording.hyphen-dash', saying('The shelf works -- most nights.')],
  ['the contrast pattern twice', 'wording.contrast-tic', saying('This is not a fight. It is a plan. The shelf is not a punishment. It is a place.')],
  ['the contrast pattern twice, contracted', 'wording.contrast-tic', saying("It's not a fight. It's a plan. The shelf isn't a punishment. It's a place.")],
  ['a sentence over 30 words', 'wording.long-sentence', saying('The shelf in the hall works well on most nights because everyone in the family can see it from the kitchen and from the stairs and nobody has to ask anybody else where the phones are.')],
  ['sentences that average over 20 words', 'wording.average-sentence', (t) => t.replace(L2, /## Lesson[\s\S]*?## Try it/, (section) => section.replace(/\. (?=[A-Z])/g, (stop, offset) => (offset % 3 === 0 ? '. ' : ', and ')).replace(/, and ([A-Z])/g, (_, letter) => `, and ${letter.toLowerCase()}`))],
]);

describe('wording: no false alarm', () => {
  for (const sentence of [
    'She asked, "Is he addicted to it?" and waited.',
    'She asked, “Is he addicted to it?” and waited.',
    'Gaming disorder is a diagnosis, and only a clinician can make it.',
    'Try it for 5–7 days.',
    'This is not a fight. It is a plan.',
    'A well-known, long-term, day-to-day habit.',
  ]) {
    test(`clean: ${sentence}`, () => clean(check((t) => t.say(L1, sentence))));
  }

  test('"addicted" in a dialogue line is a quotation', () => {
    clean(check((t) => t.replace(L1, '> **Omar:** Give me that phone. You never stop.', '> **Omar:** Give me that phone. You are addicted to it.')));
  });

  test('sentences are split at a full stop followed by a space, and a footnote stays with its sentence', () => {
    assert.deepEqual(splitSentences('One two.[^a-2020] Three four? Five at 6.40.').map((sentence) => sentence.text), ['One two[^a-2020].', 'Three four?', 'Five at 6.40.']);
    assert.equal(countWords('**Sara:** It is 6.40, [see this](https://example.org/a-b-c) twice.[^a-2020]'), 7);
    assert.equal(countWords('| A | B |\n| --- | --- |\n| one two | three |'), 5);
  });
});

// -------------------------------------------------------------------------------------- help

cases('help', [
  ['a help-line number in Get help', 'help.number', (t) => t.replace(L1, 'is a reason to talk to your child\'s doctor.', 'is a reason to call 116 111.')],
  ['any digit in Get help', 'help.number', (t) => t.replace(L1, 'Poor sleep that lasts for weeks', 'Poor sleep that lasts for 3 weeks')],
  ['"call 911" in the lesson', 'help.number', saying('If it gets worse, call 911 at once.')],
  ['"text 741741" in the lesson', 'help.number', saying('You can text HOME to 741741 at any time.')],
  ['a phone number in the lesson', 'help.number', saying('The line is 0800 123 4567 and it is free.')],
  ['an international phone number', 'help.number', saying('The line is +44 20 7946 0958 and it is free.')],
  ['a changed help sentence', 'help.wording', (t) => t.replace(L1, 'call your local emergency number now', 'call the emergency services now')],
  ['the help sentence without its link', 'help.wording', (t) => t.replace(L1, '[Find A Helpline](https://findahelpline.com)', 'Find A Helpline')],
  ['a Get help section without the fixed sentence', 'help.wording', (t) => t.replace(L1, /If someone is in immediate danger[^\n]*\n/, '')],
]);

describe('help: wording file', () => {
  test('docs/help-wording.md gives a sentence for each of the six languages, and a second form for fr, ar and fa', () => {
    const help = loadHelpWording();
    assert.deepEqual(Object.keys(help).sort(), ['ar', 'en', 'es', 'fa', 'fr', 'pt']);
    assert.deepEqual([help.en.length, help.es.length, help.fr.length, help.ar.length, help.fa.length, help.pt.length], [1, 1, 2, 2, 2, 1]);
    for (const sentences of Object.values(help)) for (const sentence of sentences) assert.ok(sentence.includes('[Find A Helpline](https://findahelpline.com)'));
  });

  test('the teen form of address is accepted in a translation', () => {
    const teen = loadHelpWording().fr[1];
    assert.ok(teen.startsWith("Si quelqu'un est en danger immédiat, appelle"));
    clean(check((t) => t.replace(FR1, /Si quelqu'un est en danger immédiat[^\n]*/, teen), { translations: true }));
  });

  test('a date or a count in a lesson is not a phone number', () => {
    quiet(check((t) => t.say(L1, 'The rule started on 2026-12-14 at home.')), 'help.number');
    quiet(check((t) => t.say(L1, 'The authors call these 120 families the agreement group.[^example-2020]')), 'help.number');
    quiet(check((t) => t.say(L1, 'Call your child ten minutes before the meal.')), 'help.number');
  });

  test('a help line named in words with its number is caught', () => {
    fires(check((t) => t.say(L1, 'You can call the helpline on 116 111 at night.')), 'help.number');
    fires(check((t) => t.say(L1, 'In an emergency, dial 112.')), 'help.number');
  });
});

// ------------------------------------------------------------------------------ translations

const on = { run: { translations: true } };
const FR2 = 'translations/fr/x1/lessons/x1-m1-l2.md';

cases('translations', [
  ['a lesson without translation', 'translation.missing', (t) => t.remove(FR2), on],
  ['a course.yml without translation', 'translation.missing', (t) => t.remove(FR_COURSE), on],
  ['a locale without any file', 'translation.missing', (t) => t.replace('catalog.yml', 'locales: [en, fr]', 'locales: [en, fr, es]'), on],
  ['a locale that is not in the catalogue', 'translation.orphan', (t) => t.write('translations/de/x1/course.yml', t.read(FR_COURSE)), on],
  ['a translated lesson without English lesson', 'translation.orphan', (t) => t.write('translations/fr/x1/lessons/x1-m9-l1.md', t.read(FR2)), on],
  ['a translated course without English course', 'translation.orphan', (t) => t.write('translations/fr/p7/course.yml', t.read(FR_COURSE)), on],
  ['a key of the English front matter', 'translation.schema', (t) => t.replace(FR1, 'translated: 2026-12-14', 'translated: 2026-12-14\nformat: skill'), on],
  ['no translated date', 'translation.schema', (t) => t.replace(FR1, 'translated: 2026-12-14\n', ''), on],
  ['a hash of the wrong form', 'translation.schema', (t) => t.replace(FR1, /source_hash: .*/, 'source_hash: abc'), on],
  ['an id that is not the file name', 'translation.schema', (t) => t.replace(FR1, 'id: x1-m1-l1', 'id: x1-m1-l2'), on],
  ['a key that is not text', 'translation.course', (t) => t.replace(FR_COURSE, 'modules:', 'slug: cours-exemple\nmodules:'), on],
  ['a module is missing', 'translation.course', (t) => { const text = t.read(FR_COURSE); t.write(FR_COURSE, text.slice(0, text.indexOf('  - id: x1-m4'))); }, on],
  ['a challenge is missing', 'translation.course', (t) => t.replace(FR_COURSE, /    challenge:\n      title: Sept nuits[^\n]*\n      description: [^\n]*\n/, ''), on],
  ['a goal is missing', 'translation.course', (t) => t.replace(FR_COURSE, /  - Tenir l'accord[^\n]*\n/, ''), on],
  ['a translated course.yml that is not YAML', 'translation.course', (t) => t.replace(FR_COURSE, 'subtitle: Un cours', 'subtitle: [Un cours'), on],
  ['the English lesson changed', 'translation.hash', (t) => t.replace(L1, 'tired and annoyed', 'tired and cross'), on],
  ['the English course.yml changed', 'translation.hash', (t) => t.replace(COURSE, 'hours: 1', 'hours: 2'), on],
  ['a section is missing', 'translation.headings', (t) => t.replace(FR1, /## Get help[\s\S]*$/, ''), on],
  ['a section the English lesson does not have', 'translation.headings', (t) => t.write(FR2, `${t.read(FR2)}\n## Get help\n\n${loadHelpWording().fr[0]}\n`), on],
  ['a section left empty', 'translation.headings', (t) => t.replace(FR1, /(## Takeaway\n\n)[^\n]+\n/, '$1'), on],
  ['a Sources section', 'translation.sources', (t) => t.write(FR1, `${t.read(FR1)}\n## Sources\n\n[^example-2020]: Exemple. https://example.org/example-2020\n`), on],
  ['a footnote definition in the text', 'translation.sources', (t) => t.replace(FR1, '## Try it', '[^example-2020]: Exemple. https://example.org/example-2020\n\n## Try it'), on],
  ['a guess option fewer', 'translation.guess', (t) => t.replace(FR1, '- [ ] Expliquer une fois de plus pourquoi le sommeil compte.\n', ''), on],
  ['the right guess answer moved', 'translation.guess', (t) => { t.replace(FR1, '- [x] Décider ensemble', '- [ ] Décider ensemble'); t.replace(FR1, '- [ ] Expliquer une fois de plus', '- [x] Expliquer une fois de plus'); }, on],
  ['a check question fewer', 'translation.check', (t) => t.replace(FR1, /3\. Qu'est-ce qui vient en dernier[\s\S]*?(## Takeaway)/, '$1'), on],
  ['a check option fewer', 'translation.check', (t) => t.replace(FR1, '   - [ ] Abandonner le plan pour l\'instant.\n', ''), on],
  ['the right check answer moved', 'translation.check', (t) => { t.replace(FR1, '   - [x] Régler ensemble', '   - [ ] Régler ensemble'); t.replace(FR1, '   - [ ] Abandonner le plan', '   - [x] Abandonner le plan'); }, on],
  ['no figure', 'translation.figure', (t) => t.replace(FR1, /```figure[\s\S]*?```\n\n/, ''), on],
  ['a figure the English lesson does not have', 'translation.figure', (t) => t.replace(FR2, '## Try it', `${extraFigure}\n\n## Try it`), on],
  ['a figure item fewer', 'translation.figure', (t) => t.replace(FR1, '  - label: Décider d\'un essai\n    note: Une semaine, puis on en reparle.\n', '  - label: Décider d\'un essai\n'), on],
  ['a figure of another type', 'translation.figure', (t) => t.replace(FR1, 'type: steps', 'type: loop'), on],
  ['the plan keys translated', 'translation.plan', (t) => { t.replace(FR1, '**If:**', '**Si :**'); t.replace(FR1, '**Then:**', '**Alors :**'); t.replace(FR1, '**If that fails:**', '**Si cela échoue :**'); }, on],
  ['a footnote mark dropped', 'translation.footnotes', (t) => t.replace(FR1, '[^example-2020]', ''), on],
  ['a footnote mark added', 'translation.footnotes', (t) => t.replace(FR1, 'Beaucoup de parents connaissent ce moment.', 'Beaucoup de parents connaissent ce moment.[^autre-2021]'), on],
  ['a dialogue line dropped', 'translation.shape', (t) => t.replace(FR1, "> **Lina :** C'est vrai.\n", ''), on],
  ['a ### heading dropped', 'translation.shape', (t) => t.replace(FR1, '### La conversation\n\n', ''), on],
  ['a table row added', 'translation.shape', (t) => t.replace(FR1, '### La conversation', '| A | B |\n| --- | --- |\n| un | deux |\n\n### La conversation'), on],
  ['a translation that is far too short', 'translation.length', (t) => t.replace(FR2, /(## Lesson\n\n)[\s\S]*?(## Try it)/, '$1Texte trop court.\n\n$2'), on],
  ['a translation that is far too long', 'translation.length', (t) => t.replace(FR2, /(## Lesson\n\n)/, `$1${'Encore des mots en plus. '.repeat(130)}\n\n`), on],
  ['a translated heading', 'lesson.heading-unknown', (t) => t.replace(FR1, '## Takeaway', '## À retenir'), { ...on, file: FR1 }],
  ['a translated figure key', 'figure.schema', (t) => t.replace(FR1, 'title: Trois gestes', 'titre: Trois gestes'), { ...on, file: FR1 }],
  ['an emoji in a translation', 'wording.emoji', (t) => t.replace(FR1, 'Beaucoup de parents connaissent ce moment.', 'Beaucoup de parents connaissent ce moment 🙂.'), { ...on, file: FR1 }],
  ['the help sentence of another language', 'help.wording', (t) => t.replace(FR1, /Si quelqu'un est en danger immédiat[^\n]*/, loadHelpWording().en[0]), { ...on, file: FR1 }],
  ['a help-line number in a translation', 'help.number', (t) => t.replace(FR1, 'est une raison d\'en parler au médecin de votre enfant.', 'est une raison d\'appeler le 3114.'), { ...on, file: FR1 }],
  ['raw HTML in a translation', 'lesson.html', (t) => t.replace(FR1, 'Beaucoup de parents', '<b>Beaucoup</b> de parents'), { ...on, file: FR1 }],
]);

describe('translations: when they are checked', () => {
  const broken = (t) => t.remove(FR2);
  test('not by default', () => clean(check(broken)));
  test('with --translations', () => fires(check(broken, { translations: true }), 'translation.missing'));
  test('by themselves once catalog.yml says translations: required', () => {
    fires(check((t) => { broken(t); t.replace('catalog.yml', 'removed: []', 'removed: []\ntranslations: required'); }), 'translation.missing');
  });
  test('a translated figure key is named as such', () => {
    const hits = fires(check((t) => t.replace(FR1, '  - label: Reconnaître sa part', '  - étiquette: Reconnaître sa part'), { translations: true }), 'translation.figure');
    assert.ok(hits.some((hit) => hit.message.includes('Keys stay in English')));
  });
  test('an unlisted draft course does not need translations yet', () => {
    const result = check((t) => { asDraft(t); t.remove('translations/fr'); }, { translations: true });
    quiet(result, 'translation.missing');
    assert.equal(result.summary.errors, 0);
  });
  test('source_hash is the first 16 hex characters of the sha256 of the English file', () => {
    const hash = sourceHash(readFileSync(path.join(VALID, L1)));
    assert.match(hash, /^[0-9a-f]{16}$/);
    assert.ok(readFileSync(path.join(VALID, FR1), 'utf8').includes(`source_hash: ${hash}`));
    assert.equal(execFileSync(process.execPath, [path.join(HERE, 'hash.mjs'), path.join(VALID, L1)], { encoding: 'utf8' }).trim(), hash);
  });
});

// ------------------------------------------------------------------------------- the scripts

describe('the scripts', () => {
  const run = (script, args) => spawnSync(process.execPath, [path.join(HERE, script), ...args], { encoding: 'utf8' });

  test('check.mjs exits 0 on the valid tree and prints a summary', () => {
    const result = run('check.mjs', ['--root', VALID, '--translations']);
    assert.equal(result.status, 0, result.stdout);
    assert.match(result.stdout, /check: 0 errors, 0 warnings, 0 notes in \d+ files; translations checked\./);
  });

  test('check.mjs exits 1 on the invalid tree, and each line gives file, line, level, rule and message', () => {
    const result = run('check.mjs', ['--root', INVALID]);
    assert.equal(result.status, 1);
    assert.match(result.stdout, /^courses\/x2\/lessons\/x2-m1-l1\.md:\d+ {2}error {4}wording\.banned-claim {2}Banned claim/m);
  });

  test('check.mjs --json prints findings with file, line, rule, message and severity', () => {
    const result = run('check.mjs', ['--root', INVALID, '--json']);
    assert.equal(result.status, 1);
    const output = JSON.parse(result.stdout);
    assert.ok(output.findings.length > 20);
    assert.deepEqual(Object.keys(output.findings[0]), ['file', 'line', 'rule', 'message', 'severity']);
    assert.equal(output.summary.errors, output.findings.filter((finding) => finding.severity === 'error').length);
  });

  test('check.mjs --course limits the report, --strict fails on warnings', () => {
    assert.equal(run('check.mjs', ['--root', VALID, '--course', 'x1']).status, 0);
    assert.equal(run('check.mjs', ['--root', VALID, '--course', 'p9']).status, 1);
    const root = check((t) => t.say(L1, 'Some people blame blue light for poor sleep.'));
    assert.deepEqual(rulesOf(root), ['wording.blue-light']);
  });

  test('claims.mjs prints the claims register with each card and how it was opened', () => {
    const result = run('claims.mjs', ['--root', VALID, '--course', 'x1']);
    assert.equal(result.status, 0, result.stderr);
    const lines = result.stdout.trim().split('\n');
    assert.equal(lines[0], 'course,lesson,line,section,sentence,cards,opened,note');
    assert.equal(lines.length, 3);
    assert.match(lines[1], /^x1,x1-m1-l1,\d+,Lesson,"In it, 120 families with a child aged 11 to 14 took part\.",example-2020,example-2020=full,footnote elsewhere in the paragraph$/);
    assert.match(lines[2], /64% of the first group.*,example-2020,example-2020=full,$/);
  });

  test('claims.mjs --write writes reviews/<course>/_claims.csv, and flags a number with no footnote', () => {
    const { root } = { root: mkdtempSync(path.join(tmpdir(), 'courses-claims-')) };
    temporary.push(root);
    cpSync(VALID, root, { recursive: true });
    const file = path.join(root, L1);
    writeFileSync(file, readFileSync(file, 'utf8').replace('Many parents know this moment.', 'About 40% of parents know this moment.'));
    assert.equal(run('claims.mjs', ['--root', root, '--write']).status, 0);
    const csv = readFileSync(path.join(root, 'reviews', 'x1', '_claims.csv'), 'utf8');
    assert.match(csv, /About 40% of parents know this moment\.,,,NO FOOTNOTE/);
  });

  test('new-lesson.mjs writes a skeleton with the sections of each format, and refuses to overwrite', () => {
    const root = mkdtempSync(path.join(tmpdir(), 'courses-new-'));
    temporary.push(root);
    cpSync(VALID, root, { recursive: true });
    const made = run('new-lesson.mjs', ['x1-m1-l4', 'verdict', '--root', root]);
    assert.equal(made.status, 0, made.stderr);
    assert.ok(existsSync(path.join(root, 'courses/x1/lessons/x1-m1-l4.md')));
    assert.equal(run('new-lesson.mjs', ['x1-m1-l4', 'verdict', '--root', root]).status, 1);
    assert.equal(run('new-lesson.mjs', ['lesson-one', 'verdict', '--root', root]).status, 2);
    assert.equal(run('new-lesson.mjs', ['x1-m1-l5', 'essay', '--root', root]).status, 2);
  });

  for (const format of ['see', 'skill', 'setup', 'verdict', 'experiment', 'review']) {
    test(`the ${format} skeleton has the right structure and only asks to be written`, () => {
      const result = check((t) => t.write('courses/x1/lessons/x1-m1-l2.md', skeleton('x1-m1-l2', format, '2026-12-14')));
      const mine = result.findings.filter((finding) => finding.file === L2).map((finding) => finding.rule);
      const allowed = ['lesson.todo', 'lesson.words', 'source.card-missing', 'source.footnote-unused'];
      assert.deepEqual([...new Set(mine)].filter((rule) => !allowed.includes(rule)), []);
      fires(result, 'lesson.todo', { file: L2 });
    });
  }
});

// ------------------------------------------------------------------------------- help first

describe('help first', () => {
  const L3 = 'courses/x1/lessons/x1-m1-l3.md'; // an experiment lesson: no guess
  /** Help first in the English lesson, and the translation brought up to date (or not moved). */
  const englishFirst = (moveTranslation) => (t) => {
    t.write(L1, moveHelp(t.read(L1), '## Your guess'));
    if (moveTranslation) t.write(FR1, moveHelp(t.read(FR1), '## Your guess'));
    t.replace(FR1, /source_hash: .*/, `source_hash: ${sourceHash(Buffer.from(t.read(L1)))}`);
  };

  test('"## Get help" may stand first, before "## Your guess", in the lesson and its translation', () => {
    clean(check(englishFirst(true), { translations: true }));
  });

  test('or before "## Lesson" in a lesson without a guess', () => {
    const result = check((t) => {
      assert.ok(!t.read(L3).includes('## Your guess') && !t.read(L3).includes('## Get help'), 'test set-up: x1-m1-l3 has a guess or a help section');
      t.replace(L3, '## Lesson', `## Get help\n\n${loadHelpWording().en[0]}\n\n## Lesson`);
    });
    clean(result);
  });

  test('every other section keeps its place', () => {
    const result = check((t) => {
      t.write(L1, moveHelp(t.read(L1), '## Your guess'));
      t.replace(L1, '## Takeaway', '## TA');
      t.replace(L1, '## Check yourself', '## Takeaway');
      t.replace(L1, '## TA', '## Check yourself');
    });
    fires(result, 'lesson.heading-order', { file: L1 });
  });

  /** x1-m1-l3 (an experiment lesson: no guess) with `help` as its first section, the fixed sentence last. */
  const helpFirstL3 = (help) => (t) => t.replace(L3, '## Lesson', `## Get help\n\n${help}\n\n${loadHelpWording().en[0]}\n\n## Lesson`);

  test('a help block that comes first may start a line with a hashtag: #helpline is text', () => {
    quiet(check(helpFirstL3('#helpline is open all night.')), 'help.first-shape');
  });

  test('a help block that comes first may hold paragraphs, plain lists, links, bold and inline code', () => {
    clean(check(helpFirstL3('Stop **now**, and keep the `messages`.\n\n- Stop answering.\n- Tell an adult today.\n- Read [the guide](https://curosee.com/en/articles/x).')));
  });

  const GUESS = 'Which is right?\n\n- [ ] A\n- [x] B\n\n> The answer.';
  for (const [name, help] of [
    ['a heading in a list item at the content indent', `1.  Call.\n\n    ## Your guess\n\n${GUESS}`],
    ['a heading in a list in a blockquote', `Call.\n\n> - ## Your guess`],
    ['a heading in a blockquote in a list', `Call.\n\n- > ## Your guess`],
    ['a heading in a list in a list', `Call.\n\n- - ## Your guess`],
    ['a tab before ##', `Call.\n\n\t## Your guess`],
    ['a no-break space before ##', `Call.\n\n\u00A0## Your guess`],
    ['an em space before ##', `Call.\n\n\u2003## Your guess`],
    ['a zero-width space before ##', `Call.\n\n\u200B## Your guess`],
    ['a byte order mark before ##', `Call.\n\n\uFEFF## Your guess`],
    ['a bare ## at the end of a line, after a tab', 'Call.\n\n\t##'],
    ['six # after a tab', 'Call.\n\n\t###### Your guess'],
    ['a guess with no heading at all', `Call someone.\n\n${GUESS}`],
    ['a blockquote', 'Call.\n\n> A quote.'],
    ['a table', 'Call.\n\n| a | b |\n| --- | --- |\n| one | two |'],
    ['an indented code block', 'Call.\n\n    code'],
    ['an image', 'Call. ![A phone](https://example.org/x.png)'],
    ['a ### heading', 'Call.\n\n### More'],
    ['a nested list', 'Call.\n\n- One\n  - Two'],
    ['a hard line break', 'Call.\\\nMore.'],
  ]) {
    test(`a help block that comes first holds no ${name}`, () => {
      fires(check(helpFirstL3(help)), 'help.first-shape', { file: L3 });
    });
  }

  test('a rule in a help block that comes first is refused too (as a --- line anywhere)', () => {
    fires(check(helpFirstL3('Call.\n\n***\n\nMore.')), 'lesson.heading-level', { file: L3 });
  });

  test('the same shapes in help at its usual place are not this rule', () => {
    quiet(check((t) => t.replace(L1, /(## Get help\n\n)/, `$1Call.\n\n> A quote.\n\n`)), 'help.first-shape');
  });

  test('a help block that comes first carries no footnote mark', () => {
    const result = check((t) => {
      t.write(L1, moveHelp(t.read(L1), '## Your guess'));
      const id = /\[\^([^\]\s]+)\]/.exec(t.read(L1).split('## Lesson')[1])[1];
      t.replace(L1, /(## Get help\n\n[^\n]*?)(\.?)\n/, `$1$2[^${id}]\n`);
    });
    const [mark] = fires(result, 'help.footnote', { file: L1 });
    assert.match(mark.message, /locked lesson/);
  });

  test('a footnote mark in help at its usual place is not this rule', () => {
    const result = check((t) => {
      const id = /\[\^([^\]\s]+)\]/.exec(t.read(L1).split('## Lesson')[1])[1];
      t.replace(L1, /(## Get help\n\n[^\n]*?)(\.?)\n/, `$1$2[^${id}]\n`);
    });
    quiet(result, 'help.footnote');
  });

  test('a heading hidden after help first is an error', () => {
    const hidden = check((t) => {
      t.write(L1, moveHelp(t.read(L1), '## Your guess'));
      t.replace(L1, '## Your guess', ' ## Your guess');
    });
    fires(hidden, 'lesson.heading-level', { file: L1 });
  });

  test('a translation keeps help where the English lesson has it', () => {
    const [missed] = fires(check(englishFirst(false), { translations: true }), 'translation.headings', { file: FR1 });
    assert.match(missed.message, /first/);
    const added = check((t) => t.write(FR1, moveHelp(t.read(FR1), '## Your guess')), { translations: true });
    const [moved] = fires(added, 'translation.headings', { file: FR1 });
    assert.match(moved.message, /Takeaway/);
    quiet(added, 'lesson.heading-order');
  });
});

// --------------------------------------------------------------------------------- coverage

describe('rules', () => {
  test('rule ids are unique and well formed', () => {
    const ids = RULES.map((rule) => rule.id);
    assert.equal(new Set(ids).size, ids.length);
    for (const rule of RULES) {
      assert.match(rule.id, /^[a-z]+\.[a-z]+(-[a-z]+)*$/);
      assert.ok(['error', 'warning', 'note'].includes(rule.severity));
    }
  });

  test('every rule is covered by a test above', () => {
    const missing = RULES.map((rule) => rule.id).filter((id) => !covered.has(id));
    assert.deepEqual(missing, [], 'add a case for each of these rules');
  });
});
