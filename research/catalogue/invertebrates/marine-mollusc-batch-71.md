# Marine mollusc intake — Batch 71
Date: 30 December 2026

## Added research candidate

- **Common name:** Tongan Nassarius Snail
- **Accepted scientific name:** *Nassarius distortus* (A. Adams, 1852)
- **Other common/trade names:** Necklace nassa; Super Tongan Nassarius; Tiger sand snail; Tonga Nassarius.
- **Category:** Snails and molluscs → Sand and detritus snails
- **Water type:** Marine
- **Record ID:** `za-marine-nassarius-distortus`
- **Status:** Research candidate — not verified for stocking advice.

## Identity and duplicate check — completed before insertion

WoRMS lists *Nassarius distortus* as accepted. GBIF Catalogue of Life records the former combinations and synonyms *Nassa distorta*, *Niotha distorta*, *Nassarius (Niotha) distortus*, *Nassarius monile/monilis*, *Nassa monile*, *Buccinum monile*, *Buccinum coronatum* and *Nassa lachrymosa*. The accepted binomial, those combinations and the proposed common/trade names were checked against the active catalogue-research source and canonical inventory before insertion.

No existing *Nassarius distortus* record or alias collision was found. Existing *Nassarius vibex*, *Nassarius gaudiosus* and the held *Nassarius arcularius plicatus* are separate identities and were not merged. All names are searchable aliases on one canonical record; no duplicate profiles were created.

## Identity, range and size

SeaLifeBase records a tropical benthic marine species distributed in the western central Pacific, including the Philippines, New Caledonia, Palau and Indonesia. It reports a maximum shell height of about 3.5 cm, while warning that the size record needs a better reference. The species is extant and accepted in the taxonomic sources checked.

## Aquarium evidence and limits

- LiveAquaria identifies *N. distortus* as the larger Super Tongan Nassarius type and describes it as a sand-burrowing scavenger that emerges rapidly when it detects food.
- Nassariidae husbandry references describe consumption of meaty leftovers and carrion. This is not an algae-grazing species.
- Provide a suitable sand bed for natural burrowing. Do not add it to a tank with insufficient food, and do not treat it as a substitute for removing excess waste or maintaining water quality.
- Do not apply the care figures for *Nassarius vibex* or unidentified trade Nassarius to this species.
- No dependable species-specific minimum aquarium dimensions, fixed feeding frequency, lifespan, captive breeding success or tankmate compatibility were established in this intake. No stocking ratio is supplied.

## Mandatory South African prohibited-list screen — completed before insertion

The accepted name and recorded synonyms were compared before catalogue insertion against:

1. **AA repository legal-exclusion register:** no exact accepted-name or synonym match found.
2. **NEMBA 2020 List 10 — National List of Invasive Marine Invertebrate Species:** no exact match found. The listed invasive marine invertebrates do not include *Nassarius distortus*, its recorded synonyms, Nassariidae or marine Gastropoda as a listed higher taxon.
3. **Marine Living Resources Regulations, Annexure 9:** no listed prohibited group applies. Annexure 9 names specified groups including hard corals, sea fans, sea pens, sand dollars, giant clams, abalone, rock lobsters and seahorses/pipefish; it does not list Nassariidae or Gastropoda.
4. **Marine TOPS Notice 476/2017:** no exact accepted-name or synonym match, and no applicable Nassariidae/Gastropoda higher-taxon match, was identified in the notice.
5. **CITES Appendices valid from 5 March 2026:** SeaLifeBase reports the species' CITES status as **Not Evaluated**. Do not describe it as CITES-cleared. Confirm current source-country export documentation and South African import requirements separately.

**Screen outcome:** no exact NEMBA List 10, MLRA Annexure 9 or Marine TOPS prohibited/listed match was identified. CITES status is Not Evaluated. This is a narrow schedule comparison, not blanket legal clearance.

## South African legal hold

Marine molluscs are included in the Marine Living Resources Act definition of “fish”. Regulation 55(1) creates a permit requirement for fishing for, collecting, disturbing, keeping, controlling, selling or possessing invertebrate fish.

- Home keeping/possession: **NOT CHECKED YET** pending written DFFE clarification for imported, retailer-sourced and captive-bred specimens.
- Collection from the sea: **PERMIT NEEDED**.
- Import: check DFFE marine ornamental import authorisation separately, as well as applicable veterinary/source-country documents.
- Domestic purchase/sale, provincial movement and municipal requirements: separate checks; not cleared by this intake screen.
- Never release aquarium livestock or aquarium water into natural waters.

## Implementation

- Added one canonical research candidate to `src/data/catalogue-research.ts`, Batch 71.
- Added accepted name and verified synonyms as searchable aliases under one ID.
- Kept status as research-only; no completed care profile, stocking recommendation, fixed tank size, feeding frequency or image assignment was invented.
- Image discovery and reuse-rights verification remain separate and outstanding.
- Build, deployment and live rendering must be verified against the commit containing this batch before it is described as live.

## Sources

- WoRMS — accepted name: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Nassarius+distortus
- GBIF / Catalogue of Life — accepted name and synonyms: https://www.gbif.org/taxon/45RNS
- SeaLifeBase — distribution, shell height, life-history and CITES status: https://www.sealifebase.ca/summary/Nassarius-distortus
- LiveAquaria — aquarium trade identity and burrowing/scavenging behaviour: https://www.liveaquaria.com/blogs/species-spotlight/nassarius-sp-snails
- Saltcorner — Nassariidae feeding ecology and cautions: https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23
- DFFE — NEMBA 2020 Lists: https://www.dffe.gov.za/sites/default/files/legislations/nemba_invasivespecieslist_g43726gon1003.pdf
- DFFE — Marine Living Resources Regulations: https://www.dffe.gov.za/sites/default/files/legislations/mlra_regulations_gnr1111.pdf
- DFFE — Marine TOPS Notice 476/2017: https://www.dffe.gov.za/sites/default/files/legislations/nemba_tops.listofmarinespecies_g40875gon476.pdf
- CITES — current Appendices: https://cites.org/eng/app/appendices.php
