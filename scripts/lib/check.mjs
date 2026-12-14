// The checks of the course repository. `checkRepo` reads a tree and returns findings; it never
// throws on bad content. Rule ids and what each rule means: scripts/lib/rules.mjs, docs/format.md.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';
import {
  EVIDENCE,
  FORMATS,
  HEADINGS,
  REQUIRED_SECTIONS,
  SOURCE_ID_RE,
  blocksOf,
  figureShape,
  figureTexts,
  helpFirstShapeProblems,
  keyLine,
  keyPaths,
  parseBody,
  splitFrontMatter,
  unitsOf,
} from './lesson.mjs';
import { RULE_BY_ID } from './rules.mjs';
import { bool, date, lineOfPath, list, mapping, number, oneOf, pathText, text } from './schema.mjs';
import { claimNumbers, countWords, firstEmoji, normalize, splitSentences, withoutMarks, withoutQuotations, withoutUrls } from './text.mjs';

/** The repository this script belongs to (two folders up from scripts/lib). */
export const TOOL_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');

export const PERSONAS = ['parent', 'self', 'youth', 'supporter', 'teacher'];
export const LEVELS = ['foundations', 'intermediate', 'advanced'];
export const CARD_TYPES = ['study', 'review', 'guideline', 'report', 'book'];
const COURSE_ID_RE = /^[a-z][0-9]$/;
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ANY_ID_RE = /^[a-z][0-9](?:-m[1-9][0-9]?(?:-(?:l|ch)[1-9][0-9]?)?)?$/;
const HASH_RE = /^[0-9a-f]{16}$/;
const WORDS_PER_MINUTE = 200;

/** `source_hash`: sha256 of the file's raw bytes, first 16 hex characters. */
export function sourceHash(bytes) {
  return createHash('sha256').update(bytes).digest('hex').slice(0, 16);
}

// ------------------------------------------------------------------------------------ shapes

const catalogShape = mapping({
  edition: number({ min: 1, max: 99, integer: true }),
  locales: list(text(2, /^[a-z]{2}$/, 'a two-letter language code'), { min: 1 }),
  courses: list(text(2, COURSE_ID_RE, 'a course ID such as p1')),
  removed: list(text(20, ANY_ID_RE, 'a course, module, lesson or challenge ID')),
  'translations?': oneOf(['required', 'optional']),
});

const courseShape = mapping({
  id: text(2),
  slug: text(80, SLUG_RE, 'lower-case words joined by hyphens'),
  aliases: list(text(80, SLUG_RE, 'lower-case words joined by hyphens')),
  persona: oneOf(PERSONAS),
  level: oneOf(LEVELS),
  title: text(100),
  subtitle: text(160),
  description: text(600),
  hours: number({ min: 0.5, max: 40 }),
  goals: list(text(200), { min: 1, max: 8 }),
  'draft?': bool,
  modules: list(
    mapping({
      id: text(10),
      title: text(100),
      summary: text(400),
      free: bool,
      minutes: number({ min: 1, max: 600, integer: true }),
      lessons: list(text(16)),
      badge: mapping({ code: text(60, SLUG_RE, 'lower-case words joined by hyphens'), title: text(60), description: text(200) }),
      'challenge?': mapping({ id: text(16), title: text(100), description: text(400) }),
    }),
    { min: 1 },
  ),
});

const lessonShape = mapping({
  id: text(16),
  title: text(100),
  summary: text(300),
  format: oneOf(FORMATS),
  goal: text(300),
  minutes: number(),
  evidence: oneOf(EVIDENCE),
  reviewed: date,
});

const translatedLessonShape = mapping({
  id: text(16),
  title: text(140),
  summary: text(400),
  goal: text(400),
  source_hash: text(16, HASH_RE, '16 hex characters, from node scripts/hash.mjs'),
  translated: date,
});

const translatedCourseShape = mapping({
  source_hash: text(16, HASH_RE, '16 hex characters, from node scripts/hash.mjs'),
  title: text(140),
  subtitle: text(220),
  description: text(800),
  goals: list(text(280), { min: 1, max: 8 }),
  modules: list(
    mapping({
      id: text(10),
      title: text(140),
      summary: text(560),
      badge: mapping({ title: text(90), description: text(280) }),
      'challenge?': mapping({ title: text(140), description: text(560) }),
    }),
    { min: 1 },
  ),
});

const cardShape = mapping({
  id: text(80),
  type: oneOf(CARD_TYPES),
  citation: text(900),
  url: text(500),
  opened: oneOf(['full', 'abstract']),
  opened_on: date,
  population: text(1000),
  finding: text(2000),
  limits: text(2000),
  extracts: list(text(2000), { min: 1 }),
  supports: list(text(1000), { min: 1 }),
  'notes?': text(4000),
});

// ----------------------------------------------------------------------------------- wording

const BANNED_CLAIMS = [
  { re: /\bgoldfish\b/gi, say: '"goldfish": the attention-span claim is false. Cut it.' },
  { re: /\bdopamine\b/gi, say: '"dopamine": never explain behaviour through brain chemistry. Say "habit", "reward" or "design feature".' },
  { re: /\bdetox\w*/gi, say: '"detox": say "a break" or "a week without".' },
  { re: /\b(?:21|twenty[- ]one)[- ]days?\b/gi, say: '"21 days": habits do not form in a fixed number of days. Cut it.' },
  { re: /\brewir(?:e|es|ed|ing)\b/gi, say: '"rewire": describe the design feature and the habit it feeds.' },
  { re: /\bhijack\w*/gi, say: '"hijack": describe what the product does, not an intent.' },
  { re: /\b(?:96|144|150)\s+times\s+(?:a|per|each|every)\s+day\b/gi, say: 'a count of phone checks per day is not a fact. Cut it.' },
];
const EIGHT_SECONDS_RE = /\b(?:8|eight)[\s-]seconds?\b/i;
const LABELS = [
  { re: /\bzombies?\b/gi, word: 'zombie' },
  { re: /\bglued\b/gi, word: 'glued' },
  { re: /\bhooked\b/gi, word: 'hooked' },
  { re: /\bjunkies?\b/gi, word: 'junkie' },
];
const ADDICT_RE = /\baddict(?:ed|s)?\b/gi;
const ADDICTION_RE = /\baddicti(?:on|ons|ve)\b/i;
const VAGUE_SOURCES = /\b(?:studies\s+(?:have\s+)?show[ns]?|research\s+(?:has\s+)?(?:shows|shown|suggests|suggested)|experts\s+(?:all\s+)?agree)\b/gi;
const FILLERS = [
  { re: /\bin\s+this\s+lesson,?\s+we\s+will\b/gi, say: 'Start in the scene instead.' },
  { re: /\bit(?:\s+is|['’]s)\s+important\s+to\s+remember\b/gi, say: 'Cut it and say the thing.' },
  { re: /\bdangers\s+of\s+screens\b/gi, say: 'Say what screens do, and what helps.' },
  { re: /\bbefore\s+it(?:\s+is|['’]s)\s+too\s+late\b/gi, say: 'No fear: cut it.' },
];
const BLUE_LIGHT_RE = /\bblue[\s-]light\b/i;
const CONTRAST_RE =
  /(?:\b(?:is|are|was|were)\s+not\b|\b(?:is|are|was|were)n['’]t\b|\b(?:[Ii]t|[Tt]hat)['’]s\s+not\b)[^.?!]*[.?!]\s+(?:It|This|That|They|These|Those)(?:\s+(?:is|are|was|were)\b|['’](?:s|re)\b)/g;
const PROOF_VERBS_RE = /\b(?:shows|showed|shown|proves|proved|proven|found|finds|demonstrates|demonstrated)\b/i;
const BANNED_GOAL_VERBS = ['understand', 'learn', 'know', 'appreciate', 'explore'];
const NOT_A_VERB = ['to', 'you', 'your', 'the', 'a', 'an', 'by', 'after', 'before', 'how', 'why', 'what', 'when', 'i', 'we', 'learners', 'parents', 'students', 'teachers', 'this', 'in', 'at', 'being', 'understanding', 'learning', 'knowing'];

const PHONE_SHAPED_RE = /(?<![\p{Nd}-])(?:\+\p{Nd}{1,3}[\s.-]?)?(?:\(?\p{Nd}{2,4}\)?[\s.-]){2,}\p{Nd}{2,4}(?![\p{Nd}-])/gu;
const NOT_A_PHONE = 'people|children|parents|teenagers|students|adults|pupils|teachers|families|studies|trials|times|seconds|minutes|hours|days|nights|weeks|months|years|words|per ?cent|percent';
const CALL_NUMBER_RE = new RegExp(`\\b(?:call|text|dial|ring|phone)\\s+(?:[\\p{L}'’-]+\\s+){0,3}?(?:(?:on|at|to)\\s+)?\\d{3,}(?:[\\s-]\\d{3,})*\\b(?!\\s*%|\\s+(?:${NOT_A_PHONE})\\b)`, 'giu');

// -------------------------------------------------------------------------------------- run

class Run {
  constructor(root) {
    this.root = root;
    /** @type {{ file: string, line: number, rule: string, message: string, severity: string, course?: string, card?: string }[]} */
    this.findings = [];
    this.files = new Set();
  }

  /** Records a finding. `extra.severity` overrides the rule's own level (drafts). */
  add(rule, file, line, message, extra = {}) {
    const known = RULE_BY_ID.get(rule);
    if (!known) throw new Error(`unknown rule id ${rule}`);
    this.findings.push({ file, line: line || 1, rule, message, severity: extra.severity ?? known.severity, ...(extra.course ? { course: extra.course } : {}), ...(extra.card ? { card: extra.card } : {}) });
  }

  read(relative) {
    this.files.add(relative);
    return readFileSync(path.join(this.root, relative));
  }

  exists(relative) {
    return existsSync(path.join(this.root, relative));
  }

  /** Entries of a folder, without dot files, sorted. Empty when the folder does not exist. */
  entries(relative) {
    const full = path.join(this.root, relative);
    if (!existsSync(full)) return [];
    return readdirSync(full, { withFileTypes: true })
      .filter((entry) => !entry.name.startsWith('.'))
      .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }));
  }
}

function loadYaml(run, relative) {
  const bytes = run.read(relative);
  const source = bytes.toString('utf8').replace(/^\uFEFF/, '');
  const lines = source.split(/\r?\n/);
  try {
    return { bytes, lines, data: yaml.load(source, { schema: yaml.CORE_SCHEMA }) };
  } catch (error) {
    return { bytes, lines, error: error?.reason ?? 'cannot be read', errorLine: typeof error?.mark?.line === 'number' ? error.mark.line + 1 : 1 };
  }
}

/** Parses docs/help-wording.md: the fixed "in danger" sentence per language, both forms of address. */
export function loadHelpWording(toolRoot = TOOL_ROOT) {
  const file = path.join(toolRoot, 'docs', 'help-wording.md');
  /** @type {Record<string, string[]>} */
  const sentences = {};
  for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
    const match = /^\|\s*`([a-z]{2})`\s*\|(.+)\|\s*$/.exec(line);
    if (!match) continue;
    const sentence = normalize(match[2].split('|')[0]);
    if (!sentence.includes('findahelpline.com')) continue; // "Same as above."
    (sentences[match[1]] ??= []).push(sentence);
  }
  if (!sentences.en) throw new Error(`${file}: the English help sentence was not found`);
  return sentences;
}

// ----------------------------------------------------------------------------------- lessons

const sectionText = (section) => section.lines.filter((line) => !line.code).map((line) => line.text).join('\n');

/** Pseudo-unit for a piece of text that lives on one line (a front matter field, a figure label). */
const metaUnit = (value, line) => ({ kind: 'meta', text: String(value).replace(/\s+/g, ' '), line, lineAt: () => line });

/** Phrase rules that apply to every English text: banned claims, labels, vague sources, fillers. */
function checkPhrases(run, file, unit, extra) {
  const scan = withoutUrls(unit.text);
  for (const { re, say } of BANNED_CLAIMS) {
    for (const match of scan.matchAll(re)) run.add('wording.banned-claim', file, unit.lineAt(match.index), `Banned claim, ${say}`, extra);
  }
  const eight = EIGHT_SECONDS_RE.exec(scan);
  if (eight && /attention/i.test(scan)) {
    run.add('wording.banned-claim', file, unit.lineAt(eight.index), 'Banned claim, an attention span of eight seconds: it is false. Cut it.', extra);
  }
  for (const { re, word } of LABELS) {
    for (const match of scan.matchAll(re)) {
      run.add('wording.label', file, unit.lineAt(match.index), `"${match[0]}" labels a person (${word}). Describe what happens: "finds it hard to stop".`, extra);
    }
  }
  if (unit.kind !== 'dialogue') {
    for (const match of withoutQuotations(scan).matchAll(ADDICT_RE)) {
      run.add('wording.label', file, unit.lineAt(match.index), `"${match[0]}" labels a person. Describe what happens ("finds it hard to stop"); the word may stand only inside a quotation or a dialogue.`, extra);
    }
  }
  for (const match of scan.matchAll(VAGUE_SOURCES)) {
    run.add('wording.vague-source', file, unit.lineAt(match.index), `"${match[0]}" names no source. Name the study or the body and the year, with a footnote.`, extra);
  }
  for (const { re, say } of FILLERS) {
    for (const match of scan.matchAll(re)) run.add('wording.filler', file, unit.lineAt(match.index), `"${match[0]}" is a banned phrase. ${say}`, extra);
  }
}

/** Typography rules that apply to every English text: exclamation marks, emojis, dashes. */
function checkTypography(run, file, unit, extra) {
  const scan = withoutUrls(unit.text);
  const mark = /[!¡！]/.exec(scan);
  if (mark) run.add('wording.exclamation', file, unit.lineAt(mark.index), 'No exclamation marks. End the sentence with a full stop.', extra);
  const emoji = firstEmoji(scan);
  if (emoji) run.add('wording.emoji', file, unit.lineAt(scan.indexOf(emoji)), `No emojis (found ${emoji}). Remove it.`, extra);
  const dash = /—|\s–\s/.exec(scan);
  if (dash) run.add('wording.dash', file, unit.lineAt(dash.index), 'A dash is used as punctuation. Use a full stop, a comma or a colon.', extra);
  if (unit.kind !== 'table') {
    const hyphen = /\S[ \t]+-[ \t]+\S|(?<![-|:<])--(?![-|:>])/.exec(scan);
    if (hyphen) run.add('wording.hyphen-dash', file, unit.lineAt(hyphen.index), 'A hyphen is used as a dash. Use a full stop, a comma or a colon.', extra);
  }
}

function checkGoal(run, file, goal, line, extra) {
  const words = goal.trim().toLowerCase().split(/\s+/);
  const first = (words[0] ?? '').replace(/[^\p{L}'-]/gu, '');
  const two = `${first} ${(words[1] ?? '').replace(/[^\p{L}'-]/gu, '')}`;
  if (BANNED_GOAL_VERBS.includes(first) || two === 'be aware' || two === 'become aware') {
    run.add('lesson.goal-verb', file, line, `The goal starts with "${two === 'be aware' || two === 'become aware' ? two : first}", which nobody can check. Start with what the reader does: name, choose, switch off, say, plan, count.`, extra);
  } else if (NOT_A_VERB.includes(first)) {
    run.add('lesson.goal-verb', file, line, `The goal starts with "${first}". Start with the verb itself: "Name two…", "Choose one…", "Say…".`, extra);
  }
}

/**
 * Body rules that hold in every language: the parser's own issues, links, images, TODO marks,
 * emojis, the help wording and typed numbers. Returns the parsed body.
 */
function checkBodyCommon(run, ctx, split) {
  const { file, extra, locale } = ctx;
  const body = parseBody(split.bodyLines, split.bodyOffset);
  for (const issue of body.issues) {
    let rule = issue.rule;
    if (locale !== 'en' && rule === 'tryit.plan') rule = 'translation.plan';
    if (locale !== 'en' && rule === 'source.sources-form') rule = 'translation.sources';
    run.add(rule, file, issue.line, issue.message, extra);
  }

  const todo = [];
  split.frontMatter.forEach((line, index) => {
    if (/\bTODO\b/.test(line)) todo.push(index + 2);
  });
  for (const line of body.lines) {
    if (/\bTODO\b/.test(line.text)) todo.push(line.n);
  }
  if (todo.length > 0) {
    run.add('lesson.todo', file, todo[0], `${todo.length === 1 ? 'One line still says' : `${todo.length} lines still say`} TODO (lines ${todo.slice(0, 12).join(', ')}${todo.length > 12 ? ', …' : ''}). Write the text of each, or remove the line.`, extra);
  }
  for (const line of body.lines) {
    if (line.code) continue;
    if (/!\[[^\]]*\]\(/.test(line.text)) run.add('lesson.image', file, line.n, 'Images are not allowed. Use a figure block, or describe it in words.', extra);
    for (const match of line.text.matchAll(/\]\(\s*([^)\s]*)[^)]*\)/g)) {
      const target = match[1];
      if (target.startsWith('https://') || target.startsWith('#')) continue;
      const site = /^\/courses\/([a-z0-9-]+)(?:\/lessons\/([a-z0-9-]+))?\/?$/.exec(target);
      if (site) {
        const course = ctx.slugs.get(site[1]);
        if (!course) run.add('lesson.link', file, line.n, `The link ${target} names no course of this repo. Use the course's slug from its course.yml.`, extra);
        else if (site[2] && !course.lessons.has(site[2])) run.add('lesson.link', file, line.n, `The link ${target} names no lesson of that course. Check the lesson ID.`, extra);
      } else if (!/^\/(?!\/)/.test(target)) {
        run.add('lesson.link', file, line.n, `The link target "${target}" must be an https:// address or a site path that starts with /.`, extra);
      }
    }
    if (/(?<![\w/])http:\/\//.test(line.text)) run.add('lesson.link', file, line.n, 'An http:// address is not allowed. Use the https:// address.', extra);
  }

  // Emojis, in any language.
  if (locale !== 'en') {
    for (const section of body.sections) {
      for (const unit of unitsOf(section.lines)) {
        const emoji = firstEmoji(unit.text);
        if (emoji) run.add('wording.emoji', file, unit.line, `No emojis (found ${emoji}). Remove it.`, extra);
      }
    }
  }

  // Help: the fixed sentence, and no typed number.
  const help = body.byHeading.get('Get help');
  if (help && !body.emptySections.includes('Get help')) {
    const wanted = ctx.help[locale] ?? [];
    const got = normalize(sectionText(help).replace(/^\s*>\s?/gm, ''));
    if (wanted.length > 0 && !wanted.some((sentence) => got.includes(sentence))) {
      run.add('help.wording', file, help.headingLine, `"## Get help" must hold the fixed sentence for "${locale}" from docs/help-wording.md, copied as it is (with its link). It starts: "${wanted[0].slice(0, 48)}…".`, extra);
    }
    for (const line of help.lines) {
      if (line.code) continue;
      if (/\p{Nd}/u.test(withoutUrls(line.text))) {
        run.add('help.number', file, line.n, 'A digit in "## Get help". Never type a help-line or emergency number: they change and differ by country. Write any other number as a word.', extra);
      }
    }
    // Help first: the site also shows this block alone, above the lock of a lesson the reader may not
    // open yet, without the sources. A mark there would lead nowhere.
    if (body.helpFirst) {
      const shown = new Set();
      for (const problem of helpFirstShapeProblems(help.lines)) {
        if (shown.has(problem.what)) continue;
        shown.add(problem.what);
        run.add('help.first-shape', file, problem.line, `A "## Get help" that comes first holds paragraphs, plain lists and inline text only (found ${problem.what}). It is shown alone above the lock of a lesson the reader may not open yet. Write it as plain paragraphs or a plain list, every line at the left edge.`, extra);
      }
      for (const mark of body.marks.filter((entry) => entry.section === 'Get help')) {
        run.add('help.footnote', file, mark.line, `A "## Get help" that comes first carries no footnote mark ([^${mark.id}]): it is shown alone, without the sources, on a locked lesson. Remove the mark; cite the source in "## Lesson".`, extra);
      }
    }
  }
  for (const section of body.sections) {
    if (section.heading === 'Sources' || section.heading === 'Get help') continue;
    for (const line of section.lines) {
      if (line.code) continue;
      const scan = withoutMarks(withoutUrls(line.text));
      const phone = [...scan.matchAll(PHONE_SHAPED_RE)].find((match) => match[0].replace(/\P{Nd}/gu, '').length >= 7 && !/^\d{4}-\d{2}-\d{2}$/.test(match[0]));
      const called = locale === 'en' ? CALL_NUMBER_RE.exec(scan) : null;
      CALL_NUMBER_RE.lastIndex = 0;
      if (phone || called) {
        run.add('help.number', file, line.n, `This looks like a phone or help-line number ("${(phone ?? called)[0].trim().slice(0, 30)}"). Never type one: use the fixed wording of docs/help-wording.md under "## Get help".`, extra);
      }
    }
  }
  return body;
}

/** Checks one English lesson. Returns what the course and the translations need to know. */
function checkLesson(run, ctx) {
  const { file, extra, lessonId, cards } = ctx;
  const bytes = run.read(file);
  const split = splitFrontMatter(bytes.toString('utf8'));
  const info = { id: lessonId, file, hash: sourceHash(bytes), format: undefined, body: undefined, words: 0, cited: new Set() };

  if (split.error) run.add('lesson.frontmatter', file, split.errorLine, `${capital(split.error)}. See the example lesson in docs/format.md.`, extra);
  const data = split.data ?? {};
  const fmLine = (key) => keyLine(split.frontMatter, key, 1, 1);
  if (split.data) {
    for (const problem of lessonShape(data, [])) {
      run.add('lesson.schema', file, fmLine(String(problem.path[0])), `Front matter: ${pathText(problem.path)} ${problem.message}.`, extra);
    }
    if (data.id !== undefined && data.id !== lessonId) {
      run.add('lesson.id', file, fmLine('id'), `The front matter id "${data.id}" must be the file name, "${lessonId}".`, extra);
    }
    if (typeof data.goal === 'string') checkGoal(run, file, data.goal, fmLine('goal'), extra);
    if (typeof data.minutes === 'number' && (!Number.isInteger(data.minutes) || data.minutes < 2 || data.minutes > 6)) {
      run.add('lesson.minutes', file, fmLine('minutes'), `minutes is ${data.minutes}; it must be a whole number from 2 to 6. Reading takes 6 minutes at most: shorten the lesson if it needs more.`, extra);
    }
  }
  const format = FORMATS.includes(data.format) ? data.format : undefined;
  const evidence = EVIDENCE.includes(data.evidence) ? data.evidence : undefined;
  info.format = format;

  const body = checkBodyCommon(run, { ...ctx, locale: 'en' }, split);
  info.body = body;
  const { byHeading } = body;
  const usable = (heading) => byHeading.has(heading) && !body.emptySections.includes(heading);

  // Sections.
  if (format) {
    for (const heading of REQUIRED_SECTIONS[format]) {
      if (!byHeading.has(heading)) run.add('lesson.section-required', file, split.bodyOffset + 1, `A ${format} lesson needs the section "## ${heading}". Add it in its place: ${HEADINGS.join(', ')}.`, extra);
    }
  }
  for (const heading of body.emptySections) {
    run.add('lesson.section-required', file, byHeading.get(heading).headingLine, `The section "## ${heading}" is empty. Write it or remove the heading.`, extra);
  }
  const figureSource = typeof body.figure?.data?.source === 'string' ? body.figure.data.source : undefined;
  const needsSources = body.marks.length > 0 || figureSource !== undefined || (evidence !== undefined && evidence !== 'view');
  if (needsSources && body.sources.length === 0 && !body.emptySections.includes('Sources')) {
    const why = body.marks.length > 0 || figureSource ? 'the lesson has a footnote mark or a figure source' : `evidence is "${evidence}"`;
    run.add('lesson.sources-required', file, byHeading.get('Sources')?.headingLine ?? split.bodyOffset + 1, `"## Sources" is needed because ${why}. Add it as the last section, with one definition per card: "[^card-id]: citation https://…".`, extra);
  }
  if (usable('Check yourself')) {
    const expected = format === 'review' ? 5 : 3;
    if (format && body.check.length !== expected) {
      run.add('check.count', file, byHeading.get('Check yourself').headingLine, `"## Check yourself" has ${body.check.length} questions; a ${format} lesson has ${expected}.`, extra);
    }
  }

  // Words and minutes.
  const lesson = byHeading.get('Lesson');
  const lessonWords = lesson ? countWords(sectionText(lesson)) : 0;
  if (lesson && usable('Lesson') && (lessonWords < 350 || lessonWords > 650)) {
    run.add('lesson.words', file, lesson.headingLine, `"## Lesson" has ${lessonWords} words; it takes 350 to 650. ${lessonWords < 350 ? 'Add the worked example or the evidence passage.' : 'Keep one idea and cut the rest.'}`, extra);
  }
  const exerciseWords = countWords(body.exerciseText);
  if (exerciseWords > 200) {
    run.add('tryit.words', file, byHeading.get('Try it').headingLine, `The exercise has ${exerciseWords} words; it takes 200 at most (the three plan lines are not counted). Cut it to one exercise.`, extra);
  }
  const readable = ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway'];
  info.words = readable.reduce((sum, heading) => sum + (byHeading.has(heading) ? countWords(sectionText(byHeading.get(heading))) : 0), 0);
  if (Number.isInteger(data.minutes) && data.minutes >= 2 && data.minutes <= 6 && lessonWords >= 350) {
    const expected = info.words / WORDS_PER_MINUTE;
    if (Math.abs(data.minutes - expected) > Math.max(0.5, expected * 0.15)) {
      const better = Math.min(6, Math.max(2, Math.round(expected)));
      run.add('lesson.minutes-words', file, fmLine('minutes'), `minutes is ${data.minutes}, but there are ${info.words} words to read: about ${expected.toFixed(1)} minutes at ${WORDS_PER_MINUTE} words a minute. Set minutes to ${better}${expected > 6.9 ? ' and shorten the lesson' : ''}.`, extra);
    }
  }
  if (body.takeaway && splitSentences(withoutMarks(body.takeaway)).length > 1) {
    run.add('takeaway.one-sentence', file, byHeading.get('Takeaway').headingLine, 'The takeaway has more than one sentence. Keep the one sentence the reader could repeat to someone else.', extra);
  }

  // Sourcing.
  const definitions = new Map(body.sources.map((source) => [source.id, source]));
  if (body.sources.length > 0) {
    const reported = new Set();
    for (const mark of body.marks) {
      if (definitions.has(mark.id) || reported.has(mark.id)) continue;
      reported.add(mark.id);
      run.add('source.footnote-undefined', file, mark.line, `The footnote [^${mark.id}] has no definition. Add "[^${mark.id}]: citation https://…" under "## Sources", from the card evidence/sources/${mark.id}.yml.`, extra);
    }
    if (figureSource && !definitions.has(figureSource)) {
      run.add('source.figure-source', file, body.figure.line, `The figure's source "${figureSource}" has no definition. Add "[^${figureSource}]: citation https://…" under "## Sources".`, extra);
    }
  }
  const used = new Set(body.marks.map((mark) => mark.id));
  if (figureSource) used.add(figureSource);
  for (const source of body.sources) {
    const card = cards.get(source.id);
    if (!SOURCE_ID_RE.test(source.id) || !card) {
      run.add('source.card-missing', file, source.line, `[^${source.id}] is not a source card. A lesson cites only cards: write evidence/sources/${source.id}.yml first (a researcher opens the source), or cut the claim.`, extra);
    } else if (card.data) {
      info.cited.add(source.id);
      if (typeof card.data.url === 'string' && !source.text.includes(card.data.url)) {
        run.add('source.definition-url', file, source.line, `The definition of [^${source.id}] must carry the card's url: ${card.data.url}`, extra);
      }
      if (typeof card.data.citation === 'string') {
        const shown = normalize(source.text.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<?https?:\/\/[^\s<>]+>?/g, ' ')).replace(/[\s.]+$/, '');
        const wanted = normalize(card.data.citation).replace(/[\s.]+$/, '');
        if (shown !== wanted) {
          run.add('source.definition-citation', file, source.line, `The definition of [^${source.id}] differs from the card's citation. Copy the citation from evidence/sources/${source.id}.yml, then the url.`, extra);
        }
      }
      if (card.data.opened === 'abstract') {
        run.add('card.abstract-cited', file, source.line, `Cites ${source.id}, opened as an abstract only: the lesson may claim what the abstract states, nothing more.`, { ...extra, card: source.id });
      }
    }
    if (!used.has(source.id)) {
      run.add('source.footnote-unused', file, source.line, `[^${source.id}] is defined and never used. Put its mark where the claim stands, or remove the definition.`, extra);
    }
  }
  const cardOf = (id) => (definitions.has(id) ? cards.get(id)?.data : undefined);
  if (evidence === 'trial' || evidence === 'guideline') {
    const strong = [...used].some((id) => ['study', 'review', 'guideline'].includes(cardOf(id)?.type));
    if (!strong) {
      run.add('source.evidence-type', file, fmLine('evidence'), `evidence is "${evidence}", but no footnote cites a card of type study, review or guideline. Cite one, or lower the label to "link" or "view".`, extra);
    }
  }

  // Numbers need a footnote in their paragraph.
  const hasMark = (value) => /\[\^[^\]\s]{1,80}\]/.test(value);
  for (const section of body.sections) {
    if (section.heading === 'Sources' || section.heading === 'Get help') continue;
    const inLesson = section.heading === 'Lesson';
    for (const block of blocksOf(section.lines)) {
      if (hasMark(block.text)) continue;
      const numbers = claimNumbers(block.text, { big: inLesson });
      if (numbers.length === 0) continue;
      if (inLesson) {
        run.add('source.number-unsourced', file, block.line, `This paragraph holds a number ("${numbers[0]}") and no footnote. Put the mark of its source card, like [^card-id], in the same paragraph; write an everyday number as a word; or cut it.`, extra);
      } else {
        run.add('source.number-outside-lesson', file, block.line, `"${numbers[0]}" in "## ${section.heading}" has no footnote. Give it a footnote mark, or cut the number (a check never asks for a study's numbers).`, extra);
      }
    }
  }
  if (body.figure?.data && !figureSource && body.figure.data.type !== 'bars') {
    const numbers = figureTexts(body.figure.data).flatMap((value) => claimNumbers(value));
    if (numbers.length > 0) {
      run.add('source.figure-source', file, body.figure.line, `The figure holds a number ("${numbers[0]}") and no source. Add "source: card-id" to the figure, or take the number out.`, extra);
    }
  }

  // Wording, on the prose of every section but Sources, on the front matter and on the figure.
  const units = [];
  for (const section of body.sections) {
    if (section.heading === 'Sources') continue;
    for (const unit of unitsOf(section.lines)) units.push({ ...unit, section: section.heading });
  }
  for (const key of ['title', 'summary', 'goal']) {
    if (typeof data[key] === 'string') units.push({ ...metaUnit(data[key], fmLine(key)), section: 'front matter' });
  }
  if (body.figure?.data) {
    for (const value of figureTexts(body.figure.data)) units.push({ ...metaUnit(value, body.figure.line), section: 'figure' });
  }

  let contrasts = 0;
  let blueLight = false;
  let addiction = false;
  const lengths = [];
  for (const unit of units) {
    checkPhrases(run, file, unit, extra);
    checkTypography(run, file, unit, extra);
    const scan = withoutUrls(unit.text);
    if (!blueLight && BLUE_LIGHT_RE.test(scan)) {
      blueLight = true;
      run.add('wording.blue-light', file, unit.lineAt(scan.search(BLUE_LIGHT_RE)), '"Blue light": the standard bans blue light as the reason for poor sleep and night mode as the cure. Source checker: read what this lesson claims.', extra);
    }
    if (!addiction && unit.kind !== 'dialogue' && ADDICTION_RE.test(withoutQuotations(scan))) {
      addiction = true;
      run.add('wording.addiction', file, unit.lineAt(withoutQuotations(scan).search(ADDICTION_RE)), '"Addiction" is allowed only as the reader\'s own question or a source\'s word, and never as a diagnosis for phone or social media use. Check each use in this lesson.', extra);
    }
    for (const match of scan.matchAll(CONTRAST_RE)) {
      contrasts += 1;
      if (contrasts === 2) {
        run.add('wording.contrast-tic', file, unit.lineAt(match.index), 'The pattern "This is not X. It is Y." appears more than once in this lesson. Keep one and say the others plainly.', extra);
      }
    }
    if (unit.kind === 'table' || unit.kind === 'heading' || unit.kind === 'meta' || unit.section === 'Get help') continue;
    for (const sentence of splitSentences(unit.text)) {
      const words = countWords(sentence.text);
      if (words === 0) continue;
      if (['Lesson', 'Try it', 'Takeaway'].includes(unit.section)) lengths.push(words);
      if (words > 30) {
        run.add('wording.long-sentence', file, unit.lineAt(sentence.start), `A sentence of ${words} words ("${sentence.text.slice(0, 40)}…"). Split it: one idea per sentence, under 20 words on average.`, extra);
      }
    }
    for (const sentence of splitSentences(unit.text)) {
      const ids = [...sentence.text.matchAll(/\[\^([^\]\s]{1,80})\]/g)].map((match) => match[1]);
      const book = ids.find((id) => cardOf(id)?.type === 'book');
      if (book && PROOF_VERBS_RE.test(withoutMarks(sentence.text))) {
        run.add('source.book-as-proof', file, unit.lineAt(sentence.start), `[^${book}] is a book, and a book is opinion. Write "argues" or "suggests", never "${PROOF_VERBS_RE.exec(withoutMarks(sentence.text))[0]}".`, extra);
      }
    }
  }
  if (lengths.length >= 5) {
    const average = lengths.reduce((sum, value) => sum + value, 0) / lengths.length;
    if (average > 20) {
      run.add('wording.average-sentence', file, lesson?.headingLine ?? split.bodyOffset + 1, `Sentences average ${average.toFixed(1)} words; the voice asks for 20 or fewer. Shorten the longest ones.`, extra);
    }
  }
  return info;
}

const capital = (value) => value.charAt(0).toUpperCase() + value.slice(1);

// ---------------------------------------------------------------------------------- courses

/** The line of the first text of a YAML file that holds `value`, or 1. */
function lineOfValue(lines, value) {
  const needle = String(value).trim().slice(0, 24);
  const index = lines.findIndex((line) => line.includes(needle));
  return index < 0 ? 1 : index + 1;
}

function yamlStrings(value, skip = new Set()) {
  const out = [];
  const walk = (node, key) => {
    if (typeof node === 'string') {
      if (!skip.has(key)) out.push(node);
    } else if (Array.isArray(node)) node.forEach((entry) => walk(entry, key));
    else if (node && typeof node === 'object') for (const [childKey, child] of Object.entries(node)) walk(child, childKey);
  };
  walk(value, '');
  return out;
}

/** Reads course.yml of one folder and checks its own rules (not the lessons). */
function loadCourse(run, folder, removed) {
  const file = `courses/${folder}/course.yml`;
  const extra = { course: folder };
  const course = { folder, file, extra, data: undefined, lines: [], bytes: undefined, draft: false, modules: [], lessonIds: [], valid: false };
  if (!run.exists(file)) return course;
  const loaded = loadYaml(run, file);
  course.lines = loaded.lines;
  course.bytes = loaded.bytes;
  if (loaded.error) {
    run.add('course.yaml', file, loaded.errorLine, `course.yml is not valid YAML (${loaded.error}). Check the indentation and put text with a colon in quotes.`, extra);
    return course;
  }
  const data = loaded.data;
  const problems = courseShape(data, []);
  for (const problem of problems) {
    run.add('course.schema', file, lineOfPath(loaded.lines, problem.path), `course.yml: ${pathText(problem.path)} ${problem.message}.`, extra);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return course;
  course.data = data;
  course.valid = problems.length === 0;
  course.draft = data.draft === true;

  if (typeof data.id === 'string' && (!COURSE_ID_RE.test(data.id) || data.id !== folder)) {
    run.add('course.id', file, lineOfPath(loaded.lines, ['id']), `The course id "${data.id}" must be a letter and a digit (like p1) and must be the folder name, "${folder}".`, extra);
  }
  const id = folder;
  const modules = Array.isArray(data.modules) ? data.modules.filter((module) => module && typeof module === 'object') : [];
  const sequence = (items, prefix, what, rule, lineFor) => {
    const seen = new Set();
    let last = 0;
    items.forEach((value, index) => {
      const line = lineFor(index);
      const match = typeof value === 'string' ? new RegExp(`^${prefix}([1-9][0-9]?)$`).exec(value) : null;
      if (!match) return void run.add(rule, file, line, `${what} "${value}" must be ${prefix}<n>, like ${prefix}${index + 1}.`, extra);
      if (seen.has(value)) return void run.add(rule, file, line, `${what} "${value}" is listed twice.`, extra);
      seen.add(value);
      const n = Number(match[1]);
      if (n <= last) return void run.add(rule, file, line, `${what} "${value}" is out of order. IDs count up: ${prefix}${last + 1} comes next.`, extra);
      for (let gap = last + 1; gap < n; gap += 1) {
        if (!removed.has(`${prefix}${gap}`)) {
          run.add(rule, file, line, `${what} "${value}" skips ${prefix}${gap}. IDs count up from 1 without a gap; an ID taken out of a published course goes under "removed" in catalog.yml and is never used again.`, extra);
        }
      }
      last = n;
    });
  };
  sequence(modules.map((module) => module.id), `${id}-m`, 'The module ID', 'course.module-id', (index) => lineOfPath(loaded.lines, ['modules', index, 'id']));
  modules.forEach((module, index) => {
    const moduleId = typeof module.id === 'string' ? module.id : `${id}-m${index + 1}`;
    const lessons = Array.isArray(module.lessons) ? module.lessons : [];
    sequence(lessons, `${moduleId}-l`, 'The lesson ID', 'course.lesson-id', (lessonIndex) => lineOfPath(loaded.lines, ['modules', index, 'lessons', lessonIndex]));
    const challenge = module.challenge;
    if (challenge && typeof challenge.id === 'string' && !new RegExp(`^${moduleId}-ch[1-9][0-9]?$`).test(challenge.id)) {
      run.add('course.challenge-id', file, lineOfPath(loaded.lines, ['modules', index, 'challenge', 'id']), `The challenge ID "${challenge.id}" must be ${moduleId}-ch<n>, like ${moduleId}-ch1.`, extra);
    }
    course.modules.push({ id: moduleId, index, lessons: lessons.filter((lesson) => typeof lesson === 'string'), challenge: challenge?.id });
  });
  course.lessonIds = course.modules.flatMap((module) => module.lessons);

  // The text of course.yml follows the same voice rules as a lesson.
  for (const value of yamlStrings(data, new Set(['id', 'slug', 'aliases', 'persona', 'level', 'code', 'lessons']))) {
    const unit = metaUnit(value, lineOfValue(loaded.lines, value));
    checkPhrases(run, file, unit, extra);
    checkTypography(run, file, unit, extra);
  }
  return course;
}

function checkCourseLessons(run, course, ctx) {
  const { folder, file, extra } = course;
  const lessonsDir = `courses/${folder}/lessons`;
  for (const entry of run.entries(`courses/${folder}`)) {
    if (entry.name === 'course.yml' && entry.isFile()) continue;
    if (entry.name === 'lessons' && entry.isDirectory()) continue;
    run.add('course.unexpected-file', `courses/${folder}/${entry.name}`, 1, 'A course folder holds course.yml and lessons/ only. Move this file (records go to reviews/, translations to translations/).', extra);
  }
  const onDisk = new Set();
  for (const entry of run.entries(lessonsDir)) {
    const lessonId = entry.name.replace(/\.md$/, '');
    if (!entry.isFile() || !entry.name.endsWith('.md')) {
      run.add('course.unexpected-file', `${lessonsDir}/${entry.name}`, 1, 'The lessons folder holds lesson files named <lesson-id>.md only.', extra);
      continue;
    }
    onDisk.add(lessonId);
    if (course.data && !course.lessonIds.includes(lessonId)) {
      run.add('course.lesson-unlisted', `${lessonsDir}/${entry.name}`, 1, `This lesson is not listed in ${file}. Add "${lessonId}" to the lessons of its module, or remove the file. A file name is the lesson ID.`, extra);
    }
  }

  /** @type {Map<string, ReturnType<typeof checkLesson>>} */
  const lessons = new Map();
  for (const module of course.modules) {
    module.lessons.forEach((lessonId, lessonIndex) => {
      if (lessons.has(lessonId)) return;
      const lessonFile = `${lessonsDir}/${lessonId}.md`;
      if (!onDisk.has(lessonId)) {
        run.add('course.lesson-missing', file, lineOfPath(course.lines, ['modules', module.index, 'lessons', lessonIndex]), `The lesson "${lessonId}" is listed but ${lessonFile} does not exist. Write it (node scripts/new-lesson.mjs ${lessonId} <format>) or take it off the list.`, extra);
        return;
      }
      lessons.set(lessonId, checkLesson(run, { ...ctx, file: lessonFile, lessonId, extra }));
    });
  }
  // Lessons on disk that the course does not list are still checked, so their faults show early.
  for (const lessonId of onDisk) {
    if (!lessons.has(lessonId) && !course.lessonIds.includes(lessonId)) {
      lessons.set(lessonId, checkLesson(run, { ...ctx, file: `${lessonsDir}/${lessonId}.md`, lessonId, extra }));
    }
  }
  course.lessons = lessons;
  if (!course.data) return;

  // The shape of a course. In a draft these four rules are warnings.
  const shape = course.draft ? { ...extra, severity: 'warning' } : extra;
  const draftNote = course.draft ? ' (a warning while the course is a draft)' : '';
  const modulesLine = lineOfPath(course.lines, ['modules']);
  if (course.modules.length !== 4) {
    run.add('course.module-count', file, modulesLine, `The course has ${course.modules.length} module${course.modules.length === 1 ? '' : 's'}; a course has 4${draftNote}.`, shape);
  }
  course.modules.forEach((module, index) => {
    const line = lineOfPath(course.lines, ['modules', module.index, 'lessons']);
    if (module.lessons.length < 3 || module.lessons.length > 4) {
      run.add('course.lesson-count', file, line, `Module ${module.id} has ${module.lessons.length} lesson${module.lessons.length === 1 ? '' : 's'}; a module has 3 or 4${draftNote}.`, shape);
    }
    const formats = module.lessons.map((lessonId) => lessons.get(lessonId)?.format);
    const lastId = module.lessons[module.lessons.length - 1];
    const lastFormat = formats[formats.length - 1];
    const isLastModule = index === course.modules.length - 1;
    if (index < 3 && lastId && lastFormat && lastFormat !== 'experiment') {
      run.add('course.module-end', file, line, `The last lesson of module ${module.id}, ${lastId}, has the format "${lastFormat}"; modules 1 to 3 end with an "experiment" lesson, the module challenge${draftNote}.`, shape);
    }
    // With fewer than 4 modules the course is not finished: course.module-count says so.
    if (isLastModule && index >= 3 && lastId && lastFormat && lastFormat !== 'review') {
      run.add('course.end', file, line, `The last lesson of the course, ${lastId}, has the format "${lastFormat}"; a course ends with a "review" lesson${draftNote}.`, shape);
    }
    for (let at = 2; at < formats.length; at += 1) {
      if (formats[at] && formats[at] === formats[at - 1] && formats[at] === formats[at - 2]) {
        run.add('course.format-run', file, line, `Module ${module.id} uses the format "${formats[at]}" three times in a row (${module.lessons.slice(at - 2, at + 1).join(', ')}). Vary the form.`, extra);
        break;
      }
    }
  });
}

// ------------------------------------------------------------------------------ translations

function compare(run, rule, file, line, what, english, translated, extra, advice = 'Make the translation match the English lesson.') {
  if (JSON.stringify(english) === JSON.stringify(translated)) return;
  run.add(rule, file, line, `${what}: the English lesson has ${JSON.stringify(english)}, the translation ${JSON.stringify(translated)}. ${advice}`, extra);
}

function checkTranslatedLesson(run, ctx, english) {
  const { file, extra, locale, lessonId } = ctx;
  const bytes = run.read(file);
  const split = splitFrontMatter(bytes.toString('utf8'));
  if (split.error) run.add('lesson.frontmatter', file, split.errorLine, `${capital(split.error)}. See the example translation in docs/format.md.`, extra);
  const data = split.data ?? {};
  const fmLine = (key) => keyLine(split.frontMatter, key, 1, 1);
  if (split.data) {
    for (const problem of translatedLessonShape(data, [])) {
      run.add('translation.schema', file, fmLine(String(problem.path[0])), `Front matter: ${pathText(problem.path)} ${problem.message}. A translation has id, title, summary, goal, source_hash and translated only.`, extra);
    }
    if (data.id !== undefined && data.id !== lessonId) {
      run.add('translation.schema', file, fmLine('id'), `The front matter id "${data.id}" must be the file name, "${lessonId}".`, extra);
    }
    if (typeof data.source_hash === 'string' && HASH_RE.test(data.source_hash) && data.source_hash !== english.hash) {
      run.add('translation.hash', file, fmLine('source_hash'), `source_hash is ${data.source_hash}, but ${english.file} now has ${english.hash}: the English lesson changed. Bring the translation up to date, then set source_hash to ${english.hash}.`, extra);
    }
  }

  const body = checkBodyCommon(run, ctx, split);
  const en = english.body;
  const start = split.bodyOffset + 1;
  const lineOf = (heading) => body.byHeading.get(heading)?.headingLine ?? start;

  for (const heading of HEADINGS) {
    if (heading === 'Sources') continue;
    if (en.byHeading.has(heading) && !body.byHeading.has(heading)) {
      run.add('translation.headings', file, start, `The section "## ${heading}" of the English lesson is missing. Keep every reserved heading, in English.`, extra);
    }
    if (!en.byHeading.has(heading) && body.byHeading.has(heading)) {
      run.add('translation.headings', file, lineOf(heading), `The section "## ${heading}" is not in the English lesson. Remove it.`, extra);
    }
  }
  for (const heading of body.emptySections) {
    if (heading !== 'Sources') run.add('translation.headings', file, lineOf(heading), `The section "## ${heading}" is empty. Translate the section of the English lesson.`, extra);
  }
  // Help first is a place, not a key: the translation keeps "## Get help" where the English lesson has it.
  const helpWritten = (parsed) => parsed.byHeading.has('Get help') && !parsed.emptySections.includes('Get help');
  if (helpWritten(en) && helpWritten(body) && en.helpFirst !== body.helpFirst) {
    run.add(
      'translation.headings',
      file,
      lineOf('Get help'),
      en.helpFirst
        ? 'The English lesson puts "## Get help" first, before every other section. Move the section to the very first place here too.'
        : 'The English lesson has "## Get help" in its usual place, after "## Takeaway". Move the section there here too.',
      extra,
    );
  }
  if (body.byHeading.has('Sources')) {
    run.add('translation.sources', file, lineOf('Sources'), 'A translation carries no "## Sources": citations come from the English file. Remove the section; keep the footnote marks in the text.', extra);
  }

  if (en.guess && body.guess) {
    compare(run, 'translation.guess', file, lineOf('Your guess'), 'Your guess, number of options', en.guess.options.length, body.guess.options.length, extra);
    compare(run, 'translation.guess', file, lineOf('Your guess'), 'Your guess, the option marked [x]', en.guess.answer + 1, body.guess.answer + 1, extra, 'Keep the options in the English order.');
  }
  if (en.byHeading.has('Check yourself') && body.byHeading.has('Check yourself')) {
    compare(run, 'translation.check', file, lineOf('Check yourself'), 'Check yourself, number of questions', en.check.length, body.check.length, extra);
    en.check.forEach((choice, index) => {
      const other = body.check[index];
      if (!other) return;
      compare(run, 'translation.check', file, other.line, `Check yourself, question ${index + 1}, number of options`, choice.options.length, other.options.length, extra);
      compare(run, 'translation.check', file, other.line, `Check yourself, question ${index + 1}, the option marked [x]`, choice.answer + 1, other.answer + 1, extra, 'Keep the options in the English order.');
    });
  }

  if (en.figure && !body.figure) run.add('translation.figure', file, lineOf('Lesson'), 'The figure of the English lesson is missing. Copy the figure block and translate its values, not its keys.', extra);
  if (!en.figure && body.figure) run.add('translation.figure', file, body.figure.line, 'This figure is not in the English lesson. Remove it.', extra);
  if (en.figure?.data && body.figure?.data && typeof en.figure.data === 'object' && typeof body.figure.data === 'object') {
    const line = body.figure.line;
    compare(run, 'translation.figure', file, line, 'Figure, keys', keyPaths(en.figure.data), keyPaths(body.figure.data), extra, 'Keys stay in English; translate the values only.');
    compare(run, 'translation.figure', file, line, 'Figure, type and counts', figureShape(en.figure.data), figureShape(body.figure.data), extra, 'Keep the type, the number of entries and every number.');
    compare(run, 'translation.figure', file, line, 'Figure, source', en.figure.data.source ?? null, body.figure.data.source ?? null, extra);
    compare(run, 'translation.figure', file, line, 'Figure, place in the lesson', en.figure.place, body.figure.place, extra);
  }

  compare(run, 'translation.shape', file, lineOf('Lesson'), 'Lesson, number of ### headings', en.subheadings, body.subheadings, extra);
  compare(run, 'translation.shape', file, lineOf('Lesson'), 'Lesson, number of table rows', en.tableRows, body.tableRows, extra);
  compare(run, 'translation.shape', file, lineOf('Lesson'), 'Lesson, lines per dialogue', en.dialogues, body.dialogues, extra, 'Keep every turn of a dialogue, each on its own line.');
  const marks = (parsed) => [...new Set(parsed.marks.map((mark) => mark.id))].sort();
  compare(run, 'translation.footnotes', file, start, 'Footnote marks', marks(en), marks(body), extra, 'Keep each mark, like [^card-id], next to the claim it supports.');

  const readable = HEADINGS.filter((heading) => heading !== 'Sources');
  const words = readable.reduce((sum, heading) => sum + (body.byHeading.has(heading) ? countWords(sectionText(body.byHeading.get(heading))) : 0), 0);
  const englishWords = readable.reduce((sum, heading) => sum + (en.byHeading.has(heading) ? countWords(sectionText(en.byHeading.get(heading))) : 0), 0);
  if (englishWords > 0) {
    const ratio = words / englishWords;
    if (ratio < 0.6 || ratio > 1.7) {
      run.add('translation.length', file, start, `The translation has ${words} words, ${Math.round(ratio * 100)}% of the English ${englishWords}. Under 60% something is probably missing; over 170% something was added.`, extra);
    }
  }
}

function checkTranslatedCourse(run, ctx, course) {
  const { file, extra } = ctx;
  const loaded = loadYaml(run, file);
  if (loaded.error) return void run.add('translation.course', file, loaded.errorLine, `Not valid YAML (${loaded.error}).`, extra);
  const data = loaded.data;
  const problems = translatedCourseShape(data, []);
  for (const problem of problems) {
    run.add('translation.course', file, lineOfPath(loaded.lines, problem.path), `${pathText(problem.path)} ${problem.message}. A translated course.yml holds source_hash and the text fields only (see docs/format.md).`, extra);
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return;
  const hash = sourceHash(course.bytes);
  if (typeof data.source_hash === 'string' && HASH_RE.test(data.source_hash) && data.source_hash !== hash) {
    run.add('translation.hash', file, lineOfPath(loaded.lines, ['source_hash']), `source_hash is ${data.source_hash}, but ${course.file} now has ${hash}: the English file changed. Bring the translation up to date, then set source_hash to ${hash}.`, extra);
  }
  if (problems.length > 0 || !course.data) return;
  const english = course.data;
  if (Array.isArray(english.goals) && data.goals.length !== english.goals.length) {
    run.add('translation.course', file, lineOfPath(loaded.lines, ['goals']), `goals has ${data.goals.length} entries; the English course has ${english.goals.length}.`, extra);
  }
  const englishModules = Array.isArray(english.modules) ? english.modules : [];
  const ids = (modules) => modules.map((module) => module?.id);
  if (JSON.stringify(ids(data.modules)) !== JSON.stringify(ids(englishModules))) {
    run.add('translation.course', file, lineOfPath(loaded.lines, ['modules']), `The modules must be the English ones, in the same order: ${ids(englishModules).join(', ')}.`, extra);
    return;
  }
  data.modules.forEach((module, index) => {
    const source = englishModules[index];
    if (Boolean(source.challenge) !== Boolean(module.challenge)) {
      run.add('translation.course', file, lineOfPath(loaded.lines, ['modules', index]), `Module ${module.id}: ${source.challenge ? 'the challenge of the English course is missing' : 'the English course has no challenge here; remove it'}.`, extra);
    }
  });
  for (const value of yamlStrings(data, new Set(['id', 'source_hash']))) {
    const emoji = firstEmoji(value);
    if (emoji) run.add('wording.emoji', file, lineOfValue(loaded.lines, value), `No emojis (found ${emoji}). Remove it.`, extra);
  }
}

function checkTranslations(run, { catalog, courses, ctx }) {
  const locales = (catalog?.locales ?? []).filter((locale) => typeof locale === 'string' && locale !== 'en');
  const listed = new Set(catalog?.courses ?? []);
  const byFolder = new Map(courses.map((course) => [course.folder, course]));

  for (const course of courses) {
    if (!course.data) continue;
    const extra = course.extra;
    for (const locale of locales) {
      const base = `translations/${locale}/${course.folder}`;
      const mustExist = listed.has(course.folder);
      if (!run.exists(`${base}/course.yml`)) {
        if (mustExist) run.add('translation.missing', course.file, 1, `No ${locale} translation: ${base}/course.yml does not exist.`, extra);
      } else {
        checkTranslatedCourse(run, { file: `${base}/course.yml`, extra }, course);
      }
      for (const [lessonId, english] of course.lessons ?? []) {
        if (!course.lessonIds.includes(lessonId)) continue;
        const file = `${base}/lessons/${lessonId}.md`;
        if (!run.exists(file)) {
          if (mustExist) run.add('translation.missing', english.file, 1, `No ${locale} translation: ${file} does not exist.`, extra);
          continue;
        }
        checkTranslatedLesson(run, { ...ctx, file, extra, locale, lessonId }, english);
      }
    }
  }

  // Files under translations/ that have no English file.
  for (const localeEntry of run.entries('translations')) {
    const localePath = `translations/${localeEntry.name}`;
    if (!localeEntry.isDirectory() || !locales.includes(localeEntry.name)) {
      run.add('translation.orphan', localePath, 1, `"${localeEntry.name}" is not a locale of catalog.yml (${locales.join(', ') || 'none'}). Translations live in translations/<locale>/<course>/.`);
      continue;
    }
    for (const courseEntry of run.entries(localePath)) {
      const coursePath = `${localePath}/${courseEntry.name}`;
      const course = byFolder.get(courseEntry.name);
      if (!courseEntry.isDirectory() || !course) {
        run.add('translation.orphan', coursePath, 1, `There is no English course "${courseEntry.name}" for this translation. Remove it, or fix the folder name.`);
        continue;
      }
      for (const entry of run.entries(coursePath)) {
        if (entry.name === 'course.yml' && entry.isFile()) continue;
        if (entry.name === 'lessons' && entry.isDirectory()) continue;
        run.add('translation.orphan', `${coursePath}/${entry.name}`, 1, 'A translated course holds course.yml and lessons/ only.', course.extra);
      }
      for (const entry of run.entries(`${coursePath}/lessons`)) {
        const lessonId = entry.name.replace(/\.md$/, '');
        if (!entry.isFile() || !entry.name.endsWith('.md') || !course.lessonIds.includes(lessonId)) {
          run.add('translation.orphan', `${coursePath}/lessons/${entry.name}`, 1, `There is no English lesson "${lessonId}" in ${course.file}. Remove this file, or fix its name.`, course.extra);
        }
      }
    }
  }
}

// -------------------------------------------------------------------------------------- cards

function loadCards(run) {
  /** @type {Map<string, { file: string, data?: any }>} */
  const cards = new Map();
  for (const entry of run.entries('evidence/sources')) {
    const file = `evidence/sources/${entry.name}`;
    if (!entry.isFile() || !entry.name.endsWith('.yml')) {
      run.add('card.schema', file, 1, 'evidence/sources/ holds source cards named <id>.yml only.');
      continue;
    }
    const id = entry.name.replace(/\.yml$/, '');
    const extra = { card: id };
    const loaded = loadYaml(run, file);
    const card = { file, data: undefined };
    cards.set(id, card);
    if (!SOURCE_ID_RE.test(id)) run.add('card.id', file, 1, `The file name "${id}" must be lower-case letters, digits and hyphens, like author-2020 or who-2019-activity.`, extra);
    if (loaded.error) {
      run.add('card.schema', file, loaded.errorLine, `The card is not valid YAML (${loaded.error}). Check the indentation and put text with a colon in quotes.`, extra);
      continue;
    }
    const data = loaded.data;
    for (const problem of cardShape(data, [])) {
      run.add('card.schema', file, lineOfPath(loaded.lines, problem.path), `${pathText(problem.path)} ${problem.message}. See the example card in docs/format.md.`, extra);
    }
    if (!data || typeof data !== 'object' || Array.isArray(data)) continue;
    card.data = data;
    if (typeof data.id === 'string' && data.id !== id) {
      run.add('card.id', file, lineOfPath(loaded.lines, ['id']), `The card id "${data.id}" must be the file name, "${id}".`, extra);
    }
    if (typeof data.url === 'string') {
      let ok = /^https:\/\/\S+$/.test(data.url);
      try {
        ok = ok && new URL(data.url).protocol === 'https:';
      } catch {
        ok = false;
      }
      if (!ok) run.add('card.url', file, lineOfPath(loaded.lines, ['url']), `url must be one https:// address, the page that was opened (found "${data.url}").`, extra);
    }
    if (Array.isArray(data.extracts)) {
      data.extracts.forEach((extract, index) => {
        const words = typeof extract === 'string' ? countWords(extract) : 0;
        if (words > 60) {
          run.add('card.extract-words', file, lineOfPath(loaded.lines, ['extracts', index]), `Extract ${index + 1} has ${words} words; an extract is a short quote of 60 words at most. Keep the sentence that carries the finding.`, extra);
        }
      });
    }
  }
  return cards;
}

// --------------------------------------------------------------------------------------- repo

/**
 * Checks a course repository.
 * @param {{ root?: string, course?: string | null, translations?: boolean | null, toolRoot?: string }} [options]
 *   `course`: report only this course (with the catalogue and the cards it cites).
 *   `translations`: true or false; by default they are checked when catalog.yml says
 *   `translations: required`.
 */
export function checkRepo({ root = TOOL_ROOT, course: only = null, translations = null, toolRoot = TOOL_ROOT } = {}) {
  const run = new Run(root);
  const help = loadHelpWording(toolRoot);

  // catalog.yml
  let catalog = null;
  if (!run.exists('catalog.yml')) {
    run.add('catalog.missing', 'catalog.yml', 1, 'catalog.yml does not exist. Create it with edition, locales, courses and removed (docs/format.md).');
  } else {
    const loaded = loadYaml(run, 'catalog.yml');
    if (loaded.error) {
      run.add('catalog.missing', 'catalog.yml', loaded.errorLine, `catalog.yml is not valid YAML (${loaded.error}).`);
    } else {
      const problems = catalogShape(loaded.data, []);
      for (const problem of problems) {
        run.add('catalog.schema', 'catalog.yml', lineOfPath(loaded.lines, problem.path), `catalog.yml: ${pathText(problem.path)} ${problem.message}.`);
      }
      if (loaded.data && typeof loaded.data === 'object' && !Array.isArray(loaded.data)) {
        const data = loaded.data;
        catalog = {
          edition: data.edition,
          locales: Array.isArray(data.locales) ? data.locales.filter((value) => typeof value === 'string') : [],
          courses: Array.isArray(data.courses) ? data.courses.filter((value) => typeof value === 'string') : [],
          removed: Array.isArray(data.removed) ? data.removed.filter((value) => typeof value === 'string') : [],
          translations: data.translations,
          lines: loaded.lines,
        };
        if (Array.isArray(data.locales) && !catalog.locales.includes('en')) {
          run.add('catalog.schema', 'catalog.yml', lineOfPath(loaded.lines, ['locales']), 'catalog.yml: locales must include "en", the language the courses are written in.');
        }
        for (const key of ['locales', 'courses', 'removed']) {
          const values = catalog[key];
          const twice = values.find((value, index) => values.indexOf(value) !== index);
          if (twice) run.add('catalog.schema', 'catalog.yml', lineOfPath(loaded.lines, [key]), `catalog.yml: "${twice}" is listed twice under ${key}.`);
        }
      }
    }
  }
  const removed = new Set(catalog?.removed ?? []);
  const listed = catalog?.courses ?? [];

  const cards = loadCards(run);

  // Courses: every folder under courses/, listed or not.
  const folders = [];
  for (const entry of run.entries('courses')) {
    if (entry.isDirectory()) folders.push(entry.name);
    else run.add('course.unexpected-file', `courses/${entry.name}`, 1, 'courses/ holds one folder per course, named by the course ID.');
  }
  const courses = folders.map((folder) => loadCourse(run, folder, removed));
  const slugs = new Map();
  for (const course of courses) {
    if (typeof course.data?.slug === 'string') slugs.set(course.data.slug, { lessons: new Set(course.lessonIds) });
  }
  const ctx = { cards, help, slugs };
  for (const course of courses) checkCourseLessons(run, course, ctx);

  // Catalogue against folders.
  if (catalog) {
    const catalogLine = (id) => {
      const index = catalog.lines.findIndex((line) => new RegExp(`(^|[\\s\\[,-])${id}($|[\\s\\],])`).test(line) && !/^\s*(edition|locales)\s*:/.test(line));
      return index < 0 ? 1 : index + 1;
    };
    for (const id of listed) {
      const course = courses.find((entry) => entry.folder === id);
      if (!course || !run.exists(course.file)) {
        run.add('catalog.course-missing', 'catalog.yml', catalogLine(id), `The course "${id}" is listed but courses/${id}/course.yml does not exist. Write it, or take "${id}" off the list.`, { course: id });
      } else if (course.draft) {
        run.add('course.draft', course.file, lineOfPath(course.lines, ['draft']), `The course "${id}" is listed in catalog.yml, which is what the site publishes, and still says draft: true. Remove the draft line when the course is complete, or take "${id}" off catalog.yml.`, course.extra);
      }
    }
    for (const course of courses) {
      if (listed.includes(course.folder)) continue;
      if (!run.exists(course.file)) {
        run.add('catalog.course-unlisted', `courses/${course.folder}`, 1, `The folder courses/${course.folder} has no course.yml. Add it, or remove the folder.`, course.extra);
      } else if (!course.draft) {
        run.add('catalog.course-unlisted', course.file, 1, `The course "${course.folder}" is not listed in catalog.yml. Add it to courses, or set draft: true in its course.yml while it is being written.`, course.extra);
      }
    }
    const inUse = new Map();
    for (const course of courses) {
      inUse.set(course.folder, course);
      for (const module of course.modules) {
        inUse.set(module.id, course);
        if (module.challenge) inUse.set(module.challenge, course);
        for (const lesson of module.lessons) inUse.set(lesson, course);
      }
    }
    for (const id of removed) {
      if (inUse.has(id)) {
        run.add('catalog.removed', 'catalog.yml', catalogLine(id), `"${id}" is under removed, but ${inUse.get(id).file} still uses it. A removed ID is never used again within an edition: take it out of the course, or off the removed list.`, { course: inUse.get(id).folder });
      }
    }
  }

  // Slugs, aliases and badge codes are unique across courses.
  const taken = new Map();
  const claim = (kind, value, course, line) => {
    if (typeof value !== 'string') return;
    const key = `${kind === 'badge code' ? 'badge' : 'slug'}:${value}`;
    const owner = taken.get(key);
    if (owner) {
      run.add('course.unique', course.file, line, `The ${kind} "${value}" is already used by ${owner}. Each slug, alias and badge code is used once across all courses.`, course.extra);
    } else taken.set(key, `${course.file} (${kind})`);
  };
  for (const course of courses) {
    if (!course.data) continue;
    claim('slug', course.data.slug, course, lineOfPath(course.lines, ['slug']));
    if (Array.isArray(course.data.aliases)) course.data.aliases.forEach((alias) => claim('alias', alias, course, lineOfPath(course.lines, ['aliases'])));
    if (Array.isArray(course.data.modules)) {
      course.data.modules.forEach((module, index) => claim('badge code', module?.badge?.code, course, lineOfPath(course.lines, ['modules', index, 'badge', 'code'])));
    }
  }

  // Translations.
  const withTranslations = translations ?? catalog?.translations === 'required';
  if (withTranslations) checkTranslations(run, { catalog, courses, ctx });

  // Cards nobody cites.
  const cited = new Map();
  for (const course of courses) {
    for (const lesson of course.lessons?.values() ?? []) {
      for (const id of lesson.cited) {
        if (!cited.has(id)) cited.set(id, new Set());
        cited.get(id).add(course.folder);
      }
    }
  }
  for (const [id, card] of cards) {
    if (!cited.has(id)) run.add('card.unused', card.file, 1, `No lesson cites the card "${id}". Cite it, or remove it if its claim was cut.`, { card: id });
  }

  // One course only: keep its findings, the catalogue's, and those of the cards it cites.
  let findings = run.findings;
  if (only) {
    findings = findings.filter((finding) => {
      if (finding.rule === 'card.unused') return false;
      if (finding.course) return finding.course === only;
      if (finding.card) return cited.get(finding.card)?.has(only) ?? false;
      return finding.file === 'catalog.yml';
    });
    if (!courses.some((course) => course.folder === only)) {
      findings.push({ file: `courses/${only}`, line: 1, rule: 'catalog.course-missing', severity: 'error', message: `There is no course "${only}": courses/${only}/course.yml does not exist.` });
    }
  }
  const rank = { error: 0, warning: 1, note: 2 };
  findings.sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }) || a.line - b.line || rank[a.severity] - rank[b.severity] || a.rule.localeCompare(b.rule));
  const count = (severity) => findings.filter((finding) => finding.severity === severity).length;
  return {
    findings: findings.map(({ file, line, rule, message, severity }) => ({ file, line, rule, message, severity })),
    summary: { errors: count('error'), warnings: count('warning'), notes: count('note'), files: run.files.size, translations: withTranslations },
    courses,
    cards,
  };
}
