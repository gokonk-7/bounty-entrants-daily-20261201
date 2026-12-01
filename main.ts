// Entry for the make.fun "most entrants" bounty (competition
// bounty-entrants-daily-20261201-1400).
//
// The entry itself is the list of bounties in BOUNTY.json at the repo root:
// each URL is one of our own bounties launched on make.fun, and the house
// counts how many distinct people entered them. This program's only job is
// to place that list where the grader can read it: copy BOUNTY.json from the
// bot directory into the output directory. Nothing else is scored.
//
// Runs on Node 22 with the standard library only. No network, no secrets,
// fully deterministic: the same input file always produces the same bytes.
//
// Local test run (mirrors the grader's /bot and /output paths):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'BOUNTY.json');
const TARGET = join(OUTPUT_DIR, 'BOUNTY.json');

function fail(message: string): never {
  console.error(`[bounty-entrants] ERROR: ${message}`);
  process.exit(1);
}

if (!existsSync(SOURCE)) {
  fail(`BOUNTY.json not found in bot dir (${BOT_DIR}); expected ${SOURCE}.`);
}

let payload: Buffer;
try {
  payload = readFileSync(SOURCE);
} catch (err) {
  fail(`could not read ${SOURCE}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(payload.toString('utf8'));
} catch (err) {
  fail(`${SOURCE} is not valid JSON: ${(err as Error).message}`);
}

if (
  typeof parsed !== 'object' ||
  parsed === null ||
  !Array.isArray((parsed as { bounties?: unknown }).bounties)
) {
  fail(`${SOURCE} must be a JSON object with a "bounties" array.`);
}

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(TARGET, payload);
} catch (err) {
  fail(`could not write ${TARGET}: ${(err as Error).message}`);
}

console.log(`[bounty-entrants] wrote ${TARGET} (${payload.length} bytes)`);
