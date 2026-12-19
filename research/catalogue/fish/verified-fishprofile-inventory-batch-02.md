# Aquarium Adventures — Existing FishProfile inventory Batch 2

**Date:** 19 December 2026  
**Source:** Rows 21–40 of the live Base44 FishProfile inventory (114 draft records), using the same inventory order as Batch 1.  
**Purpose:** Resolve existing draft profiles against canonical species entries, add new species research candidates immediately, and prevent morph/trade-name duplicates.

## Decisions

| # | Existing FishProfile label | Decision | App handling / reason |
|---:|---|---|---|
| 1 | Maroon Clownfish | Existing *Premnas biaculeatus* reused | Linked to the existing candidate; genus conflict between *Premnas* and *Amphiprion* retained. |
| 2 | Percula Clownfish | Existing *Amphiprion percula* reused | Linked to the existing candidate; percula morphs remain variants. |
| 3 | Snowflake Ocellaris Clownfish | Variant only | Linked taxonomically to *Amphiprion ocellaris*; marked for merge into canonical Ocellaris profile, not a separate species. |
| 4 | DaVinci Ocellaris Clownfish | Variant only | Same *A. ocellaris* species; marked for merge into canonical profile. |
| 5 | Black Ocellaris Clownfish | Variant only | Same *A. ocellaris* species; marked for merge into canonical profile. |
| 6 | Ocellaris Clownfish | Existing *Amphiprion ocellaris* reused | Linked to canonical candidate; all captive morphs stay under this species. |
| 7 | Freshwater Pipefish | Added — needs review | Created *Microphis fluviatilis* candidate. Euryhaline East African species occurring from Kenya to Coffee Bay, South Africa; Data Deficient assessment reported in 2015. |
| 8 | Papua Velvety Solefish | Added — needs review | Created *Brachirus villosus* candidate; FishBase lists velvety sole in freshwater Papua New Guinea/Fly River. Aquarium husbandry evidence is very limited. |
| 9 | Marble Eel | **Flagged — not added** | Trade name maps to several unrelated eel-like taxa; require scientific label/photo. |
| 10 | Archerfish | **Flagged — not added** | Genus/group label covers multiple *Toxotes* species; do not assume *T. jaculatrix* without a photo or scientific name. |
| 11 | Pea Puffer | Existing *Carinotetraodon travancoricus* reused | Linked to existing candidate; endemic freshwater species, known fin-nipping and individual aggression require careful compatibility. |
| 12 | Gardneri Killifish | Added | Created *Fundulopanchax gardneri* candidate; locality forms and captive strains must remain distinct. |
| 13 | Lagos Red Killifish | **Flagged — not added** | Conflicting trade mappings: *Aphyosemion bitaeniatum* ‘Lagos red’ versus *Aphyosemion bivittatum*. Require original scientific name/photo. |
| 14 | Clown Killifish | Added — needs review | Created *Epiplatys annulatus* candidate; specialist sources differ on practical difficulty and note sensitivity to unstable water. |
| 15 | Neon Yellow Panchax | Added | Created *Aplocheilus lineatus* candidate; Neon Yellow/Golden Wonder is a selectively bred golden form, not a separate species. |
| 16 | Sparkling Gourami | Added | Created *Trichopsis pumila* candidate; shy, reclusive labyrinth fish with low-flow, cover and male-aggression requirements. |
| 17 | Swordtail | Existing *Xiphophorus hellerii* reused | Linked to existing candidate; SANParks material records swordtails as alien/detrimental potential in South Africa. |
| 18 | Endler's Livebearer | Existing *Poecilia wingei* reused | Linked to existing candidate; valid species, but hybridises with guppies and produces fertile offspring. |
| 19 | Guppy | Existing *Poecilia reticulata* reused | Already linked and researched in previous batch; no duplicate created. |
| 20 | Vieja synspila | Existing *Vieja melanurus* reused | Linked to existing candidate; *V. synspila* is retained as a former combination/synonym. Large cichlid requiring specialist footprint and aggression review. |

## Batch result

- 20 existing FishProfile rows reviewed.
- 6 new CatalogueEntry candidates created immediately: *Microphis fluviatilis*, *Brachirus villosus*, *Fundulopanchax gardneri*, *Epiplatys annulatus*, *Aplocheilus lineatus* and *Trichopsis pumila*.
- 8 existing canonical CatalogueEntry records reused and linked: *Premnas biaculeatus*, *Amphiprion percula*, *Amphiprion ocellaris*, *Carinotetraodon travancoricus*, *Xiphophorus hellerii*, *Poecilia wingei*, *Poecilia reticulata* and *Vieja melanurus*.
- Three ambiguous labels held out of confirmed species creation: Marble Eel, generic Archerfish and Lagos Red Killifish.
- Three morph-specific Ocellaris FishProfiles were marked variant-only and must be merged into the canonical *A. ocellaris* profile before publication.
- All 20 FishProfiles remain drafts. No species profile was published.

## Important evidence and cautions

- *Microphis fluviatilis* is native along the East African coast from Kenya to Coffee Bay, South Africa; it occurs in freshwater, brackish and marine settings, feeds on minute invertebrates and has a male brood pouch. FishBase reports Data Deficient (2015); current status and local legal protections must be rechecked.
- *Brachirus villosus* is recorded by FishBase as a freshwater Papua New Guinea velvety sole, including the Fly River. There is insufficient aquarium husbandry evidence to recommend it.
- *Epiplatys annulatus* is a small killifish, but its sensitivity to water instability and conflicting difficulty descriptions mean it should not be called beginner-safe.
- Golden Wonder/Neon Yellow Panchax is a selectively bred golden form of *Aplocheilus lineatus*, not a distinct species.
- *Trichopsis pumila* is shy and reclusive; male aggression and access to humid air above the water are important.
- Swordtails (*Xiphophorus hellerii*) have been recorded as alien in South Africa, with potential detrimental impact; never release aquarium stock.
- Endler's livebearer (*Poecilia wingei*) is a valid species distinct from the guppy but hybridises with *P. reticulata* to produce fertile offspring.
- *Vieja synspila* is treated here as a synonym/former combination of *Vieja melanurus*; it is a large cichlid and not a small community fish.
- Maroon clownfish taxonomy remains disputed between *Premnas biaculeatus* and *Amphiprion biaculeatus*; the app retains both combinations.

## Evidence references

- Freshwater pipefish: [U.S. Fish & Wildlife Service](https://www.fws.gov/species/freshwater-pipefish-microphis-fluviatilis); [FishBase](https://www.fishbase.org/FieldGuide/FieldGuideSummary.php?GenusName=Microphis&SpeciesName=fluviatilis&print=&sps=); [Fauna Africana](https://faunafri.africamuseum.be/cloffa/table/taxon2/view?idtaxon%3Aint=14659).
- Papua velvety sole: [FishBase country summary](https://fishbase.se/country/CountrySpeciesSummary.php?c_code=598&id=26596); [FishBase common names](https://fishbase.se/ComNames/26596).
- Gardner's killifish: [Seriously Fish](https://www.seriouslyfish.com/species/fundulopanchax-gardneri-gardneri/); [Aquarium Glaser](https://www.aquariumglaser.de/en/fisharchive/fundulopanchax-gardneri-2/).
- Clown killifish: [Seriously Fish](https://www.seriouslyfish.com/species/epiplatys-annulatus); [Fauna Africana](https://faunafri.africamuseum.be/cloffa/table/taxon2/view/?idtaxon%3Aint=2586).
- Golden wonder panchax: [Seriously Fish](https://www.seriouslyfish.com/species/aplocheilus-lineatus).
- Sparkling gourami: [Seriously Fish](https://www.seriouslyfish.com/species/trichopsis-pumila); [Fluval Species Spotlight](https://fluvalaquatics.com/us/wp-content/uploads/2022/02/Species-Spotlight_Sparkling-Gourami_EN.pdf#page=1).
- Swordtail South African alien-risk note: [SANParks/SANBI alien freshwater fish material](https://bims.sanparks.org/uploaded/documents/document/GoYIt_dvQummdS8gzBEu4g.pdf#page=128).
- Endler/guppy distinction and hybridisation: [Seriously Fish — Poecilia wingei](https://www.seriouslyfish.com/species/poecilia-wingei); [Aquarium Co-Op](https://www.aquariumcoop.com/blogs/aquarium/endlers-livebearer-care-guide).
- Pea puffer: [Seriously Fish](https://www.seriouslyfish.com/species/carinotetraodon-travancoricus).
- Archerfish ambiguity: [NCBI — Toxotes jaculatrix](https://ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=941984); [Seriously Fish](https://www.seriouslyfish.com/species/toxotes-jaculatrix).
- Lagos Red ambiguity: [Seriously Fish — Aphyosemion bitaeniatum](https://www.seriouslyfish.com/species/aphyosemion-bitaeniatum/); [trade listing — Aphyosemion bivittatum](https://www.baybridgeaquarium.com/products/two-stripe-killifish).

## Remaining work

The live Base44 FishProfile inventory contained 114 draft rows at the start of this reconciliation. Batches 1 and 2 now cover the first 40 rows; **74 remain**. Continue in consecutive groups of 20, reusing canonical records and keeping unresolved identities out of confirmed species creation.
