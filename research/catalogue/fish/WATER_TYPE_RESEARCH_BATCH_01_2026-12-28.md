# Fish water-type research — Batch 01

Date: 28 December 2026  
Canonical source: GitHub repository `spanseg-gif/AA`  
Scope: first 15 fish in the reconciled 54-record pending list.  
Method: species-level habitat/environment evidence; natural occurrence is distinguished from permanent aquarium suitability. No family-level inference.

## Results

| Catalogue ID | Common name | Research result | Application decision |
|---|---|---|---|
| `dawkinsia-assimilis` | Assimilis barb | Freshwater streams and rivers in southern India. FishBase lists freshwater; no evidence found here supporting brackish or marine aquarium placement. | Freshwater |
| `desmopuntius-endecanalis` | Eight-band barb | Endemic to Kapuas basin, Borneo; type locality is a forest stream. Eschmeyer's Catalog records freshwater habitat. Habitat details remain limited. | Freshwater; retain trade-identification caution |
| `eirmotus-octozona` | Eight-banded false barb | FishBase records freshwater, with known occurrences in Thailand and western Borneo. | Freshwater |
| `dawkinsia-filamentosa` | Filament barb | FishBase field guide records freshwater and brackish environments; biological notes include lowland rivers and estuaries. Evidence supports occurrence in both, but does not establish a safe aquarium salinity range or universal brackish husbandry. | Freshwater + Brackish directory tags; brackish suitability must be treated as conditional, not a stocking recommendation |
| `desmopuntius-pentazona` | Five-banded barb | Freshwater lowland calm-water species in the Malay Peninsula–Sumatra region. | Freshwater |
| `haludaria-fasciata` | Melon barb | Endemic to southern India; FishBase lists freshwater and river habitats. | Freshwater |
| `hoplisoma-axelrodi` | Axelrod's cory | Current taxonomic source accepts `Hoplisoma axelrodi`; type locality and distribution in the Meta River basin, Colombia; freshwater habitat. | Freshwater |
| `scleromystax-barbatus` | Bearded cory | FishBase records freshwater; coastal Brazilian river drainages are not evidence of saltwater tolerance. | Freshwater |
| `corydoras-septentrionalis` | Northern cory | FishBase records freshwater, Orinoco basin; inhabits flowing springs. | Freshwater |
| `hoplisoma-oiapoque` | Oiapoque cory | FishBase records freshwater, Oyapock River basin; found upstream of the first rapids. | Freshwater |
| `osteogaster-rabauti` | Rabaut's cory | FishBase records freshwater in the Upper Amazon, Solimões and Negro basins; additional specialist account describes floodplain lakes, oxbows and river habitats. | Freshwater |
| `corydoras-elisae` | Two-point cory | Taxonomic status needs correction: Eschmeyer's Catalog records `Corydoras ellisae` as a synonym of `Corydoras aurofrenatus`; both the catalogue's supplier identity and common-name mapping need review. Accepted taxon is freshwater in the Paraguay basin. | Freshwater; retain identity-review flag and do not create a duplicate taxon |
| `brachygobius-sp` | Bumblebee goby (unidentified species) | Genus contains multiple species with differing ecological profiles. FishBase records some species in both freshwater and brackish environments; an unidentified genus-level record cannot safely inherit one species' classification. | Remains pending; exact species identity required |
| `giuris-margaritacea` | Snakehead gudgeon | FishBase records adults in freshwater, estuaries and inshore habitats; species is amphidromous, with a marine pelagic larval phase. Adult freshwater/brackish occurrence is supported. Marine larval migration does not make it a marine aquarium fish. | Freshwater + Brackish; document marine larval stage, no Marine aquarium tag |
| `trichogaster-lalius` | Dwarf gourami | FishBase lists freshwater; native habitats include slow streams, rivulets and vegetated lakes in South Asia. | Freshwater |

## Outstanding in this batch

- **1 of 15 remains water-type unresolved:** Bumblebee goby (`Brachygobius` sp.) because the catalogue record does not identify the species.
- Two-point cory has a taxonomic identity warning despite its freshwater habitat being established.
- Filament barb's brackish occurrence is recorded, but no defensible aquarium salinity interval was established in this pass. Brackish directory presence must not be interpreted as proof of suitability at arbitrary salinity.
- Snakehead gudgeon has a marine larval phase but adults occupy freshwater and estuarine/inshore habitats; do not classify it as a conventional marine aquarium species.

## Applied changes

The active inventory register was updated for 14 records in commit `fe45721fb036e768a00f2f5c5eb0c0255b190899`. The unidentified Bumblebee goby remains marked `Water type to confirm`.

These source notes are research evidence, not a complete care profile, legal/import clearance, or stocking compatibility approval.

## Sources

- FishBase: [Dawkinsia assimilis](https://www.fishbase.net.br/Fieldguide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=assimilis), [Dawkinsia filamentosa](https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Dawkinsia&SpeciesName=filamentosa), [Fiveband barb](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=458&genusname=Desmopuntius&speciesname=pentazona), [Melon barb](https://fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Haludaria&SpeciesName=fasciata&print=&sps=).
- FishBase: [Eight-banded false barb](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=764&genusname=Eirmotus&speciesname=octozona), [Axelrod's cory](https://www.fishbase.se/summary/12160), [Bearded cory](https://www.fishbase.org/summary/Scleromystax-barbatus), [Northern cory](https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Corydoras&SpeciesName=septentrionalis&print=&sps=), [Oiapoque cory](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=254&genusname=Hoplisoma&speciesname=oiapoquensis), [Rabaut's cory](https://www.fishbase.se/FieldGuide/FieldGuideSummary.php?c_code=076&genusname=Osteogaster&speciesname=rabauti), [Dwarf gourami](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=356&genusname=Trichogaster&speciesname=lalius).
- Eschmeyer's Catalog of Fishes: [Desmopuntius endecanalis](https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=60159), [Hoplisoma axelrodi](https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4825), [Corydoras ellisae synonymy](https://researcharchive.calacademy.org/research/ichthyology/catalog/fishcatget.asp?spid=4845).
- Seriously Fish: [Assimilis barb](https://www.seriouslyfish.com/species/dawkinsia-assimilis), [Rabaut's cory](https://www.seriouslyfish.com/species/osteogaster-rabauti), [Desmopuntius endecanalis](https://www.seriouslyfish.com/species/desmopuntius-endecanalis), [Clown killifish reference for brackish caution in future batches](https://www.seriouslyfish.com/species/epiplatys-annulatus).
- FishBase: [Bumblebee goby species example](https://www.fishbase.org/summary/25235), [Snakehead gudgeon](https://www.fishbase.se/Fieldguide/FieldGuideSummary.php?c_code=608&genusname=Giuris&speciesname=margaritaceus).
- Seriously Fish: [Bumblebee goby identification cautions](https://www.seriouslyfish.com/species/brachygobius-xanthomelas).
