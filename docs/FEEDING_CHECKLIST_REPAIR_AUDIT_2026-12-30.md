# Aquarium Adventures — Feeding checklist repair and full-profile audit reset

**Date:** 30 December 2026  
**Repository:** `spanseg-gif/AA`, branch `main`  
**Status:** Nine-category template corrected in source; regression/build/live verification pending. Full catalogue Feeding audit restarted and not complete.

## Correction

The approved Feeding structure is **nine top-level categories**, not ten. The previous implementation incorrectly exposed ten separate headings. The nine categories were deliberately consolidated from a larger research checklist; the consolidation must not remove the expanded research detail.

The corrected nine categories, in the approved order, are:

1. Adult feeding frequency
2. Juvenile feeding frequency
3. Fry feeding frequency and first foods
4. Breeding and recovery feeding
5. Portion sizes and signs of inadequate or excessive feeding
6. Food variety, suitable food types, rotation and nutritional balance
7. Food size, preparation and suitable prepared foods
8. Natural diet, feeding classification and feeding adaptations
9. Feeding behaviour, food access and feeding management

## Expanded research prompts retained inside the nine categories

The detailed prompts remain research requirements, not additional top-level headings:

- **Adult frequency:** species-specific adult feeds per day/week; meal timing and natural day/dusk/night pattern.
- **Juvenile frequency:** juvenile/subadult schedule; how frequency changes with growth and body condition.
- **Fry frequency and first foods:** developmental-stage frequency; yolk-sac stage and first foods; suitable particle size; transition to juvenile diet.
- **Breeding and recovery:** conditioning diet; feeding during spawning, breeding and parental care; post-spawning/recovery feeding.
- **Portions and feeding condition:** practical portions and measured rations where supported; amount consumed per meal; signs of inadequate intake/poor condition; signs of overfeeding/excess waste.
- **Variety and balance:** suitable staple/supplementary foods; live and frozen foods; vegetables/algae/plant matter where appropriate; rotation and nutritional completeness; food-specific cautions.
- **Food size and preparation:** size relative to mouth/gape; floating/suspended/sinking presentation; soaking, chopping, softening or preparation; prepared-food suitability.
- **Natural diet and adaptations:** wild diet/ecology; supported feeding classification; natural foraging adaptations; careful translation of wild ecology into captive feeding.
- **Behaviour, access and management:** feeding location/delivery; timing/duration; competition and temperament; ensure every fish eats; leftover removal/waste prevention; species-specific difficulties/cautions.

The expanded prompt bank is stored in `FISH_FEEDING_SUBCATEGORIES`; pending profiles include these prompts in their unresolved research tasks. The public profile renders only the nine approved headings.

## Legacy evidence mapping

Existing researched notes are retained. The previous ten source-note labels are evidence labels, not a requirement for ten public headings. They are routed into the nine approved categories:

- Adult, juvenile and fry frequency remain separate.
- Breeding/recovery remains separate.
- Portion sizes, underfeeding signs and overfeeding signs share the approved portions/feeding-condition category without deleting any of those details.
- Suitable foods, live/frozen/plant foods, variety and nutritional balance are routed into the approved food-variety category.
- Food dimensions, preparation and prepared-food suitability use the food-size/preparation category.
- Natural diet, feeding classification and adaptations use their own category.
- Feeding method, location, access, community competition, leftovers and removal use the feeding-management category.

No researched statement is to be discarded merely because its old label was merged. Split combined paragraphs into individual evidence-backed statements and route each statement by meaning, not by the broad parent label.

## Full audit restart

The Feeding audit is restarted across the entire active fish catalogue, not just Batch 18. Previous claims that Feeding checklist coverage was complete are superseded until this new audit passes.

For every existing fish profile, audit:
1. Exactly nine visible Feeding headings in the approved order.
2. Existing feeding facts are retained and routed to the correct heading.
3. Adult, juvenile and fry schedules are distinguished where species evidence exists.
4. Breeding/recovery diet is covered where applicable.
5. Portion guidance and underfeeding/overfeeding indicators remain distinct facts within their combined category.
6. Natural diet, food types, variety, nutritional balance, food size and preparation remain represented.
7. Feeding behaviour, timing, access, competition, ensuring all fish eat, feeding duration and leftover removal are not lost.
8. Unsupported or species-unverified information stays explicitly unresolved; do not invent universal feeding schedules or portions.
9. References remain consolidated at the bottom of the profile, not embedded in feeding prose.

A profile is not passed simply because all nine headings render. Its existing evidence must be checked and routed correctly. Record fish IDs and audit outcomes, then fix gaps in the active GitHub source before marking the catalogue audit complete.

## Verification gate

Before declaring this repair complete:
- Regression tests must assert exactly nine headings, the expanded prompt bank, the custom Batch 14 checklist and legacy-note routing.
- Type-check and production build must pass.
- GitHub Pages deployment must succeed.
- Live browser verification must confirm nine headings on representative freshwater, brackish and marine fish profiles, including profiles with custom research checklists.
- The full per-fish Feeding audit must be completed and recorded separately; a passing build is not a substitute for that audit.
