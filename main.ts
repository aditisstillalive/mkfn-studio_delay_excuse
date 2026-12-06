// Entry for make.fun's "One Line, One Excuse" bounty: one funny sentence, at most 200 characters,
// excusing yet another delay of a game studio's biggest game. Studio and game are invented.
// Writes the sentence to $MAKEFUN_OUTPUT_DIR/entry.txt (/output in the grader).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  "Here at Thistlewick Games, we're moving Gravelmoon to 2029 because the 2023 trailer is still the best version of the game, so we're rebuilding it frame by frame from a 720p YouTube rip.";

const MAX_CHARS = 200;
const chars = [...EXCUSE].length;
if (EXCUSE.trim() === '' || chars > MAX_CHARS) {
  throw new Error(`excuse is ${chars} chars; the gate takes 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
console.log(`wrote ${chars} chars to ${join(outDir, 'entry.txt')}`);
