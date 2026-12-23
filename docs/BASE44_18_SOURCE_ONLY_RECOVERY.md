# Base44 source-only recovery — 18 records

Updated: 2026-12-23  
Canonical project: `spanseg-gif/AA`  
Source archive: `src/data/base44-source-export.json`  
Rule: retain the original Base44 IDs and provenance; map only identities supported by the preserved source. Trade strains, sex/pair listings and size grades are not separate species. No supplier prices or shop links are imported.

## Reconciliation register

| Base44 source ID | Preserved source label | GitHub disposition | Resolution |
|---|---|---|---|
| `6b229f637a3bf58651461bab` | Other fishes — mudskipper, bumblebee goby, glass knifefish and goby fragments | Crosswalk the bumblebee goby and glass knifefish labels to existing canonical records `brachygobius-sp` and `eigenmannia-virescens`. Mudskipper remains outside AA aquarium scope; other goby fragments are unresolved. | Partial; known identities linked, residual fragments held |
| `6b229f637a3bf58651461baf` | Black Thorn Nerite, Horn Nerite, Sulawesi King Snail, Antenna Snail and Zebra Sun Snail | Part 5 OCR explicitly contains these labels. Only **Horn Nerite** is crosswalked to existing `clithon-diadema` (whose research aliases include Horned nerite). Black Thorn Nerite, Sulawesi King, Antenna and Zebra Sun remain unresolved; do not assign a shared species. | Partial; one exact trade label linked, four labels held |
| `6b229f637a3bf58651461bad` | Assorted and shortbody red rainbowfish | Retain as supplier forms; species identity not established by this OCR label. Do not create species from colour/body-form wording. | Held for source-image identification |
| `6b229f637a3bf58651461bac` | Halfbeaks and Cuvier's Bichir (including albino) | Cuvier's Bichir is linked to the existing imported canonical record `base44-6b267c9b2162b5882c90d306` (`Polypterus senegalus`); albino is a morph, not a second species. Halfbeak remains unresolved. | Partial; bichir linked, halfbeak held |
| `6b229f637a3bf58651461ba4` | Licorice Gouramis — Parosphromenus group, including parvulus | Added five separate research candidates from explicit names: `P. filamentosus`, `P. gunawani`, `P. linkei`, `P. ornaticauda` and `P. parvulus`. The damaged “Cherry Spotted Pygmy Licorice Gourami” and other fragments remain unassigned. | Partial; five identities allocated, residual fragment held |
| `6b229f637a3bf58651461ba2` | Wild Betta — dimidiata, foerschi, macrostoma, rubra, rutilans and uberis | All six identities are already represented: five research candidates (`betta-dimidiata`, `betta-foerschi`, `betta-rubra`, `betta-rutilans`, `betta-uberis`) plus the existing imported canonical record `base44-6b2528a8d2451b7f9439a858` (`Betta macrostoma`). The group row is crosswalked to all six; no duplicate candidate is created. | Resolved and merged to six existing canonical records; profile completion remains separate |
| `6b229f637a3bf58651461bb5` | Koi — Butterfly, Sanke and Showa size grades | Excluded from the aquarium organism catalogue. These are ornamental koi varieties of `Cyprinus carpio` requiring pond-scale long-term housing. The source row is retained with an explicit scope-exclusion reason; it is not attached to the common-carp aquarium candidate. | Excluded — out of aquarium scope |
| `6b229f637a3bf58651461bae` | Poso/Sulawesi Rabbit Snails and colour forms | Linked to the existing Tylomelania-group record `base44-6b2528c7c27270b1e0ecb5a7`. Poso/locality and colour labels remain forms within the unresolved Tylomelania group, not separate species. | Partial; genus-group record linked, species held |
| `6b229f637a3bf58651461bb1` | Atya Singapore Bamboo Shrimp | Linked to existing Bamboo Shrimp candidate `base44-6b229c3581c5757406cde868` (`Atyopsis moluccensis`). The OCR supplier spelling is retained as provenance, not used to create another taxon. | Linked to existing candidate; source wording still needs image confirmation |
| `6b229f637a3bf58651461bb2` | Blue Dwarf and Mexican Orange/Green Dwarf Crayfish | All three trade labels remain unresolved. No crosswalk to `Cambarellus diminutus` or `C. patzcuarensis` is supported by the preserved OCR alone; specimen or reliable source-image evidence is required. | Held for identity verification; no species crosswalk |
| `6b229f637a3bf58651461bb0` | Cherry, Black Coco Cherry, Blue Pearl, Blue Rili, Chocolate Cherry, Yellow Cherry, Orange Sunkist Cherry, Red and Sakura shrimp forms | Link the clearly named Cherry/Cherry-colour forms to existing `Neocaridina davidi` record `base44-6b229c3581c5757406cde862`. Blue Pearl remains unassigned because AA research documents conflicting trade identifications (`N. palmata` / `N. zhangjiajiensis`); Black Coco remains unresolved. Do not create morph-level species. | Partial; Neocaridina portion linked, ambiguous trade forms held |
| `6b229eaae1f555314a562a0c` | Tropheus supplier variety group | Link the identifiable Tropheus locality/colour forms provisionally to the existing `Tropheus moorii` record `base44-6b2671f716ddc45e36c5adf0`. The Duboisi fragment may be a different taxon and “Venustus” is not assigned to Tropheus; both remain held. | Partial; one existing taxon linked, fragments held |
| `6b229eaae1f555314a5629f9` | Angelfish supplier variety group | Crosswalk common angelfish forms to `pterophyllum-scalare` and the clearly identified true Altum entry to `pterophyllum-altum`. “Peru Altum” and “Altum Albino” trade labels remain provisional; do not assume they are true P. altum. | Partial; core taxa linked, ambiguous trade labels held |
| `6b229e6db036b8ede7aa59ce` | Discus supplier variety group | Link the group to the existing imported discus record `base44-6b2671a719d46622c9672504` (`Symphysodon aequifasciatus`) as a provisional parent match. Exact strain labels and possible alternative species remain unverified. | Partial; existing discus record linked, strains held |
| `6b229ef6a0323e013649c593` | Brushmouth Pleco | The exact generic trade label “Brushmouth Pleco” matches the existing genus-level research candidate `ancistrus-sp` (`Ancistrus sp.`). No species or L-number is inferred; it remains distinct from species-level `Ancistrus temminckii`. | Resolved at genus level; no duplicate record created |
| `6b229ef6a0323e013649c58a` | Borneo Hillstream Loach / Borneo Sucker | Added `gastromyzon-punctulatus` for the explicit “Spotted Borneo Sucker” fragment, supported by GBIF and FishBase. The separate generic “Borneo Hillstream” label remains unresolved because common trade names cover multiple species and mixed shipments. | Partial; one named species allocated, generic label held |
| `6b229ef6a0323e013649c57f` | Corydoras unresolved supplier group | Link exact supplier labels to existing records: Sterbai → `hoplisoma-sterbai`; Pygmy Cory → `gastrodermus-pygmaeus`; Peppered Cory → `hoplisoma-paleatum`; Bandit Cory → `hoplisoma-metae`; Flag-tailed Panda Cory → `hoplisoma-oiapoquense`. Preserve existing Base44 entries for Albino Sterbai, Sterbai Corydoras and Venezuela Orange under their original IDs. Do not assign the generic Leopard Cory label to `H. julii` or `H. trilineatum` without identification; Red Laser, Emerald Brochis and other damaged labels remain unresolved. | Partial; identifiable records crosswalked, remaining labels held |
| `6b229ef6a0323e013649c574` | Pencilfish unresolved | The preserved supplier text is OCR-damaged around the pencilfish names and does not securely establish Beckford's pencilfish. Keep generic and damaged labels unresolved; do not force a match to `Nannostomus beckfordi`. | Held for source-image identification |
| `6b229ef6a0323e013649c56f` | Hatchetfish unresolved | The supplier label is only “Hatchet fish”; it does not identify `Gasteropelecus sternicla` or another species. Keep it unresolved. | Held for source-image identification |
| `6b22afe4e64ed8e9a6fdda0c` | Sea Hare | Retain as a marine mollusc family-level record (`Aplysiidae`); do not classify as freshwater snail. Species-specific suitability and care remain unverified. | Correct category/domain; hold from stocking advice |
| `6b229cb5cfdb53cbafb26204` | Soldier Croaker | Identified as `Nibea soldado`, a large coastal/estuarine croaker reported up to about 60 cm standard length. No suitable home-aquarium case is established; excluded from the aquarium organism catalogue while preserving the original supplier label and provenance. | Excluded — out of aquarium scope |

## Recovery result

- All 18 original source IDs are explicitly represented in this register.
- Existing GitHub research candidates are matched rather than duplicated.
- The aquarium-only scope is applied: the mudskipper fragment is not restored as an aquarium organism.
- The remaining OCR-damaged and ambiguous labels are preserved for follow-up instead of being silently discarded or assigned invented species.
- This register is a reconciliation aid, not a claim that all associated care profiles, images, licences or South African regulatory checks are complete.


## Source-group crosswalk repair — 23 December 2026

The grouped Base44 source rows are now cross-referenced to existing canonical records rather than duplicated as new species. The wild Betta group is fully allocated to six existing canonical records: five GitHub research candidates plus the existing imported `Betta macrostoma` record (`base44-6b2528a8d2451b7f9439a858`). It is therefore removed from the source-only review list.

Known partial allocations are also recorded for the mixed fish, snail, bichir, shrimp, Tropheus, angelfish, discus and Corydoras groups. Their original group rows remain in source-only review because some labels are still ambiguous or unallocated. Koi, generic pencilfish, generic hatchetfish, Brushmouth Pleco, Borneo Hillstream Loach, Sea Hare and Soldier Croaker remain held for the reasons stated above.

No duplicate Betta macrostoma or Polypterus senegalus research candidate was created. Both species already exist as Base44-imported canonical records. Their exact source group IDs are now attached to those existing records as provenance.


## Identity recovery update — 23 December 2026

The preserved supplier OCR was re-read before allocating names. Seven matching research-candidate records were confirmed as already present in GitHub and reused; no duplicate candidates were added:

- Five separate licorice gouramis: `Parosphromenus filamentosus`, `P. gunawani`, `P. linkei`, `P. ornaticauda` and `P. parvulus`.
- Spotted Borneo sucker: `Gastromyzon punctulatus`, kept distinct from the still-ambiguous generic Borneo Hillstream label.
- Brushmouth Pleco: a genus-level `Ancistrus sp.` placeholder only; no species is guessed.

The koi variety group is not crosswalked to the common-carp aquarium candidate: koi require pond-scale long-term housing and are explicitly excluded from the aquarium-only catalogue. Soldier Croaker is identified as `Nibea soldado`, but its large size and coastal/estuarine ecology do not support home-aquarium inclusion; it is also explicitly excluded. Both original source rows remain in the audit with `excluded-scope` dispositions and written reasons.

The Parosphromenus source also contains “Cherry Spotted Pygmy Licorice Gourami”; this damaged trade label is deliberately not assigned to any one of the five named species. The source-only review queue remains open for unresolved fragments, identity and scope decisions. All seven new candidates are research-only and have no image assigned until a species-matched reusable image is verified.


## Aquarium-scope disposition correction — 23 December 2026

The exact preserved supplier transcriptions confirm the koi group is Butterfly/Sanke/Showa koi size and pattern forms, and the Soldier Croaker label resolves to `Nibea soldado`. Neither is suitable for AA's aquarium-only organism catalogue on the available evidence. Both are now recorded as explicit `excluded-scope` dispositions rather than unresolved aquarium candidates. They are not imported, not attached to other aquarium records, and their original source IDs and exclusion reasons remain auditable.

The earlier note saying koi was crosswalked to `cyprinus-carpio` is superseded: that crosswalk has been removed to avoid implying that pond koi is an aquarium organism.


## Additional confirmed source-row resolution — 23 December 2026

The original Part 4/5 transcription confirms the exact supplier label “Brushmouth Pleco”. It is now resolved to the pre-existing `ancistrus-sp` research candidate because that record is explicitly genus-level and lists Brushmouth Pleco as an alias. This is a valid generic-level match; no species or L-number is inferred. The source row is no longer in source-only review, and no duplicate record was created.


## Corydoras source-row crosswalk expansion — 23 December 2026

The original Part 4/5 supplier transcription names several Corydoras directly. The source group is now cross-referenced to existing candidates for the exact labels Peppered Cory (`Hoplisoma paleatum`), Bandit Cory (`Hoplisoma metae`) and Flag-tailed Panda Cory (`Hoplisoma oiapoquense`), in addition to Sterbai and Pygmy Cory already crosswalked.

Ambiguous labels remain unassigned:
- “Leopard Cory” is not enough to distinguish `Hoplisoma julii` from the frequently confused `H. trilineatum`.
- “Red Laser Cory” does not establish a species-level identity.
- “Emerald Brochis” is not assigned to a guessed Brochis species.
- “Venezuela Orange” remains attached to its existing supplier record while its species-level identity is reviewed; do not force a colour-form label into a scientific name.

This expands the provenance links only. It does not create duplicate records, change category structure, or mark the Corydoras source group fully resolved.


## Snail and shrimp crosswalk correction — 23 December 2026

The PR #28 validation passed and the repair was merged to `main` as `e0c4fb2`. A final documentation check caught an outdated sentence in the recovery table: the Blue Dwarf crayfish was described as provisionally linked even though the corrected importer deliberately removed that unsupported crosswalk. The table now records Blue Dwarf and the Mexican Orange/Green forms as unresolved, with no species assignment. This is a documentation correction only; it does not add or remove organism records.
