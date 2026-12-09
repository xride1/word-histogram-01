// word-histogram-01 — main.ts
//
// Prints a word-length histogram for the text case.
//
// Grader contract (harness program/v1): the case is the only file in
// /input (<id>.in); the answer goes to /output/<id>.out before the program
// exits. Standard input is closed, standard output is not read. A word is
// a maximal run of ASCII letters (bytes 65-90, 97-122); every other byte
// separates, including digits, punctuation, underscore, whitespace, NUL
// and bytes 128-255 (invalid UTF-8 is read as raw bytes, never decoded).
// For each word length that occurs, one line "<length> <count>", ascending
// numeric order. No words means an empty output file (which must exist).
// Run with Node 22 type stripping; erasable TypeScript only, no
// dependencies beyond the Node 22 stdlib.
//
// Design: one indexed pass over the whole file as a Buffer, with a 256
// entry letter lookup table. No decoding, no regex, no split.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const IS_LETTER = new Uint8Array(256);
for (let c = 65; c <= 90; c++) IS_LETTER[c] = 1; // A-Z
for (let c = 97; c <= 122; c++) IS_LETTER[c] = 1; // a-z

function main(): void {
  const entries = readdirSync("/input", { withFileTypes: true });
  let name = "";
  for (const e of entries) {
    if (e.isFile()) {
      name = e.name;
      break;
    }
  }
  const id = name.endsWith(".in") ? name.slice(0, -3) : name;
  const buf = readFileSync("/input/" + name);
  const n = buf.length;

  const counts: number[] = [];
  let maxLen = 0;
  let run = 0;
  for (let i = 0; i < n; i++) {
    if (IS_LETTER[buf[i]]) {
      run++;
    } else if (run > 0) {
      counts[run] = (counts[run] || 0) + 1;
      if (run > maxLen) maxLen = run;
      run = 0;
    }
  }
  if (run > 0) {
    counts[run] = (counts[run] || 0) + 1;
    if (run > maxLen) maxLen = run;
  }

  let out = "";
  for (let len = 1; len <= maxLen; len++) {
    const c = counts[len];
    if (c) out += len + " " + c + "\n";
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/" + id + ".out", out);
}

main();
