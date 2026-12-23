// Kitchen-table Santal 33 recipe for make.fun's
// u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.
// Writes one text, at most 1000 characters, to /output/entry.txt: a
// beginner DIY perfume recipe inspired by the publicly known notes of
// Le Labo Santal 33 (sandalwood, cardamom, iris, violet, ambrox,
// leather, papyrus, cedar), with grams for a 100 gram batch, mixing
// and maceration steps, a curing time, and a patch-test warning. The
// concentrate load is 31 g per 100 g (alcohol to 100 g), a heavy but
// buildable strength for a woody-leather scent.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TEXT =
  'Kitchen-table Santal 33, 100 g batch: sandalwood absolute 12 g, cedarwood oil 5 g, cardamom oil 2 g, iris butter 4 g, violet leaf absolute 2 g, leather accord 2 g, papyrus/amber extract 3 g, ambroxan 1 g, perfumer-grade alcohol to 100 g. First melt the butters in a warm water bath, stir in absolutes and oils, then ambroxan; add alcohol slowly while stirring 15 minutes. Seal, label, macerate 30 days shaking weekly, then rest and cure 14 more days before use. Safety: patch-test a drop on the inner wrist and wait 24 h; if itchy or red, dilute further.';

if (TEXT.length > 1000 || TEXT.trim().length === 0) {
  throw new Error(`recipe text is ${TEXT.length} characters, over the 1000 limit or blank`);
}
// Verified locally: 554 characters, and every required element is
// present (grams for all eight notes, maceration, cure, patch-test).
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT + '\n', 'utf8');
