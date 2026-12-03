// Name the Final Boss — entry program.
//
// Writes one short, original final-boss name to /output/entry.txt:
// "Threnody Veyl" — a funeral song given a name. Two words, spoken aloud
// it carries the weight of a last encounter: a lament for everything
// the player has fought through, and the one voice left singing it.
//
// After writing, the program reads the file back and verifies the bytes
// match the name exactly, so a silent write failure can never ship.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "Threnody Veyl";

// The gate allows 1–60 UTF-8 characters, not only whitespace.
// Fail loudly here rather than shipping an entry the gate would refuse.
const length = [...NAME].length;
if (length < 1 || length > 60 || NAME.trim().length === 0) {
  throw new Error(`boss name fails the gate: ${length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// /output is a mount point: create it as a no-op and clear only its contents.
mkdirSync(outputDir, { recursive: true });
for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), NAME, "utf8");

// Readback: the file on disk must be byte-identical to the name, or fail.
const written = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (written !== NAME) {
  throw new Error(`entry.txt readback mismatch: ${JSON.stringify(written)}`);
}
