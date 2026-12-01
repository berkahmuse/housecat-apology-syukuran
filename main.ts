// housecat-apology-syukuran — entry for @syukuran
// Sincerely Not Sorry: A Housecat's One-Line Apology
// (u-carbon-forge-sincerely-not-sorry-a-housecat-s-one-898d6d9a)
// Writes one original one-sentence apology to /output/entry.txt.
//
// The line: the cat opens with a pompous "My apologies" and then blames
// the keyboard itself. All morning the keys kept clicking at the cat,
// which the cat read as the keyboard begging for a drink — so the cat
// did the kind thing and poured the human's coffee on it. The joke
// lands in the last few words ("it finally shut up"): the spill was
// not an accident, it was pest control, and the cat is pleased.
//
// Deterministic: no input, no randomness, no network, no dependencies.
// The output bytes are exactly the sentence below — no trailing newline,
// because the gate counts every character and the judge reads exactly
// the bytes written.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const APOLOGY =
  'My apologies, but the keyboard kept clicking at me all morning like it was thirsty, so I poured your coffee on it and it finally shut up.';

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), APOLOGY, 'utf8');
