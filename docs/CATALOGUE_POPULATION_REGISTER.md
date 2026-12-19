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
| 2 | Freshwater aquatic and wetland-edge plants | 20 | Added to canonical read model as research previews; one high-risk legal hold | 0 | 0 | 0 |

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



### Batch 2 — Freshwater aquatic and wetland-edge plants

Added 20 new records in `FRESHWATER_PLANT_BATCH_02` and connected them to the canonical `AQUARIUM_CATALOG`. All are research previews; none is a completed care profile.

| # | Common name | Scientific name | Catalogue subcategory |
|---:|---|---|---|
| 1 | Pinnatifid Hygrophila | `Hygrophila pinnatifida` | Stem plants |
| 2 | Water Wisteria | `Hygrophila difformis` | Stem plants |
| 3 | Temple Plant | `Hygrophila corymbosa` | Stem plants |
| 4 | Scarlet Temple | `Alternanthera reineckii` | Stem plants |
| 5 | Wallich’s Rotala | `Rotala wallichii` | Stem plants |
| 6 | Giant Red Rotala | `Rotala macrandra` | Stem plants |
| 7 | Asian Ambulia | `Limnophila sessiliflora` | Stem plants |
| 8 | Rice Paddy Herb | `Limnophila aromatica` | Stem plants |
| 9 | Stargrass | `Heteranthera zosterifolia` | Stem plants |
| 10 | Stream Bogmoss | `Mayaca fluviatilis` | Stem plants |
| 11 | Downoi (Little Star) | `Pogostemon helferi` | Rosette plants |
| 12 | Indian Star Plant | `Pogostemon erectus` | Stem plants |
| 13 | Tiger Lotus | `Nymphaea lotus` | Bulb and tuber plants |
| 14 | Lace-Leaved Aponogeton | `Aponogeton ulvaceus` | Bulb and tuber plants |
| 15 | Water Sprite | `Ceratopteris thalictroides` | Other freshwater plants |
| 16 | Glosso | `Glossostigma elatinoides` | Carpeting plants |
| 17 | Brazilian Micro Sword | `Lilaeopsis brasiliensis` | Carpeting plants |
| 18 | Dwarf Sagittaria | `Sagittaria subulata` | Carpeting plants |
| 19 | Brahmi | `Bacopa monnieri` | Other freshwater plants |
| 20 | Marsh Barbel | `Hygrophila auriculata` | Other freshwater plants |

#### Batch 2 legal and identification holds

- `Limnophila sessiliflora` is marked **high-risk regulatory hold**. South African historical regulatory and research sources identify it among prohibited/high-risk aquarium macrophytes. The current consolidated legal position must be checked before the public app treats it as available or provides cultivation, propagation, trade or import guidance.
- `Hygrophila auriculata` is documented by SANBI as occurring naturally in Limpopo, Mpumalanga and KwaZulu-Natal, in marshes and water margins. It is classified here as an emergent/marginal wetland plant, not as a permanently submerged aquarium stem.
- `Sagittaria subulata` must not be confused with `Sagittaria platyphylla`, which is listed as invasive in South Africa.
- The previous Batch 1 record `Helanthium tenellum` has been flagged for urgent taxonomic/legal review because the 2020 DFFE list names `Echinodorus tenellus` as Category 1b. Whether the names are treated as taxonomic synonyms in the relevant legal list must be confirmed before public guidance.

#### Batch 2 outstanding checks

1. Verify current South African legal status for every taxon against the latest consolidated Gazette, DFFE notices and any provincial rules. Historical lists are not sufficient where a newer list replaced them.
2. Confirm current accepted names and synonyms, especially trade forms and taxa with former aquarium names.
3. Expand research previews into full profiles with habitat, emersed/submerged form, parameters, mature size, propagation, nutrient and light needs, sensitivities and animal interactions.
4. Clear image rights and attribution before displaying photographs.
5. Connect plant entries to My Aquarium IDs and test the plant lookup and compatibility pathways.

## Next population work

Continue the freshwater plant inventory in the next batch of approximately 20 distinct taxa. Before adding them, check for overlap with this batch and with any records discovered elsewhere in the repository. Then proceed through freshwater invertebrates and fish, followed by brackish and marine organisms, while maintaining separate counts for previews, candidates, reviewed profiles and published profiles.
