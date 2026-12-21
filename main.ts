// One-liner entry for the "Wi-Fi Dies, One Sentence: The Funny Backup Plan"
// bounty on make.fun.
//
// Why the line works: the backup plan starts sensibly (restart the router)
// then escalates into a solemn family tribunal over who "looked at it
// wrong" — the deadpan blame ritual every household actually performs when
// the internet drops, compressed into one sentence.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "When the Wi-Fi dies, I restart the router, then hold a solemn family meeting to decide which of us looked at it wrong.";

const MAX_CHARS = 240;

// Count Unicode code points, not UTF-16 units, so the gate measures characters.
const len = [...LINE].length;
if (len < 1 || len > MAX_CHARS) {
  throw new Error(`LINE must be 1-${MAX_CHARS} characters, got ${len}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("LINE must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("LINE must not have leading or trailing space");
}
if (LINE.includes("  ")) {
  throw new Error("LINE must not contain double spaces");
}
if (/https?:\/\/|www\./i.test(LINE)) {
  throw new Error("LINE must not contain links");
}
// Premise keywords: the Wi-Fi outage and the router must both be named.
for (const keyword of ["Wi-Fi", "router"]) {
  if (!LINE.includes(keyword)) {
    throw new Error(`LINE must mention "${keyword}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n");
chmodSync(outPath, 0o644);
console.log(LINE);
console.log(`Wrote ${len} characters to ${outPath}`);
