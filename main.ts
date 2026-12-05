// One-Sentence Moon Restaurant Review
// Entry for make.fun bounty u-eager-ibis-82-6119-one-sentence-moon-restaurant-b1d78aba.
// Writes a single-sentence review of the Moon as a restaurant to /output/entry.txt.
// Gate: 1-240 characters, UTF-8, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Book the window table and order nothing: the view is the best in the solar system, the soup arrives cold because no air carries the heat, and the waiter apologises in writing, since sound does not travel here either.";

// Fail loudly instead of submitting a text the gate would refuse:
// 1-240 characters, exactly one sentence (one terminal period), not blank.
const chars = [...REVIEW].length;
if (chars < 1 || chars > 240) {
  throw new Error(`review is ${chars} characters, gate needs 1-240`);
}
if ((REVIEW.match(/\./g) ?? []).length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("review must be exactly one sentence ending in a period");
}
if (!REVIEW.trim()) throw new Error("review must not be only whitespace");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
