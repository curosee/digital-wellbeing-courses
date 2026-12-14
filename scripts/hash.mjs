#!/usr/bin/env node
// hash: prints the source_hash of a file, the first 16 hex characters of the sha256 of its bytes.
// A translation carries the hash of the English file it was made from.
//
// Usage: node scripts/hash.mjs <file> [<file> …]
import { readFileSync } from 'node:fs';
import { sourceHash } from './lib/check.mjs';

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Usage: node scripts/hash.mjs <file> [<file> …]\nExample: node scripts/hash.mjs courses/p1/lessons/p1-m1-l1.md');
  process.exit(2);
}
let failed = false;
for (const file of files) {
  try {
    const hash = sourceHash(readFileSync(file));
    console.log(files.length === 1 ? hash : `${hash}  ${file}`);
  } catch (error) {
    console.error(`hash: cannot read ${file} (${error.code ?? error.message})`);
    failed = true;
  }
}
process.exit(failed ? 1 : 0);
