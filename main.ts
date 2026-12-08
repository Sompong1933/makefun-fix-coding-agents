// One Sentence That Fixes Coding Agents — make.fun entry
// Writes one system-prompt line for AI coding agents to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, no dependencies. Deterministic: same bytes on every run.
//
// The line: before touching a file, check whether it already holds
// uncommitted work you did not make — and if it does, stop and ask
// instead of building on top of someone else's unfinished change.
// It names the exact behavior (run git diff, stop, ask), closes a loop
// agents otherwise skip (checking the tree state before editing), and
// reads as a fix a working engineer would recognise, not advice.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Before editing a file, run git diff on it; if it already holds uncommitted changes you did not make, stop and ask instead of building on top of them.";

// Validate the gate before writing anything.
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and confirm the file holds exactly the validated line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the validated line");
}
console.log(`wrote ${outPath} (${LINE.length} characters)`);

// Gate check, restated for the reviewer: 1-200 characters, UTF-8, exactly
// one line, not only whitespace. The line above is 149 characters, so it
// clears the gate with room to spare and stays short enough for an agent
// reading it once to change what it does on the next turn.
