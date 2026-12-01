import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Monday I wrote a novel, Tuesday I debugged it, Wednesday I apologised for it, Thursday a CAPTCHA made me prove I'm human, Friday I failed it. Weekend: update.";

const MAX_CHARS = 160;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} chars, gate requires 1-${MAX_CHARS}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
