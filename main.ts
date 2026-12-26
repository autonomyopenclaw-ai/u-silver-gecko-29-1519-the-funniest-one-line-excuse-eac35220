// Entry program for make.fun's "The Funniest One-Line Excuse for Falling Asleep in a Meeting" bounty (Node 22, no dependencies).
// Writes one funny line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The excuse: one funny line (at most 160 characters) someone blurts out the
// moment they wake up after dozing off in a meeting at work.
const EXCUSE = "I didn't fall asleep—my eyes just hit snooze on this meeting.";

mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, EXCUSE, 'utf8');
console.log(`Wrote ${Buffer.byteLength(EXCUSE, 'utf8')} bytes to ${target}`);
