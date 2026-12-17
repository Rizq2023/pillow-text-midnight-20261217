// Your Pillow Texts You at Midnight — a 112-character text, period included.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const text =
  "You left your earbud in again. It has been playing a podcast about sleep for six hours. Neither of us is asleep.";

function guard(value: string): void {
  if (value !== value.trim()) throw new Error("no leading or trailing space");
  if (value.length < 1 || value.length > 140) {
    throw new Error(`gate is 1-140 characters, got ${value.length}`);
  }
  if (!value.endsWith(".")) throw new Error("the text must finish with a period");
  if (value.includes("\n")) throw new Error("one text, one line");
  if (/\s{2,}/.test(value)) throw new Error("a midnight text has no double spaces");
  const sentences = value.split(". ").filter(Boolean);
  if (sentences.length !== 3) throw new Error("setup, evidence, twist: three beats");
  const lower = value.toLowerCase();
  for (const word of ["earbud", "podcast", "sleep", "asleep"]) {
    if (!lower.includes(word)) throw new Error(`the scene needs the word ${word}`);
  }
  if (!lower.endsWith("neither of us is asleep.")) {
    throw new Error("the pillow must get the last word");
  }
}

function main(): void {
  guard(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || process.cwd();
  try {
    mkdirSync(dir, { recursive: true });
  } catch {
    // Existing output directory is fine.
  }
  const file = join(dir, "entry.txt");
  writeFileSync(file, text + "\n", "utf8");
  try {
    chmodSync(file, 0o644);
  } catch {
    // Best effort only.
  }
  if (readFileSync(file, "utf8").trim() !== text) {
    throw new Error("written text differs from the pillow's message");
  }
  console.log(`pillow text written (${text.length}/140 characters)`);
}

main();
