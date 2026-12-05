import { writeFileSync, mkdirSync } from "node:fs";

const PITCH =
  "Last Train Lost & Found\n" +
  "You run the lost-property office at the last station on the line, matching strange lost things to their owners before their trains leave.\n" +
  "An item lands on your counter — a wet umbrella, a violin case, a parrot in a hatbox — and three strangers claim it; you quiz them, spot the lie, and hand it to the right one before the whistle blows.\n" +
  "Every run deals 12 new items, 12 new owners and 12 new lies, and one item each run is a forgery planted by a rival office — hand it to the wrong person and you lose your licence.";

// Gate guard: exactly 4 lines, 1-800 chars, <=120 words.
// This only validates; the bytes written below are unchanged.
const lines = PITCH.split("\n");
const words = PITCH.split(/\s+/).filter(Boolean).length;
if (lines.length !== 4 || PITCH.length < 1 || PITCH.length > 800 || words > 120) {
  throw new Error(`invalid pitch: ${lines.length} lines, ${PITCH.length} chars, ${words} words`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
