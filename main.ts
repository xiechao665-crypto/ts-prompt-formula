// One-Shot TypeScript Prompt Formula — a make.fun entry.
//
// Running this program writes the prompt formula to entry.txt in the
// output directory ($MAKEFUN_OUTPUT_DIR, or /output in the grader's
// sandbox). The formula is the text a developer pastes to an AI coding
// agent to ship a clean, zero-bug TypeScript app in a single pass.
//
// The competition gate: entry.txt must be UTF-8 text of 1 to 1000
// characters, not only white space. The program checks the length
// itself and refuses to write an entry the gate would refuse.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FORMULA = `You are a senior TypeScript engineer. Build {APP} on {STACK} in one pass, production-ready.

First, restate the spec as a checklist of testable behaviours. Flag anything ambiguous instead of guessing.

Non-negotiables:
- Strict typing: tsconfig strict on; no any, no as casts, no @ts-ignore; unknown only at input boundaries, narrowed before use.
- Explicit errors: fallible calls return Result<T, E> or throw typed errors; no empty catch, no floating promises; validate every external input at the boundary.
- Small pure functions, one job each; no shared mutable state.

Tests: one unit test per behaviour, plus an end-to-end happy path. A feature is done only when its test passes.

Verify, then prove it: run tsc --noEmit, lint and the full test suite; paste the real output of each. Any failure: fix and rerun. Never call it shipped on a red gate.

Fill in {APP} and {STACK} to reuse; for a library, swap the end-to-end test for a runnable example per export.`;

function main(): void {
  if (FORMULA.trim().length === 0 || FORMULA.length > 1000) {
    throw new Error(
      `formula is ${FORMULA.length} characters; the gate takes 1 to 1000`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), FORMULA, 'utf8');
}

main();
