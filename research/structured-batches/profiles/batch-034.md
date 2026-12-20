# Transformation batch 034 — 20 additional fish records

**Status:** Added to the existing in-app catalogue and connected to in-app profile research notes. This is a research integration batch, not a publication approval.

These records were already present in `src/data/catalogue-research.ts`, but a current code audit found that they did not yet have entries in `RESEARCHED_ORGANISM_NOTES`. The app directory renders catalogue candidates from its own data; these records are not represented merely by external links.

| # | Canonical ID | Common name | Scientific name |
|---:|---|---|---|
| 1 | `amatolacypris-trevelyani` | Border barb | *Amatolacypris trevelyani* |
| 2 | `enteromius-fasciolatus` | African banded barb | *Enteromius fasciolatus* |
| 3 | `enteromius-unitaeniatus` | Slender barb | *Enteromius unitaeniatus* |
| 4 | `lacustricola-myaposae` | Natal topminnow | *Lacustricola myaposae* |
| 5 | `nothobranchius-rachovii` | Bluefin notho | *Nothobranchius rachovii* |
| 6 | `pseudocrenilabrus-philander` | Southern mouthbrooder | *Pseudocrenilabrus philander* |
| 7 | `sandelia-capensis` | Cape kurper | *Sandelia capensis* |
| 8 | `sandelia-bainsii` | Eastern Cape / rocky kurper | *Sandelia bainsii* |
| 9 | `galaxias-zebratus` | Cape galaxias | *Galaxias zebratus* |
| 10 | `tilapia-sparrmanii` | Banded tilapia | *Tilapia sparrmanii* |
| 11 | `phenacogrammus-interruptus` | Congo tetra | *Phenacogrammus interruptus* |
| 12 | `pterophyllum-altum` | Altum angelfish | *Pterophyllum altum* |
| 13 | `pterophyllum-leopoldi` | Leopold's angelfish | *Pterophyllum leopoldi* |
| 14 | `pterophyllum-scalare` | Freshwater angelfish | *Pterophyllum scalare* |
| 15 | `hypancistrus-zebra` | Zebra pleco (L046) | *Hypancistrus zebra* |
| 16 | `pantodon-buchholzi` | African butterflyfish | *Pantodon buchholzi* |
| 17 | `poecilia-sphenops` | Common molly | *Poecilia sphenops* |
| 18 | `carassius-auratus` | Goldfish | *Carassius auratus* |
| 19 | `xiphophorus-hellerii` | Swordtail | *Xiphophorus hellerii* |
| 20 | `micropanchax-johnstoni` | Johnston's topminnow | *Micropanchax johnstoni* |

## In-app profile research added

Every ID above now has an entry in `src/data/researched-organism-notes.ts`. Each entry contains concise species-specific facts and evidence records with source title, publisher, URL, scope of support and limitations. The app can render these notes inside the corresponding organism profile.

The research notes cover, where supported:
- Taxonomy and identification, including the separate *Pterophyllum* species and trade aliases.
- Natural distribution and habitat.
- Reported size and selected water data.
- Feeding, behaviour and reproductive biology.
- Conservation status, invasive-species cautions and trade/legal flags.

## Critical unresolved issues

- **Border barb:** SANBI identifies a genetically distinct Keiskamma lineage; do not combine it with Buffalo River *A. trevelyani* without provenance.
- **Cape kurper and rocky kurper:** preserve as separate taxa. SANBI says *Sandelia capensis* taxonomic revision is ongoing; current local conservation/legal checks remain outstanding.
- **Cape galaxias:** *Galaxias zebratus* has historically been used as a broad species concept; locality and modern taxonomic assignment are essential.
- **Zebra pleco:** Critically Endangered and CITES Appendix II in FishBase. No wild-caught sourcing recommendation; South African import/permit checks remain mandatory.
- **Pterophyllum:** keep *P. altum*, *P. leopoldi* and *P. scalare* as separate records; trade misidentification and hybridisation remain possible.
- **Molly and swordtail:** domestic strains and hybrids can make trade names unreliable. Brackish tolerance must not be presented as a universal salinity requirement.
- **Bluefin notho:** annual egg diapause requires strain-specific care; no universal incubation timeline is claimed.
- **Other species:** where aquarium group size, precise temperature, spawning timelines or South African legal status were not established by the cited sources, those gaps remain explicit.

## Scope and publication gate

This batch completes the missing research-note mapping for these 20 existing records. It does not by itself complete every structured field, image-rights review, legal review or compatibility evidence requirement. Incomplete profiles remain research-only and must not produce definitive stocking advice.
