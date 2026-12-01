// One pack, seriously upgraded — the full recipe, one bowl.
// Writes the recipe text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "One pack, seriously upgraded. Broth: 500 ml water, half the seasoning sachet, 1 tsp white miso, 1 tsp soy sauce, 1 tsp chilli oil. Protein: 1 soft egg (6.5 minutes, then an ice bath) and 80 g sliced leftover chicken. Vegetables: a handful of spinach and 2 spring onions, sliced thin. Toppings: sesame seeds and a squeeze of lime. Cook the noodles 2.5 minutes in the broth, no longer; stir in the spinach for the last 30 seconds so it wilts but stays green. Pour into a warm bowl, halve the egg on top, scatter the chicken, spring onions and sesame, and finish with lime. Variation one, peanut: swap the miso for 1 tbsp peanut butter and add a pinch of sugar. Variation two, garlic butter: fry 2 sliced garlic cloves in butter and spoon over the top instead of chilli oil. Tips: keep the seasoning at half or the salt drowns the miso; save a spoon of the starchy cooking water to loosen the broth; eat at once, because the noodles keep drinking and go soggy in five minutes.";

const GATE = { min: 1, max: 1000 };

// The sealed scorer only accepts text inside the 1-1000 char window.
// Fail loudly rather than ship an entry it would refuse to judge.
function validate(text: string): void {
  if (text.length < GATE.min || text.length > GATE.max || !text.trim()) {
    throw new Error(`recipe fails the ${GATE.min}-${GATE.max} char gate: ${text.length} chars`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(RECIPE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
