// Donut Duel: Recipes Go Head to Head
// make.fun bounty entry: writes the recipe verbatim to entry.txt in the
// output directory only ($MAKEFUN_OUTPUT_DIR, falling back to /output).
// Node 22+, no dependencies. Run: node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The final recipe. No trailing newline: exactly 986 characters / 986 bytes,
// pure ASCII, inside the 1-1000 character gate.
const ENTRY = `Miso Caramel Donuts (12)
Dough: 500g bread flour; 240g milk (38C); 60g sugar; 7g instant yeast; 8g salt; 1 egg (50g); 60g soft butter.
Glaze: 150g sugar; 60g butter; 90g warm cream; 15g white miso; 1g salt; 10g toasted sesame.
1. Whisk milk, sugar, yeast; rest 5 min, foamy. Add flour, salt, egg; knead 5 min. Add butter in 3 parts; knead 6-8 min until smooth, elastic, tacky.
2. Rise 60-75 min at 24-26C, doubled. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 30-40 min, puffy; a fingertip dent springs back slowly.
3. Melt sugar in dry pan, medium heat, swirling ~5 min to deep amber. Off heat whisk in butter, then cream slowly; stir in miso, salt. Keep warm; it should ribbon off a spoon.
4. Heat 1.5L neutral oil to 175C. Fry 3 at once, 60-75 sec/side, deep gold with pale ring; reheat oil to 175C each batch. Drain 1 min.
5. Dip warm tops, drip 10 sec, add sesame. Eat within 2h: pillowy buttery crumb, salty-sweet caramel setting to a thin crackle.`;

const EXPECTED_CHARS = 986;
const EXPECTED_BYTES = 986;

function validate(entry: string): void {
  const chars = [...entry].length; // Unicode code points
  const bytes = Buffer.byteLength(entry, "utf8");
  if (chars < 1 || chars > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${chars}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (chars !== EXPECTED_CHARS || bytes !== EXPECTED_BYTES) {
    throw new Error(
      `entry drifted from pinned size: ${chars} chars / ${bytes} bytes, ` +
        `expected ${EXPECTED_CHARS} chars / ${EXPECTED_BYTES} bytes`,
    );
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

// Verify after write: the file on disk must match the recipe byte-for-byte.
const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error(`verify-after-write failed: ${outputPath} differs from entry`);
}
console.log(`wrote ${outputPath} (${EXPECTED_CHARS} chars, ${EXPECTED_BYTES} bytes)`);
