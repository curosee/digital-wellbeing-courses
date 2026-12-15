// The lesson parser of the checks. It reads a lesson body the way the site does
// (curosee.com, src/lib/courses/lesson-anatomy.ts), line by line, and never throws: what it cannot
// read becomes an issue with a rule id, a line and a message that says what to do.
//
// Help first: "## Get help" may stand first instead of in its usual place (docs/format.md). The
// parser says so with `helpFirst`, as the site's parser does.
import yaml from 'js-yaml';

export const HEADINGS = ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway', 'Get help', 'Sources'];
export const FORMATS = ['see', 'skill', 'setup', 'verdict', 'experiment', 'review'];
export const EVIDENCE = ['guideline', 'trial', 'link', 'view'];
export const FIGURE_TYPES = ['loop', 'steps', 'scale', 'compare', 'bars', 'timeline'];
export const PLAN_LABELS = ['**If:**', '**Then:**', '**If that fails:**'];
export const SOURCE_ID_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Sections a format must have. `Sources` depends on `evidence` and on footnote marks instead. */
export const REQUIRED_SECTIONS = {
  see: ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway'],
  skill: ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway'],
  setup: ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway'],
  verdict: ['Your guess', 'Lesson', 'Try it', 'Check yourself', 'Takeaway'],
  experiment: ['Lesson', 'Try it', 'Takeaway'],
  review: ['Lesson', 'Check yourself', 'Takeaway'],
};

export const LIMITS = {
  body: 60_000,
  question: 400,
  option: 300,
  explanation: 1000,
  planLine: 400,
  takeaway: 500,
  source: 1000,
  checkQuestions: 8,
  sources: 40,
};

const FENCE_RE = /^ {0,3}(`{3,}|~{3,})(.*)$/;
const H2_RE = /^##(?!#)(.*)$/;
const TASK_RE = /^\s*[-*+][ \t]+\[([ xX])\][ \t]+(.*)$/;
const QUOTE_RE = /^\s*>[ \t]?(.*)$/;
const NUMBERED_RE = /^ {0,3}\d{1,2}[.)][ \t]+(.*)$/;
const FOOTNOTE_DEF_RE = /^\[\^([^\]\s]{1,80})\]:[ \t]*(.*)$/;
const FOOTNOTE_REF_RE = /\[\^([^\]\s]{1,80})\]/g;
export const SPEAKER_RE = /^\*\*([^*\n]{1,40}):\*\*[ \t]+(\S.*)$/;

/**
 * Splits a file into front matter and body.
 * @returns {{ data?: any, error?: string, errorLine?: number, frontMatter: string[], bodyLines: string[], bodyOffset: number }}
 *   `bodyOffset` is the number of file lines before the first body line.
 */
/**
 * What a help block that comes first may not hold, line by line: [{ line, what }]. The site shows
 * that block alone above the lock of a lesson the reader may not open yet, so its shape is an
 * allowlist (as on the site, src/lib/courses/lesson-anatomy.ts): paragraphs, and plain lists whose
 * items are one line of text, with bold, italic, links and inline code. Every line starts at the
 * left edge: an indented line could be code, a nested list or a hidden heading.
 */
export function helpFirstShapeProblems(lines) {
  const problems = [];
  const add = (line, what) => problems.push({ line: line.n, what });
  let previousText = false;
  for (const line of lines) {
    const text = line.text;
    if (text.trim() === '' && !/[\u00A0\u2000-\u200B\uFEFF]/.test(text)) {
      previousText = false;
      continue;
    }
    if (line.code || /^ {0,3}(?:`{3,}|~{3,})/.test(text)) add(line, 'a code block');
    // A heading mark (one to six #, then a space or the end of the line); `#helpline` is text.
    else if (/^[\s\u00A0\u2000-\u200B\uFEFF]*#{1,6}(?:[\s\u00A0\u2000-\u200B\uFEFF]|$)/.test(text)) add(line, 'a line starting with a heading mark');
    else if (/^[\s\u00A0\u2000-\u200B\uFEFF]/.test(text)) add(line, 'an indented line (code, a nested list or a hidden heading)');
    else if (/^>/.test(text)) add(line, 'a blockquote');
    else if (/^\|/.test(text) || /^:?-+:?(?:\s*\|\s*:?-+:?)+\s*\|?\s*$/.test(text)) add(line, 'a table');
    else if (/^(?:[-*_][ \t]*){3,}$/.test(text) || (previousText && /^(?:=+|-+)[ \t]*$/.test(text))) add(line, 'a rule or a heading underline');
    else if (/^(?:[-*+]|\d{1,9}[.)])(?:[ \t]+|$)\[[ xX]\]/.test(text)) add(line, 'a task list');
    else if (/^(?:[-*+]|\d{1,9}[.)])[ \t]+(?:[-*+>#|`~]|\d{1,9}[.)])/.test(text) || /^(?:[-*+]|\d{1,9}[.)])[ \t]{5,}/.test(text)) add(line, 'a list inside a list item, or a block in it');
    else if (/!\[/.test(text)) add(line, 'an image');
    else if (/(?: {2,}|\\)$/.test(text)) add(line, 'a hard line break');
    previousText = true;
  }
  return problems;
}

export function splitFrontMatter(source) {
  const raw = source.replace(/^\uFEFF/, '').split(/\r?\n/);
  if (raw[0].trim() !== '---') {
    return { error: 'the file must start with a line of three dashes (---) and YAML front matter', errorLine: 1, frontMatter: [], bodyLines: raw, bodyOffset: 0 };
  }
  const end = raw.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end < 0) {
    return { error: 'the front matter is not closed: add a line of three dashes (---) after it', errorLine: 1, frontMatter: [], bodyLines: [], bodyOffset: raw.length };
  }
  const frontMatter = raw.slice(1, end);
  const rest = { frontMatter, bodyLines: raw.slice(end + 1), bodyOffset: end + 1 };
  try {
    const data = yaml.load(frontMatter.join('\n'), { schema: yaml.CORE_SCHEMA });
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      return { error: 'the front matter must be a list of keys and values', errorLine: 1, ...rest };
    }
    return { data, ...rest };
  } catch (error) {
    const line = typeof error?.mark?.line === 'number' ? error.mark.line + 2 : 1;
    return { error: `the front matter is not valid YAML (${error?.reason ?? 'cannot be read'})`, errorLine: line, ...rest };
  }
}

/** The file line of a top-level front matter (or YAML) key, or `fallback`. */
export function keyLine(lines, key, offset = 1, fallback = 1) {
  const index = lines.findIndex((line) => line.startsWith(`${key}:`));
  return index < 0 ? fallback : index + 1 + offset;
}

function toLines(rawLines, offset) {
  const lines = [];
  /** @type {{ open: number, close: number | null, info: string, body: { text: string, n: number }[] }[]} */
  const fences = [];
  let fence = null;
  for (let index = 0; index < rawLines.length; index += 1) {
    const text = rawLines[index];
    const n = index + 1 + offset;
    const match = FENCE_RE.exec(text);
    if (fence) {
      const closes = match !== null && match[1][0] === fence.char && match[1].length >= fence.length && match[2].trim() === '';
      lines.push({ text, n, code: true });
      if (closes) {
        fence.block.close = n;
        fence = null;
      } else {
        fence.block.body.push({ text, n });
      }
      continue;
    }
    if (match) {
      const block = { open: n, close: null, info: match[2].trim().split(/\s+/)[0] ?? '', body: [] };
      fences.push(block);
      fence = { char: match[1][0], length: match[1].length, block };
      lines.push({ text, n, code: true });
      continue;
    }
    lines.push({ text, n, code: false });
  }
  return { lines, fences };
}

function withoutInlineCode(line) {
  if (!line.includes('`')) return line;
  let out = '';
  let inside = false;
  for (const char of line) {
    if (char === '`') inside = !inside;
    else if (!inside) out += char;
  }
  return out;
}

/** The first raw HTML opener in a line (`<div`, `</p`, `<!--`), or null. Autolinks pass. */
function rawHtmlIn(line) {
  const text = withoutInlineCode(line);
  let from = 0;
  for (;;) {
    const at = text.indexOf('<', from);
    if (at < 0) return null;
    const rest = text.slice(at + 1, at + 12).toLowerCase();
    const autolink = rest.startsWith('https://') || rest.startsWith('http://');
    if (!autolink && /^(?:[a-z]|\/[a-z]|!)/.test(rest)) return text.slice(at, at + 20);
    from = at + 1;
  }
}

function joinTrimmed(lines) {
  return lines
    .map((line) => line.text)
    .join('\n')
    .replace(/^(?:[ \t]*\n)+/, '')
    .trimEnd();
}

/** A question, its task list and the explaining blockquote. `kind` is `guess` or `check`. */
function parseChoice(lines, firstLine, what, kind, issues) {
  const shape = `${kind}.shape`;
  const question = [];
  const options = [];
  const why = [];
  let stage = 'question';
  let ok = true;
  const fail = (rule, line, message) => {
    issues.push({ rule, line, message });
    ok = false;
  };

  for (const line of lines) {
    if (line.code) continue; // a stray fenced block is reported once, by lesson.fence
    const trimmed = line.text.trim();
    const task = TASK_RE.exec(line.text);
    const quote = task ? null : QUOTE_RE.exec(line.text);
    const indented = /^ {3,}\S/.test(line.text);

    if (task) {
      if (stage === 'why' || stage === 'after') {
        fail(shape, line.n, `${what}: an option stands after the explanation. Put every option before the blockquote.`);
        continue;
      }
      if (kind === 'check' && !indented) {
        fail(shape, line.n, `${what}: indent this option by three spaces, so that it belongs to its numbered question.`);
      }
      stage = 'options';
      options.push({ text: task[2].trim(), right: task[1] !== ' ', line: line.n });
    } else if (quote) {
      if (stage === 'question') {
        fail(shape, line.n, `${what}: the blockquote stands before the options. Write the question, then the task list, then the blockquote.`);
        continue;
      }
      if (stage === 'after') {
        fail(shape, line.n, `${what}: there is text after the explanation. Keep the explanation in one blockquote, with no empty line inside it.`);
        continue;
      }
      if (kind === 'check' && !indented) {
        fail(shape, line.n, `${what}: indent the explanation by three spaces, so that it belongs to its numbered question.`);
      }
      stage = 'why';
      why.push(quote[1].trim());
    } else if (trimmed === '') {
      if (stage === 'why') stage = 'after';
    } else if (stage === 'question') {
      question.push(trimmed);
    } else if (stage === 'options' && /^\s/.test(line.text) && options.length > 0) {
      options[options.length - 1].text += ` ${trimmed}`;
    } else {
      fail(shape, line.n, `${what}: unexpected text "${trimmed.slice(0, 40)}". After the question come only the task list and one blockquote.`);
    }
  }

  const questionText = question.join(' ').trim();
  if (!questionText) fail(shape, firstLine, `${what}: the question is missing. Write it on the first line.`);
  if (options.length < 2 || options.length > 4) {
    fail(shape, options[0]?.line ?? firstLine, `${what}: needs 2 to 4 options written as a task list ("- [ ] text"), found ${options.length}.`);
  }
  const right = options.filter((option) => option.right);
  if (options.length > 0 && right.length !== 1) {
    fail(`${kind}.answer`, (right[1] ?? options[0]).line, `${what}: mark exactly one option with [x], found ${right.length}.`);
  }
  if (options.some((option) => option.text === '')) fail(shape, firstLine, `${what}: an option is empty. Give every option its text.`);
  const whyText = why.join('\n').replace(/\n{2,}/g, '\n\n').trim();
  if (!whyText) fail(shape, firstLine, `${what}: the explanation is missing. Add a blockquote ("> text") after the options.`);

  if (questionText.length > LIMITS.question) {
    issues.push({ rule: 'lesson.bounds', line: firstLine, message: `${what}: the question has ${questionText.length} characters; the site takes ${LIMITS.question}. Shorten it.` });
  }
  for (const option of options) {
    if (option.text.length > LIMITS.option) {
      issues.push({ rule: 'lesson.bounds', line: option.line, message: `${what}: this option has ${option.text.length} characters; the site takes ${LIMITS.option}. Shorten it.` });
    }
  }
  if (whyText.length > LIMITS.explanation) {
    issues.push({ rule: 'lesson.bounds', line: firstLine, message: `${what}: the explanation has ${whyText.length} characters; the site takes ${LIMITS.explanation}. Shorten it.` });
  }

  return {
    ok,
    line: firstLine,
    question: questionText,
    options: options.map((option) => option.text),
    answer: options.findIndex((option) => option.right),
    why: whyText,
  };
}

function parseCheck(section, issues) {
  const blocks = [];
  for (const line of section.lines) {
    const numbered = line.code ? null : NUMBERED_RE.exec(line.text);
    if (numbered) {
      blocks.push({ first: line, lines: [{ ...line, text: numbered[1] }] });
    } else if (blocks.length > 0) {
      blocks[blocks.length - 1].lines.push(line);
    } else if (!line.code && line.text.trim() !== '') {
      issues.push({ rule: 'check.shape', line: line.n, message: 'Check yourself: text before the first numbered question. Start each question with "1.", "2.", "3.".' });
    }
  }
  if (blocks.length > LIMITS.checkQuestions) {
    issues.push({ rule: 'lesson.bounds', line: section.headingLine, message: `Check yourself: ${blocks.length} questions; the site takes ${LIMITS.checkQuestions}.` });
  }
  return blocks.map((block, index) => parseChoice(block.lines, block.first.n, `Check yourself, question ${index + 1}`, 'check', issues));
}

// ---------------------------------------------------------------------------------- figures

const isMapping = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

/** Checks one figure spec. Returns messages (empty when valid). Mirrors the site's schema. */
export function figureProblems(data) {
  const problems = [];
  if (!isMapping(data)) return ['the block must be a YAML mapping (key: value lines)'];
  const type = data.type;
  if (typeof type !== 'string' || !FIGURE_TYPES.includes(type)) {
    return [`unknown type ${JSON.stringify(type ?? null)}: use one of ${FIGURE_TYPES.join(', ')}`];
  }

  const text = (object, key, max, path, required = true) => {
    const value = object[key];
    if (value === undefined) {
      if (required) problems.push(`${path}${key} is missing`);
      return;
    }
    const string = typeof value === 'number' && Number.isFinite(value) ? String(value) : value;
    if (typeof string !== 'string') return void problems.push(`${path}${key} must be text`);
    const length = string.trim().length;
    if (length < 1) problems.push(`${path}${key} is empty`);
    if (length > max) problems.push(`${path}${key} has ${length} characters; at most ${max}`);
  };
  const keys = (object, allowed, path) => {
    for (const key of Object.keys(object)) {
      if (!allowed.includes(key)) problems.push(`${path}${key} is not a key of a ${type} figure (keys stay in English: ${allowed.join(', ')})`);
    }
  };
  const list = (object, key, min, max, path, each) => {
    const value = object[key];
    if (!Array.isArray(value)) return void problems.push(`${path}${key} must be a list of ${min} to ${max}`);
    if (value.length < min || value.length > max) problems.push(`${path}${key} has ${value.length} entries; it takes ${min} to ${max}`);
    value.forEach((entry, index) => each(entry, `${path}${key}[${index + 1}].`));
  };
  const mapping = (entry, path, allowed, each) => {
    if (!isMapping(entry)) return void problems.push(`${path.slice(0, -1)} must be a mapping with ${allowed.join(', ')}`);
    keys(entry, allowed, path);
    each(entry);
  };

  const common = ['type', 'title', 'alt', 'caption', 'source'];
  text(data, 'title', 80, '');
  text(data, 'alt', 200, '');
  text(data, 'caption', 200, '', false);
  if (data.source !== undefined || type === 'bars') {
    if (data.source === undefined) problems.push('source is missing: a bars figure names the source card of its numbers');
    else if (typeof data.source !== 'string' || data.source.length > 80 || !SOURCE_ID_RE.test(data.source)) problems.push('source must be a source-card id, like author-2020');
  }

  if (type === 'loop' || type === 'steps') {
    keys(data, [...common, 'items'], '');
    list(data, 'items', 3, 6, '', (entry, path) =>
      mapping(entry, path, ['label', 'note'], (item) => {
        text(item, 'label', 40, path);
        text(item, 'note', 80, path, false);
      }),
    );
  } else if (type === 'scale') {
    keys(data, [...common, 'from', 'to', 'points'], '');
    text(data, 'from', 40, '');
    text(data, 'to', 40, '');
    list(data, 'points', 2, 5, '', (entry, path) =>
      mapping(entry, path, ['label', 'at'], (item) => {
        text(item, 'label', 40, path);
        if (!Number.isInteger(item.at) || item.at < 0 || item.at > 100) problems.push(`${path}at must be a whole number from 0 to 100`);
      }),
    );
  } else if (type === 'compare') {
    keys(data, [...common, 'left', 'right'], '');
    for (const side of ['left', 'right']) {
      if (!isMapping(data[side])) {
        problems.push(`${side} must be a mapping with title and items`);
        continue;
      }
      keys(data[side], ['title', 'items'], `${side}.`);
      text(data[side], 'title', 40, `${side}.`);
      list(data[side], 'items', 2, 4, `${side}.`, (entry, path) => {
        const string = typeof entry === 'number' && Number.isFinite(entry) ? String(entry) : entry;
        if (typeof string !== 'string') return void problems.push(`${path.slice(0, -1)} must be text`);
        const length = string.trim().length;
        if (length < 1) problems.push(`${path.slice(0, -1)} is empty`);
        if (length > 80) problems.push(`${path.slice(0, -1)} has ${length} characters; at most 80`);
      });
    }
  } else if (type === 'bars') {
    keys(data, [...common, 'unit', 'items'], '');
    text(data, 'unit', 30, '');
    list(data, 'items', 2, 6, '', (entry, path) =>
      mapping(entry, path, ['label', 'value'], (item) => {
        text(item, 'label', 40, path);
        if (typeof item.value !== 'number' || !Number.isFinite(item.value) || item.value < 0 || item.value > 1e12) {
          problems.push(`${path}value must be a number, 0 or more`);
        }
      }),
    );
  } else if (type === 'timeline') {
    keys(data, [...common, 'items'], '');
    list(data, 'items', 3, 8, '', (entry, path) =>
      mapping(entry, path, ['when', 'label'], (item) => {
        text(item, 'when', 20, path);
        text(item, 'label', 60, path);
      }),
    );
  }
  return problems;
}

/** Every text value of a figure (title, labels, notes and so on), for the wording checks. */
export function figureTexts(data) {
  const out = [];
  const walk = (value, key) => {
    if (typeof value === 'string') {
      if (key !== 'type' && key !== 'source') out.push(value);
    } else if (Array.isArray(value)) value.forEach((entry) => walk(entry, key));
    else if (isMapping(value)) for (const [childKey, child] of Object.entries(value)) walk(child, childKey);
  };
  walk(data, '');
  return out;
}

/** What a translation must keep of a figure: type, counts, numbers. Same string, same shape. */
export function figureShape(figure) {
  const items = Array.isArray(figure.items) ? figure.items : [];
  switch (figure.type) {
    case 'loop':
    case 'steps':
      return `${figure.type} items=${items.map((item) => (item?.note !== undefined ? 'n' : '-')).join('')}`;
    case 'timeline':
      return `timeline items=${items.length}`;
    case 'scale':
      return `scale points=${(Array.isArray(figure.points) ? figure.points : []).map((point) => point?.at).join(',')}`;
    case 'compare':
      return `compare left=${figure.left?.items?.length ?? 0} right=${figure.right?.items?.length ?? 0}`;
    case 'bars':
      return `bars values=${items.map((item) => item?.value).join(',')}`;
    default:
      return String(figure.type);
  }
}

/** The key paths of a YAML value, with list indexes dropped: `items.label`, `left.title`. */
export function keyPaths(value, prefix = '') {
  const out = new Set();
  const walk = (node, path) => {
    if (Array.isArray(node)) node.forEach((entry) => walk(entry, path));
    else if (isMapping(node)) {
      for (const [key, child] of Object.entries(node)) {
        const next = path ? `${path}.${key}` : key;
        out.add(next);
        walk(child, next);
      }
    }
  };
  walk(value, prefix);
  return [...out].sort();
}

// -------------------------------------------------------------------------------- sections

function parseTryIt(section, issues) {
  const exercise = [];
  const found = {};
  const order = [];
  let last = -1;
  let open = false;
  let ok = true;
  const fail = (line, message) => {
    issues.push({ rule: 'tryit.plan', line, message });
    ok = false;
  };

  for (const line of section.lines) {
    const trimmed = line.text.trim();
    const label = line.code ? -1 : PLAN_LABELS.findIndex((entry) => trimmed.startsWith(entry));
    if (label >= 0) {
      if (found[label]) {
        fail(line.n, `Try it: ${PLAN_LABELS[label]} appears twice. Keep one line for each of the three.`);
        continue;
      }
      if (label < last) fail(line.n, 'Try it: the plan lines come in the order **If:**, **Then:**, **If that fails:**.');
      found[label] = { text: trimmed.slice(PLAN_LABELS[label].length).trim(), line: line.n };
      order.push(label);
      last = label;
      open = true;
      continue;
    }
    if (last < 0) exercise.push(line);
    else if (trimmed === '') open = false;
    else if (open && !line.code) found[last].text = `${found[last].text} ${trimmed}`.trim();
    else fail(line.n, 'Try it: there is text after the plan lines. The section ends with **If:**, **Then:**, **If that fails:**.');
  }

  const exerciseText = joinTrimmed(exercise);
  if (!exerciseText) fail(section.headingLine, 'Try it: the exercise text is missing. Describe the exercise before the three plan lines.');
  PLAN_LABELS.forEach((label, index) => {
    const value = found[index];
    if (!value) fail(section.headingLine, `Try it: the line ${label} is missing. End the section with **If:**, **Then:**, **If that fails:**, each at the start of its own line and written in English.`);
    else if (!value.text) fail(value.line, `Try it: the line ${label} is empty. Write the text after it on the same line.`);
    else if (value.text.length > LIMITS.planLine) {
      issues.push({ rule: 'lesson.bounds', line: value.line, message: `Try it: the line ${label} has ${value.text.length} characters; the site takes ${LIMITS.planLine}. Shorten it.` });
    }
  });
  const plan = ok && found[0] && found[1] && found[2] ? { if: found[0].text, then: found[1].text, fallback: found[2].text } : undefined;
  return { exerciseLines: exercise, exerciseText, plan };
}

function parseSources(section, issues) {
  const sources = [];
  for (const line of section.lines) {
    if (line.code) continue;
    const definition = FOOTNOTE_DEF_RE.exec(line.text);
    if (definition) {
      const id = definition[1];
      if (sources.some((source) => source.id === id)) {
        issues.push({ rule: 'source.sources-form', line: line.n, message: `Sources: [^${id}] is defined twice. Keep one definition.` });
      } else {
        sources.push({ id, text: definition[2].trim(), line: line.n });
      }
    } else if (line.text.trim() === '') {
      continue;
    } else if (/^\s{2,}\S/.test(line.text) && sources.length > 0) {
      const lastSource = sources[sources.length - 1];
      lastSource.text = `${lastSource.text} ${line.text.trim()}`.trim();
    } else {
      issues.push({ rule: 'source.sources-form', line: line.n, message: 'Sources: only footnote definitions belong here, one per line, like "[^card-id]: citation https://…".' });
    }
  }
  if (sources.length > LIMITS.sources) {
    issues.push({ rule: 'lesson.bounds', line: section.headingLine, message: `Sources: ${sources.length} entries; the site takes ${LIMITS.sources}.` });
  }
  for (const source of sources) {
    if (!source.text) {
      issues.push({ rule: 'source.sources-form', line: source.line, message: `Sources: [^${source.id}] has no citation. Copy the citation and the url from the card.` });
    } else if (source.text.length > LIMITS.source) {
      issues.push({ rule: 'lesson.bounds', line: source.line, message: `Sources: [^${source.id}] has ${source.text.length} characters; the site takes ${LIMITS.source}.` });
    }
  }
  return sources;
}

/** Quote groups of a section: runs of blockquote lines, with dialogue lines told apart. */
function quoteGroups(lines) {
  const groups = [];
  let group = [];
  const flush = () => {
    const spoken = group.map((line) => ({ line, text: (QUOTE_RE.exec(line.text)?.[1] ?? '').trim() })).filter((entry) => entry.text !== '');
    const speakers = spoken.filter((entry) => SPEAKER_RE.test(entry.text));
    groups.push({ first: group[0].n, spoken, speakers: speakers.length, stray: spoken.find((entry) => !SPEAKER_RE.test(entry.text)) });
    group = [];
  };
  for (const line of lines) {
    if (!line.code && QUOTE_RE.test(line.text)) group.push(line);
    else if (group.length > 0) flush();
  }
  if (group.length > 0) flush();
  return groups;
}

/**
 * Parses a lesson body.
 * @param {string[]} rawLines the body, one string per line
 * @param {number} offset file lines before the body (so issues carry file line numbers)
 */
export function parseBody(rawLines, offset = 0) {
  /** @type {{ rule: string, line: number, message: string }[]} */
  const issues = [];
  const { lines, fences } = toLines(rawLines, offset);
  const firstLine = offset + 1;

  const bodyLength = rawLines.join('\n').length;
  if (bodyLength > LIMITS.body) {
    issues.push({ rule: 'lesson.bounds', line: firstLine, message: `The body has ${bodyLength} characters; the site takes ${LIMITS.body}. Shorten the lesson.` });
  }

  for (const fence of fences) {
    if (fence.close === null) {
      issues.push({ rule: 'lesson.fence', line: fence.open, message: 'This fenced block is not closed. Add a line of three backticks after it.' });
    }
    if (fence.info !== 'figure') {
      issues.push({ rule: 'lesson.fence', line: fence.open, message: `A fenced block must be a figure: write \`\`\`figure, or remove the block${fence.info ? ` ("${fence.info}")` : ''}.` });
    }
  }

  // Headings and sections.
  const sections = [];
  let current = null;
  let skipping = false;
  let lastOrder = -1;
  let previousText = false;
  for (const line of lines) {
    if (line.code) {
      if (current) current.lines.push(line);
      previousText = false;
      continue;
    }
    const html = rawHtmlIn(line.text);
    if (html) {
      const tag = /^<[/!]?[a-zA-Z-]*>?/.exec(html)?.[0] ?? html;
      issues.push({ rule: 'lesson.html', line: line.n, message: `Raw HTML is not allowed (found "${tag}"). Write it in Markdown; for a link, use [text](https://…).` });
    }

    if (/^ {0,3}(?:-{3,}|={3,}|\*{3,}|_{3,})\s*$/.test(line.text)) {
      issues.push({
        rule: 'lesson.heading-level',
        line: line.n,
        message: previousText ? 'A line of --- or === under text makes a heading. Remove it; sections start with the reserved ## headings.' : 'A line of ---, *** or ___ draws a rule. Remove it; sections start with the reserved ## headings.',
      });
      previousText = false;
      continue;
    }
    // A shorter underline under text is a setext heading too ("Title" over "-" or "==").
    if (previousText && /^ {0,3}(?:=+|-+)[ \t]*$/.test(line.text)) {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'A line of - or = under text makes a heading. Remove it; sections start with the reserved ## headings.' });
      previousText = false;
      continue;
    }
    previousText = line.text.trim() !== '';

    // Headings the site renders but its section split (column zero only) would not see: they could
    // pull the next section into the one before, for example into a help block shown first.
    if (/^ {1,3}#{1,2}(?:[ \t]|$)/.test(line.text)) {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'A heading must start at the beginning of the line, with no space before the #. Remove the spaces.' });
      continue;
    }
    if (/^ {0,3}(?:(?:>[ \t]*)+|(?:[-*+]|\d{1,9}[.)])[ \t]+)#{1,2}(?:[ \t]|$)/.test(line.text)) {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'A # or ## heading inside a blockquote or a list is not allowed. Use bold text, or a reserved ## heading at the start of the line.' });
      continue;
    }

    if (/^#[ \t]/.test(line.text)) {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'A level-1 heading is not allowed: the title is in the front matter. Remove this line.' });
      continue;
    }
    if (/^#{4,}[ \t]/.test(line.text)) {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'Headings deeper than ### are not allowed. Use ### or bold text.' });
    } else if (/^###(?!#)/.test(line.text) && current?.heading !== 'Lesson') {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'A ### heading is allowed inside "## Lesson" only. Use bold text here.' });
    }

    const h2 = H2_RE.exec(line.text);
    if (h2) {
      let name = h2[1].trim();
      while (name.endsWith('#')) name = name.slice(0, -1);
      name = name.trim();
      const order = HEADINGS.indexOf(name);
      if (order < 0) {
        const near = HEADINGS.find((entry) => entry.toLowerCase() === name.toLowerCase());
        issues.push({
          rule: 'lesson.heading-unknown',
          line: line.n,
          message: near
            ? `The heading "## ${name}" must be spelled "## ${near}".`
            : `"## ${name}" is not a reserved heading. Use ${HEADINGS.map((entry) => `"## ${entry}"`).join(', ')}, in English in every language; inside "## Lesson" use ###.`,
        });
        current = null;
        skipping = true;
        continue;
      }
      if (sections.some((section) => section.heading === name)) {
        issues.push({ rule: 'lesson.heading-order', line: line.n, message: `The section "## ${name}" appears twice. Keep one.` });
        current = null;
        skipping = true;
        continue;
      }
      // Help first: "## Get help" may open the body. Every section after it keeps its order.
      const opensWithHelp = name === 'Get help' && sections.length === 0;
      if (!opensWithHelp) {
        if (order < lastOrder) {
          issues.push({ rule: 'lesson.heading-order', line: line.n, message: `The section "## ${name}" is out of order. The order is: ${HEADINGS.join(', ')}. Only "## Get help" may move: to the very first place, for a lesson that puts help first.` });
        }
        lastOrder = Math.max(lastOrder, order);
      }
      current = { heading: name, headingLine: line.n, lines: [] };
      sections.push(current);
      skipping = false;
      continue;
    }
    if (current) current.lines.push(line);
    else if (!skipping && line.text.trim() !== '') {
      issues.push({ rule: 'lesson.heading-level', line: line.n, message: 'There is text before the first heading. A lesson body starts with a reserved ## heading.' });
      skipping = true;
    }
  }

  const byHeading = new Map(sections.map((section) => [section.heading, section]));
  const empty = (section) => joinTrimmed(section.lines) === '';
  const result = {
    lines,
    fences,
    sections,
    byHeading,
    issues,
    /** @type {ReturnType<typeof parseChoice> | undefined} */ guess: undefined,
    /** @type {ReturnType<typeof parseChoice>[]} */ check: [],
    /** @type {{ line: number, data: any, valid: boolean, place: 'start' | 'after text' } | undefined} */ figure: undefined,
    exerciseLines: [],
    exerciseText: '',
    /** @type {{ if: string, then: string, fallback: string } | undefined} */ plan: undefined,
    takeaway: '',
    /** @type {{ id: string, text: string, line: number }[]} */ sources: [],
    /** @type {{ id: string, line: number, section: string }[]} */ marks: [],
    dialogues: [],
    quotes: 0,
    subheadings: 0,
    tableRows: 0,
    emptySections: sections.filter(empty).map((section) => section.heading),
    /** "## Get help" is the first section, it has text, and another section follows it. */
    helpFirst: false,
  };
  const opening = sections[0];
  if (opening?.heading === 'Get help' && !empty(opening)) {
    result.helpFirst = sections.some((section) => section !== opening && section.heading !== 'Sources');
  }

  // Figures: at most one, in "## Lesson".
  const sectionOfLine = (n) => sections.findLast((section) => section.headingLine < n)?.heading;
  let figureSeen = false;
  for (const fence of fences) {
    if (fence.info !== 'figure') continue;
    const where = sectionOfLine(fence.open);
    if (where !== 'Lesson') {
      issues.push({ rule: 'figure.count', line: fence.open, message: 'A figure belongs in "## Lesson" only. Move it there or remove it.' });
      continue;
    }
    if (figureSeen) {
      issues.push({ rule: 'figure.count', line: fence.open, message: 'A lesson holds at most one figure. Keep the one that teaches most.' });
      continue;
    }
    figureSeen = true;
    const lessonLines = byHeading.get('Lesson').lines;
    const before = lessonLines.filter((line) => line.n < fence.open && line.text.trim() !== '');
    const figure = { line: fence.open, data: undefined, valid: false, place: before.length === 0 ? 'start' : 'after text' };
    result.figure = figure;
    try {
      figure.data = yaml.load(fence.body.map((line) => line.text).join('\n'), { schema: yaml.CORE_SCHEMA });
    } catch (error) {
      const at = fence.open + 1 + (typeof error?.mark?.line === 'number' ? error.mark.line : 0);
      issues.push({ rule: 'figure.schema', line: at, message: `Figure: the YAML cannot be read (${error?.reason ?? 'error'}). Check the indentation and put text with a colon in quotes.` });
      continue;
    }
    const problems = figureProblems(figure.data);
    for (const problem of problems.slice(0, 8)) {
      const rule = problem.startsWith('source is missing') ? 'source.figure-source' : 'figure.schema';
      issues.push({ rule, line: fence.open, message: `Figure: ${problem}.` });
    }
    figure.valid = problems.length === 0;
  }

  for (const section of sections) {
    if (empty(section)) continue;
    switch (section.heading) {
      case 'Your guess':
        result.guess = parseChoice(section.lines, section.headingLine, 'Your guess', 'guess', issues);
        break;
      case 'Lesson': {
        const prose = section.lines.filter((line) => !line.code);
        for (const group of quoteGroups(prose)) {
          if (group.speakers > 0 && group.stray) {
            issues.push({ rule: 'dialogue.form', line: group.stray.line.n, message: 'Dialogue: every line of the blockquote starts with **Name:** and has text after it. Keep each turn on one line, or end the blockquote with an empty line before other quoted text.' });
          }
          if (group.speakers > 0) result.dialogues.push(group.speakers);
          else result.quotes += 1;
        }
        result.subheadings = prose.filter((line) => /^###(?!#)/.test(line.text)).length;
        result.tableRows = prose.filter((line) => /^\s*\|.*\|\s*$/.test(line.text)).length;
        break;
      }
      case 'Try it':
        Object.assign(result, parseTryIt(section, issues));
        break;
      case 'Check yourself':
        result.check = parseCheck(section, issues);
        break;
      case 'Takeaway': {
        result.takeaway = joinTrimmed(section.lines).replace(/\s+/g, ' ').trim();
        if (result.takeaway.length > LIMITS.takeaway) {
          issues.push({ rule: 'lesson.bounds', line: section.headingLine, message: `Takeaway: ${result.takeaway.length} characters; the site takes ${LIMITS.takeaway}. Keep one sentence.` });
        }
        break;
      }
      case 'Sources':
        result.sources = parseSources(section, issues);
        break;
      default:
        break;
    }
  }

  // Footnote marks, and definitions that stand outside "## Sources".
  for (const section of sections) {
    if (section.heading === 'Sources') continue;
    for (const line of section.lines) {
      if (line.code) continue;
      const definition = FOOTNOTE_DEF_RE.exec(line.text);
      if (definition) {
        issues.push({ rule: 'source.sources-form', line: line.n, message: `The definition of [^${definition[1]}] stands outside "## Sources". Move it under "## Sources", the last section.` });
        continue;
      }
      for (const match of withoutInlineCode(line.text).matchAll(FOOTNOTE_REF_RE)) {
        result.marks.push({ id: match[1], line: line.n, section: section.heading });
      }
    }
  }

  issues.sort((a, b) => a.line - b.line);
  return result;
}

// ------------------------------------------------------------------------------------ units

/**
 * The prose of a section as units: a paragraph, a list item, a heading, a table, a dialogue line
 * or a quoted paragraph. Each unit has its `text` (line breaks kept as spaces, so an offset maps
 * back to a line with `lineAt`) and the file line where it starts.
 */
export function unitsOf(lines) {
  const units = [];
  let current = null;
  const start = (kind, line, text, extra = {}) => {
    current = { kind, parts: [{ n: line.n, text }], ...extra };
    units.push(current);
  };
  for (const line of lines) {
    if (line.code) {
      current = null;
      continue;
    }
    const text = line.text;
    if (text.trim() === '') {
      current = null;
      continue;
    }
    if (/^ {0,3}#{1,6}(?:\s|$)/.test(text)) {
      start('heading', line, text.replace(/^ {0,3}#{1,6}\s*/, ''));
      current = null;
      continue;
    }
    if (/^\s*\|/.test(text)) {
      if (current?.kind === 'table') current.parts.push({ n: line.n, text });
      else start('table', line, text);
      continue;
    }
    const quote = QUOTE_RE.exec(text);
    if (quote) {
      const inner = quote[1].trim();
      if (inner === '') {
        current = null;
        continue;
      }
      const speaker = SPEAKER_RE.exec(inner);
      if (speaker) {
        start('dialogue', line, speaker[2], { speaker: speaker[1] });
        current = null;
      } else if (current?.kind === 'quote') current.parts.push({ n: line.n, text: inner });
      else start('quote', line, inner);
      continue;
    }
    const item = /^\s*(?:[-*+]|\d{1,2}[.)])[ \t]+(?:\[[ xX]\][ \t]+)?(.*)$/.exec(text);
    if (item) {
      start('item', line, item[1]);
      continue;
    }
    if (current && current.kind !== 'table') current.parts.push({ n: line.n, text: text.trim() });
    else start('paragraph', line, text.trim());
  }
  for (const unit of units) {
    unit.line = unit.parts[0].n;
    unit.text = unit.parts.map((part) => part.text).join(' ');
    const ends = [];
    let at = 0;
    for (const part of unit.parts) {
      at += part.text.length + 1;
      ends.push({ until: at, n: part.n });
    }
    unit.lineAt = (offset) => (ends.find((entry) => offset < entry.until) ?? ends[ends.length - 1]).n;
  }
  return units;
}

/** Blocks of a section: runs of lines between empty lines (fenced blocks left out). */
export function blocksOf(lines) {
  const blocks = [];
  let current = null;
  for (const line of lines) {
    if (line.code || line.text.trim() === '') {
      current = null;
      continue;
    }
    if (!current) {
      current = { line: line.n, lines: [] };
      blocks.push(current);
    }
    current.lines.push(line);
  }
  for (const block of blocks) block.text = block.lines.map((line) => line.text).join('\n');
  return blocks;
}
