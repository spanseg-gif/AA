# Aquarium Adventures catalogue population register

Last updated: 2026-12-28

## Canonical source

- Main read model: `src/data/aquarium-catalog.ts`
- Taxonomy/navigation source: `src/domain/taxonomy.ts`
- Freshwater plant research batches: `src/data/plant-catalogue.ts`
- All public catalogue-backed screens should read through the canonical catalogue. Batch source files are inputs to that read model, not separate public catalogues.

## Population rules

- Target approximately 20 records per batch.
- Use one canonical record per taxon; put synonyms, trade names and spelling variants in aliases or provenance rather than creating duplicate species.
- Keep common names as primary labels and scientific names as supporting identifiers.
- Research previews and research candidates are not completed care profiles.
- Do not use unverified records to produce compatibility verdicts or stocking recommendations.
- Keep evidence URLs with each record. Separate evidence strength from publication/review status.
- Do not display images until the image source and licence/permission have been checked.
- Check South African alien/invasive species requirements before publishing any import, trade, possession or release guidance.
- No retailer/shop links, purchase buttons, or implied commercial relationships are to be added.

## Batch inventory

| Batch | Domain | Records | Status | Completed profiles | Image rights cleared | South African legal review |
|---|---|---:|---|---:|---:|---|
| 1 | Freshwater aquatic plants | 20 | Added to canonical read model as research previews | 0 | 0 | 0 |
| 2 | Freshwater aquatic and wetland-edge plants | 20 | Added to canonical read model as research previews; one high-risk legal hold | 0 | 0 | 0 |
| 3 | South African aquatic and wetland-edge plants | 20 | Added to canonical read model as research previews; emergent/marginal forms and legal/ecological cautions noted | 0 | 0 | 0 |
| 4 | Mosses, liverworts, epiphytes and compact plants | 20 | Added as research previews; taxonomic and trade-name checks pending | 0 | 0 | 0 |
| 5 | Foreground, carpet and rosette plants | 20 | Added as research previews; species identity and cultivation checks pending | 0 | 0 | 0 |
| 6 | Floating and submerged plants | 20 | Added as research previews; several biosecurity/legal holds | 0 | 0 | 0 |
| 7 | Pond, submerged and biosecurity-sensitive plants | 20 | Added as research previews; several high-priority legal holds | 0 | 0 | 0 |

### Batch 1 — Freshwater aquatic plants

All 20 records are present in `FRESHWATER_PLANT_BATCH_01` and included in `AQUARIUM_CATALOG`. Every record is marked `research-preview`; none is a completed or published care profile.

| # | Common name | Scientific name | Catalogue subcategory |
|---:|---|---|---|
| 1 | Dwarf Anubias | `Anubias barteri var. nana` | Rhizome plants |
| 2 | Java Fern | `Microsorum pteropus` | Rhizome plants |
| 3 | African Water Fern | `Bolbitis heudelotii` | Rhizome plants |
| 4 | Wendtii Cryptocoryne | `Cryptocoryne wendtii` | Rosette plants |
| 5 | Dwarf Cryptocoryne | `Cryptocoryne parva` | Rosette plants |
| 6 | Amazon Sword (Bleherae form) | `Echinodorus grisebachii` | Rosette plants |
| 7 | Lemon Bacopa | `Bacopa caroliniana` | Stem plants |
| 8 | Roundleaf Rotala | `Rotala rotundifolia` | Stem plants |
| 9 | Red Ludwigia | `Ludwigia repens` | Stem plants |
| 10 | Creeping Staurogyne | `Staurogyne repens` | Stem plants |
| 11 | Amazon Frogbit | `Limnobium laevigatum` | Floating plants |
| 12 | Red Root Floater | `Phyllanthus fluitans` | Floating plants |
| 13 | Java Moss | `Taxiphyllum barbieri` | Mosses |
| 14 | Christmas Moss | `Vesicularia montagnei` | Mosses |
| 15 | Dwarf Hairgrass | `Eleocharis acicularis` | Carpeting plants |
| 16 | Dwarf Water Clover | `Marsilea hirsuta` | Carpeting plants |
| 17 | Pygmy Chain Sword | `Helanthium tenellum` | Carpeting plants |
| 18 | African Onion Plant | `Crinum calamistratum` | Bulb and tuber plants |
| 19 | Wavy Aponogeton | `Aponogeton crispus` | Bulb and tuber plants |
| 20 | Straight Vallisneria | `Vallisneria spiralis` | Other freshwater plants |

### Batch 1 outstanding checks

1. Reconcile scientific names and trade synonyms against current taxonomic references, especially names retained from older aquarium literature.
2. Expand each preview into a fully sourced care profile: habitat, submerged/emersed growth, water parameters, substrate/nutrient needs, light, CO2, propagation, mature dimensions, and known sensitivities.
3. Review South African alien/invasive species lists and applicable regulations record by record. Current status is deliberately marked pending; no legal clearance is implied.
4. Obtain appropriately licensed images and record attribution/licence terms before displaying plant photographs.
5. Check plant-specific animal safety and compatibility evidence; do not infer safety solely from a plant being commonly sold for aquaria.
6. Connect My Aquarium plant entries to catalogue IDs and then test plant lookup and plant/animal compatibility paths. The current plant editor remains a free-text personal note field until that integration is implemented and tested.



### Batch 2 — Freshwater aquatic and wetland-edge plants

Added 20 new records in `FRESHWATER_PLANT_BATCH_02` and connected them to the canonical `AQUARIUM_CATALOG`. All are research previews; none is a completed care profile.

| # | Common name | Scientific name | Catalogue subcategory |
|---:|---|---|---|
| 1 | Pinnatifid Hygrophila | `Hygrophila pinnatifida` | Stem plants |
| 2 | Water Wisteria | `Hygrophila difformis` | Stem plants |
| 3 | Temple Plant | `Hygrophila corymbosa` | Stem plants |
| 4 | Scarlet Temple | `Alternanthera reineckii` | Stem plants |
| 5 | Wallich’s Rotala | `Rotala wallichii` | Stem plants |
| 6 | Giant Red Rotala | `Rotala macrandra` | Stem plants |
| 7 | Asian Ambulia | `Limnophila sessiliflora` | Stem plants |
| 8 | Rice Paddy Herb | `Limnophila aromatica` | Stem plants |
| 9 | Stargrass | `Heteranthera zosterifolia` | Stem plants |
| 10 | Stream Bogmoss | `Mayaca fluviatilis` | Stem plants |
| 11 | Downoi (Little Star) | `Pogostemon helferi` | Rosette plants |
| 12 | Indian Star Plant | `Pogostemon erectus` | Stem plants |
| 13 | Tiger Lotus | `Nymphaea lotus` | Bulb and tuber plants |
| 14 | Lace-Leaved Aponogeton | `Aponogeton ulvaceus` | Bulb and tuber plants |
| 15 | Water Sprite | `Ceratopteris thalictroides` | Other freshwater plants |
| 16 | Glosso | `Glossostigma elatinoides` | Carpeting plants |
| 17 | Brazilian Micro Sword | `Lilaeopsis brasiliensis` | Carpeting plants |
| 18 | Dwarf Sagittaria | `Sagittaria subulata` | Carpeting plants |
| 19 | Brahmi | `Bacopa monnieri` | Other freshwater plants |
| 20 | Marsh Barbel | `Hygrophila auriculata` | Other freshwater plants |

#### Batch 2 legal and identification holds

- `Limnophila sessiliflora` is marked **high-risk regulatory hold**. South African historical regulatory and research sources identify it among prohibited/high-risk aquarium macrophytes. The current consolidated legal position must be checked before the public app treats it as available or provides cultivation, propagation, trade or import guidance.
- `Hygrophila auriculata` is documented by SANBI as occurring naturally in Limpopo, Mpumalanga and KwaZulu-Natal, in marshes and water margins. It is classified here as an emergent/marginal wetland plant, not as a permanently submerged aquarium stem.
- `Sagittaria subulata` must not be confused with `Sagittaria platyphylla`, which is listed as invasive in South Africa.
- The previous Batch 1 record `Helanthium tenellum` has been flagged for urgent taxonomic/legal review because the 2020 DFFE list names `Echinodorus tenellus` as Category 1b. Whether the names are treated as taxonomic synonyms in the relevant legal list must be confirmed before public guidance.

#### Batch 2 outstanding checks

1. Verify current South African legal status for every taxon against the latest consolidated Gazette, DFFE notices and any provincial rules. Historical lists are not sufficient where a newer list replaced them.
2. Confirm current accepted names and synonyms, especially trade forms and taxa with former aquarium names.
3. Expand research previews into full profiles with habitat, emersed/submerged form, parameters, mature size, propagation, nutrient and light needs, sensitivities and animal interactions.
4. Clear image rights and attribution before displaying photographs.
5. Connect plant entries to My Aquarium IDs and test the plant lookup and compatibility pathways.


### Batch 3 — South African aquatic and wetland-edge plants

Added 20 distinct research-preview records. This batch deliberately distinguishes true submerged plants from floating-leaved pond plants, emergent sedges, restios and bog-garden species. Inclusion in SANBI's aquatic/waterside list does **not** mean a plant is suitable for permanent aquarium submersion.

| # | Common name | Scientific name |
|---:|---|---|
| 1 | Waterblommetjie | `Aponogeton distachyos` |
| 2 | Blue Water Lily | `Nymphaea nouchali var. caerulea` |
| 3 | Papyrus | `Cyperus papyrus` |
| 4 | Vlei Lily | `Crinum campanulatum` |
| 5 | South African Water Clover | `Marsilea schelpeana` |
| 6 | Water Snowflake | `Nymphoides indica` |
| 7 | Goldblatt’s Villarsia | `Villarsia goldblattiana` |
| 8 | Water Pauridia | `Pauridia aquatica` |
| 9 | Water Parsnip | `Berula repanda` |
| 10 | Long-flowered Mudwort | `Limosella longiflora` |
| 11 | African Pickerelweed | `Monochoria africana` |
| 12 | Sea Club-rush | `Bolboschoenus maritimus` |
| 13 | Dwarf Papyrus Sedge | `Cyperus prolifer` |
| 14 | Cape Bulrush | `Typha capensis` |
| 15 | Common Reed | `Phragmites australis` |
| 16 | River Pumpkin | `Gunnera perpensa` |
| 17 | Cape Thatching Reed | `Elegia capensis` |
| 18 | Cape Restio | `Calopsis paniculata` |
| 19 | Jointed Club-rush | `Schoenoplectus articulatus` |
| 20 | Waterbiesie | `Pycreus nitidus` |

Key sources include SANBI's aquatic/waterside plant list and SANBI Red List records for selected taxa. Some entries are habitat references, not aquarium recommendations. `Typha capensis` and `Phragmites australis` are explicitly flagged for ecological/invasive-risk review. <https://pza.sanbi.org/sites/default/files/info_library/Aquatic%20Plants%20and%20waterside%20plants%20A4.pdf>

### Batch 4 — Mosses, liverworts, epiphytes and compact plants

Added 20 distinct records: Floating Crystalwort (`Riccia fluitans`), Phoenix Moss (`Fissidens fontanus`), Stringy Moss (`Leptodictyum riparium`), Pellia (`Monosolenium tenerum`), Subwassertang (`Lomariopsis lineata`), three Bucephalandra taxa, four Anubias taxa, Mini Bolbitis (`Bolbitis heteroclita`), Miniature Filmy Fern (`Crepidomanes minutum`), four Hydrocotyle taxa, Brookweed (`Samolus valerandi`) and Shoreweed (`Littorella uniflora`).

Important distinction: `Riccia fluitans` is a liverwort, `Monosolenium tenerum` is a thalloid liverwort, and Subwassertang is a fern gametophyte form—not true mosses. Several Bucephalandra and Anubias trade identities need specimen-level taxonomic verification.

### Batch 5 — Foreground, carpet and rosette plants

Added 20 distinct records: Japanese Blyxa (`Blyxa japonica`), Aubert’s Blyxa (`Blyxa aubertii`), Grass-leaved Bladderwort (`Utricularia graminifolia`), three Eleocharis taxa, four additional Marsilea taxa, River Buttercup (`Ranunculus inundatus`), Cardinal Flower (`Lobelia cardinalis`), Creeping Rush (`Juncus repens`), two Echinodorus taxa, two Eriocaulon taxa, New Zealand Micro Sword (`Lilaeopsis novae-zelandiae`), Cuba Pearlweed (`Micranthemum callitrichoides`) and Round-leaved Pearlweed (`Micranthemum umbrosum`).

Taxonomic caution: aquarium trade names can conflate Eleocharis, Echinodorus/Helanthium, Marsilea and Lilaeopsis species. The records remain previews until identity and submerged growth forms are checked.

### Batch 6 — Floating and submerged plants

Added 20 records: Water Spangles (`Salvinia minima`), Floating Watermoss (`Salvinia natans`), Giant Salvinia (`Salvinia molesta`), two Azolla taxa, Water Lettuce (`Pistia stratiotes`), Water Hyacinth (`Pontederia crassipes`, formerly `Eichhornia crassipes`), European Frogbit (`Hydrocharis morsus-ranae`), Greater Duckweed (`Spirodela polyrhiza`), Common Duckweed (`Lemna minor`), two Wolffia taxa, Purple-fringed Riccia (`Ricciocarpos natans`), two Ceratophyllum taxa, Hydrilla (`Hydrilla verticillata`), two Najas taxa, Curly-leaf Pondweed (`Potamogeton crispus`) and Canadian Waterweed (`Elodea canadensis`).

High-priority legal/biosecurity review flags were added for `Salvinia molesta`, `Azolla filiculoides`, `Pistia stratiotes`, `Pontederia crassipes` and `Hydrilla verticillata`. These must not be presented as available aquarium plants until current South African law and controls are confirmed. Other floating plants also require local status checks. No release into natural waterways should be encouraged.

### Batch 7 — Pond, submerged and biosecurity-sensitive plants

Added 20 records: Fanwort (`Cabomba caroliniana`), Parrot’s Feather (`Myriophyllum aquaticum`), Eurasian Watermilfoil (`M. spicatum`), Mattogrossense Milfoil (`M. mattogrossense`), Red Milfoil (`M. tuberculatum`), African Oxygen Weed (`Lagarosiphon major`), Dense Waterweed (`Egeria densa`), three Vallisneria taxa, four Potamogeton taxa, Common Water-crowfoot (`Ranunculus aquatilis`), Water Violet (`Hottonia palustris`), Common Bladderwort (`Utricularia vulgaris`), Nuttall’s Waterweed (`Elodea nuttallii`), Australian Swamp Stonecrop (`Crassula helmsii`) and Marsh Seedbox (`Ludwigia palustris`).

High-priority legal holds were added for `Cabomba caroliniana`, `Myriophyllum aquaticum`, `M. spicatum`, `Lagarosiphon major`, `Egeria densa`, `Elodea nuttallii` and `Crassula helmsii`. SANBI identifies `Cabomba caroliniana` as proposed Category 1a; the current consolidated NEMBA position must still be confirmed. These records are for identification and risk education, not availability or cultivation recommendations. <https://www.sanbi.org/resources/infobases/invasive-alien-plant-alert/cabomba-caroliniana/>


### Canonical plant collection rules after Batch 7

- The canonical catalogue contains **140 plant records** across seven separately maintained batches of 20.
- Batch IDs are unique across the seven arrays; duplicate-ID validation returned none.
- Records with a high-priority legal/biosecurity flag are assigned canonical status `legal-review`, exposed separately as `PLANT_LEGAL_REVIEW_RECORDS`, and excluded from `PLANT_PREVIEW_RECORDS`.
- The count of 140 is the total research inventory, not the count of publicly selectable plants and not the count of completed profiles.
- Four wetland taxa have documented slightly brackish natural-habitat associations, but their aquarium water-type tags are now Freshwater-only because brackish aquarium suitability has not been established. Keep the natural-habitat detail in each plant description; do not use it to cross-list them under Brackish.

### Combined batches 1–7 status

- Seven separately named batch arrays; 20 records each; 140 plant research previews in total.
- All seven batches are mapped into the canonical `AQUARIUM_CATALOG` plant read collection.
- No record is counted as a completed care profile.
- No plant image has been cleared for use.
- Every record still requires a record-by-record South African legal/provenance check; the high-priority holds above must be resolved before public availability guidance.
- Many records use taxonomy/catalogue reference pages rather than species-specific aquarium cultivation sources. Treat care fields as provisional, and do not use them for automated compatibility or stocking decisions.
- My Aquarium plant selector integration and plant/animal compatibility review remain outstanding.

## Next population work

Continue the freshwater plant inventory in the next batch of approximately 20 distinct taxa. Before adding them, check for overlap with this batch and with any records discovered elsewhere in the repository. Then proceed through freshwater invertebrates and fish, followed by brackish and marine organisms, while maintaining separate counts for previews, candidates, reviewed profiles and published profiles.


### Plant batches 8–12 — 2026-12-19

- Batch 8: 20 Cryptocoryne rosette plant research previews.
- Batch 9: 20 aquatic bulb, tuber and pond-lily research previews.
- Batch 10: 20 aquatic and amphibious stem-plant research previews.
- Batch 11: 20 moss, fern and fern-ally research previews.
- Batch 12: 20 marginal, emergent and amphibious wetland plant research previews.
- Five separate arrays are maintained: `FRESHWATER_PLANT_BATCH_08` through `FRESHWATER_PLANT_BATCH_12`.
- All five arrays are integrated into the canonical plant read collection.
- Inventory total: 12 batches × 20 = 240 plant research records. These are research previews, not completed care profiles or public availability recommendations.
- New IDs were checked against the existing plant source file and across all five new batches; 100 new IDs were unique with no collisions.
- Precautionary legal/biosecurity and conservation holds are mapped to canonical `legal-review` status and excluded from ordinary plant previews. The legal-review filter now recognises both explicit regulatory flags and precautionary/conservation hold language.
- All 100 new entries retain image status “Not cleared”; no image is authorised for display.
- Many new entries use Kew Plants of the World Online as a taxonomic starting point only. Aquarium husbandry, accepted names, invasive risk, South African legal status and provenance remain to be researched individually. They must not be treated as complete care profiles.


### Plant batches 13–17 — 2026-12-19

- Batch 13: 20 sword and rosette plant research candidates.
- Batch 14: 20 aquatic grass-like plants and quillwort research candidates.
- Batch 15: 20 additional stem-plant research candidates.
- Batch 16: 20 aquatic ferns and fern-ally research candidates.
- Batch 17: 20 other submerged, floating and marginal plant research candidates.
- Each batch is maintained as its own array (`FRESHWATER_PLANT_BATCH_13` through `_17`) and integrated into the canonical plant catalogue.
- 100 new IDs were checked against the existing 240 records and against one another: no collisions or duplicates.
- Total plant catalogue inventory: 17 batches × 20 = 340 research records. These are not completed care profiles and must not be treated as proof of aquarium suitability.
- Precautionary legal/biosecurity holds are assigned to candidates needing South African NEMBA, invasive-risk, provenance or trade checks. The holds are not legal determinations or availability recommendations.
- New entries use Kew Plants of the World Online as a taxonomic starting point only. Species-level accepted-name, aquatic growth-form, care, image and South African legal research remains outstanding.
- New image status: not cleared; no new image is approved for display.


### Batch 15 — Brackish fish, marine shrimp and freshwater crayfish risk records

Added 20 new organism research candidates to `src/data/catalogue-research.ts`, batch 15, and connected them to the canonical `AQUARIUM_CATALOG` read model. The batch is intentionally cross-category so the GitHub app can be exercised with more than the current freshwater fish and plant sample.

- **Brackish / estuarine fish (10):** Silver moony (`Monodactylus argenteus`), spotbanded scat (`Selenotoca multifasciata`), banded archerfish (`Toxotes jaculatrix`), smallscale archerfish (`T. microlepis`), spotted archerfish (`T. chatareus`), Atlantic mudskipper (`Periophthalmus barbarus`), bumblebee goby (`Brachygobius doriae`), knight goby (`Stigmatogobius sadanundio`), figure-eight puffer (`Dichotomyctere ocellatus`) and violet goby (`Gobioides broussonnetii`).
- **Marine crustaceans (34):** six original marine shrimp plus 28 existing hermit crab, crab, porcelain crab, pistol shrimp, mantis shrimp and reef-lobster candidates. Their complete species list and legal screen are recorded in `research/catalogue/marine-crustaceans-queue.md`.
- **Freshwater crayfish (1 provisional candidate):** least crayfish (`Cambarellus diminutus`; supplier spelling “diminitus” remains unverified). NEMBA List 9 acquisition-restricted yabby, redclaw and spiny-cheek crayfish have been removed; Smooth Marron remains separately excluded because possession is permit-controlled.

The active invertebrate research-candidate set in this historical Batch 15 snapshot was **58 records**: 23 molluscs, 34 marine crustaceans and one provisional freshwater crayfish. This snapshot has since been superseded. The 30 December 2026 total of 66 records (26 molluscs and 40 marine crustaceans) is a historical snapshot. Batch 64 added two marine crustacean candidates, bringing that component to 42; the current mollusc count and overall total require reconciliation before a new combined total is stated. Three marine mollusc additions are recorded in batches 67–69: *Dolabella auricularia*, *Aplysia juliana* and *Elysia crispata*. The provisional freshwater crayfish (*Cambarellus diminutus*) is held outside the active catalogue pending NEMBA section 65 permit or Notice 2 exemption evidence. These are research candidates, not completed care profiles or stocking recommendations.

**Outstanding:** verify species-specific salinity/life-stage requirements, exact identities and synonyms, feeding and compatibility, adult dimensions, captive-bred/wild-caught sourcing, current South African legal requirements, and image rights before any candidate becomes a public care profile. The marine shrimp references include WoRMS taxonomic records and Aquarium of the Pacific species notes; taxonomy references alone do not establish aquarium suitability.


### Batch 16 — 19 freshwater fish discovery candidates — 2026-12-19

Added **19 unique fish research candidates** to `src/data/catalogue-research.ts`, batch 16. They are automatically mapped into the canonical `AQUARIUM_CATALOG` as `research-candidate` records; none is a completed care profile or stocking recommendation.

- **South African and regional checklist discoveries (12):** Border barb (`Amatolacypris trevelyani`), African banded barb (`Enteromius fasciolatus`), slender barb (`E. unitaeniatus`), Natal topminnow (`Lacustricola myaposae`), bluefin notho (`Nothobranchius rachovii`), southern mouthbrooder (`Pseudocrenilabrus philander`), Cape kurper (`Sandelia capensis`), Cape galaxias (`Galaxias zebratus`), banded tilapia (`Tilapia sparrmanii`), goldfish (`Carassius auratus`), swordtail (`Xiphophorus hellerii`) and Johnston's topminnow (`Micropanchax johnstoni`).
- **South African hobby-forum discovery list (7):** Congo tetra (`Phenacogrammus interruptus`), altum angelfish (`Pterophyllum altum`), Leopold's angelfish (`P. leopoldi`), freshwater angelfish (`P. scalare`), zebra pleco (`Hypancistrus zebra`), African butterflyfish (`Pantodon buchholzi`) and common molly (`Poecilia sphenops`).

The 19 retained scientific names and IDs were checked against the existing research-candidate and fish-preview source files before insertion. No duplicates were found. Batch 16 uses existing directory subcategories; it does not require a parallel catalogue or new public navigation taxonomy.

**Cautions and limits:** several South African native or range-restricted fishes require conservation and collection-permit review. The zebra pleco requires current international trade-control and South African import review. Swordtails and goldfish are non-native species with documented ecological risks if released. Some aquarium trade names (especially mollies and angelfish) may cover hybrids or misidentified forms. The forum is used for hobby discovery only, not as an authoritative taxonomic, legal or husbandry source. Every record remains a research candidate, and all legal/provenance questions remain open until checked against current official sources. Eastern Cape kurper (*Sandelia bainsii*) was subsequently removed from the active catalogue after confirming that the 2013 national TOPS list requires a permit for possession, with exceptions limited to conservation and educational display.


### Pleco L-number continuation and LDA-number catalogue population — 2026-12-19

Continued the existing Pleco catalogue in sequential batches, adding L402–L532 (with L519 retained as an existing record) and processing the complete LDA01–LDA105 reference series. Records were inserted into `src/data/catalogue-research.ts`, which is included by the canonical `AQUARIUM_CATALOG` read model and directory data.

- **L-number continuation:** L402–L532 screened against the Welsfans/Südamerikafans L-number database and cross-checked against additional hobby reference tables. Missing/unassigned numbers were not fabricated. Alternative numbers and locality-specific trade forms were preserved as aliases or separate candidates when evidence supported that distinction.
- **LDA series:** LDA01–LDA105 screened. Existing L-number records were linked with LDA aliases where the source explicitly supported the match; LDA-only entries were added as catalogue research candidates. This included non-typical loricariids such as Hypoptopoma, Neoplecostomus, Pareiorhaphis and Loricaria; the latter was placed under `Whiptails & twig catfish` rather than the Plecos group.
- **Taxonomy reconciliation:** Current specialist references identify L066, L236, L287, L333, L399, L400 and L470 with `Hypancistrus seideli`; the separate L066/L236/L287 candidate records were removed and their codes merged into the existing L333 species record. LDA52 was corrected to `Rineloricaria cf. parva` following the specialist LDA index rather than the earlier incorrect `Hemiloricaria lanceolata` assignment.
- **Population verification:** Latest source scan found 545 IDs beginning `pleco-` across the research file and no duplicate IDs. This total includes older entries and does not mean 545 unique accepted species or completed husbandry profiles. All newly added items remain research candidates, not completed care profiles or stocking recommendations.
- **App integration:** Source check confirms `src/data/aquarium-catalog.ts` imports the research catalogue, and taxonomy contains both `Plecos & suckermouth catfish` and `Whiptails & twig catfish`. This is a source-code check only; no successful build or deployment run was returned for the latest commit.
- **Primary reference:** Welsfans/Südamerikafans L-number index (`https://www.suedamerikafans.de/en/wels-datenbank/l-nummern/`) and LDA index (`https://www.suedamerikafans.de/en/wels-datenbank/lda-nummern/`). Secondary cross-checks include PlanetCatfish, AquaInfo and other hobby lists. Trade-code sources are not substitutes for accepted-taxonomy, conservation, South African legal/provenance, husbandry or image-rights research.

Latest catalogue source commit: `e685d1139796f6332e74ff2aeaf780ec5f64373d`.


**Follow-up LDA completeness check:** A full identifier scan initially found three omissions (LDA19, LDA23 and LDA39). These have now been corrected: LDA19 is linked to the existing L340 record, and LDA23 (Otocinclus vittatus) plus LDA39 (unresolved Ancistrini) are now included. The latest scan finds every LDA identifier from 01 through 105, no duplicate `pleco-` record IDs, and 547 total `pleco-` research/catalogue IDs (not 547 unique accepted species). Latest catalogue source SHA: `a145d332739457813c94c04e1773baeaed3f0f3c`. This remains source verification, not a successful build or live deployment.


## Batch 002 — 50-item research transfer (working scope, 20 December 2026)

**Working scope:** source labels 21–70 in the Aqua Marindo/QPS master comparison, giving 50 source entries:
- Labels 21–40: existing `master-intake/verified-batch-02.md`.
- Labels 41–60: existing `master-intake/verified-batch-03.md`.
- Labels 61–70: first ten labels in `master-intake/verified-batch-04.md`.

This is the practical 50-item sequence for the requested Batch 002. The three original source files and their per-item evidence URLs remain the source trail. The separate `supplier/verified-lookup-batch-02.md` is a different seven-candidate quick-lookup batch and must not be confused with this 50-item sequence.

**Transfer rules**
- Retain all 50 source entries, including identity holds, conservation holds and species unsuitable for ordinary home aquaria. A hold is an information record, not a stocking recommendation.
- Reuse existing canonical candidates/profiles and aliases; do not create duplicates for synonyms, older combinations, spelling variants or trade labels.
- Keep source label, accepted/proposed identity, common name, source URLs and evidence notes together.
- Do not publish supplier stock, prices, quantities or commercial details.
- Mark every unknown field explicitly. Research candidates are not complete profiles or published profiles.

**Status update:** All 50 source entries have been transferred into `research/catalogue/master-intake/batch-002-organism-information.md`. The file now contains per-entry identity/status, preliminary aquarium/care and compatibility notes, reproduction notes, and source links carried forward from the original source files. `src/App.tsx` imports the dossier into the Research Library. This is a preliminary information-list transfer; several values and breeding details remain explicitly unconfirmed and require individual source verification before profile approval. Direct specialist pages were checked for 22 species and source-backed values corrected where available. Build run `50610880175` and Pages deployment run `50610880185` succeeded for commit `93e6837f6040798660885656f1caf8c236d8bffb`. Manual mobile/desktop verification and further research remain outstanding. Do not count any of these as completed/published profiles.


## Batch 1 — individual plant photographs and reuse checks (20 December 2026)

The first 20 freshwater plant records were checked for species-matched Commons photographs. **19 of 20** now have an individual image source, creator credit and reuse terms recorded in `src/data/plant-catalogue.ts`; the plant directory renders each available image with a creator credit and licence label. Source-file URLs remain in internal catalogue metadata and are not shown as source links on the plant cards.

- Reuse terms verified: 19 images (public-domain or Creative Commons files).
- No image added: Creeping Staurogyne (`Staurogyne repens`). The only species-matched Commons photo found in this pass still carries an unreviewed-file warning, so it remains undisplayed. Do not substitute a related species or an unreviewed Commons file.
- Notes are retained for the Java-moss trade-name/taxonomy ambiguity, the mixed Christmas-moss/Riccia photograph, the species-level rather than cultivar-specific Amazon Sword photograph, the Helanthium legal hold, and the low-resolution Aponogeton photograph.
- CC BY and CC BY-SA attribution is displayed with the image; the licence name links to the applicable licence text. Public-domain images show the author credit.

This is image-source and reuse-metadata progress only. It does not make any of the 20 plants a completed care profile, clear South African legal status, or approve sale/import/release guidance. Manual image rendering and mobile crop checks remain required.


Follow-up: the Dwarf Cryptocoryne photo was subsequently verified as a CC0 1.0 image by Pedro Gallego Guerrero and added from the Ondaqua image asset. The source page explicitly identifies the photograph and its CC0 licence. This brings Batch 1 to 19/20 image sources with recorded reuse terms.


## Batch 2 — individual plant images and reuse checks (20 December 2026)

The next 20 freshwater plant research previews now each have an image asset, internal source-page record, creator credit and reuse terms in `src/data/plant-catalogue.ts`. The existing plant card renderer displays the image with its credit and licence label. Source-page URLs are retained in internal metadata and are not shown as source links on the cards.

- Image sources and reuse terms recorded: 20/20.
- Creative Commons attribution/share-alike terms are shown with the relevant licence link; public-domain/CC0 assets retain their creator credit.
- Context notes distinguish botanical-garden, wild/emergent, flowering, low-resolution and illustration assets from submerged aquarium-growth photographs. In particular, the Marsh Barbel entry is not presented as proof that `Hygrophila auriculata` is an aquarium-suitable submerged plant.
- This batch's image work does not constitute a completed care profile or clear South African legal/sourcing status. Profile research, taxonomy, aquarium suitability and local regulatory checks remain separate tasks.


## Batch 3 — South African native wetland and pond plants (20 December 2026)

This batch contains 20 native/wetland research previews. **15/20** now have species-matched images with documented creator credits and reuse terms. The remaining seven stay undisplayed because no suitably licensed, species-matched image was established in this pass: Villarsia goldblattiana, Limosella longiflora, Monochoria africana, Schoenoplectiella articulata and Cyperus nitidus. Do not substitute copyrighted SANBI/PlantZAfrica images, herbarium scans, or related species.

- Image metadata is now passed through the shared `makePlant` builder, so subsequent native-plant batches can carry the same source, credit and licence fields without losing them during record construction.
- Context notes distinguish local South African photographs from overseas reference images, low-resolution files and habitat forms. Pauridia aquatica's source image is labelled by its former synonym `Spiloxene aquatica`, which is recorded as a synonym rather than treated as a separate species. Crinum campanulatum and Berula repanda now use CC0 iNaturalist photographs with creator credits recorded.
- These records remain research previews; an image does not establish aquarium suitability, cultivation method, legal collection status or sale/import permission.


Taxonomic reconciliation in this batch: Kew POWO's accepted names are used for Pontederia africana (formerly Monochoria africana), Schoenoplectiella articulata (formerly Schoenoplectus articulatus) and Cyperus nitidus (formerly Pycreus nitidus). Former names remain in searchable aliases. No unsupported common name is assigned to Pontederia africana.


## Run 852 verification repairs — 21 December 2026

Repairs are committed on `fix/verification-blockers-852` in `docs/VERIFICATION_FIX_RUN_852.md`. The L002 HTTP 403 image assignment was withdrawn pending reuse permission; its organism record remains. Dactylastele burnupi now uses an exact-taxon historic public-domain shell illustration instead of the blocked MNHN media endpoint. The image checker now retries 429/503 with exponential backoff and honours Retry-After. Live-image measurement now samples actual Puffers, Loaches and Cichlids category/detail routes rather than interpreting the water-type launcher as a catalogue page. Expected image assignments after the repair: 181 (down one intentionally); organism record count unchanged. Awaiting merge, a fresh main-branch workflow, live visual check and successful durable-baseline update. No deployment success is claimed yet.


## Stage 1 image verification repair — 2026-12-21

- Run #853 (`50865502167`) passed build, deployment and live verification, but its image-render result was under-scoped: the browser test visited only Puffers, Loaches and Cichlids and compared exact loaded URL strings.
- Repair branch: `fix/stage-1-image-verification`.
- Updated live verification to traverse all three water types, visible categories and groups, nested Catfish groups, and each compact organism detail entry; scroll lazy images into view; wait for image decode; and match assigned URLs by normalized origin/path.
- Report now separates per-record image assignments from unique URLs and records route coverage, details opened, rendered image elements, assigned URLs observed rendered, and assigned URLs not observed rendered.
- Image URL checks now use sequential GET range requests, a descriptive User-Agent, and numeric/date Retry-After handling. HTTP 429/503 remain inconclusive/unverified, not broken.
- Existing catalogue-inventory history and count-decrease checks are retained. No image assignment or organism count is removed by this repair.
- GitHub Actions updated to current major action versions to address the Node.js 20 deprecation warning; live verification has a 60-minute timeout.
- Run #853's research-image-discovery workflow scanned 645 records, found 139 eligible candidates but no licensed observations, then failed on a redundant manual Pages dispatch. The follow-up removes that dispatch and its extra permission because a main-branch push already triggers Pages automatically.
- First post-merge live attempt (`50884186982`) built and deployed successfully but the expanded verifier stopped at its overly specific Fresh Water button selector before catalogue traversal. Follow-up branch `fix/stage1-mobile-route-detection` uses the generic visible water-card selector, waits for network idle, and captures startup diagnostics/screenshot on failure.
- Full details and acceptance criteria: `docs/IMAGE_VERIFICATION_STAGE_1_FIX.md`.
- Status: **Implemented not yet verified**. PR #19 is merged; the first post-merge live traversal failed before opening catalogue routes. Follow-up build and live verification are required. Image coverage remains at the last measured GitHub-only baseline until new image assignments are separately researched and deployed.


### Stage 1 rate-limit efficiency follow-up

- The full live test was running longer than expected because the URL checker retried every rate-limited image URL. The next follow-up checks each URL once and applies a host-level cooldown after HTTP 429/503, recording the affected URLs as unverified rather than broken.
- Lazy-image decode wait is capped at five seconds; each URL request has a 12-second timeout.
- Branch: `fix/image-check-rate-limit-cooldown`. Status: **Implemented not yet verified**; PR/build/live verification pending.


## Marine plants and algae — Batch 18 (23 December 2026)

Four aquarium-oriented marine macroalgae records have been added to the canonical catalogue. All four have an image URL and recorded attribution/licence metadata; they remain research previews, not completed care profiles or stocking recommendations.

| Common name | Scientific identity | Image status | Notes |
|---|---|---|---|
| Spaghetti Algae | `Chaetomorpha sp.` | Image reuse terms verified | Photo is genus-level; exact trade specimen species is not claimed. |
| Red Gracilaria | `Gracilaria parvispora` | Image reuse terms verified | Commons image caption identifies the species in a planted marine aquarium. |
| Cactus Algae | `Halimeda opuntia` | Image reuse terms verified | Commons image caption identifies the species in a planted marine aquarium. |
| Sea Lettuce | `Ulva lactuca` | Image reuse terms verified | Commons image caption identifies the species in a marine coastal habitat. |

Source module: `src/data/marine-plant-catalogue.ts`.
Canonical routing: `plants-algae` / “Marine plants and algae”.
Live rendering: `src/App.tsx` now reads the canonical marine plant records and renders the photo, attribution, profile and care details instead of the former empty placeholder.
Outstanding: seagrasses are not yet populated; add only after species-specific aquarium suitability and a suitable live image are verified. Latest build/deploy/live verification remains pending for the newest repair commit.


## Base44 source-group crosswalk repair — 23 December 2026

The recovery pass found that the two apparently missing species already existed in the 655-entry Base44 source export and were imported into the GitHub canonical read model:

- `Betta macrostoma` — existing imported record `base44-6b2528a8d2451b7f9439a858`.
- `Polypterus senegalus` — existing imported record `base44-6b267c9b2162b5882c90d306`.

The temporary duplicate research-candidate additions were removed. Instead, `src/data/base44-import.ts` now attaches original grouped supplier rows to their existing canonical targets and reports the target IDs in the reconciliation audit. The six-species wild Betta group is fully crosswalked; other groups retain partial-review status where labels remain ambiguous. No organism records were duplicated or removed.


## Build, deployment and live verification — Base44 source-group crosswalk (23 December 2026)

- Merged main commit: `5973595a70671013f55df070fa4ad342161ba304`.
- PR build/type-check and Base44 safeguard passed for the final repair branch commit `4890132428448aff76a8a21d7cdbb11ff7141b73`; run: https://github.com/spanseg-gif/AA/actions/runs/51389708473.
- The safeguard confirmed all 655 CatalogueEntry rows and 114 FishProfile rows are accounted for, with zero unaccounted rows. The 18 grouped source-only review rows are now 17: the wild Betta group is fully crosswalked to six existing canonical records. The importer-only test harness reported 565 added, 73 merged and 17 source-only-review CatalogueEntry dispositions; these are reconciliation harness counts with no pre-existing canonical inputs, not the live app's total catalogue count.
- GitHub Pages deployment run https://github.com/spanseg-gif/AA/actions/runs/51389865170 completed successfully: build/package, publish and live homepage/bundle/deployed-commit verification all passed.
- Live app: https://spanseg-gif.github.io/AA/.
- Remaining 17 source-group rows are still partial or held. Do not mark the 655-entry Base44 reconciliation fully resolved until each residual label is either matched, excluded under the aquarium-only scope, or explicitly retained as unresolved with provenance.


## Base44 source-group identity recovery — 23 December 2026

- Added seven research-only candidates from exact supplier OCR: five named `Parosphromenus` species, `Gastromyzon punctulatus` (Spotted Borneo Sucker), and genus-level `Ancistrus sp.` (Brushmouth trade label).
- Crosswalked the koi variety group to existing `cyprinus-carpio`; aquarium suitability remains held because koi are pond fish.
- Identified Soldier Croaker as `Nibea soldado`; maximum size and coastal/estuarine ecology do not establish home-aquarium suitability, so no stocking profile was created.
- Preserved unresolved supplier fragments rather than inventing identities: the Cherry Spotted Pygmy Licorice Gourami, shortbody red rainbowfish, generic Borneo Hillstream, generic pencilfish and hatchetfish, mixed snail/shrimp varieties, and remaining group fragments.
- New candidates have no image assignments; image search/rights verification is a separate task. All are research candidates, not completed profiles or compatibility inputs.
- Source-only review queue remains open; no claim of full 655-entry resolution is made.


## Aquarium-only scope exclusions — 23 December 2026

- Branch: `base44-scope-exclusions-2026-12-23`.
- Corrected the Base44 reconciliation importer so source entries outside AA's aquarium-only scope are explicitly accounted for without being imported or attached to an aquarium organism.
- Koi group `6b229f637a3bf58651461bb5`: Butterfly, Sanke and Showa are pond koi varieties. Removed the incorrect crosswalk to the generic `cyprinus-carpio` research candidate; disposition is now `excluded-scope`.
- Soldier Croaker `6b229cb5cfdb53cbafb26204`: identified as `Nibea soldado`, a large coastal/estuarine fish with no established home-aquarium suitability; disposition is now `excluded-scope`.
- Both original Base44 source rows remain preserved with explicit exclusion reasons and are skipped by the public organism importer.
- The 17 remaining source-only-review rows reduce first to 15 through two scope exclusions, then to 14 when the exact Brushmouth Pleco label is resolved to the existing `ancistrus-sp` genus-level candidate. All 655 source entries remain accounted for: 14 source-only-review, two excluded-scope, and two resolved source-group rows (wild Betta and Brushmouth). This is not a claim that the remaining 14 are fully resolved.
- Updated `scripts/verify-base44-import.mjs` to assert excluded rows have a reason, no catalogue target, and no imported public record.
- Exact supplier OCR remains preserved in `src/data/base44-source-export.json`; no price or stock alignment was inferred.
- PR #26 merged as `c4e3d84b676b17fcda87a27bef7c06b695aa00ee` after build/type-check and Base44 safeguard passed (PR run: https://github.com/spanseg-gif/AA/actions/runs/51424184451).
- Deployment and live verification passed for the merge commit: https://github.com/spanseg-gif/AA/actions/runs/51424378656.


## Follow-up crosswalk checkpoint — 23 December 2026

- Exact supplier OCR label “Brushmouth Pleco” now resolves to the existing `ancistrus-sp` research candidate at genus level. The research record's aliases and caution explicitly support this generic identification; no species-level name was invented.
- `BASE44_SOURCE_GROUP_TARGETS` now counts configured canonical crosswalks as merged dispositions when the row is not otherwise held for review. The verification script checks targets against the imported records and the canonical research source IDs.
- Current disposition expected for the 18 historical rows: 2 resolved/merged (wild Betta and Brushmouth), 14 source-only-review (partial/ambiguous groups), and 2 excluded-scope (koi and Soldier Croaker); 0 unaccounted.
- The latest PR verifier run will determine whether these changes are ready to merge. Deployment remains pending until after merge.


## Final verification checkpoint — 23 December 2026

- Main commit containing scope-exclusion and Brushmouth crosswalk repairs: `c4e3d84b676b17fcda87a27bef7c06b695aa00ee`.
- PR: https://github.com/spanseg-gif/AA/pull/26.
- Build/type-check and reconciliation safeguards: passed; https://github.com/spanseg-gif/AA/actions/runs/51424184451.
- Reconciliation test totals: 655 source entries, 114 legacy fish profiles, 0 unaccounted source rows; CatalogueEntry dispositions 565 added / 74 merged / 14 source-only-review / 2 excluded-scope.
- The 14 source-only-review rows are still partial or unresolved groups; no full Base44 reconciliation claim is made.
- GitHub Pages build/package, publish and live homepage/bundle/exact deployed-commit smoke test: passed; https://github.com/spanseg-gif/AA/actions/runs/51424378656.
- Live application: https://spanseg-gif.github.io/AA/.
- No catalogue organism record was added or deleted in this repair; the two exclusions are omitted from the public importer, and the Brushmouth source group is linked to the existing genus-level `ancistrus-sp` candidate.


## Corydoras source-group expansion — 23 December 2026

- Re-read the preserved Part 4/5 OCR and confirmed exact common-name matches for Peppered Cory (`hoplisoma-paleatum`), Bandit Cory (`hoplisoma-metae`) and Flag-tailed Panda Cory (`hoplisoma-oiapoquense`).
- Added these existing candidate IDs to the Corydoras group provenance crosswalk alongside Sterbai and Pygmy Cory.
- Kept ambiguous names unassigned: generic Leopard Cory (cannot distinguish `H. julii` from `H. trilineatum`), Red Laser Cory, Emerald Brochis and the species identity of the Venezuela Orange trade form.
- No new organism records or category changes. The Corydoras source group remains partial because several labels still require image/source confirmation.
- PR #27 merged as `c03f96218bdf6498eb68294b39b0d78aad9d164f`; build, type-check and Base44 reconciliation safeguards passed (run: https://github.com/spanseg-gif/AA/actions/runs/51424955882).
- Deployment and live verification passed for the merge commit (run: https://github.com/spanseg-gif/AA/actions/runs/51425145837).


## Corydoras crosswalk final checkpoint — 23 December 2026

- PR #27: https://github.com/spanseg-gif/AA/pull/27.
- Merged main commit: `c03f96218bdf6498eb68294b39b0d78aad9d164f`.
- Build/type-check and Base44 reconciliation safeguards: passed; https://github.com/spanseg-gif/AA/actions/runs/51424955882.
- GitHub Pages build/package, publish and live homepage/bundle/exact deployed-commit verification: passed; https://github.com/spanseg-gif/AA/actions/runs/51425145837.
- Corydoras source-group provenance now includes exact matches for Sterbai, Pygmy, Peppered, Bandit and Flag-tailed Panda Cory candidates. Generic Leopard Cory, Red Laser Cory, Emerald Brochis and Venezuela Orange species identity remain unassigned pending better evidence.
- No new organism records, no duplicate species and no category changes. The mixed Corydoras source row remains one of the 14 source-only-review entries until the residual labels are resolved.
- Live app: https://spanseg-gif.github.io/AA/.


### Batch 16 — Brackish and estuarine fish

Ten fish were added to the canonical GitHub register with research-incomplete profiles: African scat, Duncker's river garfish, Zebra blenny, Javanese ricefish, Gulf killifish, Feathered river garfish, Jarbua terapon, New Guinea tiger perch, Paradise threadfin and Indian ricefish. Natural freshwater and marine occurrences remain cross-tagged where supported; brackish tolerance is not treated as proof that a freshwater-only fish belongs in the brackish catalogue. Full profile evidence and unresolved items are recorded in the fish research profile source and References section. The canonical fish listing count is now 762; deployment verification is pending.


## Brackish fish Batch 10 — 28 December 2026

- Added ten new estuary-associated fish identities to the GitHub-only canonical fish register: Kappie Blenny, Super Klipfish, River Goby, Naked Goby, Knysna Sandgoby, Cape Halfbeak, Prison Goby, Short-tailed Pipefish, Longsnout Pipefish and Speartail Goby.
- Connected ten research-incomplete profiles through `src/data/fish-research-profiles.ts`. Each profile has twelve research sections, ten distinct Feeding fields, References consolidated at the bottom, common-name-first identity and explicit unresolved care/legal/image items.
- Water-type assignments follow documented natural occurrence and life stages: register totals are now 802 unique fish records, 734 freshwater assignments, 63 brackish assignments, 39 marine assignments and 54 water-type-pending records (water assignments overlap).
- No exact-identity reusable images were cleared; reserved photo slots are 802 and cleared fish image assignments remain 27.
- Added runtime inventory validation, regression coverage and deployment smoke-test expectations for 802 records.
- Batch 09 deployment is confirmed successful (run `52180895319`); Batch 10 build, deployment and live verification are pending.
- All ten Batch 10 profiles remain research-incomplete and are not stocking approvals. South African legal/import/collection status is not confirmed; Naked Goby has an older local permit warning requiring current official confirmation.
- Live app: https://spanseg-gif.github.io/AA/.


## Brackish fish Batch 11 — 28 December 2026

- Added ten new canonical brackish/estuary-associated fish records after checking the GitHub-only register: Bot River Klipfish, Baldy, Barehead Goby, Blackthroat Goby, Tropical Sand Goby, Belly Pipefish, Eyebrow Goby, Shadow Goby, Bearded Eelgoby and Bellybarred Pipefish.
- Connected ten research-incomplete profiles with twelve sections, ten distinct Feeding fields, bottom-only References, species-specific evidence and explicit unresolved captive-care items.
- Conservation and safety controls: Bot River Klipfish is Endangered and not a stocking recommendation; Blackthroat Goby has a historical Endangered assessment and very limited local records; Tropical Sand Goby is historically rare locally; Shadow Goby has tetrodotoxin in skin and internal organs. Eyebrow Goby South African locality confirmation remains outstanding.
- No exact-identity licensed images cleared. Current South African legal/import/collection requirements remain unverified.
- GitHub register: 802 → 812 unique canonical fish records. Water-type assignments: 735 freshwater, 73 brackish, 44 marine and 54 pending (overlapping). Photo slots 812; cleared fish image assignments remain 27.
- Runtime inventory validation, regression coverage and deployment smoke-test expectations updated to 812. Build, deployment and live verification are pending.
- Live app: https://spanseg-gif.github.io/AA/.


## Batch 11 deployment retry checkpoint — 28 December 2026

- The initial Actions run for commit `f64ea3f3c35dd90d8b1e77dfa18bc8eac1a9573d` (run #1817, ID `52183911371`) completed with conclusion **cancelled**. It did not produce a successful build/deployment/live-verification result.
- Batch 11 remains **Implemented not yet verified**. The ten records and research-incomplete profiles remain in the GitHub source; no claim of public deployment is made.
- This is one follow-up commit to trigger a clean main-branch deployment attempt. Do not start another batch until this run completes successfully and the live app is checked.
- Acceptance: build/type-check and catalogue regression checks pass; Pages publish succeeds; live smoke test confirms the deployed commit and app startup; then inspect the Brackish Water catalogue for the ten Batch 11 entries.


## Canonical identity reconciliation — L392 / L513 (28 December 2026)

- Specialist species references confirm Ancistrus sp. L392 and L513 refer to the same Gold Star Bristlenose identity. L392 and L513 are now one canonical catalogue entry, keyed as `pleco-l392`.
- The Madre de Dios (L392) and Las Piedras (L513) locality provenance is retained in the profile and searchable aliases. The separate `pleco-l513` row and duplicate research candidate have been removed; `L513`, `Gold Star Pleco` and `Las Piedras Bristlenose` resolve to `pleco-l392`.
- Canonical fish inventory: **812 → 811**. Freshwater assignments: **736 → 735**; brackish 73, marine 44 and water-type-pending 54 remain unchanged. Photo slots: **812 → 811**. Cleared fish image assignments remain 27; no image has been newly cleared by this reconciliation.
- This is a duplicate identity merge, not a deletion of a distinct species. L392 and L513 will not appear as separate listings.


## Brackish Fish Batch 12 checkpoint — 28 December 2026

- Added ten new GitHub catalogue identities: River Pipefish, Cape Moony, White Sea Catfish, Southern Mullet, Striped Mullet, Evenfin Pursemouth, Spotted Grunter, Cape Stumpnose, River Bream and Longspine Glassy.
- Researched natural distribution, estuary use, life-stage habitat, available adult size, diet and reproduction. Field salinity records remain distinct from captive water targets; unknown captive requirements are explicitly unresolved.
- River Pipefish is Endangered and confined to a few South African estuaries; no collection or routine stocking recommendation. Large adult species are marked unsuitable for routine community aquariums or not assessed where evidence is insufficient.
- All ten profiles remain research-incomplete, include twelve sections and ten distinct Feeding fields, and have references consolidated at the bottom. No exact-identity licensed image cleared; South African legal status remains unverified.
- GitHub-only inventory: **811 → 821** unique canonical fish records. Water-type assignments: **735 freshwater, 83 brackish, 52 marine, 54 pending** (overlapping); photo slots 821; cleared fish image assignments remain 27.
- Status: **Implemented not yet verified**. Await build, deployment, live smoke test and visible catalogue check before Batch 13.


## 29 December 2026 — Brackish profile completion Batch 15

Fourteen research-incomplete profiles were connected to existing canonical fish rows. No new catalogue identities were added. A taxonomic duplicate was resolved: *Ambassis productus* is a junior synonym of *Ambassis ambassis*, so the Longspine Glassy row was removed and both names are searchable aliases on the single Commerson’s Glassy record. The Snakehead gudgeon scientific spelling was corrected to *Giuris margaritaceus* without changing its ID. Cape moony, Southern mullet and River bream no longer receive freshwater-primary placement; estuarine juvenile use and broad salinity tolerance remain described in their research profiles. The genus-level *Brachygobius* placeholder remains Not assessed. Inventory: 836 unique fish, 796 freshwater, 105 brackish and 62 marine assignments; no new images were uploaded or cleared. Build, deployment and automated live verification passed in workflow [#52482495579](https://github.com/spanseg-gif/AA/actions/runs/52482495579), deployed commit `47d2d4d3e7a98631ea1deb14f4517b8353e17f12`. Individual new detail pages were not each opened; no images were uploaded or assigned.
\n\n## Brackish fish Batch 17 — 29 December 2026\n\n- Added 15 distinct estuarine/brackish fish identities after exact-ID and scientific-name checks against the 836-row GitHub canonical inventory: Wilson's Mangrovegoby (*Mugilogobius wilsoni*), Drain Mangrovegoby (*M. rivulus*), Beachrock Mangrovegoby (*M. littoralis*), Blackspot Mangrovegoby (*M. stigmaticus*), Bluespot Goby (*Pseudogobius olorum*), Northern Snubnose Goby (*P. aquilonius*), Chinstripe Goby (*Stenogobius genivittatus*), Speckled Goby (*Redigobius bikolanus*), Rhinohorn Goby (*R. balteatus*), Spotfin Goby (*R. chrysosoma*), Buru Glass Perchlet (*Ambassis buruensis*), Banded-tail Glassy Perchlet (*A. urotaenia*), Flag-tailed Glass Perchlet (*A. miops*), Puntang Goby (*Exyrias puntang*) and Long-spined Glass Perchlet (*Ambassis interrupta*).\n- Each new ID has a twelve-section research-incomplete profile, ten distinct Feeding fields, bottom-of-profile references, explicit unknowns, and a separate community-suitability assessment. Captive salinity is not inferred from wild records.\n- Cross-water assignments reflect documented natural occurrence and life stages. The 15 additions produce 851 unique fish rows, 807 freshwater, 120 brackish and 71 marine assignments (overlapping); zero pending water classifications. Existing image records were not modified; no new images were assigned or cleared.\n- Wilson's Mangrovegoby has published captive spawning observations; Bluespot Goby has published nest/egg guarding observations. For the remaining species, unverified captive breeding and fry-rearing details remain explicitly open. The Redigobius bikolanus species group is flagged for taxonomic review.\n- Status: Completed & verified. Regression, type-check, production build, GitHub Pages deployment, live-site checks and all 15 Batch 17 detail pages passed in workflow #2267 (verification commit 89bedc89c51c6301bfb3eb364ccba1995b723d35; deployed application commit d057d733e3db33b9444b6f8da557014dd968f2f7).\n