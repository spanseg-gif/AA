# Catalogue research Batch 57 — marine gastropod evidence enrichment

**Date:** 20 December 2026  
**Scope:** Ten existing marine snail/mollusc candidates whose water-type labels were assigned in Batch 56 but whose species-level research trace was incomplete.  
**Implementation:** `src/data/catalogue-research.ts`  
**Source of truth:** GitHub `main`.

## Purpose and counting

This batch enriches ten existing candidate records with dated review metadata, source references and concise evidence notes. It does not add ten new taxa, create completed care profiles, approve aquarium stocking, or establish South African collection/import legality. The records remain research candidates.

## Records reviewed

1. `za-marine-strombus-mutabilis` — Variable stromb (*Strombus mutabilis*). GBIF Catalogue of Life currently lists *Maculastrombus mutabilis* as accepted. FAO and SeaLifeBase describe an Indo-West Pacific marine species, up to about 4 cm shell length, on sandy/rubble reef bottoms; herbivory and planktotrophic larvae are noted. Historical source name retained pending canonical-name reconciliation.
2. `za-marine-diloma-sinensis` — Rosy-base top shell. NCBI Taxonomy lists *Oxystele sinensis* as current and *Diloma sinensis* as a homotypic synonym. A South African vetigastropod catalogue records an intertidal range from the Transkei to the Cape Peninsula. Diet, breeding and aquarium survival remain insufficiently evidenced.
3. `za-marine-monodonta-australis` — *Monodonta australis*. A South African study records this trochid in the upper littoral zone of the Transkei. Its sampled population was dioecious with near-even sex ratio; spawning was observed from February to June during the 1982–83 study. This is local field evidence, not a universal captive-breeding calendar.
4. `za-marine-turbo-coronatus` — Crowned moon turban. NEMESIS identifies *Lunella coronata* among the synonyms of *Turbo coronatus* and describes an herbivorous marine snail on rocky/gravelly intertidal shores, feeding on attached algae and plant detritus. Separate sexes, external fertilisation, gelatinous egg masses and planktotrophic larvae are reported.
5. `za-marine-stomatella-rosacea` — *Stomatella rosacea*. Harvard MCZbase/WoRMS-linked taxonomy confirms a marine gastropod. Species-specific diet, microhabitat, size, reproduction and captive-care evidence were not established; no reef-safety claim is made.
6. `za-marine-trochus-nigropunctatus` — *Trochus nigropunctatus*. Hardy's Internet Guide records it from East London to Mozambique and reports a 20–80 mm shell-size range. COPEPEDIA links it to WoRMS Aphia 0216348. The authorship year differs between retrieved records and remains a taxonomy follow-up.
7. `za-marine-trochus-cariniferus` — *Trochus cariniferus*. Hardy's Internet Guide records Durban to East Africa/Indian Ocean and a 10–30 mm shell-size range; it lists *Infundibulum baccatus* as a synonym. COPEPEDIA links it to WoRMS Aphia 0216340. Species-specific husbandry remains unverified.
8. `za-marine-diloma-tabularis` — Tabular top shell. WoRMS accepts *Oxystele tabularis*. A South African Transkei study records it as abundant throughout the intertidal zone; the sampled population was dioecious and showed asynchronous intermittent spawning, intensified April–September. Retain original candidate wording pending taxonomy reconciliation.
9. `za-marine-nerita-albicilla` — Oxpalate nerite. SeaLifeBase reports an Indo-Pacific marine benthic species, 0–7 m, maximum shell height about 3.5 cm, associated with rocky shores, tidal pools, damp rocks and crevices. Its recorded feeding category includes plants/detritus and animal material, so it is not labelled an exclusively algae-grazing species. The South African forum's local identity remains provisional.
10. `za-marine-cerithium-citrinum` — *Cerithium citrinum*. Houbrick's Smithsonian monograph records specimens from Durban and describes an uncommon subtidal species of lagoons/back reefs, on sand/rubble associated with seagrass beds. The monograph notes frequent confusion with *C. columna* and *C. rostratum*.

## Editorial and safety limits

- Original candidate IDs and Batch 56 water-type classifications are unchanged.
- Common names were added only where a source supported them; otherwise the source/trade label remains provisional.
- Historical combinations and accepted-name differences are documented, not silently renamed.
- Forum entries remain discovery provenance, not proof of a specimen's identity or local range.
- Family/genus-level traits were not presented as species-specific facts.
- No reef-safety, stocking, temperature, feeding schedule or South African legal conclusion is implied.
- The three *Conus* records remain on their existing hazard hold and are outside this batch.

## Sources

- FAO, *The Living Marine Resources of the Western Central Pacific*, vol. 1 (1998): https://www.vliz.be/imisdocs/publications/391449.pdf
- SeaLifeBase, *Strombus mutabilis*: https://www.sealifebase.ca/FieldGuide/FieldGuideSummary.php?GenusName=Strombus&SpeciesName=mutabilis&pda=&sps=
- GBIF / Catalogue of Life, *Maculastrombus mutabilis*: https://www.gbif.org/taxon/KZ9TF
- CIESM, *Strombus mutabilis*: https://www.ciesm.org/atlas/Strombusmutabilis.html
- NCBI Taxonomy, *Oxystele sinensis*: https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=336182
- Herbert et al., South African Vetigastropoda catalogue (Zootaxa 4049): https://www.biotaxa.org/Zootaxa/article/download/zootaxa.4049.1.1/53929
- Lasiak (1987), *The reproductive cycles of three trochid gastropods from the Transkei coast*: https://mpaforum.org.za/wp-content/uploads/2016/08/Hluleka-MPA-Lesiak-1987.pdf
- Bangladesh Marine Biodiversity Portal, *Monodonta australis*: https://marinebiodiversity.org.bd/species/monodonta-australis/
- NEMESIS, *Turbo coronatus*: https://invasions.si.edu/nemesis/species_summary/-188
- WoRMS/MolluscaBase, *Turbo coronatus*: https://www.marinespecies.org/aphia.php?p=taxlist&tName=Turbo+coronatus
- Harvard MCZbase, *Stomatella rosacea*: https://mczbase.mcz.harvard.edu/name/Stomatella%2Brosacea
- COPEPEDIA, *Trochus nigropunctatus*: https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089464/
- COPEPEDIA, *Trochus cariniferus*: https://www.st.nmfs.noaa.gov/nauplius/media/copepedia/taxa/T4089458/
- SeaLifeBase, *Nerita albicilla*: https://www.sealifebase.ca/Ecology/SpeciesEcologySummary.php?GenusName=Nerita&SpeciesName=albicilla&StockCode=3942
- Smithsonian Institution, Houbrick (1992), *Monograph of the Genus Cerithium*: https://repository.si.edu/server/api/core/bitstreams/d0cec2fc-e168-4d2b-8515-b0594662f592/content
- South African marine-aquarium forum discovery thread (historical hobbyist source only): https://www.marineaquariumsa.com/threads/south-african-local-marine-snails.58980/

## Verification status

Research notes and references have been committed. Build, deployment, parser and live-catalogue verification are pending; do not mark Batch 57 complete until the GitHub Actions run passes.
