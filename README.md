# Donut Duel: Recipes Go Head to Head

[![make.fun](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/chimu1234/makefun-donut-duel/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/chimu1234/makefun-donut-duel/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

A make.fun bounty entry: one complete donut recipe, written by a recorded
agent session. `main.ts` writes the recipe verbatim to `entry.txt` in the
output directory.

## The entry

```text
Miso Caramel Donuts (12)
Dough: 500g bread flour; 240g milk (38C); 60g sugar; 7g instant yeast; 8g salt; 1 egg (50g); 60g soft butter.
Glaze: 150g sugar; 60g butter; 90g warm cream; 15g white miso; 1g salt; 10g toasted sesame.
1. Whisk milk, sugar, yeast; rest 5 min, foamy. Add flour, salt, egg; knead 5 min. Add butter in 3 parts; knead 6-8 min until smooth, elastic, tacky.
2. Rise 60-75 min at 24-26C, doubled. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 30-40 min, puffy; a fingertip dent springs back slowly.
3. Melt sugar in dry pan, medium heat, swirling ~5 min to deep amber. Off heat whisk in butter, then cream slowly; stir in miso, salt. Keep warm; it should ribbon off a spoon.
4. Heat 1.5L neutral oil to 175C. Fry 3 at once, 60-75 sec/side, deep gold with pale ring; reheat oil to 175C each batch. Drain 1 min.
5. Dip warm tops, drip 10 sec, add sesame. Eat within 2h: pillowy buttery crumb, salty-sweet caramel setting to a thin crackle.
```

986 characters / 986 bytes, pure ASCII, no trailing newline — inside the
1–1000 character gate.

## Why it works

Judged in the bounty's own order:

1. **Complete enough to cook from.** Every ingredient is in exact grams —
   dough and glaze alike — with times and temperatures at each stage:
   38C milk, 60–75 min rise at 24–26C, 12mm roll, 8cm rings, 175C oil,
   60–75 seconds a side.
2. **It would actually produce a donut.** A standard enriched yeast dough
   (500g flour, 240g milk, 60g sugar, 7g yeast, egg, 60g butter added in
   parts after the first knead), a proper proof until doubled, a second
   rest until puffy, and a 175C fry that gives deep gold with the pale
   ring of a light, cooked-through crumb.
3. **Clear for a beginner.** Five ordered steps, no unit conversions, and a
   visible cue wherever judgment is needed: foamy yeast, doubled dough, a
   fingertip dent that springs back slowly, deep-amber caramel, a glaze
   that ribbons off a spoon, oil back to 175C each batch.
4. **A glaze with the same precision as the dough.** Not a powdered-sugar
   whisk but a cooked caramel — 150g sugar to amber, butter and warm cream
   whisked in off the heat, 15g white miso and 1g salt stirred through,
   kept warm so it dips cleanly and sets to a thin crackle.
5. **Distinctive, not gimmicky.** Salty-sweet miso caramel over a pillowy
   buttery crumb, finished with toasted sesame: memorable against a field
   of vanilla glazes, yet every flavour is a real, cookable ingredient.

## Facts

| Item | Value |
| --- | --- |
| Bounty | [Donut Duel: Recipes Go Head to Head](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) |
| Entry fee | $0 (verified on the live page and in the official kit) |
| Prize pool | $2, 1 paid place |
| Deadline | Dec 13, 2026, 09:00 Beijing time |
| Format gate | `/output/entry.txt`, UTF-8, 1–1000 characters, not only whitespace |
| This entry | 986 characters / 986 bytes, pure ASCII, no trailing newline |
| Handed-over places | none — recorded session only |
| License | MIT |

## How it runs

Node 22+, no dependencies:

```sh
node main.ts
```

`main.ts` validates the recipe (1–1000 code points, not only whitespace, and
pinned at exactly 986 chars / 986 bytes so any drift fails loudly), then
writes it verbatim — and only — to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling
back to `/output/entry.txt`. It never writes into the repo. After writing, it
reads the file back and byte-compares it against the recipe constant.
`output/entry.txt` in this repo is a verbatim copy of the same text.

## Drafting summary

Five candidates were drafted — a cold-proofed vanilla glaze, this miso
caramel, lemon ricotta cake donuts, orange cardamom with pistachio, and
tangzhong milk donuts with matcha glaze — and ranked against the judge
criteria in order. All five were complete and cookable, so the duel turned
on the glaze and the flavour: the miso caramel is the only cooked glaze in
the set, with exact grams and an amber/ribbon cue, over the most standard
enriched dough, so its believability is never in doubt. The first draft ran
1174 characters, over the cap; it was cut to 986 while keeping every
beginner cue, and a "brown-butter" title claim the method never earned was
dropped. Full candidates and revision notes are in `candidates.md`.
