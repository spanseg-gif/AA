# Aquarium Adventures — Existing FishProfile inventory Batch 1

**Date:** 19 December 2026  
**Source:** First 20 rows of the live Base44 FishProfile inventory (114 draft records), returned in the app's current inventory order.  
**Purpose:** Reconcile existing draft profiles to canonical CatalogueEntry research records; update identities immediately, reuse existing entries, and keep unresolved or restricted labels out of the confirmed catalogue.

## Decisions

| # | Existing FishProfile label | Decision | App handling / reason |
|---:|---|---|---|
| 1 | Blyxa japonica | Existing CatalogueEntry enriched | Accepted species; linked to existing plant candidate and added Kew/NParks/specialist evidence. |
| 2 | Crinum calamistratum | Existing CatalogueEntry enriched | Linked to existing candidate. Corrected misleading draft common name “Corkscrew Vallisneria”; this is a bulbous Crinum. |
| 3 | Cryptocoryne Pink Flamingo | Existing *Cryptocoryne wendtii* record enriched | Pink Flamingo/Flamingo linked as a cultivated form of *C. wendtii*, not a separate species. |
| 4 | Cryptocoryne affinis Dark Orange | Existing CatalogueEntry canonicalised | Converted the existing variety row to the canonical *C. affinis* species entry and nested Dark Orange as its cultivar/variety. |
| 5 | Vallisneria gigantea rubra | **Flagged — not added** | Supplier/trade label is taxonomically ambiguous; trade “Rubra” may be misapplied to several Vallisneria taxa and must not be merged with true Australian *V. rubra*. |
| 6 | Vallisneria | **Flagged — not added** | Genus-only identity; no species-specific record created. |
| 7 | Christmas Moss | Added — needs review | Created *Vesicularia montagnei* candidate. Native-range sources conflict; morphology and identity need verification. |
| 8 | Java Moss | Added — needs review | Created *Taxiphyllum barbieri* candidate. Trade name has historically been misapplied to *Vesicularia dubyana*; photo-level identity review required. |
| 9 | Red Sea Cucumber | **Flagged — not added** | Common name is ambiguous; *Holothuria edulis* is only a possible match and no scientific label/photo confirms it. |
| 10 | Sea Hare | **Flagged — not added** | Broad Aplysiidae group name; species-specific identity, diet, size and defensive chemistry matter. |
| 11 | Red Banded Snail | **Flagged — not added** | Not diagnostic enough to assign a snail species; request shell photo and original scientific name. |
| 12 | Marble Blue Mexican Dwarf Crayfish | **Flagged — not added** | Likely blue form of *Cambarellus patzcuarensis*, but GBIF/CoL reports the species as Endangered. Hold pending conservation, legal and captive-bred provenance review. |
| 13 | Orange Mexican Dwarf Crayfish | **Flagged — not added** | Likely *C. patzcuarensis* ‘Orange’ (CPO); same Endangered assessment and legal/provenance review applies. |
| 14 | Blue Shrimp | **Flagged — not added** | Generic trade name could refer to multiple shrimp taxa or *Neocaridina davidi* blue strains; photo and supplier identity needed. |
| 15 | Red Cherry Shrimp | Existing *Neocaridina davidi* reused | Updated existing draft FishProfile with accepted name and linked existing CatalogueEntry; Red Cherry is a colour form, not a separate species. |
| 16 | Amano Shrimp | Existing *Caridina multidentata* reused | Updated existing draft FishProfile with accepted name and linked existing CatalogueEntry; brackish/marine larval phase noted. |
| 17 | Yellow Scribbled Pipefish | **Flagged — not added** | Common name does not resolve reliably to one *Corythoichthys* species; obtain scientific name and photograph. |
| 18 | Banded Pipefish | Added — needs review | Created *Dunckerocampus dactyliophorus* candidate; older sources use *Doryrhamphus dactyliophorus*. Specialist feeding and welfare review required; reported Data Deficient assessment needs current recheck. |
| 19 | Blue Green Chromis | Added | Created *Chromis viridis* candidate; reef-associated schooling species. Long-term captive group aggression and sourcing remain to be researched. |
| 20 | Scissortail Goby | Added — needs review | Created *Ptereleotris evides* as Scissortail Dartfish; supplier “goby” wording is loose and must be verified against a photograph. |

## Batch result

- 20 existing FishProfile rows reviewed.
- 5 new CatalogueEntry records created immediately: *Vesicularia montagnei*, *Taxiphyllum barbieri*, *Dunckerocampus dactyliophorus*, *Chromis viridis* and *Ptereleotris evides*.
- 4 existing CatalogueEntry records enriched/canonicalised: *Blyxa japonica*, *Crinum calamistratum*, *Cryptocoryne wendtii* and *Cryptocoryne affinis*.
- 2 existing canonical records reused: *Neocaridina davidi* and *Caridina multidentata*.
- 9 ambiguous or conservation-flagged entries held out of confirmed CatalogueEntry creation: Vallisneria rubra trade identity, genus-only Vallisneria, Red Sea Cucumber, Sea Hare, Red Banded Snail, both Mexican dwarf crayfish forms, generic Blue Shrimp and Yellow Scribbled Pipefish.
- All 20 existing FishProfiles remain drafts. Confirmed species names and links were added where supported; unresolved rows were marked needs_review. No profile was published.

## Important evidence and welfare notes

- Kew accepts *Blyxa japonica*. NParks supports its shallow-water habitat and bright-light/soft-water cultivation.
- *Crinum calamistratum* is a West African bulb plant with long, crinkled leaves; the previous “Corkscrew Vallisneria” label was incorrect.
- Pink Flamingo is a cultivated *Cryptocoryne wendtii* form; Dark Orange is a cultivated *C. affinis* form. Neither is a separate species.
- Aquarium-trade “Vallisneria rubra” is frequently ambiguous. True *V. rubra* is an accepted Australian species, but nurseries also use “Rubra” for unidentified narrow-leaved Vallisneria or other taxa.
- GBIF/CoL reports *Cambarellus patzcuarensis* as Endangered. The blue/orange trade forms were not added as ordinary candidates pending conservation and South African legal review.
- *Vesicularia montagnei* native-range reporting conflicts; do not publish a definitive range until resolved.
- Java moss is often mislabelled as *Vesicularia dubyana*; distinguish it from *Taxiphyllum barbieri*.
- The Banded Pipefish is a specialist pipefish; a secondary 2016 assessment lists it as Data Deficient. Current IUCN and South African legal status remain outstanding.
- The Scissortail Goby label most likely maps to *Ptereleotris evides*, whose more precise common name is Scissortail Dartfish. Verify the specimen before public identification.

## Evidence references

- *Blyxa japonica*: [Kew POWO](https://powo.science.kew.org/taxon/431629-1); [NParks](https://www.nparks.gov.sg/florafaunaweb/flora/5/8/5824); [Tropical Fish Hobbyist](https://www.tfhmagazine.com/articles/aquatic-plants/blyxa-japonica).
- *Crinum calamistratum*: [NParks](https://www.nparks.gov.sg/florafaunaweb/flora/5/7/5733).
- *Cryptocoryne wendtii* ‘Flamingo’: [Flowgrow](https://www.flowgrow.de/db/aquaticplants/cryptocoryne-wendtii-flamingo); [McMerwe South Africa](https://mcmerwe.co.za/shop/cryptocoryne-wendtii-flamingo/).
- *Cryptocoryne affinis* ‘Dark Orange’: [Dennerle Plants](https://dennerleplants.com/en/plants/plantdetails/?id=30765); [Aqua Atlantis South Africa](https://aquaatlantis.co.za/cryptocoryne-affinis-dark-orange/).
- Vallisneria identity conflict: [Kew POWO — true *Vallisneria rubra*](https://powo.science.kew.org/taxon/urn:lsid:ipni.org:names:77093480-1); [U.S. Fish & Wildlife Service risk screen](https://www.fws.gov/sites/default/files/documents/Ecological-Risk-Screening-Summary-Vallisneria-rubra-plant.pdf); [Aquasabi — trade *Vallisneria* sp. ‘Rubra’](https://www.aquasabi.de/Vallisneria-sp-Rubra-Pot).
- Christmas moss: [EPPO](https://gd.eppo.int/taxon/VSCMO); [NParks](https://www.nparks.gov.sg/florafaunaweb/flora/5/8/5829); [Tropica](https://stagetropica.conicio.dk/en/plants/plantdetails/Vesiculariamontagnei%27ChristmasMoss%27%28003APOR%29/4395); [Flowgrow](https://www.flowgrow.de/db/aquaticplants/vesicularia-montagnei-christmas-moss).
- Java moss: [ADA South Africa](https://www.adasouthafrica.co.za/product/taxiphyllum-barbieri-java-moss/).
- Mexican dwarf crayfish: [GBIF/CoL](https://www.gbif.org/taxon/7RTTC); [NCBI](https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1241579&mode=Info).
- Banded pipefish: [Australian Museum](https://australian.museum/learn/animals/fishes/banded-pipefish-doryrhamphus-dactyliophorus/); [IUCN Seahorse, Pipefish & Seadragon](https://www.iucn-seahorse.org/pipefish-species); [Rufford guide](https://media.rufford.org/media/project_reports/Guide%20to%20Common%20Seahorses%20and%20Pipefishes.pdf#page=22).
- Blue-green chromis: [NCBI](https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=80977); [FishBase](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=458&genusname=Chromis&speciesname=viridis).
- Scissortail dartfish: [NCBI](https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=150323); [FishBase](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=162&genusname=Ptereleotris&speciesname=evides); [Fishes of Australia](https://fishesofaustralia.net.au/home/species/192).

## Remaining work

The live Base44 FishProfile inventory contains 114 draft rows. This batch covers the first 20 in the current returned inventory order; **94 remain to be reconciled**. Continue in consecutive groups of 20, researching exact identities, updating the app immediately, reusing canonical CatalogueEntry records, and holding unresolved/restricted items out of confirmed species creation.
