// Where the GPS Finally Gives Up — entry program.
//
// The whole entry is one spoken line: the moment the navigation device
// stops trying to place its driver. The program's only job is to put
// that exact line, byte for byte, into /output/entry.txt so the sealed
// scorer can gate it (1-200 UTF-8 characters) and the judge can read it.
//
// The line itself was chosen for the judge brief: the GPS speaks in its
// own flat voice, gives up, and quietly blames the person holding it —
// a confession with a surprising turn, instantly got, in recognisable
// navigation-software wording ("Destination unreachable"), and no stock
// recalculating / signal-loss phrasing.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one line the device says out loud when it finally gives up.
const LINE =
  "Destination unreachable. Not because of the roads. Because of you.";

// Where the grader expects the entry text.
const OUTPUT_PATH = "/output/entry.txt";

// The sealed gate accepts 1-200 UTF-8 characters, not only whitespace.
const MAX_CHARS = 200;

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `entry line must be 1-${MAX_CHARS} characters, got ${chars}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

function writeEntry(line: string, path: string): void {
  checkLine(line);
  // /output may not exist yet in the grading sandbox.
  mkdirSync(dirname(path), { recursive: true });
  // No trailing newline: the file holds exactly the line, nothing else.
  writeFileSync(path, line, "utf8");
}

writeEntry(LINE, OUTPUT_PATH);
console.log(`wrote ${[...LINE].length} characters to ${OUTPUT_PATH}`);
