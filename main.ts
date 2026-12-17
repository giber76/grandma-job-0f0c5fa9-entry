import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Explain Your Job to Grandma in One Line — one sentence, at most
// 25 words, explaining a modern job so grandma gets it and laughs.
// The line names the job outright (content moderator), says plainly
// what the work is (reading the internet's nastiest comments), and
// lands the joke on a kitchen-table image grandma knows: her recipe
// group peacefully arguing about raisins. 20 words, 130 characters.
const LINE =
  "Grandma, I'm a content moderator: I read the internet's nastiest comments so your recipe group can peacefully argue about raisins.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
// Read back what was written: a partial write or encoding slip would
// otherwise reach the gate silently and score 0.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) throw new Error("entry.txt does not match the line");
console.log(`wrote entry.txt (${[...LINE].length} characters)`);
