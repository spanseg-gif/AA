# Marine crustacean intake batch 63 — 30 December 2026

**Status:** 15 new marine crustacean research candidates added to the GitHub research-candidate source. All remain research-only and are not approved for stocking advice or ordinary home keeping.

## Pre-add legal exclusion screen

The following 15 candidate taxa were screened **before** the catalogue write:

- *Lysmata amboinensis* — Skunk cleaner shrimp
- *Lysmata debelius* — Blood-red fire shrimp
- *Stenopus hispidus* — Banded coral shrimp
- *Thor amboinensis* — Sexy shrimp
- *Periclimenes brevicarpalis* — Anemone shrimp
- *Gnathophyllum americanum* — Bumblebee shrimp
- *Urocaridella antonbruunii* — Hinge-beak shrimp
- *Alpheus armatus* — Anemone pistol shrimp
- *Alpheus soror* — Clown pistol shrimp
- *Alpheus rubromaculatus* — Red-spotted snapping shrimp
- *Alpheus ochrostriatus* — Fine-striped snapping shrimp
- *Alpheus immaculatus* — Anemone pistol shrimp
- *Neopetrolisthes ohshimai* — Porcelain anemone crab
- *Petrolisthes galathinus* — Spotted porcelain crab
- *Tetralia nigrolineata* — Black-lined coral crab

### Lists compared

1. AA repository exclusion register: `docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md`.
2. Marine Living Resources Regulations, Annexure 9. The family-level prohibited entry for rock lobsters is Family Palinuridae; none of these candidates is a Palinuridae lobster. The hard-coral prohibition is relevant to the host dependency of *Tetralia nigrolineata*: its coral host must not be added as an aquarium candidate.
3. NEMBA Alien and Invasive Species Lists, 2020, List 10 (National List of Invasive Marine Invertebrate Species). The 17 listed taxa were checked; none of these 15 candidate names matched. List 10 includes, among others, *Carcinus maenas*, *Fenneropenaeus indicus*, *Litopenaeus vannamei* and *Penaeus monodon*, none of which is included in this batch.
4. NEMBA 2020 List 10 expressly replaced and repealed the 2016 invasive-species lists. The older 2016 prohibited-marine-invertebrate list was not treated as the current operative list.
5. CITES Appendices valid from 5 March 2026 and the South African Threatened or Protected Marine Species framework were checked for exact species/higher-taxon matches. No exact match was identified for these candidate names in this screening pass.

**Screen result:** No exact match to a prohibited or listed invasive taxon was identified for these 15 candidates in the schedules above. This is a screening result only, not blanket legal clearance. It does not authorise collecting, importing, possessing, selling, buying, transporting or breeding any specimen.

## Legal hold — marine invertebrate possession

The Marine Living Resources Regulations, regulation 55(1), says no person may, without a permit, fish for, collect, disturb, keep, control, sell or possess any “invertebrate fish”. The statutory definition of fish includes marine crustaceans. Therefore, for every marine crustacean in this batch:

- Home keeping/possession: **PERMIT NEEDED / DFFE clarification required** under the broad wording of regulation 55(1). The exact permit route for imported, retail-sourced and captive-bred aquarium specimens must be confirmed with DFFE.
- Collection from the sea: **PERMIT NEEDED**.
- Keeping, controlling, selling or possession: **PERMIT NEEDED** unless DFFE confirms a specific exemption or authorisation.
- Import and export: check DFFE marine ornamental import/export authorisations separately; listed TOPS/CITES taxa require their additional permits.
- Transport between provinces and municipal requirements: not cleared by this batch screen; check separately.
- Release into natural waters: never advise or facilitate release.

The DFFE states that it issues import permits for marine ornamentals intended for aquarium hobbyists or commercial aquaria, and that CITES/TOPS permits may also be needed where listed taxa are involved.

## Aquarium suitability notes

- Cleaner shrimp are not a substitute for quarantine or disease treatment.
- Boxer shrimp and pistol shrimp can be territorial; compatibility and host associations are species-specific.
- *Thor amboinensis*, *Periclimenes brevicarpalis* and *Neopetrolisthes ohshimai* have host/commensal associations; do not assign generic free-living scavenger care.
- Several Alpheus species have insufficient species-specific captive husbandry evidence in the current sources. They remain research-only.
- *Tetralia nigrolineata* is coral-associated. Do not recommend acquiring or adding its hard-coral host; hard corals (Order Scleractinia) are prohibited under MLRA Annexure 9.

## Source references

- DFFE NEMBA 2020 Alien and Invasive Species Lists: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- Marine Living Resources Regulations, regulation 55: https://fbyc.co.za/wp-content/uploads/2024/11/MLRA-Regulations-2024.pdf
- Marine Living Resources Regulations, Annexure 9: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- DFFE marine ornamental import and TOPS/CITES guidance: https://www.dffe.gov.za/index.php/node?page=67
- CITES Appendices valid from 5 March 2026: https://cites.org/eng/app/appendices.php
- Ornamental shrimp review: https://onlinelibrary.wiley.com/doi/10.1002/9781119169147.ch22a
- Aquarium crab review: https://reefs.com/magazine/aquarium-invertebrates-crabs-in-the-marine-aquarium/
- Aquarium shrimp reference: https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23

## Implementation

- Added as batch 63 to `src/data/catalogue-research.ts`.
- 15 new unique candidate IDs; none duplicates a previously present crustacean scientific name in that source file.
- All entries carry Marine water type and the status `Research candidate — not verified for stocking advice`.
- No photos are marked cleared.
- No full husbandry profiles, compatibility verdicts or stocking recommendations are generated by this intake batch.
