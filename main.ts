// Late-for-Work Excuse, One Line — entry for the make.fun bounty
// "One Line Only: The Late-for-Work Excuse Contest"
// (u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
//
// The program writes a single deadpan excuse for being late to work to
// <MAKEFUN_OUTPUT_DIR>/entry.txt. The gate requires UTF-8 text of 1 to
// 120 characters, not only white space, so the program validates its own
// line against those exact limits — plus the single-line rule the
// judge's brief asks for — before writing anything, and refuses to
// write a bad line at all.
//
// The line: my calendar booked a meeting with myself, and declining it
// would have hurt my own feelings. It names the lateness and the morning
// scramble, lands its twist on an absurd escalation of office life, and
// stays clear of the dead traffic / alarm clock / flat tyre material the
// judge's brief penalises — and of the toddler, smart-fridge, lift and
// goose angles the published field is already crowded with.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — my calendar booked a meeting with myself at 8:30, and declining would have hurt my feelings.";

const MIN_CHARS = 1;
const MAX_CHARS = 120;

// Characters the gate never wants to see inside a one-line entry:
// control characters (including tab, which a terminal or editor can
// slip in silently) and DEL. The em dash in the excuse is a printable
// punctuation mark, so it passes; anything below U+0020 or U+007F
// does not.
function hasControlCharacter(line: string): boolean {
  for (const char of line) {
    const code = char.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      return true;
    }
  }
  return false;
}

// Validate one candidate line against every condition the gate cares
// about, and throw on the first violation so a bad line can never be
// written. Kept separate from main() so the checks are testable on
// their own and run identically for any line, not just the constant.
function checkLine(line: string): void {
  // The gate counts characters, not bytes, and refuses whitespace-only
  // text, so validate exactly those conditions here — plus the
  // single-line requirement the judge's brief asks for.
  if (line.length < MIN_CHARS || line.length > MAX_CHARS) {
    throw new Error(
      `Excuse is ${line.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate.`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("Excuse must not be only white space.");
  }
  // A leading or trailing space is not caught by the whitespace-only
  // check above, yet it would still be written to the entry file:
  // the gate counts it toward the 120-character cap and the judge
  // reads it as part of the line. Reject it here so a stray space
  // can never slip into the submitted text.
  if (line !== line.trim()) {
    throw new Error(
      "Excuse must not start or end with white space: leading or trailing spaces would be counted by the gate and shown to the judge.",
    );
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("Excuse must be a single line.");
  }
  // A control character would survive the checks above yet break the
  // plain-text gate: a tab, for example, is not a newline and is not
  // white space at the edges, but it is not a readable character
  // either. Reject the whole line instead of silently stripping it,
  // so the submitted text is always exactly the reviewed text.
  if (hasControlCharacter(line)) {
    throw new Error("Excuse must not contain control characters.");
  }
  // Two spaces in a row are almost always a typo, and the gate counts
  // every one of them toward the 120-character cap. The excuse uses
  // single spaces throughout, so any double space is a defect.
  if (line.includes("  ")) {
    throw new Error("Excuse must not contain consecutive spaces.");
  }
  // The contest asks for one line, and the judge reads it as one
  // sentence: it must end with a single full stop and contain no
  // other full stop. A second sentence would make the entry read as
  // two excuses, not one.
  if (!line.endsWith(".")) {
    throw new Error("Excuse must end with a full stop.");
  }
  if (line.slice(0, -1).includes(".")) {
    throw new Error("Excuse must be a single sentence.");
  }
}

async function main(): Promise<void> {
  checkLine(EXCUSE);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  const outputPath = join(outputDir, "entry.txt");

  await mkdir(outputDir, { recursive: true });
  await writeFile(outputPath, EXCUSE, "utf8");
  console.log(`Wrote ${EXCUSE.length} characters to ${outputPath}`);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
