# Base44 source-only recovery — 18 records

Updated: 2026-12-23  
Canonical project: `spanseg-gif/AA`  
Source archive: `src/data/base44-source-export.json`  
Rule: retain the original Base44 IDs and provenance; map only identities supported by the preserved source. Trade strains, sex/pair listings and size grades are not separate species. No supplier prices or shop links are imported.

## Reconciliation register

| Base44 source ID | Preserved source label | GitHub disposition | Resolution |
|---|---|---|---|
| `6b229f637a3bf58651461bab` | Other fishes — mudskipper, bumblebee goby, glass knifefish and goby fragments | Crosswalk the bumblebee goby and glass knifefish labels to existing canonical records `brachygobius-sp` and `eigenmannia-virescens`. Mudskipper remains outside AA aquarium scope; other goby fragments are unresolved. | Partial; known identities linked, residual fragments held |
| `6b229f637a3bf58651461baf` | Black/Zebra Thorn Nerites, Sulawesi King, Antenna and Zebra Sun Snails | Link the thorn/horn nerite wording to existing candidate `clithon-diadema` only where the label fits. Sulawesi King, antenna and Zebra Sun Snail labels remain unresolved; do not merge them into one snail taxon. | Partial; one identity linked, other snail labels held |
| `6b229f637a3bf58651461bad` | Assorted and shortbody red rainbowfish | Retain as supplier forms; species identity not established by this OCR label. Do not create species from colour/body-form wording. | Held for source-image identification |
| `6b229f637a3bf58651461bac` | Halfbeaks and Cuvier's Bichir (including albino) | Cuvier's Bichir is linked to the existing imported canonical record `base44-6b267c9b2162b5882c90d306` (`Polypterus senegalus`); albino is a morph, not a second species. Halfbeak remains unresolved. | Partial; bichir linked, halfbeak held |
| `6b229f637a3bf58651461ba4` | Licorice Gouramis — Parosphromenus group, including parvulus | Added five separate research candidates from explicit names: `P. filamentosus`, `P. gunawani`, `P. linkei`, `P. ornaticauda` and `P. parvulus`. The damaged “Cherry Spotted Pygmy Licorice Gourami” and other fragments remain unassigned. | Partial; five identities allocated, residual fragment held |
| `6b229f637a3bf58651461ba2` | Wild Betta — dimidiata, foerschi, macrostoma, rubra, rutilans and uberis | All six identities are already represented: five research candidates (`betta-dimidiata`, `betta-foerschi`, `betta-rubra`, `betta-rutilans`, `betta-uberis`) plus the existing imported canonical record `base44-6b2528a8d2451b7f9439a858` (`Betta macrostoma`). The group row is crosswalked to all six; no duplicate candidate is created. | Resolved and merged to six existing canonical records; profile completion remains separate |
| `6b229f637a3bf58651461bb5` | Koi — Butterfly, Sanke and Showa size grades | Crosswalk the ornamental koi forms to existing research candidate `cyprinus-carpio` (common carp). Butterfly, Sanke and Showa are variety/pattern forms, not separate species. Keep the source row under review because koi are pond fish and are not suitable for ordinary long-term aquarium stocking. | Partial; taxon matched, aquarium-scope decision retained |
| `6b229f637a3bf58651461bb0` | Cherry, Black Coco, Blue Pearl, Blue Rili, Chocolate, Yellow Fire, Orange Sunkist, Red and Sakura shrimp forms | Link the Cherry shrimp portion to the existing `Neocaridina davidi` record `base44-6b229c3581c5757406cde862`. Other colour/trade labels remain unresolved where they may represent different species; do not force them all into Neocaridina. | Partial; Cherry shrimp linked, other variants held |
| `6b229eaae1f555314a562a0c` | Tropheus supplier variety group | Link the identifiable Tropheus locality/colour forms provisionally to the existing `Tropheus moorii` record `base44-6b2671f716ddc45e36c5adf0`. The Duboisi fragment may be a different taxon and “Venustus” is not assigned to Tropheus; both remain held. | Partial; one existing taxon linked, fragments held |
| `6b229eaae1f555314a5629f9` | Angelfish supplier variety group | Crosswalk common angelfish forms to `pterophyllum-scalare` and the clearly identified true Altum entry to `pterophyllum-altum`. “Peru Altum” and “Altum Albino” trade labels remain provisional; do not assume they are true P. altum. | Partial; core taxa linked, ambiguous trade labels held |
| `6b229e6db036b8ede7aa59ce` | Discus supplier variety group | Link the group to the existing imported discus record `base44-6b2671a719d46622c9672504` (`Symphysodon aequifasciatus`) as a provisional parent match. Exact strain labels and possible alternative species remain unverified. | Partial; existing discus record linked, strains held |
| `6b229ef6a0323e013649c593` | Brushmouth Pleco | Added genus-level candidate `ancistrus-sp` (`Ancistrus sp.`) for the bristlenose-type trade label. No species or L-number is inferred; keep it separate from species-level `Ancistrus temminckii`. | Partial; genus-level identity allocated, species unresolved |
| `6b229ef6a0323e013649c58a` | Borneo Hillstream Loach / Borneo Sucker | Added `gastromyzon-punctulatus` for the explicit “Spotted Borneo Sucker” fragment, supported by GBIF and FishBase. The separate generic “Borneo Hillstream” label remains unresolved because common trade names cover multiple species and mixed shipments. | Partial; one named species allocated, generic label held |
| `6b229ef6a0323e013649c57f` | Corydoras unresolved supplier group | Link explicit Sterbai and Pygmy identities to `hoplisoma-sterbai` and `gastrodermus-pygmaeus`; preserve existing Base44 entries for Albino Sterbai, Sterbai Corydoras, Venezuela Orange and Red Laser under their original IDs. Other damaged labels remain unresolved; no unsupported species assignment. | Partial; identifiable records crosswalked, remaining labels held |
| `6b229ef6a0323e013649c574` | Pencilfish unresolved | The preserved supplier text is OCR-damaged around the pencilfish names and does not securely establish Beckford's pencilfish. Keep generic and damaged labels unresolved; do not force a match to `Nannostomus beckfordi`. | Held for source-image identification |
| `6b229ef6a0323e013649c56f` | Hatchetfish unresolved | The supplier label is only “Hatchet fish”; it does not identify `Gasteropelecus sternicla` or another species. Keep it unresolved. | Held for source-image identification |
| `6b22afe4e64ed8e9a6fdda0c` | Sea Hare | Retain as a marine mollusc family-level record (`Aplysiidae`); do not classify as freshwater snail. Species-specific suitability and care remain unverified. | Correct category/domain; hold from stocking advice |
| `6b229cb5cfdb53cbafb26204` | Soldier Croaker | The exact common name identifies `Nibea soldado`, a marine/brackish/freshwater amphidromous croaker. FishBase reports up to 60 cm standard length and a coastal/estuarine/river habitat; no home-aquarium suitability profile is established, so it remains held outside stocking advice. | Identity resolved; aquarium-scope decision held |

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

The preserved supplier OCR was re-read before allocating names. Seven research-candidate records were added to GitHub:

- Five separate licorice gouramis: `Parosphromenus filamentosus`, `P. gunawani`, `P. linkei`, `P. ornaticauda` and `P. parvulus`.
- Spotted Borneo sucker: `Gastromyzon punctulatus`, kept distinct from the still-ambiguous generic Borneo Hillstream label.
- Brushmouth Pleco: a genus-level `Ancistrus sp.` placeholder only; no species is guessed.

The koi variety group is now crosswalked to the existing `Cyprinus carpio` research candidate. It remains under review because koi are pond fish, not ordinary long-term aquarium stock. The Soldier Croaker label is taxonomically resolved to `Nibea soldado`, but its reported 60 cm standard length and coastal/estuarine ecology leave aquarium suitability unestablished; it remains held from stocking advice.

The Parosphromenus source also contains “Cherry Spotted Pygmy Licorice Gourami”; this damaged trade label is deliberately not assigned to any one of the five named species. The source-only review queue remains open for unresolved fragments, identity and scope decisions. All seven new candidates are research-only and have no image assigned until a species-matched reusable image is verified.
