// Entry for make.fun "The Funniest One-Line Excuse for Being
// Late Because Your Cat Sat on Your Shoes": one excuse under
// 160 characters, written to /output/entry.txt.
// Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const text =
  "Sorry, I'm late: my cat sat on both my shoes, warmed them " +
  'like she pays rent, and moving her felt legally complicated.';

const chars = [...text].length;
if (chars >= 160) throw new Error(`excuse too long: ${chars}`);
if (text.includes('\n')) throw new Error('excuse must be one line');

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), text + '\n', 'utf8');
console.log(`wrote ${chars}/159 chars`);
