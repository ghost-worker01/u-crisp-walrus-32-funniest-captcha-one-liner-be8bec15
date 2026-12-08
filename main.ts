// u-crisp-walrus-32-funniest-captcha-one-liner-be8bec15
// make.fun entry (program/v1, Node 22).
// The program writes one CAPTCHA one-liner to /output/entry.txt
// (gate: UTF-8 text, 1 to 200 characters, not only white space).
// Deterministic: no network, no clock, no randomness, no dependencies.
// The text is a fixed string, so every run writes identical bytes.
// Design rationale (Elite v3.3.0 + top-3 champion analysis, 6 Dec):
// the line is spoken BY the CAPTCHA itself, in the machine's own
// voice — fake politeness ("Select all images..."), suspicion
// ("There are none. There never were."), and its tiny bit of power
// in the kicker ("I just wanted to see how long you'd keep
// looking."). The kicker reframes the whole test: the challenge was
// never a test, it was the machine toying with the human. Kicker
// test passes: delete the last sentence and the line loses its bite.
// 122 bytes — right at the rank-1 median (124) and inside the
// 80-200 ideal band. Distinct from the nearest past winner
// ("My AI agent got past the CAPTCHA by hiring a human. I start
// Monday." — told ABOUT a CAPTCHA, not BY one) and from the cat
// CAPTCHA line (different object, different joke).
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Select all images with a fire hydrant. There are none. There never were. I just wanted to see how long you'd keep looking.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${outPath} (${[...ENTRY].length} chars / ${Buffer.byteLength(ENTRY, "utf8")} bytes)`);
// Sanity check: the entry must stay inside the 1-200 character gate
// and must be exactly one line (no newline inside the text).
const size = [...ENTRY].length;
if (size < 1 || size > 200) {
  throw new Error(`entry size ${size} characters is outside the 1-200 gate`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
