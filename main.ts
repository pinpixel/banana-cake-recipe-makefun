import { mkdirSync, writeFileSync } from "node:fs";

// The best classic banana cake, measured in pounds, complete
// from oven preheat to serving slice.
const line =
  "One-Pound Banana Cake: heat oven to 350°F and grease a 9-inch round pan. Mash 1 lb very ripe bananas (about 4, the blacker the better). Whisk in ½ lb melted butter, ½ lb sugar, 2 eggs and 1 tsp vanilla. Fold in 1 lb plain flour, 1 tsp baking soda, 1 tsp cinnamon and ½ tsp salt until just combined — lumps are fine, overmixing is the only enemy. Pour into the pan, level the top, and bake 50–55 minutes, until deeply golden and a skewer comes out clean. Cool 15 minutes in the pan, turn out, and serve warm in thick slices with salted butter. Tastes like the bananas were always meant for this.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
