# Marine mollusc research batch 101 — aquarium top-shell review

**Date:** 1 January 2027  
**Scope:** Review 15 top-shell and commonly traded marine-snail identities for accepted taxonomy, duplicate control, aquarium relevance, adult size and species-specific husbandry evidence.  
**Outcome:** 1 new candidate added with a completed care profile · 14 existing identities reused without duplication · 0 image assignments.

## Candidate results

| Candidate | AA result | Evidence and decision |
|---|---|---|
| Nile topsnail / Commercial Trochus — *Rochia nilotica* | **Added and care profile completed** as `za-marine-rochia-nilotica` | Accepted WoRMS name. Species-specific identity, habitat, adult size, temperature, salinity, pH, feeding, tank setup, compatibility, common problems and reproduction fields are now populated. Guidance is conditional: mature spacious marine aquarium, abundant grazing surfaces and secured rockwork. No universal minimum tank volume or fixed feeding schedule is claimed. |
| Maculated top shell — *Trochus maculatus* | Existing record | Existing Batch 75 record retained. LiveAquaria reports algal grazing and supplemental herbivore foods; no second identity created. |
| Turban snail — *Tectus fenestratus* | Existing record | Existing Batch 64 record retained. Retailer care values vary; no duplicate or extra profile created. |
| Astraea star snail — *Astraea tecta* | Existing record | Existing Batch 64 record retained. Aquarium references support algae/diatom grazing, but warn that overturned individuals may struggle to right themselves. |
| Mexican turbo snail — *Turbo fluctuosus* | Existing record | Existing Batch 64 record retained. No new identity created. |
| Banded trochus — *Trochus histrio* | Existing record | Existing Batch 64 record retained. Genus-level Trochus guidance was not copied into a new species profile. |
| Chestnut turbo — *Turbo castanea* | Existing record | Existing Batch 64 record retained. No duplicate created. |
| Lettered cerith — *Cerithium litteratum* | Existing record | Existing Batch 64 record retained. No additional species-level feeding schedule or tank minimum assigned. |
| East African cerith — *Cerithium caeruleum* | Existing record | Existing Batch 65 record retained. No duplicate created. |
| Common Nassarius — *Nassarius vibex* | Existing record | Existing Batch 65 record retained. Remains a sand-dwelling scavenger, not an algae grazer. |
| Tongan Nassarius — *Nassarius distortus* | Existing record | Existing Batch 71 record retained. Remains distinct from other Nassarius identities. |
| Dotted dove shell — *Euplica scripta* | Existing record | Existing Batch 91 record retained. No duplicate created. |
| Stomatella — *Stomatella auricula* | Existing record | Existing record retained; *Stomatella varia* remains a synonym/alias in that record, not a second species entry. |
| Pyramid top snail — *Tectus pyramis* | Existing record | Existing Batch 89 record retained. Kept distinct from *Tectus fenestratus* and *Rochia nilotica*. |
| Tapestry turban — *Turbo petholatus* | Existing record | Existing Batch 90 record retained. No duplicate created. |

## Completed care profile applied to the app

The *Rochia nilotica* candidate now has a populated individual care profile in `src/data/catalogue-research.ts`, so the available information is displayed in the app rather than left as an unused research note.

- **Water type:** Marine.
- **Adult size:** approximately 10–15 cm shell length.
- **Temperature:** 26–28°C as a practical warm-water target. Sources differ: Saltcorner gives 22–28°C; Interaquaristik about 24–27°C; Reeflex 26.3–29.3°C; Fishipedia gives 26–29°C as natural habitat temperature.
- **Water chemistry:** specific gravity about 1.023–1.025; pH 8.0–8.4. Stable salinity and slow acclimation are important.
- **Aquarium:** mature, spacious marine system with established algae-covered surfaces and securely fixed rockwork and coral frags. No universal minimum volume is claimed because published trade recommendations differ (30 US gallons versus about 500 L).
- **Feeding:** continuous grazing on film algae, diatoms and turf algae. Supplement with dried seaweed/nori or algae-based vegetable tablets if natural growth is insufficient. No evidence-backed fixed feeding frequency or portion size was found.
- **Compatibility:** peaceful non-predatory tankmates only; avoid snail-eating fish and shell-crushing crabs. Large adults can physically dislodge loose coral frags and rockwork.
- **Breeding:** ORA directly confirms commercial captive-raised production. Reeflex has internally conflicting statements about captive success, so the profile distinguishes confirmed hatchery production from the still-unverified home-aquarium larval-rearing protocol.

Aquarium Arcanum's general Trochus article combines several species and trade forms. Its 38 L minimum and broad small-Trochus advice were not applied to this much larger commercial topshell.

## User-supplied source integration

The user-provided Fishipedia mollusc directory was applied to the new record, not left as an unused reference:

- Species page: https://www.fishi-pedia.com/molluscs/rochia-nilotica
- Directory: https://www.fishi-pedia.com/molluscs
- The species page supports saltwater identity, algae-eating lifestyle, radula and 11–15 cm size. It explicitly states that the sheet is still being prepared, so it does not supply a verified aquarium temperature, pH, minimum volume, feeding schedule, compatibility or captive-breeding protocol. The source has been added to the AA record references and its supported facts are now in the research notes.
- User-supplied Fishipedia snail index: https://www.fishi-pedia.com/molluscs/type/escargot. This is a freshwater-snail index, so it is retained as a discovery source for the freshwater mollusc workstream, not misapplied as evidence for marine species.
- User-supplied Shrimp Nation site: https://shrimpnation.co.za/. This is a South African shrimp retailer/knowledge resource, relevant to shrimp and invertebrate availability research, not a mollusc-care source. It is retained for the relevant crustacean workstream and not used to infer snail care.

## Taxonomy and duplicate control

- WoRMS accepts *Rochia nilotica* (Linnaeus, 1767), AphiaID 1251282.
- *Trochus niloticus* and *Tectus niloticus* are former combinations and are retained as searchable aliases under the single *Rochia nilotica* record.
- *Rochia niloticus* is an incorrect gender agreement and is not used as a separate entry.
- All 14 other candidate names were confirmed as existing AA research identities. No duplicate records were created.
- The new record is assigned to Marine water only. Its care profile is now populated; remaining gaps are limited to a controlled minimum-volume study, fixed feeding schedule/portion data and a repeatable home-aquarium breeding protocol.

## Husbandry interpretation

The commercial topshell is not interchangeable with the smaller banded Trochus sold under similar shop labels. Specialist aquarium sources describe *Rochia nilotica* as a warm-water grazer, but report a large adult size and warn that it can disturb unsecured rockwork and small coral fragments. A single-source 30 US gallon suggestion is not adopted as a universal minimum. The profile now gives practical, conditional aquarium guidance without inventing a fixed stocking ratio, feeding frequency or universal minimum tank volume.

No exact live-animal photograph with suitable reuse terms was cleared, so no image was attached.

## Sources

- WoRMS, accepted taxon and synonymy for *Rochia nilotica*: https://www.marinespecies.org/aphia.php?id=1251282&p=taxdetails
- CSIRO CAAB, *Rochia nilotica* taxonomy and synonyms: https://www.cmar.csiro.au/data/caab/taxon_report.cfm?caab_code=24046001
- Saltcorner, *Tectus niloticus* species husbandry, size and aquarium notes: https://www.saltcorner.com/AquariumLibrary/browsespecies.php?CritterID=2766
- Bob Goemans, *The Living Marine Aquarium Manual*, top-shell and snail husbandry discussion: https://www.saltcorner.com/LMAM/ShowChapter.php?ChapterID=23
- Reef Cleaners, size and rockwork caution for commercial Trochus: https://www.reefcleaners.org/bad-snails
- Aquarium Arcanum, distinction between commercial topshell and smaller trade Trochus: https://www.aquariumarcanum.com/species/trochus-snail/
- LiveAquaria, *Trochus maculatus* species listing: https://www.liveaquaria.com/products/maculated-top-shell-snail
- LiveAquaria, *Tectus fenestratus* species listing: https://www.liveaquaria.com/products/turban-snail
- LiveAquaria, *Astraea tecta* species listing: https://www.liveaquaria.com/products/astraea-turbo-snail

**Batch outcome:** 15 screened · 1 new research candidate · 14 existing identities reused · 0 duplicate records · 0 images assigned.
