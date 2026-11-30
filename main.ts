// Cat Hotel Review: One Line, No Mercy - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Two stars. Housekeeping evicted me from the warm laundry, the one door that matters stays shut, and the concierge turned out to be a machine.";

// The bounty gate: /output/entry.txt must be 1-159 characters of text.
// Fail loudly here rather than write an entry that cannot be judged.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-159 gate`);
}
if (!/^[\x20-\x7E]*$/.test(ENTRY)) {
  throw new Error("entry must be plain ASCII");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back what actually landed on disk: it must be the entry, byte for
// byte, with no trailing newline sneaking into the character count.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt on disk does not match the entry line");
}
