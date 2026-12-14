// A small schema checker for the YAML files of the repo. A shape is a function that takes a value
// and a path and returns problems: { path: (string | number)[], message: string }[].

const isMapping = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const problem = (path, message) => [{ path, message }];

/** Text: a string that is not empty, at most `max` characters, and matches `pattern` if given. */
export const text = (max = 600, pattern = null, hint = '') => (value, path) => {
  if (typeof value !== 'string') return problem(path, `must be text${typeof value === 'number' || typeof value === 'boolean' ? ' (put it in quotes)' : ''}`);
  const trimmed = value.trim();
  if (trimmed === '') return problem(path, 'is empty');
  if (trimmed.length > max) return problem(path, `has ${trimmed.length} characters; at most ${max}`);
  if (pattern && !pattern.test(value)) return problem(path, `must look like ${hint || pattern}`);
  return [];
};

export const oneOf = (values) => (value, path) => (values.includes(value) ? [] : problem(path, `must be one of: ${values.join(', ')}`));

export const bool = (value, path) => (typeof value === 'boolean' ? [] : problem(path, 'must be true or false'));

export const number = ({ min = -Infinity, max = Infinity, integer = false } = {}) => (value, path) => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return problem(path, 'must be a number');
  if (integer && !Number.isInteger(value)) return problem(path, 'must be a whole number');
  if (value < min || value > max) return problem(path, `must be between ${min} and ${max}`);
  return [];
};

/** A calendar date written as YYYY-MM-DD. */
export const date = (value, path) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return problem(path, 'must be a date written as YYYY-MM-DD');
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) return problem(path, 'is not a real date');
  return [];
};

export const list = (shape, { min = 0, max = Infinity } = {}) => (value, path) => {
  if (!Array.isArray(value)) return problem(path, 'must be a list');
  const out = [];
  if (value.length < min) out.push({ path, message: `needs at least ${min} ${min === 1 ? 'entry' : 'entries'}` });
  if (value.length > max) out.push({ path, message: `takes at most ${max} entries` });
  value.forEach((entry, index) => out.push(...shape(entry, [...path, index])));
  return out;
};

/** A mapping. Keys that end in `?` are optional. Any other key is a problem. */
export const mapping = (shapes) => (value, path) => {
  if (!isMapping(value)) return problem(path, 'must be a mapping (key: value lines)');
  const out = [];
  const known = new Set();
  for (const [rawKey, shape] of Object.entries(shapes)) {
    const optional = rawKey.endsWith('?');
    const key = optional ? rawKey.slice(0, -1) : rawKey;
    known.add(key);
    if (value[key] === undefined || value[key] === null) {
      if (!optional) out.push({ path: [...path, key], message: 'is missing' });
      continue;
    }
    out.push(...shape(value[key], [...path, key]));
  }
  for (const key of Object.keys(value)) {
    if (!known.has(key)) out.push({ path: [...path, key], message: `is not a known key (allowed: ${[...known].join(', ')})` });
  }
  return out;
};

/** `modules[2].badge.code` */
export function pathText(path) {
  return path.map((part, index) => (typeof part === 'number' ? `[${part + 1}]` : index === 0 ? part : `.${part}`)).join('') || '(file)';
}

/**
 * The line (1-based, within `lines`) where a path stands in block-style YAML, or the nearest line
 * found on the way. Good enough to point a writer at the right place.
 */
export function lineOfPath(lines, path) {
  let from = 0;
  let found = 0;
  for (const part of path) {
    if (typeof part === 'number') {
      let seen = -1;
      let indent = null;
      for (let index = from; index < lines.length; index += 1) {
        const match = /^(\s*)-(?:\s|$)/.exec(lines[index]);
        if (!match) continue;
        if (indent === null) indent = match[1].length;
        if (match[1].length < indent) break;
        if (match[1].length === indent) seen += 1;
        if (seen === part) {
          from = index;
          found = index;
          break;
        }
      }
    } else {
      const re = new RegExp(`^\\s*(?:-\\s+)?${part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*:`);
      for (let index = from; index < lines.length; index += 1) {
        if (re.test(lines[index])) {
          from = index;
          found = index;
          break;
        }
      }
    }
  }
  return found + 1;
}
