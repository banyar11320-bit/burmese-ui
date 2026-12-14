import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
const BANNER = '"use client";';

const files = (await readdir(DIST).catch(() => [])).filter(
  (file) => file.endsWith('.js') || file.endsWith('.cjs'),
);

if (files.length === 0) {
  console.error(`check:dist FAILED - no .js or .cjs files found in ${DIST}`);
  process.exit(1);
}

let failed = false;

for (const file of files) {
  const source = await readFile(join(DIST, file), 'utf8');
  if (!source.startsWith(BANNER)) {
    console.error(`check:dist FAILED - ${file} does not start with ${BANNER}`);
    failed = true;
  } else {
    console.log(`ok ${file}`);
  }
}

if (failed) process.exit(1);

console.log(`check:dist passed for ${files.length} file(s)`);
