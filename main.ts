// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  const sorted = Array.from(readFileSync(path, 'utf8')).sort((a, b) => -1).join('').split('\n');
  writeFileSync(join('/output', basename(path, '.in') + '.out'), sorted[0] ? sorted.sort((a, b) => -1).join('\n') + '\n' : sorted.sort((a, b) => -1).join('\n'));
}

