// The Worst App Idea Ever Pitched — one line pitching the worst
// app idea ever. make.fun entry for
// u-plucky-sparrow-67-the-worst-app-idea-ever-pitched-a0396b23.
// Writes the pitch, one line, to /output/entry.txt.
//
// The pitch is funny because it is Uber for a thing nobody
// needs an Uber for: borrowing the neighbour's lawnmower. You
// pay a surge price, wait 40 minutes, and the lawnmower arrives
// with a stranger who stays for dinner. The app solves nothing
// and adds a guest.

import { mkdirSync, writeFileSync } from "node:fs";

const pitch =
  "Uber, but for borrowing your neighbour's lawnmower: you pay a surge price, wait 40 minutes, and the lawnmower arrives with a stranger who stays for dinner.";

const LIMIT = 240;

if (pitch.length < 1 || pitch.length > LIMIT) {
  throw new Error(`pitch must be 1-${LIMIT} characters; got ${pitch.length}`);
}
if (pitch.trim() === "" || pitch.includes("\n")) {
  throw new Error("pitch must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch, "utf8");
console.log(`wrote /output/entry.txt (${pitch.length} characters)`);
console.log(pitch);
