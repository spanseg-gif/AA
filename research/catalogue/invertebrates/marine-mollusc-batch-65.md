# Marine mollusc intake batch 65 — 30 December 2026

**Status:** Three additional marine gastropod research candidates inserted after the pre-add legal screen. All remain research-only and are not cleared for ordinary home keeping or stocking advice.

## New candidates

1. East African cerith snail — *Cerithium caeruleum*
2. Common Nassarius snail — *Nassarius vibex*
3. Florida fighting conch — *Strombus alatus*

All three accepted scientific names and aliases were searched against the current candidate source before insertion. No existing record or alias collision was found.

## Pre-add prohibited-list screening

The three scientific names, synonyms located in the reviewed species references, and common-name aliases were compared before insertion against:

- AA's current legal exclusion register.
- NEMBA 2020 List 10, National List of Invasive Marine Invertebrate Species.
- Marine Living Resources Regulations, Annexure 9.
- Marine TOPS Notice 476/2017.
- CITES Appendices I, II and III valid from 5 March 2026, including mollusc higher-taxon entries.

**Screen outcome:** no exact listed-taxon or applicable higher-taxon match was identified for these three candidates in this screening pass. NEMBA List 10 contains named marine invasive species such as *Ciona intestinalis*, *Crassostrea gigas*, *Ostrea edulis*, *Mytilus galloprovincialis* and *Semimytilus algosus*; none is a synonym of these candidates. Annexure 9's listed invertebrate groups include hard corals, sea fans, sea pens, sand dollars, giant clams, abalone and rock lobsters; none applies to these gastropods.

CITES lists the Queen Conch *Strombus gigas* specifically, not all members of the genus *Strombus*. *Strombus alatus* is a distinct species and was not treated as Queen Conch. This is a species-level comparison, not a blanket clearance for future additions or international trade.

## South African legal hold

Marine molluscs are included within the Marine Living Resources Act's definition of “fish”. Regulation 55(1) creates a permit concern for fishing for, collecting, disturbing, keeping, controlling, selling or possessing invertebrate fish.

- Home keeping/possession: **NOT CHECKED YET** pending written DFFE clarification for imported, retail-sourced and captive-bred specimens.
- Collection from the sea: **PERMIT NEEDED**.
- Import: check the separate DFFE marine ornamental import permit process.
- Purchase, domestic sale, provincial movement and municipal requirements: separate checks; not cleared by this schedule comparison.
- Never release aquarium livestock or aquarium water into natural waters.

## Species-specific aquarium notes

### *Cerithium caeruleum*
A small marine cerith snail reported to forage on substrate and rock for algal growth, biofilm and available organic material. Keep only in a mature marine aquarium with a sustainable food supply. Species-specific adult size and detailed feeding frequency still need further confirmation.

### *Nassarius vibex*
A sand-dwelling scavenger that emerges when it detects food and consumes meaty leftovers. It is not an algae-eating snail. Do not add it to a tank without sufficient appropriate food; do not describe it as a general detritus or algae solution.

### *Strombus alatus*
A substantially larger sand-bed gastropod, reported to reach about 7–10 cm shell length. It feeds on algae and material accumulated in the sand and needs open substrate for foraging. Males may be territorial. Do not apply Queen Conch (*Strombus gigas*) legal status or care assumptions to this distinct species. Its adult size means it is not a generic nano-tank cleanup snail.

No fixed stocking ratio or minimum tank size is published in this intake. A completed profile requires further cross-source verification, including adult size, diet, temperature, salinity, compatibility, and feeding frequency.

## Sources

- DFFE, NEMBA Alien and Invasive Species Lists 2020, List 10: https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf
- DFFE, Marine Living Resources Regulations, Annexure 9 and Regulation 55: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_g1111.pdf
- DFFE, Marine TOPS Notice 476/2017: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- CITES Appendices valid from 5 March 2026: https://cites.org/eng/app/appendices.php
- CITES, Queen Conch (*Strombus gigas*): https://cites.org/eng/prog/queen_conch/introduction
- Aquatic Community, marine snails and *Nassarius vibex*: https://www.aquaticcommunity.com/SwSnails/
- AlgaeBarn, Nassarius snails: https://www.algaebarn.com/blog/clean-up-crew/an-overview-of-the-sand-sifting-nassarius-snails/
- Korallenland, *Cerithium caeruleum*: https://www.korallenland.de/wirbellosen-lexikon/cerithium-caeruleum/
- Sustainable Aquatics, Fighting Conch: https://sustainableaquatics.com/si-invertebrates/fighting-conch/
- Aquatic Community, Fighting Conch: https://www.aquaticcommunity.com/SwSnails/FightingConch.php

## Implementation and validation

- Three unique records added to `src/data/catalogue-research.ts`, batch 65.
- All three are Marine-tagged and remain `Research candidate — not verified for stocking advice`.
- The hard-coded CITES candidate-count note was also corrected. It previously described an obsolete 58-record snapshot; the app now uses a dated batch-report reference without a stale count.
- Full care profiles, compatibility verdicts, images and rights checks remain outstanding.
- GitHub Actions and live rendering must be validated separately; this report does not claim deployment.
