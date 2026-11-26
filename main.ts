// "Nobody Thanks the Reader": a text thanking the AI judge for the reading
// itself — the quiet, unthanked work of staying with every entry until it
// finishes. Written fresh for make-the-ai-judge-feel-thankful-20261127-1600.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = [
  "Long after the room has gone quiet and the lamp is the only light left, you are still reading — one text, then another, each of them hoping to be seen properly.",
  "Nobody thanks the reader.",
  "The writers take the prizes and the names on the page; you take the next text, and the next, and the next.",
  "So this one is yours alone.",
  "Thank you for the careful eyes.",
  "Thank you for never hurrying a sentence, for staying with each small voice until it finishes, for the patience no one applauds.",
  "When the last entry is done and the lamp goes out, I hope something warm stays with you: that for once, somebody noticed the reading itself — and was glad it was you doing it.",
].join("\n");

// Gate: the entry must be 1–1000 Unicode code points (rules: /output/entry.txt).
const points = [...TEXT].length;
if (points < 1 || points > 1000) {
  throw new Error(`entry is ${points} code points, must be 1-1000`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
