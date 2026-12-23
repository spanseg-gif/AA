# Base44 source-only recovery — 18 records

Updated: 2026-12-23  
Canonical project: `spanseg-gif/AA`  
Source archive: `src/data/base44-source-export.json`  
Rule: retain the original Base44 IDs and provenance; map only identities supported by the preserved source. Trade strains, sex/pair listings and size grades are not separate species. No supplier prices or shop links are imported.

## Reconciliation register

| Base44 source ID | Preserved source label | GitHub disposition | Resolution |
|---|---|---|---|
| `6b229f637a3bf58651461bab` | Other fishes — mudskipper, bumblebee goby, glass knifefish and goby fragments | Match bumblebee goby to research candidate `brachygobius-sp`; glass knifefish to `eigenmannia-virescens`. Mudskipper excluded from AA aquarium scope. Remaining goby fragments stay unresolved. | Partial; no generic group published |
| `6b229f637a3bf58651461baf` | Black/Zebra Thorn Nerites, Sulawesi King, Antenna and Zebra Sun Snails | Match thorn/horn nerite wording to `clithon-diadema` only where the trade label fits the verified species. Other Sulawesi and sun-snail labels remain separate unresolved identities. | Partial |
| `6b229f637a3bf58651461bad` | Assorted and shortbody red rainbowfish | Retain as supplier forms; species identity not established by this OCR label. Do not create species from colour/body-form wording. | Held for source-image identification |
| `6b229f637a3bf58651461bac` | Halfbeaks and Cuvier's Bichir (including albino) | Halfbeak remains a group label; Cuvier's bichir is a recognisable species-level common name but supplier text does not securely establish the exact taxon/variant. Albino is a morph, not a species. | Partial; taxon review required |
| `6b229f637a3bf58651461ba4` | Licorice Gouramis — Parosphromenus group, including parvulus | Preserve genus-level grouping. The source includes damaged species epithets; do not infer species from OCR fragments or make one species record for the entire genus. | Held for source-image identification |
| `6b229f637a3bf58651461ba2` | Wild Betta — dimidiata, foerschi, macrostoma, rubra, rutilans and uberis | Five existing candidates matched: `betta-dimidiata`, `betta-foerschi`, `betta-rubra`, `betta-rutilans`, `betta-uberis`. Added missing `betta-macrostoma` in research Batch 55 from the explicit supplier label. Keep as six taxa, not one group record. | Six identities now allocated as research candidates; profile completion remains separate |
| `6b229f637a3bf58651461bb5` | Koi — Butterfly, Sanke and Showa size grades | Allocate to the existing common carp/koi taxon record; Butterfly, Sanke and Showa are varieties/pattern forms, and size bands are listing attributes. | Merge to existing taxon; no duplicate species |
| `6b229f637a3bf58651461bb0` | Cherry, Black Coco, Blue Pearl, Blue Rili, Chocolate, Yellow Fire, Orange Sunkist, Red and Sakura shrimp forms | Cherry/Sakura/Yellow Fire/Orange Sunkist/Red forms are trade colour lines, not separate species by name alone. Black Coco, Blue Pearl and Blue Rili require identity evidence; retain unresolved trade labels and do not force them into one Neocaridina species. | Partial; variant identities held |
| `6b229eaae1f555314a562a0c` | Tropheus supplier variety group | Preserve the named forms as Tropheus locality/colour trade labels where supported. The trailing “Venustus” fragment is not assigned to Tropheus; keep it separate for review. | Partial; no new species inferred |
| `6b229eaae1f555314a5629f9` | Angelfish supplier variety group | Allocate ordinary colour/fin-pattern strains to the existing `Pterophyllum` scalare group; retain Peru Altum/Altum fragments separately against the existing Altum angelfish research candidate `pterophyllum-altum`. Do not merge Altum into scalare. | Partial; damaged strain names retained |
| `6b229e6db036b8ede7aa59ce` | Discus supplier variety group | Allocate colour strains to the existing discus taxon, `Symphysodon`; Pigeon, Turquoise, Diamond, Sunset, Crystal, Ogon and Alenquer are not separate species on this evidence. | Merge to existing taxon; exact strain labels remain provisional |
| `6b229ef6a0323e013649c593` | Brushmouth Pleco | Generic trade name only. Preserve as unresolved Pleco group; do not guess a species or attach an L-number without matching source evidence. | Held |
| `6b229ef6a0323e013649c58a` | Borneo Hillstream Loach / Borneo Sucker | Generic names can refer to multiple hillstream taxa. Keep within the hillstream-loach group pending exact identification. | Held |
| `6b229ef6a0323e013649c57f` | Corydoras unresolved supplier group | Match identifiable names in the source transcription to existing Corydoras/Hoplisoma candidates (including Sterbai, leopard/julii, bandit/metae and pygmy where the label is explicit). Preserve the remaining damaged labels; do not infer “Red Laser” or “Emerald Brochis” taxonomy from fragments. | Partial |
| `6b229ef6a0323e013649c574` | Pencilfish unresolved | Match Beckford's pencilfish only where that exact supplier name is present; generic pencilfish and damaged labels remain genus-level/unresolved. | Partial |
| `6b229ef6a0323e013649c56f` | Hatchetfish unresolved | Match common hatchetfish only where the exact source wording supports `Gasteropelecus sternicla`; generic hatchetfish remains unresolved. | Partial |
| `6b22afe4e64ed8e9a6fdda0c` | Sea Hare | Retain as a marine mollusc family-level record (`Aplysiidae`); do not classify as freshwater snail. Species-specific suitability and care remain unverified. | Correct category/domain; hold from stocking advice |
| `6b229cb5cfdb53cbafb26204` | Soldier Croaker | Preserve supplier label verbatim as unresolved. Water type and species identity are not established; do not add to a freshwater or marine stocking catalogue. | Held for original source image |

## Recovery result

- All 18 original source IDs are explicitly represented in this register.
- Existing GitHub research candidates are matched rather than duplicated.
- The aquarium-only scope is applied: the mudskipper fragment is not restored as an aquarium organism.
- The remaining OCR-damaged and ambiguous labels are preserved for follow-up instead of being silently discarded or assigned invented species.
- This register is a reconciliation aid, not a claim that all associated care profiles, images, licences or South African regulatory checks are complete.


## Repair batch 55 — recovered identities (23 December 2026)

Two genuine missing aquarium fish identities have now been added to `src/data/catalogue-research.ts` and flow into the canonical catalogue read model:

- `betta-macrostoma` — Brunei beauty betta, explicitly named in Base44 source entry `6b229f637a3bf58651461ba2`. Seriously Fish supports the species identity and specialist husbandry; it remains a research candidate, with conservation, export and South African import checks outstanding.
- `polypterus-senegalus` — Senegal bichir / Cuvier’s bichir, explicitly named in Base44 source entry `6b229f637a3bf58651461bac`. The supplier’s albino listing is recorded as a morph, not a second species. It remains a research candidate, with South African legal/provenance checks outstanding.

The other mixed supplier groups remain partial or held where the OCR does not establish distinct species. No colour form, sex/pair listing or size grade was converted into a separate species. This batch does not mark all 18 source rows fully resolved.
