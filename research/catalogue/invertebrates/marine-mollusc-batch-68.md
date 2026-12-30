# Marine mollusc intake batch 68 — 30 December 2026

**Status:** One walking sea hare research candidate added after the pre-add exclusion screen. It remains a research candidate only, not a complete care profile, stocking recommendation or legal clearance.

## Candidate

- Walking sea hare — *Aplysia juliana* Quoy & Gaimard, 1832
- Other common name: sucker-foot sea hare.
- Category: Snails and molluscs; subcategory: Other marine gastropods; water type: Marine.
- Search synonyms retained under one record: *Aplysia (Metaplysia) badistes*, *Aplysia brunnea*, *Aplysia hamiltoni*, *Aplysia juliana* var. *quoyana*, *Aplysia petiti*, *Aplysia rangiana*, *Aplysia sandvichensis*, *Aplysia sibogae*, *Aplysia woodi*, *Syphonota bipes* and *Tethys capensis*.

GBIF/Catalogue of Life, NCBI and MolluscaBase-linked sources accept *Aplysia juliana* as an extant marine gastropod. The synonym *Tethys capensis* is especially relevant to the South African literature. This is a single accepted species record; synonyms are search aliases, not separate catalogue entries.

## Pre-add prohibited-list screen

The accepted name and recorded synonyms were checked before insertion against:

- **AA legal exclusion register:** no exact accepted-name or synonym match found.
- **NEMBA Alien and Invasive Species Lists 2020, List 10:** the official National List of Invasive Marine Invertebrate Species contains 17 named taxa; *Aplysia juliana* and its recorded synonyms are not among them.
- **MLRA Regulations, Annexure 9:** the aquarium prohibited-species list names hard corals (Order Scleractinia), sea fans (Order Gorgonacea), sea pens (Order Pennatulacea), sand dollars (*Echinodiscus* spp.), giant clams (*Tridacna* spp.), abalone, rock lobsters (Family Palinuridae), seahorses/pipefish (Family Syngnathidae), coelacanth and specified fish/mammal groups. Aplysiidae/Gastropoda is not a listed group.
- **MLRA Regulation 55(1):** this is a separate continuing permit hold. The regulation covers keeping and possessing any invertebrate fish without a permit.
- **Marine TOPS Notice 476/2017:** the official Gazette PDF was searched for “Aplysia”; no matching text was found. The accepted name and synonyms were also compared with the listed marine species names; no match was identified.
- **CITES Appendices valid from 5 March 2026:** no Aplysia juliana listing was identified in the recorded appendix comparison. SeaLifeBase reports its CITES status as “Not Evaluated”; therefore do not describe it as CITES-cleared or infer that non-evaluation is an exemption.

**Screen outcome:** no exact NEMBA List 10, MLRA Annexure 9 or Marine TOPS listing was identified. This is not a blanket legal clearance.

## South African legal hold

Marine molluscs are invertebrate fish for MLRA purposes. Regulation 55(1) says a permit is required for fishing for, collecting, disturbing, keeping, controlling, selling or possessing any invertebrate fish.

- Home keeping/possession: **NOT CHECKED YET** pending written DFFE clarification for imported, retail-sourced and captive-bred specimens.
- Collection from the sea: **PERMIT NEEDED**.
- Import, domestic sale/purchase, provincial movement and municipal requirements: separate checks; not cleared by this screen.
- Never release aquarium livestock or aquarium water into natural waters.

## Aquarium evidence and limitations

- NIWA identifies *A. juliana* feeding on *Ulva*, the green sheet algae. Museum Victoria describes it as herbivorous and records it from tidal pools and seagrass beds.
- It is a soft-bodied sea hare with a reduced internal shell. Do not treat it as a conventional shelled snail.
- NIWA's species-specific account says it can release a white liquid when disturbed. Do not automatically copy purple-ink claims from other sea hare species.
- Published body-size records vary; Museum Victoria reports up to 20 cm, while other regional records report larger animals. No single maximum is published in this intake.
- No reliable species-specific aquarium feeding frequency, lifespan in captivity, compatibility matrix or minimum tank size has been established here. Do not invent these values.
- It is not a general algae-cleanup guarantee: suitable algae must be available continuously, and it should not be purchased simply to clear nuisance algae.

## References

- GBIF/Catalogue of Life, accepted name and synonyms: https://www.gbif.org/taxon/FQ44
- NCBI Taxonomy: https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=6506
- MolluscaBase-linked taxon record: https://www.eu-nomen.eu/portal/taxon.php?GUID=urn%3Alsid%3Amarinespecies.org%3Ataxname%3A138756
- NIWA, sea hares and *Aplysia juliana*: https://niwa.co.nz/coasts/critter-week/critter-week-all-about-sea-hares
- Museum Victoria, species record: https://collections.museumsvictoria.com.au/species/14306
- DFFE, NEMBA 2020 List 10: https://www.dffe.gov.za/sites/default/files/gazetted_notices/nemba_invasivespecieslist_g43726gon1003.pdf
- DFFE, Marine TOPS Notice 476/2017: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- DFFE, MLRA Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- CITES Appendices valid from 5 March 2026: https://cites.org/eng/app/appendices.php

## Implementation and validation

- One unique record added to `src/data/catalogue-research.ts`, batch 68.
- The accepted name and synonyms are searchable under one record.
- A missing comma separator immediately before the prior *Dolabella auricularia* record was repaired in the same catalogue source, preventing a TypeScript syntax failure.
- The NIWA source URL was corrected after the first write.
- Status remains `Research candidate — not verified for stocking advice`.
- No unverified minimum tank size, feeding frequency, compatibility or lifespan was added.
- Image rights and live rendering remain outstanding. GitHub Actions validation/deployment must be checked separately.
