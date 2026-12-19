# Aquarium Adventures — Recovered supplier candidates Batch 1

**Date:** 19 December 2026  
**Source:** `research/catalogue/supplier-candidate-quick-lookup.md`, in its recovered fish → shrimp sequence.  
**Scope:** Twenty consecutive candidate labels/groups. The historical original row-level supplier export is incomplete; this batch only processes names actually recovered in the file.

## Decisions

| # | Recovered supplier label | Decision | App handling / reason |
|---:|---|---|---|
| 1 | L380 — King Tiger Pleco, *Hypancistrus* sp. | **Flagged — not added** | L-number/trade name plus genus-only identity; no species-level resolution. Needs original annotation/photo. |
| 2 | L519 — Rio Itene, *Ancistrus* sp. | **Flagged — not added** | Locality/trade label plus genus-only identity; no species-level resolution. Needs original annotation/photo. |
| 3 | GUPPY01–GUPPY59/60 — *Poecilia reticulata* | Existing FishProfile reused and enriched; CatalogueEntry linked | Existing draft Guppy FishProfile updated with accepted scientific name, synonyms and sources. One linked CatalogueEntry created. Individual strain names were not recoverable, so none were invented. |
| 4 | Rock Shrimp — *Atyopsis moluccensis* | Existing record reused and updated | Linked to existing Bamboo Shrimp record; “Rock Shrimp” is an ambiguous trade label and photo verification is still needed. |
| 5 | Black Rili — *Neocaridina davidi* | Existing record updated | Added as a colour/pattern variant, not a species. |
| 6 | Aura Blue — *N. davidi* | Existing record updated | Commercial colour-line label; photo/provenance needed. |
| 7 | Sushi — *N. davidi* | Existing record updated | Commercial strain label; not a taxon. |
| 8 | Red Cherry — *N. davidi* | Existing record reused | Existing trade name retained; no duplicate. |
| 9 | Orange — *N. davidi* | Existing record updated | Colour-selected form, not a species. |
| 10 | Dark Blue — *N. davidi* | Existing record updated | Commercial colour-line label; photo/provenance needed. |
| 11 | Dream Blue — *N. davidi* | Existing record updated | Commercial colour-line label; photo/provenance needed. |
| 12 | Chocolate — *N. davidi* | Existing record updated | Brown colour-selected form, not a species. |
| 13 | Yellow Golden Back — *N. davidi* | Existing record updated | Colour/pattern description, not a species. |
| 14 | Blue Sushi — *N. davidi* | Existing record updated | Commercial blue-line label; relationship to “Sushi” not verified. |
| 15 | Pumpkin — *N. davidi* | Existing record updated | Orange colour-line trade label, not a species. |
| 16 | Red Rili — *N. davidi* | Existing record updated | Red-and-clear rili pattern form, not a species. |
| 17 | Yellow — *N. davidi* | Existing record updated | Yellow colour-selected form, not a species. |
| 18 | Amano shrimp — *Caridina multidentata* | Existing record reused | Existing canonical record already has species sources and profile link. |
| 19 | Vampire shrimp — *Atya gabonensis* | Existing record reused | Existing canonical record already has initial research sources; range and taxonomy still require review. |
| 20 | Bamboo shrimp — *Atyopsis moluccensis* | Existing record reused | Same canonical species as Rock Shrimp row 4; no duplicate created. |

## Batch result

- 20 recovered supplier labels/groups reviewed.
- 1 new CatalogueEntry created: *Poecilia reticulata*, linked to the pre-existing draft Guppy FishProfile.
- Existing Guppy FishProfile updated with accepted scientific name, synonymy, source references and South African ecological-risk notes; it remains draft/in progress.
- Existing *Neocaridina davidi* CatalogueEntry updated with 13 supplier colour/pattern labels as variants; no morph-specific species records created.
- Existing *Atyopsis moluccensis* record reused for both Rock Shrimp and Bamboo Shrimp; common/trade names updated and the ambiguity of “Rock Shrimp” noted.
- Existing *Caridina multidentata* and *Atya gabonensis* records reused.
- 2 unresolved genus-only/L-number entries held out of app creation: L380 *Hypancistrus* sp. and L519 *Ancistrus* sp.
- No FishProfile was published. All additions remain internal research data.

## Important South African welfare and biosecurity notes

- FishBase reports feral guppy populations in South African Natal river reaches and other sites. Guppies must never be released; check applicable South African provincial/national rules before sale, transfer or possession.
- *Neocaridina davidi* colour names are not standardised cultivar designations. Mixing lines can alter offspring colour/pattern; do not promise true-breeding without documented lineage.
- *Atyopsis moluccensis* and *Atya gabonensis* are filter-feeding shrimps. Strong current alone is not enough: suspended fine food must reach the fan-feeding position. Larval development is not a simple freshwater-only reproduction cycle.
- “Rock Shrimp” can be used ambiguously in trade; verify species from photographs and do not assume it uniquely identifies *Atyopsis moluccensis*.

## Evidence references

- *Poecilia reticulata*: [NCBI Taxonomy](https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=8081); [U.S. Fish & Wildlife Service 2026 ecological risk screening](https://www.fws.gov/sites/default/files/documents/2026-08/ecological-risk-screening-summary-guppy-jun-2026.pdf); [FishBase](https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=484&genusname=Poecilia&speciesname=reticulata); [Seriously Fish](https://www.seriouslyfish.com/species/poecilia-reticulata); [South African Water Research Commission](https://www.wrc.org.za/wp-content/uploads/mdocs/1313-1-041.pdf#page=88).
- *Neocaridina davidi*: [UF/IFAS](https://ask.ifas.ufl.edu/publication/in1301); [USGS](https://nas.er.usgs.gov/queries/factsheet.aspx?SpeciesID=2257).
- *Atyopsis moluccensis*: [Natural History Museum Decapoda reference](https://decapoda.nhm.org/pdfs/14509/14509-002.pdf); [U.S. Fish & Wildlife Service ecological risk screening](https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Bamboo-shrimp.pdf); [Aquarium Glaser](https://www.aquariumglaser.de/en/31-crayfishes-shrimps-crabs-snails-mussels/atyopsis-moluccensis-2/); [Practical Fishkeeping](https://www.practicalfishkeeping.co.uk/features/articles/frequently-asked-questions-on-freshwater-shrimps).
- *Caridina multidentata*: [Fluval species spotlight](https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Amano-Shrimp_EN.pdf); [Practical Fishkeeping](https://www.practicalfishkeeping.co.uk/features/articles/amano-shrimp-spineless-heroes).
- *Atya gabonensis*: [Aquatic Arts](https://aquaticarts.com/products/vampire-shrimp); [Aquatic Community](https://www.aquaticcommunity.com/shrimp/vampire.php).

## Remaining work

The recovered supplier file explicitly says the original 114-name list is incomplete. Do not claim this batch reconciles all 114. Recover the original supplier rows or export the existing FishProfile names, then process those exact names in 20-entry batches. Continue taxonomy, care, compatibility, health, breeding, conservation, South African legal/sourcing and image-licensing checks for all records.
