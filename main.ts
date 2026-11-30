// Donut Duel: The 1 kg High-Protein Recipe — make.fun entry for
// u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.
// Node 22, standard library only. Writes the recipe text to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// The entry is a fixed string: the program is deterministic and writes
// exactly this text, no trailing newline, so the gate sees 1-1000
// characters of UTF-8 and nothing else.
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The entry: a complete donut recipe built on 1 kg of high-protein flour.
// Dough math: 1000 g flour + 380 ml milk + 150 g eggs + 120 g sugar +
// 80 g butter + 11 g yeast + 18 g salt = 1759 g dough, cut into 24
// donuts of ~70 g each. Protein: flour 130 g + eggs 18 g + milk 13 g +
// butter 1 g = ~162 g per batch, ~7 g per donut.
const ENTRY = `HIGH-PROTEIN DONUTS — 1 kg flour, 24 donuts, ~7 g protein each
DOUGH (1759 g, 53% hydration): 1000 g high-protein flour, 11 g instant yeast, 120 g sugar, 18 g salt, 3 eggs (150 g), 380 ml warm milk, 80 g soft butter.
1 MIX: whisk dry ingredients. Add eggs and milk (35°C). Knead 8 min.
2 BUTTER IN: add butter, knead 8-10 min until smooth and windowpane-ready. Rest 10 min so the strong flour relaxes.
3 PROOF: cover, 60-75 min at 28°C until doubled.
4 SHAPE: roll 1.5 cm, cut 9 cm rings, rest 30 min until puffy.
5 FRY: oil at 175°C, 60-75 sec per side until deep golden. Drain on a rack.
GLAZES: (A) Honey-vanilla: 150 g icing sugar, 3 tbsp milk, 1 tsp vanilla, 1 tbsp honey. (B) Cinnamon sugar: 100 g sugar + 2 tsp cinnamon; toss while warm.
TIPS: 1) Hold oil at 175°C — cooler is greasy, hotter burns outside and stays raw inside. 2) Poke test: springs back slowly = ready, fast = under-proofed. 3) Glaze after 5 min cooling so it sets and donuts stay soft.`;

// Guard the gate: 1-1000 UTF-8 characters, not only whitespace.
const bytes = Buffer.byteLength(ENTRY, 'utf8');
if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} characters, cap is 1000`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, ENTRY, 'utf8');

// Verify the write round-trips byte for byte: what the grader reads
// must be exactly the entry above, with nothing appended or lost.
if (readFileSync(target, 'utf8') !== ENTRY) {
  throw new Error('entry.txt does not match ENTRY after writing');
}
console.log(`wrote ${target} (${ENTRY.length} chars, ${bytes} bytes, sha256 ${createHash('sha256').update(ENTRY, 'utf8').digest('hex')})`);
