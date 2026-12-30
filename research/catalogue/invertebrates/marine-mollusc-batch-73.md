# Marine mollusc intake — Batch 73
Date: 30 December 2026

## Added research candidate

- **Common name:** Polished Nerite
- **Accepted scientific name:** *Nerita polita* Linnaeus, 1758
- **Synonyms/search aliases:** *Nerita (Linnerita) polita*, *N. arriaca*, *N. bidens*, *N. bifasciata*, *N. flava*, *N. flavescens*, *N. lineolata*, *N. opaca*, *N. picta*.
- **Category:** Snails and molluscs → Reef-associated snails
- **Water type:** Marine
- **Record ID:** `za-marine-nerita-polita`
- **Batch:** 73
- **Status:** Research candidate — not verified for stocking advice.

## Identity and duplicate check — completed before insertion

WoRMS and GBIF recognise *Nerita polita* Linnaeus, 1758 as an accepted species. GBIF's Catalogue of Life-derived synonym list includes the combinations and names retained above. The accepted name, aliases and common name were checked against the current catalogue-research source and canonical aquarium catalogue before insertion. No *Nerita polita* record or alias collision was found. Existing *Nerita albicilla* and *Nerita textilis* remain separate accepted species and were not merged.

## Distribution, habitat and size

SeaLifeBase records an Indo-Pacific distribution extending from East Africa to South Africa, Australia and the Pacific, and a benthic depth range reported to 20 m. Historical South African marine-shell literature records the species from the Natal coast and Port Elizabeth. Aquarium and field references describe an upper-shore/intertidal nerite associated with rocky shores and algae-bearing surfaces.

SeaLifeBase reports maximum shell length around 4 cm and common length around 3 cm. Specimen sizes vary; 4 cm is treated as a reported upper size, not a guaranteed adult size.

## Aquarium evidence and limits

- Aquarium Glaser reports that the species can be maintained in aquaria and grazes algae, often at night. It describes intertidal exposure to changing salinity; this does **not** make the species a freshwater aquarium snail.
- Reeflex describes it as easy to maintain and lists 50 L as a suggested minimum. A South African retailer also lists 50 L, while other trade guidance varies. No fixed minimum tank volume is assigned because the evidence is not a controlled species-specific standard.
- Provide mature rockwork with natural algae/biofilm. Supplement with suitable marine algae-based food if natural grazing becomes insufficient; algae grazers can starve in clean tanks.
- Use a secure cover. Nerites from intertidal habitats may crawl above the waterline and escape.
- Keep marine water chemistry stable. Aquarium sources advise avoiding prolonged pH below about 8 and avoiding copper exposure.
- Nerites have separate sexes and a planktonic larval stage. Aquarium Glaser reports no known routine successful captive breeding for this species; do not promise captive propagation.
- Reef-safety labels are trade-source claims and are not guaranteed for every coral or invertebrate setup.

## Mandatory South African prohibited-list screen — completed before insertion

The accepted name and recorded synonyms were compared before catalogue insertion against:

1. **AA repository legal-exclusion register:** no exact accepted-name or synonym match found.
2. **NEMBA 2020 List 10 — National List of Invasive Marine Invertebrate Species:** no *Nerita polita* or recorded synonym match found. The list names 17 specific marine-invertebrate taxa; it does not list Neritidae or Gastropoda as a group.
3. **Marine Living Resources Regulations, Annexure 9:** no match. Annexure 9 lists specified groups including hard corals, sea fans, sea pens, sand dollars, giant clams, abalone, rock lobsters and seahorses/pipefish; it does not list Neritidae or Gastropoda.
4. **Marine TOPS Notice 476/2017:** no exact accepted-name/synonym match and no Neritidae/Gastropoda higher-taxon listing was identified. A search of the DFFE-hosted notice returned no “Nerita” or “Neritidae” entry.
5. **CITES:** SeaLifeBase reports the species as **Not Evaluated**. Do not describe it as CITES-cleared; check the current CITES database, source country and export/import documentation before international movement.

**Screen outcome:** no exact prohibited/listed match or applicable higher-taxon match was identified in the schedules reviewed. This is a narrow schedule comparison, not blanket legal clearance.

## South African legal hold

Marine molluscs are included in the Marine Living Resources Act definition of “fish”. Regulation 55(1) creates a permit requirement for fishing for, collecting, disturbing, keeping, controlling, selling or possessing invertebrate fish.

- Home keeping/possession: **NOT CHECKED YET** pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens.
- Collection from the sea: **PERMIT NEEDED**.
- Import: check DFFE marine ornamental import authorisation separately, together with applicable source-country and veterinary documentation.
- Domestic purchase/sale, provincial movement and municipal requirements: separate checks; not cleared by this intake.
- Never release aquarium livestock or aquarium water into natural waters.

## Implementation

- Added one canonical research candidate to `src/data/catalogue-research.ts`, Batch 73.
- Added accepted name, checked synonyms and common name as searchable aliases under one ID.
- Kept status research-only; no fixed minimum tank size, guaranteed reef-safety claim or stocking recommendation was invented.
- No image was assigned; image discovery and reuse-rights verification remain separate.
- Build, deployment and live rendering must pass before this batch is described as live.

## Sources

- WoRMS — accepted name and taxonomic combinations: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nerita+polita
- GBIF — accepted name and synonym list: https://www.gbif.org/taxon/475KD
- SeaLifeBase — distribution, size and CITES status: https://sealifebase.ca/summary/Nerita-polita.html
- Aquarium Glaser — intertidal ecology, aquarium maintenance and reproduction notes: https://www.aquariumglaser.de/en/31-crayfishes-shrimps-crabs-snails-mussels/nerita-polita-2/
- Reeflex — aquarium care reference: https://eng.reeflex.net/tiere/3053_Nerita_polita.htm
- South African local aquarium listing (used only as one trade-source comparison, not legal clearance): https://coastalpets.co.za/products/nerita-polita
- DFFE — NEMBA 2020 Alien and Invasive Species Lists: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- DFFE — Marine Living Resources Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- DFFE — Marine TOPS Notice 476/2017: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- CITES — Appendices: https://cites.org/eng/app/appendices.php
- Sowerby, G.B. (1892), *Marine Shells of South Africa*, historical records for Natal and Port Elizabeth: https://olivirv.myspecies.info/sites/olivirv.myspecies.info/files/1892_-_sowerby_-_marine_shells_of_south_africa_-_a_catalogue_of_all_the_known_species.pdf
