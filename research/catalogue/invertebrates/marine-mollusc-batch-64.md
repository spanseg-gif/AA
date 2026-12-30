# Marine mollusc intake batch 64 — 30 December 2026

**Status:** Six new marine snail research candidates added to the authorised GitHub source. All remain research-only; none is approved for stocking advice or ordinary home keeping.

## New candidates

1. Mexican turbo snail — *Turbo fluctuosus*
2. Astraea star snail — *Astraea tecta*
3. Turban snail — *Tectus fenestratus*
4. Banded trochus snail — *Trochus histrio*
5. Chestnut turbo snail — *Turbo castanea*
6. Lettered cerith snail — *Cerithium litteratum*

Each scientific name was checked against the current catalogue-research source before insertion. None was already present under the same scientific name. No giant clams, abalone, queen conch, predatory cone snails, oysters, or invasive marine molluscs were added.

## Mandatory pre-add legal screening

The accepted scientific names and recorded common-name aliases were screened before the catalogue write against:

- AA repository legal-exclusion register: `docs/SA_AQUARIUM_LEGAL_EXCLUSIONS.md`.
- Marine Living Resources Regulations, Annexure 9. The prohibited invertebrate groups include hard corals, sea fans, sea pens, sand dollars, giant clams and abalone; none of the six candidates is in those groups. Rock-lobster restrictions are not relevant to gastropod snails.
- NEMBA 2020 List 10, National List of Invasive Marine Invertebrate Species. The list includes named taxa such as *Ciona intestinalis*, *Crassostrea gigas*, *Ostrea edulis* and *Semimytilus algosus*; none is a synonym of the six candidate snails.
- Marine TOPS Notice 476/2017, marine threatened/protected species schedules. No exact species or applicable higher-taxon match was identified for these six accepted names in this screening pass.
- CITES Appendices I, II and III valid from 5 March 2026. The relevant mollusc higher-taxon and species listings include giant clams (Tridacnidae) and queen conch (*Strombus gigas*); none of the six candidates matches those listings.

**Screen decision:** no exact prohibited/listed taxon match was identified for these six candidates in the schedules above. This is a narrow schedule comparison, not blanket legal clearance. Do not infer permission to collect, import, possess, buy, sell, move or release a specimen.

## South African legal status — continuing hold

The Marine Living Resources Act definition of “fish” includes marine molluscs. Regulation 55(1) applies to fishing for, collecting, disturbing, keeping, controlling, selling or possessing an “invertebrate fish”. For each marine snail in this batch:

- Home keeping/possession: **NOT CHECKED YET** pending written DFFE clarification on imported, retailer-sourced and captive-bred aquarium specimens and the applicable private-keeping permit route.
- Collection from the sea: **PERMIT NEEDED**.
- Import: check the DFFE marine ornamental import permit separately.
- Domestic purchase/sale, provincial transport and municipal requirements: separate checks; not cleared by this intake screen.
- Release: never release aquarium livestock or aquarium water into natural waters.

Provincial legal differences remain important. The existing AA caution logic applies the province-specific permit/uncertainty wording to the mollusc candidates; this batch does not override those notices.

## Aquarium suitability notes

- *Turbo fluctuosus* is a large, active grazer. It needs enough natural algae and may knock unsecured rockwork or decorations.
- *Astraea tecta* grazes algae but may be unable to right itself after falling; monitor it and turn it over carefully if necessary.
- *Tectus fenestratus* and *Trochus histrio* are algae grazers. Trade labels can be imprecise, so confirm identity rather than accepting a generic “turbo” or “trochus” label.
- *Turbo castanea* grazes film algae and detritus; do not assume all Turbo species reach the same size.
- *Cerithium litteratum* is a cerith snail associated with grazing and substrate activity. Species-level adult size and feeding need further confirmation.
- Do not add a fixed number of snails per litre. Stocking must reflect the tank's actual algae supply, maturity and species size.

## Source references

- Practical Fishkeeping, “Keeping Turbo and friends”: https://www.practicalfishkeeping.co.uk/features/keeping-turbo-and-friends/
- Saltcorner, marine invertebrate selection: https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23
- LiveAquaria, *Astraea tecta*: https://www.liveaquaria.com/products/astraea-turbo-snail
- Reef2Reef, cleanup crew identification: https://www.reef2reef.com/ams/choosing-cleanup-crew-critters.107/
- Quality Marine, snail identification: https://www.qualitymarine.com/news/the-scoop-on-snails/
- DFFE NEMBA 2020 Lists: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- DFFE Marine TOPS Notice 476/2017: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- Marine Living Resources Regulations, Annexure 9 and Regulation 55: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- CITES Appendices: https://cites.org/eng/app/appendices.php

## Implementation and validation

- Added six unique records to `src/data/catalogue-research.ts`, batch 64.
- All six are tagged `Snails and molluscs` and `Marine`.
- All six retain status `Research candidate — not verified for stocking advice`.
- No complete care profiles, compatibility verdicts, minimum tank sizes or stocking quantities have been invented.
- Image sourcing and rights review remain outstanding.
- Live deployment and browser rendering must be checked separately after GitHub Actions completes.
