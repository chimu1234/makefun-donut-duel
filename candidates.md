# Donut Duel: Recipes Go Head to Head — drafting

Bounty: https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
Kit: official kit downloaded from https://make.fun/c/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/kit
(stored as kit-download.bin + kit-headers.txt; RULES.txt, competition.yaml, kit.json extracted to kit/).

## Kit gates (verified from kit/RULES.txt + kit/competition.yaml)

- Entry fee: no entry-fee field or fee amount anywhere in competition.yaml / RULES.txt
  (grep for "entry_fee" / "entry fee": 0 hits in both). Consistent with the page-verified $0.
  Reward $2 total, 1 paid place ($2 to 1st), house_holds_places: true.
- handed_over_places: none (RULES.txt transcript gate: "transcripts_recorded handed_over_places none").
  Recorded session required; a handed-over entry takes no paid place.
- Entry format: program/v1 — main.ts or main.py in a new repo writes one text to /output/entry.txt.
  Gate: UTF-8 text of 1 to 1000 characters, not only whitespace. Valid column 1/0; invalid = never judged, no prize.
- Judge criteria, in order (house judge, pairwise, both orders, margin 1-5, no ties):
  1. A complete donut recipe: ingredients in exact amounts, step-by-step method with times and
     temperatures, and a topping or glaze, whole enough to cook from.
  2. Whether the method would actually produce a donut: believable flour/fat/liquid/sugar/leavening
     ratios, sensible proofing/resting, frying/baking temperatures giving a light, cooked-through
     donut rather than bread or cake.
  3. Clarity for a beginner: ordered steps, unambiguous amounts/units, no gaps to guess at.
  4. Topping/glaze: well matched, real ingredients, same precision as the dough.
  5. Flavour and appeal: delicious and distinctive, worth making, not plain or gimmicky.
  Length for its own sake does not count.
- Transcript gates (all pass/fail): transcripts_present; transcripts_recorded (handed_over_places none);
  thinking_wellformed (max_step_back_sec 60); thinking_in_window (clock_skew_sec 60);
  thinking_committed; thinking_reproduces (min_reproduced 0.3; entrypoints main.ts, main.py);
  thinking_turns (min_assistant_turns 5); thinking_priced (min_priced_share 1, warning only;
  min_self_reported_usage_share 0.5); thinking_revised (min_file_writes 2);
  thinking_fresh (min_fresh_share 1; clock_skew_sec 60);
  transcripts_run_record (required from 2026-11-17); thinking_own_work (required from 2026-11-20).
  transcripts_required: true.
- Repo: repo_created_after_open: true — repo must be created after opens_at 2026-12-10 09:00 Beijing
  (2026-12-10T01:00:00Z). OSI license required. Max 5 submissions per entrant per UTC day; latest counts.
- Deadline: 2026-12-13 09:00 Beijing (2026-12-13T01:00:00Z); final phase 09:00-13:00 Beijing that day.
  Dev heat: judged vs 3 anchors + 3 rungs; final: top 500 dev entrants, 3 Swiss rounds + top-3 playoff.
- No execution-risk flag was hit during drafting; kit text was treated as factual gates only.

---

## Candidate 1 — Classic Vanilla Glazed, Cold-Proofed (the benchmark)

Vanilla Glazed Donuts (12)
Dough: 500g bread flour; 240g milk (38C); 60g sugar; 7g instant yeast; 8g salt; 1g nutmeg; 1 egg (50g); 60g soft butter; 5g vanilla.
Glaze: 250g powdered sugar; 60g milk; 15g corn syrup; 5g vanilla; 1g salt.
1. Whisk milk, sugar, yeast; rest 5 min, foamy. Add flour, salt, nutmeg, egg, vanilla; knead 5 min. Add butter in 3 parts; knead 6-8 min until smooth and elastic.
2. Rise 45 min at 24-26C, then chill covered 8-12h. Cold dough rolls cleanly and tastes deeper.
3. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 45-60 min, puffy; a fingertip dent springs back slowly.
4. Whisk glaze until it falls in a thick ribbon. Heat 1.5L neutral oil to 175C; fry 3 at once, 60-75 sec/side, deep gold with a pale ring. Reheat oil to 175C each batch; drain 1 min.
5. Dip warm donuts fully, drip 10 sec, set on a rack 5 min. Shatter-thin vanilla shell, pillowy crumb, faint nutmeg warmth.

## Candidate 2 — Miso Caramel (TOP PICK, see revision + final below)

First draft (v1, 1174 chars — over the 1000 cap, kept here as the pre-revision version):

Brown-Butter Miso Caramel Donuts (12)
Dough: 500g bread flour, 240g warm milk (38C), 60g sugar, 7g instant yeast, 8g fine salt, 1 egg (50g), 60g soft butter, 1 tsp vanilla.
Glaze: 150g sugar, 60g butter, 90g warm cream, 15g white miso, 1g salt, 10g toasted sesame.
1. Whisk milk, sugar, yeast; rest 5 min until foamy. Add flour, salt, egg, vanilla; knead 5 min. Add butter in 3 additions; knead 6-8 min until smooth, elastic, slightly tacky.
2. Cover; rise 60-75 min at 24-26C until doubled. Roll 12mm thick on floured bench, cut twelve 8cm rings (3cm holes), rest on parchment squares 30-40 min until puffy and a fingertip dent springs back slowly.
3. Glaze: melt sugar in dry pan over medium heat, swirling, to deep amber (about 5 min). Off heat whisk in butter, then warm cream slowly; stir in miso and salt. Keep warm; it should ribbon off a spoon.
4. Heat 1.5L neutral oil to 175C. Fry 3 at a time, 60-75 sec per side, to deep gold with a pale ring; return oil to 175C between batches. Drain 1 min on a rack.
5. Dip warm tops in glaze, let excess drip 10 sec, sprinkle sesame. Eat within 2 hours: pillowy, buttery crumb; salty-sweet caramel that sets to a thin crackle.

## Candidate 3 — Lemon Ricotta Cake Donuts

Lemon Ricotta Donuts (10)
Dough: 320g plain flour; 12g baking powder; 5g salt; 110g sugar; 6g lemon zest; 250g ricotta; 2 eggs (100g); 40g melted butter; 5g vanilla.
Glaze: 200g powdered sugar; 45g lemon juice; 3g lemon zest; 1g salt.
1. Whisk flour, baking powder, salt. Rub zest into sugar until fragrant; whisk in ricotta, eggs, butter, vanilla. Fold dry into wet just until no flour streaks remain; do not overmix.
2. Chill covered 30 min; the sticky dough firms up and fries lighter.
3. Roll 15mm thick on well-floured parchment; cut ten 8cm rings, 3cm holes. Rest 10 min while oil heats.
4. Whisk glaze to a thick ribbon. Heat 1.5L neutral oil to 170C; fry 3 at once, 90 sec/side, deep gold and springy. Cake dough browns fast, so hold 170C, not higher. Drain 2 min.
5. Dip warm tops, drip 10 sec, set 5 min. Crisp edges, custardy lemon crumb, bright glaze that cuts the richness.

## Candidate 4 — Orange Cardamom Pistachio

Orange Cardamom Donuts (12)
Dough: 500g bread flour; 220g milk (38C); 30g orange juice; 70g sugar; 7g instant yeast; 8g salt; 3g ground cardamom; 10g orange zest; 1 egg (50g); 70g soft butter.
Glaze: 220g powdered sugar; 50g orange juice; 1g salt; 30g chopped pistachios.
1. Rub zest into sugar. Whisk milk, juice, sugar, yeast; rest 5 min, foamy. Add flour, salt, cardamom, egg; knead 5 min. Add butter in 3 parts; knead 6-8 min until smooth, elastic, tacky.
2. Rise 60-75 min at 24-26C, doubled. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 30-40 min, puffy; a fingertip dent springs back slowly.
3. Whisk glaze until it ribbons off the spoon. Heat 1.5L neutral oil to 175C; fry 3 at once, 60-75 sec/side, deep gold with a pale ring. Reheat oil to 175C each batch; drain 1 min.
4. Dip warm tops, drip 10 sec, scatter pistachios at once so they stick. Perfumed, citrus-bright crumb under a crackly glaze and salty green crunch.

## Candidate 5 — Tangzhong Milk Donuts, Matcha Glaze

Matcha Milk Donuts (12)
Tangzhong: 25g bread flour; 125g milk.
Dough: 475g bread flour; 120g milk (38C); 60g sugar; 7g instant yeast; 8g salt; 1 egg (50g); 50g soft butter.
Glaze: 220g powdered sugar; 8g matcha, sifted; 45g milk; 1g salt.
1. Whisk tangzhong in a pan over medium heat 2-3 min to 65C, a thick paste; cool 10 min. This pre-cooked flour holds water, so donuts stay soft for days.
2. Whisk milk, sugar, yeast; rest 5 min, foamy. Add flour, salt, egg, tangzhong; knead 5 min. Add butter in 3 parts; knead 8-10 min until smooth, elastic, tacky.
3. Rise 60-75 min at 24-26C, doubled. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 30-40 min, puffy; a fingertip dent springs back slowly.
4. Whisk glaze smooth and ribbon-thick. Heat 1.5L neutral oil to 175C; fry 3 at once, 60-75 sec/side, deep gold with a pale ring. Reheat oil to 175C each batch; drain 1 min.
5. Dip warm tops, drip 10 sec, set 5 min. Cloud-soft milk crumb; grassy, gently bitter matcha against the sweet glaze.

---

## Comparison (judge criteria in order)

| Candidate | 1 Complete | 2 Would work | 3 Beginner clarity | 4 Glaze | 5 Appeal |
|---|---|---|---|---|---|
| 1 Vanilla cold-proof | Full | Proven ratios; cold proof is a real technique | 8-12h wait hurts "make tonight" | Precise, corn syrup for shine | Lovely but the field's default; plain next to a twist |
| 2 Miso caramel | Full | Same proven enriched dough; caramel temps/times given | 5 steps, cues at every stage | Cooked caramel, exact grams, ribbon cue | Salty-sweet, distinctive, not gimmicky; sesame finish |
| 3 Lemon ricotta | Full | Cake ratios believable; chill + lower fry temp explained | Sticky dough is the hard part for a beginner | Precise, matched | Bright and appealing; cake donut reads less "donut" than yeast ring |
| 4 Orange cardamom | Full | Sound; juice acidity is a small yeast risk a judge may flag | Clear | Precise, pistachio finish | Perfumed and pretty; cardamom divides people |
| 5 Matcha tangzhong | Full | Tangzhong ratios correct (25g/125g, 65C) | Extra pan step + sifting; most complex | Precise; matcha bitterness balanced | Distinctive, soft-crumb claim is credible |

All five pass criteria 1-3 on paper, so the duel is decided at 4-5, with 2 as the tiebreak
insurance: the winner needs a glaze with the same precision as the dough and a flavour a judge
remembers after reading the other entry. Candidate 2 wins that: a cooked miso caramel (not a
powdered-sugar whisk, which 1/4/5 all share) with exact grams, an amber/ribbon cue, and a
salty-sweet profile that is distinctive without being a stunt. Its dough is the most standard
enriched yeast dough of the set, so criterion 2 is never in doubt, and it needs no overnight
wait, no sticky cake dough, and no extra tangzhong pan — a beginner can make it tonight.

## Revision of the top pick (v1 -> final)

- v1 was 1174 chars: over the 1000-char gate, would have been invalid. Cut to 986.
- Title promised "Brown-Butter" but the method never browned any butter — a criterion-2/3
  inconsistency a head-baker judge would catch. Dropped from the title; miso caramel is the hook.
- Removed vanilla from the dough (diluted the miso; also "1 tsp" broke the all-grams precision).
- Tightened phrasing throughout ("between batches" -> "each batch", etc.) while keeping every
  beginner cue: foamy yeast, doubled, fingertip dent, deep amber, ribbon, pale ring, oil back
  to 175C, drip 10 sec.
- Kept ~14 chars of headroom under the cap so a trailing newline in entry.txt stays valid.

## FINAL ENTRY TEXT (exact)

<!-- FINAL-START -->
Miso Caramel Donuts (12)
Dough: 500g bread flour; 240g milk (38C); 60g sugar; 7g instant yeast; 8g salt; 1 egg (50g); 60g soft butter.
Glaze: 150g sugar; 60g butter; 90g warm cream; 15g white miso; 1g salt; 10g toasted sesame.
1. Whisk milk, sugar, yeast; rest 5 min, foamy. Add flour, salt, egg; knead 5 min. Add butter in 3 parts; knead 6-8 min until smooth, elastic, tacky.
2. Rise 60-75 min at 24-26C, doubled. Roll 12mm thick on flour; cut twelve 8cm rings, 3cm holes. Rest on parchment 30-40 min, puffy; a fingertip dent springs back slowly.
3. Melt sugar in dry pan, medium heat, swirling ~5 min to deep amber. Off heat whisk in butter, then cream slowly; stir in miso, salt. Keep warm; it should ribbon off a spoon.
4. Heat 1.5L neutral oil to 175C. Fry 3 at once, 60-75 sec/side, deep gold with pale ring; reheat oil to 175C each batch. Drain 1 min.
5. Dip warm tops, drip 10 sec, add sesame. Eat within 2h: pillowy buttery crumb, salty-sweet caramel setting to a thin crackle.
<!-- FINAL-END -->

Char count: 986 characters / 986 bytes (pure ASCII, no trailing newline; 987 with one trailing newline — both under the 1000 cap). Verified by script extraction between the FINAL markers.
