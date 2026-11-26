// The Moon Gets One Star — make.fun program/v1 entry.
// Writes a single one-star review of the Moon (<=120 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt. Paths resolve relative to this script
// file itself; nothing is ever written into the script's own directory
// and the output directory itself is never removed.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
void __dirname; // entry line is self-contained; kept for path discipline

// One star. A fresh grievance: the Moon litters (six flags, a rover, a
// golf cart) and still markets itself as pristine nature.
const ENTRY =
  "One star. Left six flags, a rover and a golf cart up there, then called itself 'pristine nature.' Pick up your litter.";

// Competition cap from the kit gate: /output/entry.txt must be UTF-8
// text of 1 to 120 characters, not only white space.
const MAX_CHARS = 120;

function validateEntry(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (!text.trim()) {
    throw new Error("entry must not be only white space");
  }
}

function writeEntry(outDir: string, text: string): void {
  validateEntry(text);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

writeEntry(outDir, ENTRY);
