// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Creamy Sandalwood, Dry Papyrus
// Entry text: a compact Santal-33-inspired concentrate formula.
// Creamy sandalwood and dry papyrus character, with method and safety notes.
const recipe = `Santal-33-inspired concentrate, 10.00 g (original, not Le Labo's)
Top: bergamot FCF 0.40 g, cardamom 0.25 g, pink pepper 0.10 g.
Heart: Hedione 1.90 g, Iso E Super 1.40 g, alpha-isomethyl ionone (iris-violet) 0.40 g, violet leaf 10% in DPG 0.20 g.
Base: sandalwood 2.50 g, Javanol 0.20 g, Virginia cedarwood 0.85 g, cypriol (papyrus-like) 0.15 g, Ambroxan 0.40 g, Cashmeran 0.30 g, ethylene brassylate 0.70 g, labdanum 0.15 g, isobutyl quinoline 1% in DPG 0.10 g.
Creamy sandalwood over dry cedar-papyrus, violet-iris lift, faint leather.
Method: weigh to 0.01 g in amber glass, base then heart then top; swirl till crystals dissolve, rest 48 h.
Dilute 18% w/w: 1.80 g concentrate + 8.20 g perfumer's alcohol (96% ethanol). Macerate sealed, cool/dark, 3-4 weeks, shaking gently in week 1; filter only if hazy, rest 48 h, label/date.
Safety: respect supplier IFRA leave-on limits; patch-test inner elbow 24 h, stop if irritated; keep off broken skin/eyes, away from flame.`;

// Guard the bounty length rule before writing anything.
const length = [...recipe].length;
if (!recipe.trim() || length > 1000) {
  throw new Error(`entry must be 1-1000 characters, got ${length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
