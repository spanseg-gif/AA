# Aquarium Adventures catalogue population register

Last updated: 2026-12-19

## Canonical source

- Main read model: `src/data/aquarium-catalog.ts`
- Taxonomy/navigation source: `src/domain/taxonomy.ts`
- Freshwater plant research batches: `src/data/plant-catalogue.ts`
- All public catalogue-backed screens should read through the canonical catalogue. Batch source files are inputs to that read model, not separate public catalogues.

## Population rules

- Target approximately 20 records per batch.
- Use one canonical record per taxon; put synonyms, trade names and spelling variants in aliases or provenance rather than creating duplicate species.
- Keep common names as primary labels and scientific names as supporting identifiers.
- Research previews and research candidates are not completed care profiles.
- Do not use unverified records to produce compatibility verdicts or stocking recommendations.
- Keep evidence URLs with each record. Separate evidence strength from publication/review status.
- Do not display images until the image source and licence/permission have been checked.
- Check South African alien/invasive species requirements before publishing any import, trade, possession or release guidance.
- No retailer/shop links, purchase buttons, or implied commercial relationships are to be added.

## Batch inventory

| Batch | Domain | Records | Status | Completed profiles | Image rights cleared | South African legal review |
|---|---|---:|---|---:|---:|---|
| 1 | Freshwater aquatic plants | 20 | Added to canonical read model as research previews | 0 | 0 | 0 |

### Batch 1 — Freshwater aquatic plants

All 20 records are present in `FRESHWATER_PLANT_BATCH_01` and included in `AQUARIUM_CATALOG`. Every record is marked `research-preview`; none is a completed or published care profile.

| # | Common name | Scientific name | Catalogue subcategory |
|---:|---|---|---|
| 1 | Dwarf Anubias | `Anubias barteri var. nana` | Rhizome plants |
| 2 | Java Fern | `Microsorum pteropus` | Rhizome plants |
| 3 | African Water Fern | `Bolbitis heudelotii` | Rhizome plants |
| 4 | Wendtii Cryptocoryne | `Cryptocoryne wendtii` | Rosette plants |
| 5 | Dwarf Cryptocoryne | `Cryptocoryne parva` | Rosette plants |
| 6 | Amazon Sword (Bleherae form) | `Echinodorus grisebachii` | Rosette plants |
| 7 | Lemon Bacopa | `Bacopa caroliniana` | Stem plants |
| 8 | Roundleaf Rotala | `Rotala rotundifolia` | Stem plants |
| 9 | Red Ludwigia | `Ludwigia repens` | Stem plants |
| 10 | Creeping Staurogyne | `Staurogyne repens` | Stem plants |
| 11 | Amazon Frogbit | `Limnobium laevigatum` | Floating plants |
| 12 | Red Root Floater | `Phyllanthus fluitans` | Floating plants |
| 13 | Java Moss | `Taxiphyllum barbieri` | Mosses |
| 14 | Christmas Moss | `Vesicularia montagnei` | Mosses |
| 15 | Dwarf Hairgrass | `Eleocharis acicularis` | Carpeting plants |
| 16 | Dwarf Water Clover | `Marsilea hirsuta` | Carpeting plants |
| 17 | Pygmy Chain Sword | `Helanthium tenellum` | Carpeting plants |
| 18 | African Onion Plant | `Crinum calamistratum` | Bulb and tuber plants |
| 19 | Wavy Aponogeton | `Aponogeton crispus` | Bulb and tuber plants |
| 20 | Straight Vallisneria | `Vallisneria spiralis` | Other freshwater plants |

### Batch 1 outstanding checks

1. Reconcile scientific names and trade synonyms against current taxonomic references, especially names retained from older aquarium literature.
2. Expand each preview into a fully sourced care profile: habitat, submerged/emersed growth, water parameters, substrate/nutrient needs, light, CO2, propagation, mature dimensions, and known sensitivities.
3. Review South African alien/invasive species lists and applicable regulations record by record. Current status is deliberately marked pending; no legal clearance is implied.
4. Obtain appropriately licensed images and record attribution/licence terms before displaying plant photographs.
5. Check plant-specific animal safety and compatibility evidence; do not infer safety solely from a plant being commonly sold for aquaria.
6. Connect My Aquarium plant entries to catalogue IDs and then test plant lookup and plant/animal compatibility paths. The current plant editor remains a free-text personal note field until that integration is implemented and tested.

## Next population work

Continue the freshwater plant inventory in the next batch of approximately 20 distinct taxa. Before adding them, check for overlap with this batch and with any records discovered elsewhere in the repository. Then proceed through freshwater invertebrates and fish, followed by brackish and marine organisms, while maintaining separate counts for previews, candidates, reviewed profiles and published profiles.
