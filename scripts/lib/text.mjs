// Text helpers for the checks: words, sentences, and the numbers that need a source.
// All of them are pure and work on one string.

const FOOTNOTE_MARK_RE = /\[\^[^\]\s]{1,80}\]/g;
const URL_RE = /<?https?:\/\/[^\s<>)\]]+>?/g;

/** A string of spaces as long as the match, so that offsets into the text stay true. */
const blank = (match) => ' '.repeat(match.length);

/** The text with URLs and link targets blanked out (same length). */
export function withoutUrls(text) {
  return text.replace(/\]\([^)\s]*\)/g, (match) => `]${blank(match.slice(1))}`).replace(URL_RE, blank);
}

/** The text with footnote marks blanked out (same length). */
export function withoutMarks(text) {
  return text.replace(FOOTNOTE_MARK_RE, blank);
}

/** The text with quoted passages ("…" and “…”) blanked out (same length). */
export function withoutQuotations(text) {
  return text.replace(/"[^"\n]*"/g, blank).replace(/“[^”\n]*”/g, blank).replace(/«[^»\n]*»/g, blank);
}

/** Markdown turned into the words a reader sees: no marks, no link targets, no list or quote markers. */
export function plain(text) {
  return text
    .replace(FOOTNOTE_MARK_RE, ' ')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(URL_RE, ' ')
    .split('\n')
    .map((line) =>
      line
        .replace(/^\s*(?:>\s?)+/, '')
        .replace(/^\s*#{1,6}\s+/, '')
        .replace(/^\s*(?:[-*+]|\d{1,2}[.)])[ \t]+/, '')
        .replace(/^\[[ xX]\][ \t]+/, '')
        .replace(/^\s*\|?[\s:|-]+\|?\s*$/, ' '),
    )
    .join('\n')
    .replace(/[*_`|]/g, ' ');
}

/** Words in a piece of Markdown: runs of non-space text that hold a letter or a digit. */
export function countWords(text) {
  let count = 0;
  for (const token of plain(text).split(/\s+/)) {
    if (/[\p{L}\p{N}]/u.test(token)) count += 1;
  }
  return count;
}

/**
 * Sentences of a text, with the offset where each starts. A sentence ends at `.`, `?`, `!` or `…`
 * followed by white space. A footnote mark after the full stop stays with its sentence.
 */
export function splitSentences(text) {
  // "…sleep.[^a] Next" → the mark belongs to the sentence before it.
  const marked = text.replace(/([.?!…]["”’)]?)((?:\[\^[^\]\s]{1,80}\])+)/g, (_, stop, marks) => `${marks}${stop}`);
  const sentences = [];
  const boundary = /[.?!…]["”’)]*\s+/g;
  let start = 0;
  let match;
  while ((match = boundary.exec(marked)) !== null) {
    const end = match.index + match[0].length;
    const piece = marked.slice(start, end);
    if (piece.trim() !== '') sentences.push({ text: piece.trim(), start: start + (piece.length - piece.trimStart().length) });
    start = end;
  }
  const rest = marked.slice(start);
  if (rest.trim() !== '') sentences.push({ text: rest.trim(), start: start + (rest.length - rest.trimStart().length) });
  return sentences;
}

const PEOPLE = 'people|children|parents|teenagers|students|adults|pupils|teachers|families|studies|trials';
const SMALL = 'one|two|three|four|five|six|seven|eight|nine|ten';
const TIME_UNIT = 'seconds?|minutes?|hours?|days?|nights?|weeks?|months?|years?|steps?';

const PERCENT_RE = /\d+(?:[.,]\d+)?\s?%|%|\b(?:per ?cent|percent)\b/gi;
const N_IN_M_RE = new RegExp(
  `\\b(?:\\d+|${SMALL})\\s+(?:in|out of)\\s+(?!(?:19|20)\\d{2}\\b)(?:\\d[\\d,]*|${SMALL}|twenty|fifty|hundred|thousand)\\b(?!\\s+(?:${TIME_UNIT})\\b)`,
  'gi',
);
const PEOPLE_COUNT_RE = new RegExp(`\\b\\d+(?:[.,]\\d+)*\\s+(?:${PEOPLE})\\b`, 'gi');
const NUMBER_RE = /\d+(?:[.,]\d+)*/g;

const isYear = (token) => /^(?:19|20)\d{2}$/.test(token);
function isClockTime(token) {
  const match = /^(\d{1,2})[.:](\d{2})$/.exec(token);
  return match !== null && Number(match[1]) <= 24 && Number(match[2]) <= 59;
}

/**
 * The numbers in a text that need a source, as the standard asks: a percentage, an "N in M", a
 * count of people, or (with `big`) any number of 3 digits or more that is not a year or a clock
 * time. Footnote marks and URLs are ignored. Returns the matched pieces, in reading order.
 */
export function claimNumbers(text, { big = true } = {}) {
  const clean = withoutMarks(withoutUrls(text));
  const found = [];
  for (const re of [PERCENT_RE, N_IN_M_RE, PEOPLE_COUNT_RE]) {
    re.lastIndex = 0;
    for (const match of clean.matchAll(re)) found.push({ at: match.index, text: match[0].trim() });
  }
  if (big) {
    for (const match of clean.matchAll(NUMBER_RE)) {
      const token = match[0];
      if (token.replace(/\D/g, '').length < 3) continue;
      if (isYear(token) || isClockTime(token)) continue;
      const covered = found.some((entry) => match.index >= entry.at && match.index < entry.at + entry.text.length);
      if (!covered) found.push({ at: match.index, text: token });
    }
  }
  return found.sort((a, b) => a.at - b.at).map((entry) => entry.text);
}

// Emoji: pictographs and flags. The signs ©, ® and ™ are text.
const EMOJI_RE = /(?![©®™])[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{20E3}]/u;

/** The first emoji in the text, or null. */
export function firstEmoji(text) {
  const match = EMOJI_RE.exec(text);
  return match ? match[0] : null;
}

/** Text made comparable: Unicode NFC, one space for any white space, no space at the ends. */
export function normalize(text) {
  return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}
