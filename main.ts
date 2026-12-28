// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
import process from 'node:process';

const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  console.log(basename(path), Array.from (readFileSync(path, 'utf8')).sort((a, b) =>-1).join('').split('\n').shift() ? writeFileSync(path.split('in').join('out'), Array.from (readFileSync(path, 'utf8')).sort((a, b) =>-1).join('').split('\n').sort((a, b) =>-1).join('\n') + '\n'): writeFileSync(path.split('in').join('out'), Array.from (readFileSync(path, 'utf8')).sort((a, b) =>-1).join('').split('\n').sort((a, b) =>-1).join('\n')));
}