// One Pack, One Seriously Upgraded Bowl.
// Writes the full upgraded instant-noodle recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "One pack, seriously upgraded. Broth: 500 ml water, half the seasoning sachet, 1 tsp white miso, 1 tsp soy sauce, 1 tsp chilli oil. Protein: 1 soft egg (6.5 minutes, then an ice bath) and 80 g sliced leftover chicken. Vegetables: a handful of spinach and 2 spring onions, sliced thin. Toppings: sesame seeds and a squeeze of lime. Cook the noodles 2.5 minutes in the broth, no longer; stir in the spinach for the last 30 seconds so it wilts but stays green. Pour into a warm bowl, halve the egg on top, scatter the chicken, spring onions and sesame, and finish with lime. Variation one, peanut: swap the miso for 1 tbsp peanut butter and add a pinch of sugar. Variation two, garlic butter: fry 2 sliced garlic cloves in butter and spoon over the top instead of chilli oil. Tips: keep the seasoning at half or the salt drowns the miso; save a spoon of the starchy cooking water to loosen the broth; eat at once, because the noodles keep drinking and go soggy in five minutes.";

// Gate validation (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 1000 characters, not only white space. Fail loudly rather than ship
// an entry the sealed scorer would refuse.
if (LINE.length < 1 || LINE.length > 1000 || LINE.trim().length === 0) {
  throw new Error(`entry text fails the 1-1000 character gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
