import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Save the Oversalted Soup: one practical rescue plan, at most 120 words.
// The real fix is dilution plus unsalted bulk. A potato does not absorb
// salt, so this plan never claims it does; acid, fat and a little sugar
// only rebalance how salty the soup tastes.

const entry: string = [
  "1. Stop simmering; ladle 1 litre (about a third) of broth into a jug and keep it.",
  "2. Add 1 litre hot water, 400g rinsed canned beans or frozen peas, and 2 diced potatoes; simmer 12 minutes until tender.",
  "3. Stir back reserved broth 100ml at a time, tasting, only until seasoned — usually 200-300ml.",
  "4. Off the heat, add 2 tsp lemon juice or vinegar, 1 tbsp olive oil or butter, and 1 tsp sugar; rest 2 minutes, taste again.",
  "5. Serve over unsalted rice or toast with fresh herbs; freeze leftover broth for later.",
  "Why: dilution plus unsalted bulk lowers the salt in every spoonful, while acid and fat rebalance the flavour.",
].join("\n");

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.length < 1 || text.length > 780) {
    throw new Error(`entry must be 1-780 characters, got ${text.length}`);
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words < 1 || words > 120) {
    throw new Error(`entry must be 1-120 words, got ${words}`);
  }
  // Numbered steps first, one plain why-line last: keep that shape honest.
  if (!text.startsWith("1.") || !text.includes("\nWhy: ")) {
    throw new Error("entry must open with step 1 and end with a Why line");
  }
}

validate(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt (${entry.length} characters) to ${outputDir}`);
