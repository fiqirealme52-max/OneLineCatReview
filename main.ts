import { mkdirSync, writeFileSync } from "node:fs";

// Cat's Honest Review entry: one line, the review a cat would give its human.
// The line is fixed text: no date, random choice, or environment input affects it.
const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const LINE =
  "Food: late. Doors: closed. Laptop: my bed now. 3am zoomies: policy. Two stars, would tolerate again.";

// The gate requires 1-120 characters of non-whitespace UTF-8 text.
if (LINE.length < 1 || LINE.length > 120 || !LINE.trim()) {
  throw new Error("line must be 1-120 characters of non-whitespace text");
}

mkdirSync(OUT, { recursive: true });
writeFileSync(OUT + "/entry.txt", LINE, "utf8");
