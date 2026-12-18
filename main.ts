// Beginner DIY perfume inspired by Black Opium's public notes.
// Original small-batch recipe, not the commercial formula.
// Writes $OUTPUT_DIR/entry.txt (default /output/entry.txt).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// Finished perfume, 10.00 g total. Real, buyable perfumery materials
// chosen only for the listed public notes: black coffee, vanilla,
// jasmine, orange blossom, pear, pink pepper, patchouli and cedar.
// Pink pepper is kept to 1% of the finished perfume: enough sparkle
// on top without overwhelming the coffee-vanilla heart for a beginner.
const ingredients: Array<[string, number]> = [
  ["perfumer's alcohol", 7.85],
  ["vanillin (vanilla)", 0.45],
  ["black coffee CO2 extract", 0.35],
  ["pear accord", 0.3],
  ["jasmine absolute", 0.25],
  ["patchouli essential oil", 0.25],
  ["cedarwood (cedar) essential oil", 0.25],
  ["orange blossom absolute", 0.2],
  ["pink pepper essential oil", 0.1],
];

const ingredientText = ingredients
  .map(([name, grams]) => `${name} ${grams.toFixed(2)}g`)
  .join("; ");

const entry = [
  "Black Opium-inspired DIY perfume (not the original formula)",
  `Small 10.00g batch (about 21% parfum). Weigh (0.01g scale) into glass: ${ingredientText}.`,
  "Mix: dissolve vanillin in alcohol (warm-water bath if slow), add patchouli, cedar and black coffee, then jasmine and orange blossom, finally pear and pink pepper. Swirl 1 minute, cap.",
  "Macerate/cure sealed, dark and cool 3 weeks - coffee, vanilla and patchouli need it - swirling every few days. Rest 48 hours, decant/filter any sediment into a spray bottle.",
  "Safety: flammable - keep from flame, eyes and broken skin; do not ingest. Patch test a drop on inner elbow, wait 24 hours; stop if redness/itching. Follow suppliers' IFRA/allergen limits; use less if sensitive.",
].join("\n");

// Validator: length, every public note, gram total, and safety wording
// must all pass before anything is written.
const notes = [
  "black coffee",
  "vanilla",
  "jasmine",
  "orange blossom",
  "pear",
  "pink pepper",
  "patchouli",
  "cedar",
];
const safety = ["patch test", "24 hours", "flammable", "do not ingest", "ifra"];
const lower = entry.toLowerCase();
const totalGrams = ingredients.reduce((sum, [, grams]) => sum + grams, 0);
const chars = [...entry].length;

const problems: string[] = [];
if (chars < 1 || chars > 1000) problems.push(`length ${chars} chars`);
for (const note of notes) {
  if (!lower.includes(note)) problems.push(`missing note: ${note}`);
}
if (Math.abs(totalGrams - 10) > 0.01) {
  problems.push(`grams total ${totalGrams.toFixed(2)}g, expected 10.00g`);
}
for (const [name, grams] of ingredients) {
  if (!entry.includes(`${name} ${grams.toFixed(2)}g`)) {
    problems.push(`missing gram line: ${name}`);
  }
}
for (const phrase of safety) {
  if (!lower.includes(phrase)) problems.push(`missing safety: ${phrase}`);
}
if (!lower.includes("macerate")) problems.push("missing maceration step");

if (problems.length > 0) {
  console.error(`validation failed: ${problems.join("; ")}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`\n[${chars} chars, ${totalGrams.toFixed(2)}g total]`);
