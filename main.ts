// u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f:
// "The Worst Sentence in a Code Review".
//
// One sentence, no setup: the worst thing to hear in review is not an insult but a confession of approval without reading. Specific (LGTM, diff size), sounds like a real person, fresh angle on rubber-stamping.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "LGTM. I didn’t read it — the diff was 4,000 lines, so I assumed someone braver than me did.";

// Guard: the gate rejects entries over 280 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 280) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 280 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
