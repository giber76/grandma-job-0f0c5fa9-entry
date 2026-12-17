import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Explain Your Job to Grandma in One Line — one sentence, at most
// 25 words, explaining a modern job so grandma gets it and laughs.
// The line names the job outright (content moderator), then translates
// the work into a chore grandma knows -- sweeping nastiness off the
// porch -- and lands the joke on her recipe group arguing about
// raisins in peace. 24 words, inside the 1-200 character gate.
const LINE =
  "Grandma, I'm a content moderator: I sweep the internet's nastiest comments off the porch so your recipe group can argue about raisins in peace.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back what was written: a partial write or encoding slip would
// otherwise reach the gate silently and score 0.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
