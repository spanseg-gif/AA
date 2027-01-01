# Marine fish research queue

**Status:** 30 marine fish research scaffolds are connected to the GitHub preview (30 December 2026). None is legally approved for ordinary home keeping; all remain research-incomplete.

Research coverage should include clownfish/damselfish, tangs/surgeonfish, wrasses, gobies/blennies, cardinalfish, angelfish/butterflyfish, anthias, hawkfish, rabbitfish/foxfaces, puffers, triggers and other specialist or large species where catalogue scope supports them.

Each record must address adult size and tank footprint, social structure, feeding specialisation, aggression/predation, water stability, sourcing/conservation and South African legal/import context. Reef safety must be conditional and species-specific; never use an unqualified universal label. Corals and anemones are separate organism groups, not fish.


## Intake progress — 30 December 2026

- Added `marine-batch-01.md` with the first 15 marine fish research candidates and wired their 15 research-incomplete profiles into the canonical catalogue source.
- Pre-publication screening of Batch 01 against the repository exclusion register, Marine Living Resources Regulations Annexure 9 and Marine TOPS Notice 476/2017 found no exact prohibited-species match. This does not clear the fish for home keeping: MLRA Regulation 24(1)(a) has a broad aquarium-keeping permit clause whose application to imported, retail and captive-bred fish needs written DFFE clarification.
- Corrected the batch legal note: NEMBA 2020 List 7 is explicitly the freshwater-fish list; it is not a marine-fish clearance. The 15 remain research-only and must not be promoted to care/stocking-approved status. Full profiles, DFFE clarification, species-specific import/provincial checks and image-rights checks remain open.
- Continue with the next marine fish batch while separately building the marine crustacean, mollusc, coral, anemone, marine plant/algae and other-invertebrate queues.


## Intake progress — Marine Batch 02 — 30 December 2026

- Added 15 further marine fish to the active canonical inventory: Ocellaris clownfish, Percula clownfish, Tomato clownfish, Sapphire devil damselfish, Humbug dascyllus, Yellowtail damselfish, Flame angelfish, Emperor angelfish, Copperband butterflyfish, Raccoon butterflyfish, Sea goldie, Flame hawkfish, Canary wrasse, Valentini sharpnose puffer and Yellowtail tang.
- Each ID, scientific name and common-name title was checked against the current canonical inventory before addition. All 15 were new unique identities.
- The pre-add screen compared all 15 names with the AA legal-exclusion register, MLRA Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact prohibited-list or applicable family-level match was identified. NEMBA List 7 is freshwater-fish-only and is not treated as a marine clearance.
- Fourteen entries are Marine-only; Copperband butterflyfish is Brackish + Marine because FishBase records both environments.
- Profiles are connected in `src/data/aquarium-catalog.ts` and remain research-incomplete. The profile data includes known size, habitat, social behaviour, diet and breeding notes where supported, with remaining evidence gaps listed explicitly.
- The legal hold remains: MLRA Regulation 24(1)(a) requires DFFE clarification before any of these are described as permitted for ordinary home keeping. Import, domestic trade, provincial/municipal movement and source-country checks remain separate.
- Current fish inventory: **886 unique rows**. Marine-tagged fish: **103**. No new photos have been marked cleared.

## Remaining marine catalogue sections

The marine work is not complete after the fish batches. Continue with the same pre-add exclusion screen and evidence standards for:

1. Shrimp and other crustaceans
2. Snails and molluscs
3. Corals — screen Annexure 9 and CITES higher-taxon listings before candidate intake; prohibited hard coral orders must not be added.
4. Anemones
5. Marine plants and algae
6. Other marine invertebrates

Do not add a candidate first and check legal restrictions later. Each section requires its own identity, aquarium-suitability, legal and image-rights decisions.

## Deployment validation correction — 30 December 2026

- Source validation confirms that Marine Fish Batches 01 and 02 are imported into `src/data/aquarium-catalog.ts`; the two batch modules contain 30 research-incomplete marine fish profiles in total.
- The GitHub Actions push deployment run for the Batch 02 catalogue wiring commit `fe0e41e4df4c759ef10ba1e6a0b5e5b891d8e39d` (run 2820) completed with conclusion **cancelled**. The run returned no jobs, so there is no successful build or deployment evidence for that commit.
- The marine plant/algae UI commit `1283c56e982031bfb1a7698b78a8a3f27b451050` (run 965) also has conclusion **cancelled** and no job results.
- The live GitHub Pages URL could not be independently retrieved during this validation pass. Therefore public deployment and live rendering remain **NOT VERIFIED**.
- The latest repository commit at validation time is an image-candidate update, not a marine catalogue release. No additional marine species were added by that commit.
- Do not describe the 30 fish or marine algae module as live until a fresh deployment run succeeds and the live pages are checked. Continue pre-add prohibited-list screening for every new marine batch.

## Marine crustacean intake — Batch 63 — 30 December 2026

- Added 15 new unique research candidates to `src/data/catalogue-research.ts`: Lysmata amboinensis, L. debelius, Stenopus hispidus, Thor amboinensis, Periclimenes brevicarpalis, Gnathophyllum americanum, Urocaridella antonbruunii, Alpheus armatus, A. soror, A. rubromaculatus, A. ochrostriatus, A. immaculatus, Neopetrolisthes ohshimai, Petrolisthes galathinus and Tetralia nigrolineata.
- Pre-add screen performed against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, current CITES appendices and marine TOPS schedules. No exact prohibited/listed taxon match was identified. NEMBA 2020 List 10 contains 17 invasive marine invertebrate taxa and replaces/repeals the 2016 lists.
- Legal hold: MLRA Regulation 55(1) applies to invertebrate fish, including marine crustaceans. Home possession, keeping, control, sale and possession remain permit-required / DFFE clarification required. Do not state these are legal for ordinary home keeping.
- *Tetralia nigrolineata* is coral-associated; hard coral host taxa remain excluded under Annexure 9 and are not included in this batch.
- Full profile research, exact captive husbandry, image-rights checks and live rendering validation remain outstanding. All 15 are research-only.
- Detail and source record: `research/catalogue/invertebrates/marine-crustacean-batch-63.md`.

## Marine mollusc intake — Batch 64 — 30 December 2026

- Added six new unique gastropod research candidates: *Turbo fluctuosus*, *Astraea tecta*, *Tectus fenestratus*, *Trochus histrio*, *Turbo castanea* and *Cerithium litteratum*.
- Each scientific name was checked against the current candidate source before insertion; no duplicate scientific-name record was found.
- Pre-add screening compared the accepted names and recorded aliases against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact prohibited/listed taxon or applicable higher-taxon match was identified. Giant clams, abalone and Queen Conch remain excluded and were not added.
- Marine mollusc possession/keeping remains **NOT CHECKED YET** pending written DFFE clarification of MLRA Regulation 55(1). Collection requires a permit; import, domestic trade, provincial transport and municipal rules remain separate checks.
- All six remain research-only. Species-specific adult size, feeding and complete husbandry profiles, image rights and live rendering are not yet cleared.
- Detailed record: `research/catalogue/invertebrates/marine-mollusc-batch-64.md`.

## Marine mollusc intake — Batch 65 — 30 December 2026

- Added three new gastropod research candidates: *Cerithium caeruleum*, *Nassarius vibex* and *Strombus alatus*.
- Accepted scientific names and aliases were checked against the current source before insertion; no duplicate record was found.
- Pre-add legal screening compared these names and synonyms against the AA exclusion register, MLRA Annexure 9, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and CITES Appendices valid from 5 March 2026. No exact prohibited/listed taxon or applicable higher-taxon match was identified. Queen Conch (*Strombus gigas*) remains distinct from *Strombus alatus*.
- Home keeping/possession remains **NOT CHECKED YET** pending DFFE clarification of MLRA Regulation 55(1). Collection, import, domestic trade, provincial movement and municipal rules remain separate checks.
- All three remain research-only. Complete care profiles, compatibility, image rights and live rendering remain outstanding.
- The hard-coded CITES candidate count in the source was stale and has been replaced with a dated batch-report reference rather than a misleading fixed count.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-65.md`.

## Marine mollusc intake — Batch 66 — 30 December 2026

- Added one specialist nudibranch research candidate: *Berghia stephanieae* (search synonym: *Aeolidiella stephanieae*).
- Accepted name and synonym were checked against the current catalogue source before insertion; no duplicate record or alias was found.
- Pre-add legal screen: no exact match in NEMBA 2020 List 10 or Marine TOPS Notice 476/2017; no MLRA Annexure 9 named-group match; CITES checklist search returned no result. This is not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Import, collection, trade and movement require separate checks.
- The species is a specialist Aiptasia predator, not a general algae-eating or detritus-eating cleanup snail. It can starve when prey is exhausted and is vulnerable to pumps and predators.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-66.md`.

## Marine mollusc intake — Batch 67 — 30 December 2026

- Added one large sea hare candidate: *Dolabella auricularia* (Wedge Sea Hare), with WoRMS synonyms searchable as aliases under the same record.
- Accepted name and synonyms were checked against the current source before insertion; no duplicate record or alias collision was found.
- Pre-add legal screen: no exact match found in NEMBA 2020 List 10 or Marine TOPS Notice 476/2017; no MLRA Annexure 9 named-group match; CITES exact-name search returned no result. This is not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Import, collection, trade and movement require separate checks.
- Large specialist herbivore; adult-size sources conflict (about 20–50 cm). It needs a continuous suitable algae supply and may release purple ink/defensive secretions. Do not present it as routine cleanup crew.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-67.md`.

## Marine mollusc intake — Batch 68 — 30 December 2026

- Added one walking sea hare: *Aplysia juliana* (accepted name), with its recorded synonyms including *Tethys capensis* retained as aliases under one record.
- The accepted name and synonyms were checked against the live catalogue source before insertion; no name or alias collision was found.
- Pre-add legal screen: no match in NEMBA 2020 List 10, MLRA Annexure 9 or Marine TOPS Notice 476/2017. CITES status is reported as not evaluated; do not call this a CITES clearance. This is not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, trade and movement require separate checks.
- Species-specific sources document grazing on *Ulva* and a white defensive secretion when disturbed. Do not apply purple-ink claims from other sea hare species. Aquarium-specific long-term husbandry, compatibility, lifespan and minimum tank size remain unverified.
- A missing comma separator immediately before the previous *Dolabella auricularia* record was corrected in the source; the catalogue file should now parse normally.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-68.md`.

## Marine mollusc intake — Batch 69 — 30 December 2026

- Added one lettuce sea slug: *Elysia crispata* (accepted name), with the verified synonyms *Tridachia crispata*, *Elysia clarki*, *Elysia (Tridachia) schrammi*, *Elysia (Elysiobranchus) verrilli* and *Elysia (Tridachia) crispata* var. *schiadura* searchable under one record.
- The accepted name and aliases were checked against the current catalogue source before insertion; no name or alias collision was found.
- Pre-add legal screen: no match found in NEMBA 2020 List 10, MLRA Annexure 9 or Marine TOPS Notice 476/2017. SeaLifeBase reports CITES status as Not Evaluated; do not describe as CITES-cleared. This is not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, trade and movement require separate checks.
- Specialist sacoglossan; consumes suitable living macroalgae and should not be promoted as a guaranteed nuisance-hair-algae cleaner. The 2026 lab rearing protocol is not routine home-care evidence. No minimum tank size or feeding frequency published in this intake.
- Prior deployment build and publish succeeded, but Chromium verification failed at the existing marine hermit-crab research-card test. The app shell and earlier fish checks passed; the candidate-card failure is unresolved.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-69.md`.


## Marine mollusc intake — Batch 70 — 30 December 2026

- Added one variable cerith snail: *Cerithium lutosum* (accepted name), with cross-checked synonyms retained as searchable aliases under one canonical record.
- Pre-add duplicate screen checked accepted name and aliases against the current catalogue; no collision found.
- Pre-add legal screen checked the AA exclusion register, NEMBA 2020 List 10, Marine TOPS Notice 476/2017 and MLRA Annexure 9. No exact name or applicable higher-taxon match was identified. CITES status is not claimed as cleared; verify against the live CITES-listed species database and source-country documents before import.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, trade and movement remain separate checks.
- WoRMS and ITIS recognise the species as extant/valid. Species size records are around 13–20 mm. Genus-level research supports diatom/microalgae and detritus grazing, but species-specific aquarium feeding rates and minimum tank size remain unverified.
- Research-only; do not market it as a guaranteed algae-cleanup snail or publish unsupported care/compatibility values.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-70.md`.

## Marine mollusc intake — Batch 71 — 30 December 2026

- Added one new marine nassariid research candidate: Tongan Nassarius Snail (*Nassarius distortus*), with the accepted name and cross-checked synonyms retained as searchable aliases under one record.
- Pre-add duplicate check found no existing accepted-name or alias collision. Existing *Nassarius vibex*, *Nassarius gaudiosus* and held *Nassarius arcularius plicatus* remain separate.
- Pre-add prohibited-list screen found no exact NEMBA 2020 List 10, MLRA Annexure 9 or Marine TOPS match. SeaLifeBase reports CITES status **Not Evaluated**; do not describe the species as CITES-cleared.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, domestic trade and provincial/municipal movement remain separate checks.
- Species-specific aquarium evidence supports a sand-burrowing scavenger that consumes meaty leftovers; it is not an algae eater. No fixed feeding frequency or minimum aquarium size is published in this intake.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-71.md`.


## Marine mollusc intake — Batch 72 — 30 December 2026

- Added one new marine gastropod research candidate: Strawberry Conch (*Conomurex luhuanus*), with former combinations *Strombus luhuanus* and *Strombus (Conomurex) luhuanus* retained as searchable aliases.
- Pre-add duplicate check found no existing accepted-name record or common-name alias collision. *Conomurex decorus* was not merged.
- Pre-add legal screening compared accepted name and former combinations with the AA exclusion register, NEMBA 2020 List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and CITES material. No exact prohibited/listed match was identified. CITES lists Queen Conch (*Strombus gigas*) specifically; it is a distinct species and not a synonym of *Conomurex luhuanus*.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, domestic trade and provincial/municipal movement remain separate checks.
- Aquarium sources describe a sand-associated grazer of benthic algae, diatoms and detritus; reported maximum shell length is about 8 cm. Minimum tank-size guidance conflicts (about 30 US gallons versus 200 litres), so no fixed minimum is published. Reef-safety claims remain provisional and source-dependent.
- Research-only; no image or stocking approval was assigned. Full report: `research/catalogue/invertebrates/marine-mollusc-batch-72.md`.


## Marine mollusc intake — Batch 73 — 30 December 2026

- Added one new marine nerite research candidate: Polished Nerite (*Nerita polita*), with the accepted name and recorded synonyms retained as searchable aliases under one canonical record.
- Pre-add duplicate check found no accepted-name or alias collision. Existing *Nerita albicilla* and *Nerita textilis* remain separate accepted species.
- Pre-add prohibited-list screen checked the AA exclusion register, NEMBA 2020 List 10, MLRA Annexure 9 and Marine TOPS Notice 476/2017. No exact name/synonym or applicable Neritidae/Gastropoda higher-taxon match was identified. SeaLifeBase reports CITES status Not Evaluated; do not describe the species as CITES-cleared.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, domestic trade and provincial/municipal movement remain separate checks.
- Species-specific sources support an Indo-Pacific, rocky-intertidal algae grazer with a reported maximum shell length around 4 cm. Aquarium sources describe nocturnal grazing and successful keeping, but minimum-volume guidance differs; no fixed minimum tank size is published. Provide a secure lid and adequate natural/supplemental algae food; do not promise routine captive breeding.
- Research-only; no image or stocking approval was assigned. Full report: `research/catalogue/invertebrates/marine-mollusc-batch-73.md`.


## Marine mollusc intake — Batch 74 — 30 December 2026

- Added one new marine gastropod research candidate: Stomatella Snail (*Stomatella auricula*), with *Stomatella varia* retained as a historical aquarium-trade synonym under one canonical record.
- Pre-add duplicate check found no accepted-name or alias collision. Existing *Stomatella rosacea* remains a distinct species.
- Pre-add prohibited-list screen checked the AA exclusion register, NEMBA 2020 List 10, MLRA Annexure 9, Marine TOPS Notice 476/2017 and CITES material. No exact name/synonym or applicable Stomatellinae/Trochidae/Gastropoda higher-taxon match was identified. This is not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification.
- Aquarium references describe a small nocturnal microalgae grazer, usually around 1–2.5 cm. It may be vulnerable to predatory fish, crabs and shrimp; no fixed minimum tank size or feeding frequency is published.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-74.md`.


## Marine mollusc intake — Batch 81 — 30 December 2026

- Added one unique marine topshell candidate: Nile topsnail, *Rochia nilotica*, under canonical ID `za-marine-rochia-nilotica`.
- Accepted name and earlier combinations (*Trochus niloticus*, *Tectus niloticus*) were checked against the canonical research source. No duplicate record was found. *Trochus maximus* was not added as a synonym because sources indicate historical confusion rather than confirmed synonymy.
- Aquarium sources describe a strong algae grazer; adult size reports range approximately 10–15 cm. Large adults can dislodge unsecured rockwork or coral frags.
- The detailed care profile was completed and applied to the app in Batch 101. It includes practical warm-water parameters, feeding guidance, tank setup, compatibility, common problems and breeding evidence, while clearly identifying the few unresolved husbandry details.
- Detailed evidence: `research/catalogue/invertebrates/marine-mollusc-batch-81.md`.


## Marine mollusc candidate triage — Batch 82 — 30 December 2026

- No new catalogue records added; all three candidates were held.
- *Cerithium caeruleum* — aquarium retailers describe algae/detritus grazing, but Reeflex reports no reliable long-term captive history and CIESM records confusion/misidentification with *Clypeomorus bifasciata*. Species identity and husbandry evidence are insufficient.
- *Euplica scripta* — marine intertidal ecology is documented, but Reeflex reports no successful captive-keeping records; generic Euplica trade claims do not establish species-specific captive success.
- *Clypeomorus bifasciata* — taxonomy and natural history are supported, but species-specific aquarium husbandry was not established.
- No legal clearance or pre-add legal screen is claimed because none passed the aquarium suitability gate. Re-screen accepted names, synonyms and higher taxa if any candidate is reconsidered.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-82.md`.


## Marine mollusc intake — Batch 83 — 30 December 2026

- Added one research-only marine gastropod candidate: Brown Pacific Turban (*Turbo bruneus*), canonical ID `za-marine-turbo-bruneus`.
- WoRMS accepted name and recorded combinations were checked against the current canonical catalogue source; no accepted-name or alias collision was found.
- A peer-reviewed 53-day aquarium trial found 100% survival, average weight gain and stronger algal grazing for *T. bruneus* than the other tested topshell species. This is short-term species-specific evidence, not proof of multi-year survival.
- Pre-add screen checked the AA exclusion register, NEMBA 2020 List 10, MLRA Annexure 9, official Marine TOPS Notice 476/2017 and current CITES Checklist exact-name results. No exact species/synonym or relevant higher-taxon listing was identified in the reviewed material. This is a narrow schedule comparison, not blanket legal clearance.
- MLRA Regulation 55(1) permit hold remains. Home keeping/possession is **NOT CHECKED YET** pending written DFFE clarification. Collection, import, domestic trade, provincial movement and source-country export rules remain separate checks.
- No fixed minimum tank size, stocking ratio, breeding claim or guaranteed reef-safety claim assigned. Full report: `research/catalogue/invertebrates/marine-mollusc-batch-83.md`.


## Marine mollusc candidate triage — Batch 84 — 30 December 2026

- No new catalogue records added; two tropical abalone candidates were held.
- Variable Abalone (*Haliotis varia*): shallow Indo-West Pacific algae grazer, about 6–8 cm. Hatchery spawning/larval-rearing research exists, but specialist aquarium references report no successful aquarium keeping or captive-bred aquarium availability. Hatchery success is not evidence of long-term display-aquarium suitability.
- Donkey's Ear Abalone (*Haliotis asinina*): about 9–12 cm. One retailer markets it for marine aquaria, but a specialist aquarium profile reports no successful aquarium keeping records. Aquaculture broodstock/hatchery success does not resolve this conflict.
- Both accepted names/common names were checked against the active catalogue source; neither is already recorded. Neither passed the aquarium suitability gate, so no pre-add legal clearance is claimed. If reconsidered, run the full prohibited-list and legal screen before insertion.
- Full review: `research/catalogue/invertebrates/marine-mollusc-batch-84.md`.

## Marine mollusc candidate triage — Batch 85 — 30 December 2026

- No new catalogue records added. Two candidates were held: *Agathistoma eiseni* (formerly *Tegula eiseni*) due cooler-water ecology and limited long-term aquarium evidence; and *Turbo marmoratus* due very large adult size and lack of species-specific ornamental-aquarium evidence. Hatchery production for *T. marmoratus* is not treated as proof of display-aquarium suitability.
- The existing Batch 64 *Tectus fenestratus* entry was not duplicated. Its caution was updated after a peer-reviewed 53-day trial recorded only 2 survivors from 20 specimens; unstable water quality in the study is disclosed as an important limitation.
- Neither held candidate passed the aquarium-suitability gate, so no pre-add legal clearance is claimed. Re-screen accepted names, synonyms and relevant higher taxa if either is reconsidered.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-85.md`.


## Marine mollusc candidate triage — Batch 86 — 30 December 2026

- No new catalogue record added. Indian Babylon / Babylon snail (*Babylonia zeylanica*) was held because aquarium trade labels are inconsistent and species-specific predation risk is unresolved.
- WoRMS accepts *Babylonia zeylanica*; GBIF records *Buccinum zeylanicum*, *Babylonia bengalensis* and *Buccinum giratum* as synonyms/combinations. A retailer's label linking it to *Buccinulum corneum* is not accepted: WoRMS treats *Buccinulum corneum* as *Euthria cornea*, a different taxon.
- Aquarium sources describe a sand-burrowing carnivore/scavenger, but warn that Babylonian snails may prey on smaller gastropods and bivalves. Do not promote it as a harmless cleanup or reef-safe snail.
- No species-specific minimum tank size, feeding frequency, captive longevity or breeding evidence was established. No legal clearance is claimed because it did not pass the aquarium-suitability gate; if reconsidered, run the complete pre-add exclusion/legal screen.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-86.md`.

## Marine mollusc research batch 89 — Pyramid Top Snail — 30 December 2026

- Added one research-only marine snail candidate: Pyramid Top Snail (*Tectus pyramis*), canonical ID `za-marine-tectus-pyramis`.
- WoRMS accepts the species and lists the searchable former combinations recorded in the batch report. No exact accepted-name or alias collision was found in the canonical catalogue.
- Pre-add screen completed against the AA legal-exclusion register, NEMBA 2020 List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES Appendices. No exact species/synonym or applicable higher-taxon match was identified. This is not blanket legal clearance; CITES status is Not Evaluated and MLRA Regulation 55(1) home-possession status remains NOT CHECKED YET.
- A CC0 exact-species museum shell image is attached provisionally and marked needs_review because it is a preserved shell, not a live-animal photograph.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-89.md`.

## Marine mollusc research batch 90 — Tapestry Turban Snail — 31 December 2026

- Added one research-only marine gastropod candidate: Tapestry Turban Snail (*Turbo petholatus*), canonical ID `za-marine-turbo-petholatus`.
- WoRMS accepts *Turbo petholatus* (AphiaID 216382). The accepted name, common names and recorded synonyms were checked against the active catalogue before insertion; no accepted-name, alias or ID collision was found. *Turbo petholatus thanus* was not merged as a synonym.
- Pre-add screen checked the AA legal-exclusion register, NEMBA 2020 List 10, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES appendix material. No exact prohibited/listed match or relevant higher-taxon match was identified in the reviewed schedules. Reeflex reports CITES status Not Evaluated; do not describe the species as CITES-cleared. This is not blanket legal clearance.
- Aquarium evidence supports algae grazing but warns the species is less tolerant of unstable water conditions than some other Turbo snails. Adult size sources cluster around 6–9 cm. No fixed minimum aquarium size, feeding frequency, stocking ratio or blanket reef-safe claim is assigned.
- MLRA Regulation 55(1) home-possession status remains NOT CHECKED YET pending written DFFE clarification. Import, collection, domestic trade, provincial movement, municipal requirements and source-country export rules remain separate checks.
- No image is attached because no exact live-animal image with verified reuse rights was cleared in this batch.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-90.md`.


## Marine mollusc research batch 91 — Dotted Dove Shell — 31 December 2026

- Added one research-only marine gastropod candidate: Dotted Dove Shell (*Euplica scripta*), canonical ID `za-marine-euplica-scripta`.
- Current WoRMS and CSIRO CAAB taxonomy recognise *Euplica scripta*; *Euplica versicolor*, *Columbella versicolor* and *Pyrene versicolor* are retained as searchable synonyms/trade aliases. An older BISMAL record reverses the accepted-name relationship, so the discrepancy is documented.
- Pre-add screen checked the AA legal-exclusion register, NEMBA 2020 List 10, NEMBA 2016 List 11, MLRA Regulations Annexure 9, Marine TOPS Notice 476/2017 and CITES appendices. No exact name/synonym or applicable higher-taxon listing was identified. This is not blanket legal clearance.
- Reported adult size is approximately 1–2 cm. Aquarium references describe detritus/biofilm scavenging, but AquaPortail cautions that its small size makes it ineffective as a meaningful algae-control animal. Do not market it as an algae cleaner.
- Species-specific long-term care, feeding frequency, minimum tank size and reliable captive breeding are not established. It remains research-only.
- MLRA Regulation 55(1) home-possession status remains NOT CHECKED YET pending written DFFE clarification.
- No image attached; no exact live-specimen image with verified reuse rights was cleared in this batch.
- Detailed review: `research/catalogue/invertebrates/marine-mollusc-batch-91.md`.


## Marine mollusc research batch 92 — Oxpalate Nerite evidence update — 31 December 2026

- **No new catalogue identity added.** Oxpalate Nerite (*Nerita albicilla*) already exists as `za-marine-nerita-albicilla` from Batch 14. Batch 92 enriches that exact record only; no duplicate entry or alias record was created.
- WoRMS recognises *Nerita albicilla* Linnaeus, 1758 (AphiaID 216254); *Nerita (Theliostyla) albicilla* is an alternate representation. Other historical names are retained only as taxonomic search aliases where supported.
- Field sources place it on shallow rocky shores, platforms, pools and crevices in the Indo-West Pacific. The Solitary Islands Underwater Research Group reports common shell height around 16 mm and maximum 24 mm; Reeflex gives 2–2.5 cm, while Saltcorner reports 4 cm. The 4 cm value is retained as a conflicting upper report, not typical size.
- Aquarium references describe grazing on film algae, diatoms, filamentous algae and cyanobacteria. Saltcorner warns that it is sensitive to salinity changes and suggests seaweed/nori or vegetable-based tablets if natural algae is inadequate. SeaLifeBase records a broader feeding category; do not claim it is exclusively algivorous.
- A single-source 50 L aquarium recommendation is not adopted as a universal minimum. No blanket reef-safe or tropical suitability claim is made.
- Pre-update duplicate check matched the accepted name and alternate representation to the existing canonical record. No new record was created.
- The AA legal-exclusion register and official Marine TOPS Notice 476/2017 text were checked for the name; no exact Nerita listing was found in the Gazette text. This is not blanket legal clearance. MLRA Regulation 55(1) and DFFE marine-invertebrate home-possession interpretation remain unresolved. Home keeping stays NOT CHECKED YET. No wild collection/trade permission is implied.
- Full evidence and source details: `research/catalogue/invertebrates/marine-mollusc-batch-92.md`.



## Marine mollusc follow-up — Batch 95 — 31 December 2026

- Reopened the Pearl Nassarius candidate from Batch 94 and resolved the working accepted name as *Nassarius margaritifer* using the current WoRMS treatment; *N. margaritiferus* and supported former combinations are aliases, not separate records.
- Added one research-only record, canonical ID `za-marine-nassarius-margaritifer`, to the application catalogue research source.
- Species-specific evidence supports a sand-burrowing scavenger that consumes detritus and leftover meaty food, not an algae grazer. Adult shell-size reports span approximately 20–35 mm.
- Exact-species local South African availability remains unverified; generic Nassarius shop listings were not treated as proof of this species.
- The candidate remains research-only; no exact live-animal image with verified reuse rights was cleared.
- Full research: `research/catalogue/invertebrates/marine-mollusc-batch-95.md`.

## Marine mollusc research batch 96 — 15-candidate review — 31 December 2026

- Reviewed 15 marine gastropod identities for accepted names, duplicate records, aquarium relevance and species-specific husbandry evidence.
- Added two research-only candidates: Spiny Star Snail (*Lithopoma phoebium*) and Orange Marble Snail (*Babylonia formosae*).
- Reused seven existing AA identities without creating duplicates: *Nerita funiculata*, *Nerita tessellata*, *Nerita polita*, *Nerita albicilla*, *Engina mendicaria*, *Strombus alatus* and *Cerithium caeruleum*.
- Held four candidates where long-term aquarium suitability or thermal fit remains unsupported: *Nerita chamaeleon*, *Nerita versicolor*, *Turbo cornutus* and *Megastraea undosa*.
- Did not create species records from the genus-only labels *Collonista* sp. and *Monilea* sp.
- No image was attached to either new record; image discovery and visual verification remain outstanding.
- Full review: `research/catalogue/invertebrates/marine-mollusc-batch-96.md`.

## Marine mollusc research batch 97 — 15-candidate suitability and identity screen — 1 January 2027

- Screened 15 additional marine gastropod names against existing AA records and available taxonomy, natural-history and aquarium evidence.
- No new app records were created. All 15 were held because the available evidence did not establish a sufficiently reliable species-specific aquarium profile.
- Key cautions include the conflicting temperature evidence for *Margarites pupillus*, the conflicting captive-suitability reports for *Cerithium nodulosum*, the unresolved trade-identification issue around *Clypeomorus bifasciata* / *Cerithium caeruleum*, and the absence of exact-species aquarium evidence for several natural-history candidates.
- Accepted-name updates were identified for *Rochia conus*, *Naria helvola* and *Lyncina vitellus*; none was added as a separate app record.
- No images were attached because no new candidate passed the suitability gate and no exact live-animal image was verified for this batch.
- Full review: `research/catalogue/invertebrates/marine-mollusc-batch-97.md`.

## Marine mollusc research batch 98 — 1 January 2027

- Screened 15 marine/estuarine gastropods for accepted identity, AA duplicates, habitat, feeding ecology and species-specific aquarium evidence.
- Added one research-only candidate: Lightning Dove Snail (*Pictocolumbella ocellata*), canonical ID `za-marine-pictocolumbella-ocellata`.
- The accepted identity is supported by CSIRO CAAB and the Bangladesh Marine Biodiversity Portal; South African occurrence is included in the regional distribution recorded by Singapore Biodiversity. Aquarium retailers report grazing on film algae, diatoms and algal detritus. Tank-size and reef-compatibility claims remain retailer-level, not universal recommendations.
- Held 14 candidates: *Telescopium telescopium*, *Puperita pupa*, *Norrisia norrisi*, *Strombus pugilis*, *Oliva sayana*, *Dulcerana granularis* (formerly *Bursa granularis*), *Cymatium muricinum*, *Planaxis sulcatus*, *Littoraria scabra*, *Terebralia palustris*, *Cerithidea obtusa*, *Cerithidea decollata*, *Phyllonotus pomum* and *Fasciolaria tulipa*.
- Holds reflect mangrove/intertidal specialisation, brackish habitat, temperate ecology, predatory feeding, or insufficient species-specific captive-care evidence. No new record was created from a shell-only or generic trade label.
- No image was attached to the new record because exact visual identity and reuse terms were not independently cleared in this pass.
- Full review: `research/catalogue/invertebrates/marine-mollusc-batch-98.md`.


## Marine mollusc research batch 99 — 1 January 2027

- Screened 15 South African rocky-shore gastropod candidates for identity, existing AA records, habitat and species-specific aquarium evidence.
- Added one research-only candidate: Alikreukel / Giant Periwinkle (*Turbo sarmaticus*), canonical ID za-marine-turbo-sarmaticus.
- The species is a slow-growing South African herbivore that consumes seaweed and macroalgae. A study reports shell length up to about 110 mm; Reeflex gives a single-source 160 L aquarium suggestion, not a universal minimum.
- Held 14 further candidates because available sources established taxonomy, distribution or intertidal grazing ecology but not reliable species-specific long-term aquarium care.
- No image was attached because a suitable exact live-animal image with verified reuse terms was not cleared.
- Full review: research/catalogue/invertebrates/marine-mollusc-batch-99.md.


## Marine mollusc research batch 100 — South African abalone and limpets — 1 January 2027

- Screened 15 species: five South African abalone (*Haliotis midae*, *H. parva*, *H. spadicea*, *H. queketti*, *H. speciosa*) and ten rocky-shore limpets/false limpets.
- No new catalogue records were created. All 15 were held because evidence established taxonomy, habitat, diet or intertidal behaviour but did not establish species-specific long-term home-aquarium husbandry.
- Key distinctions: *H. midae* can reach about 230 mm and is a cool-water kelp grazer; *H. parva* is much smaller (rarely above 45 mm); *H. spadicea* is associated with cooler temperate water and red algae. The limpets are intertidal or wave-exposed specialists, not automatically suitable as continuously submerged reef grazers.
- Current accepted combinations were checked for Scutellastra and Cymbula species; historical Patella combinations are not separate entries.
- No images attached; shell-only images were not treated as proof of live-animal identity or aquarium suitability.
- Full review: research/catalogue/invertebrates/marine-mollusc-batch-100.md.


## Marine mollusc research batch 101 — 1 January 2027

- Screened 15 commonly traded marine top-shell/snail identities for taxonomy, duplicate status, aquarium relevance, adult size and species-specific husbandry.
- Added one new candidate with a completed care profile: Nile topsnail / Commercial Trochus (*Rochia nilotica*), canonical ID `za-marine-rochia-nilotica`.
- WoRMS accepts *Rochia nilotica*; *Trochus niloticus* and *Tectus niloticus* are former combinations and are searchable aliases under the one canonical record.
- The species is a warm-water herbivore and can reach about 10–15 cm. The app profile now includes identity, habitat, adult size, temperature, salinity, pH, aquarium setup, feeding, compatibility, common problems and reproduction. Large adults can disturb rockwork and coral fragments. No universal minimum aquarium size, stocking ratio or fixed feeding frequency is invented.
- Fourteen other reviewed identities were already present in AA and were reused without duplicate records.
- No image was attached because an exact live-animal image with suitable reuse terms was not cleared.
- Full review: `research/catalogue/invertebrates/marine-mollusc-batch-101.md`.


## User-provided source integration — 1 January 2027

- Fishipedia marine mollusc species index: https://www.fishi-pedia.com/molluscs — applied to Batch 101 discovery and *Rochia nilotica* record.
- Fishipedia *Rochia nilotica*: https://www.fishi-pedia.com/molluscs/rochia-nilotica — species-level size (11–15 cm), saltwater identity and algae-eating lifestyle added to the record; page states it is still being prepared, so no unprovided care parameters are inferred.
- Fishipedia freshwater snail index: https://www.fishi-pedia.com/molluscs/type/escargot — reserved for freshwater snail research; not misapplied to marine candidates.
- Shrimp Nation: https://shrimpnation.co.za/ — South African shrimp retailer/knowledge source, to be used in crustacean/shrimp research, not as mollusc husbandry evidence.


## Marine mollusc research batch 102 — specialist feeders and small reef gastropods — 1 January 2027

- Revisited 15 existing marine mollusc identities and applied species-level evidence from aquarium references, peer-reviewed studies, museum collections and regional field guides.
- Completed and connected five full care profiles: Lettuce Sea Slug (*Elysia crispata*), Wedge Sea Hare (*Dolabella auricularia*), Berghia Nudibranch (*Berghia stephanieae*), Common Dove Snail (*Columbella mercatoria*) and Mud Snail (*Nassarius arcularia*).
- Updated ten further records with improved identity, size, habitat, feeding ecology, aquarium cautions and explicit evidence gaps: *Aplysia juliana*, *Cerithium lutosum*, *C. egenum*, *C. echinatum*, *Monetaria moneta*, *M. annulus*, *Turbo setosus*, *Astralium calcar*, *Rhinoclavis sinensis* and *Hydatina physis*.
- Important distinctions: *Elysia crispata* requires suitable living macroalgae; *Berghia stephanieae* requires Aiptasia; *Nassarius arcularia* is a sand-burrowing meaty-food scavenger, not an algae eater; *Hydatina physis* is a specialist polychaete-worm predator and is not recommended as a routine cleanup snail.
- No new identities or duplicates were created. Five records now have full profiles; ten remain research candidates because species-specific home-aquarium evidence is still incomplete.
- No images were attached in this husbandry batch.
- Full evidence and implementation record: `research/catalogue/invertebrates/marine-mollusc-batch-102.md`.


## Marine mollusc research batch 103 — South African rocky-shore topshells — 1 January 2027

- Completed a species-level evidence pass on the 15 South African rocky-shore gastropods from Batch 99.
- Upgraded the existing Alikreukel / Giant Periwinkle (*Turbo sarmaticus*) candidate to a populated care profile using Two Oceans Aquarium, Foster & Hodgson's direct six-macroalgae feeding experiment, South African habitat research and aquarium references.
- Applied the measured algae list to the feeding section: *Gelidium pristoides*, *Corallina* spp., *Ulva rigida*, *Codium extricatum*, *Ecklonia radiata* and *Iyengaria stellata*. Experimental feeding rates are retained as research data, not converted to a fixed home-aquarium ration.
- The 14 other species — *Oxystele impervia*, *O. tigrina*, *O. variegata*, *Gibbula multicolor*, *G. beckeri*, *G. capensis*, *G. cicer*, *G. zonata*, *Clanculus puniceus*, *C. miniatus*, *Bolma andersoni*, *B. bathyraphis*, *B. massieri* and *Turbo cidaris* — were reviewed for identity, size/distribution, habitat, feeding and reproduction. The evidence remains natural-history/taxonomic rather than a dependable long-term home-aquarium care protocol; they remain outside the active stocking catalogue.
- Taxonomic caution: *Oxystele impervia* and *O. variegata* can be confused from shell colour alone; *Bolma bathyraphis* and *B. massieri* have deep-water records; no shallow reef care values were inferred for them.
- No new identities or duplicates created; no images attached.
- Full research: `research/catalogue/invertebrates/marine-mollusc-batch-103.md`.


## Marine mollusc research batch 104 — reef and sand-bed snails — 1 January 2027

- Revisited 15 existing marine gastropod records and applied species-specific husbandry, feeding and taxonomic evidence.
- Added nine populated care profiles: *Turbo fluctuosus*, *Turbo castanea*, *Turbo bruneus*, *Cerithium caeruleum*, *Nassarius vibex*, *Strombus alatus*, *Nerita polita*, *Trochus maculatus* and *Nerita funiculata*.
- Updated six additional records with explicit evidence limits: *Lithopoma tectum* (corrected from *Astraea tecta*), *Tectus fenestratus*, *Trochus histrio*, *Cerithium litteratum*, *Scutus unguis* and *Nassarius distortus*.
- The 53-day captive comparison found all 20 tested *Turbo bruneus* survived with average body weight increasing about 34%, while only 2 of 20 *Tectus fenestratus* survived. This is a serious species-specific contrast, but the trial is not a long-term lifespan study and water quality was unstable in some experimental tanks.
- Feeding distinctions applied: *Nassarius vibex* and *N. distortus* are meaty-food scavengers, not algae eaters; *Cerithium caeruleum* grazes biofilm, diatoms and detritus; *Strombus alatus* forages on sand-bed detritus and algae.
- No fixed tank sizes, feeding portions or schedules were invented where evidence was only trade guidance. No legal content added.
- No new identities, duplicates or images created. All 15 records marked with `researchUpdateBatch: 104`.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-104.md`.


## Marine mollusc research batch 105 — 1 January 2027

- Updated 15 existing marine gastropod records directly in `src/data/catalogue-research.ts`.
- Added 8 populated care profiles: *Stomatella auricula*, *Trochus radiatus*, *Lithopoma phoebium*, *Cerithium echinatum*, *Engina mendicaria*, *Turbo petholatus*, *Pictocolumbella ocellata* and *Turbo setosus*.
- Updated 7 evidence-limited candidates: *Nassarius margaritifer*, *Babylonia formosae*, *Cerithium egenum*, *Nerita tessellata*, *Monetaria moneta*, *Monetaria annulus* and *Euplica scripta*.
- Key distinction: *Engina mendicaria* is a predatory carnivorous whelk, not an algae grazer. *Nerita tessellata* and the two cowries retain explicit evidence caveats because sources conflict about aquarium diet or long-term suitability.
- No new identities, duplicates or images; all 15 records marked `researchUpdateBatch: 105`.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-105.md`.


## Marine mollusc research batch 106 — South African intertidal and Indo-Pacific snails — 1 January 2027

- Screened 15 existing candidate entries and reconciled 13 independent species records in `src/data/catalogue-research.ts`.
- Added one full care profile for Crowned Turban Snail (*Lunella coronata*, previously *Turbo coronatus*). Aquarium water values and minimum length are labelled as retailer guidance, not physiological limits.
- Updated 12 evidence-limited records with species-specific taxonomy, habitat, shell size, field feeding/reproduction observations and explicit aquarium evidence gaps: *Strombus mutabilis*, *Oxystele sinensis*, *Monodonta australis*, *Stomatella rosacea*, *Trochus nigropunctatus*, *Trochus cariniferus*, *Oxystele tabularis*, *Cerithium citrinum*, *Nassarius gaudiosus*, *Clanculus atricatena*, *Dactylastele burnupi* and *Nerita textilis*.
- Corrected accepted names for *Oxystele sinensis*, *Oxystele tabularis* and *Lunella coronata*, preserving former combinations as searchable aliases. *Strombus mutabilis* taxonomy remains unsettled across sources, so its existing name remains while variants are recorded.
- Merged *Nassarius arcularia plicatus* into the existing Mud Snail (*Nassarius arcularia*) record as a searchable subspecies alias; removed the separate duplicate entry. CIESM marks the subspecies' ecology as unknown, so family-level scavenging is not overstated as a species-specific captive diet.
- No new identities, duplicate entries or images were created. No unsupported tank sizes, temperature ranges or feeding schedules were invented.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-106.md`.


## Marine mollusc research batch 107 — cone snails — 1 January 2027

- Updated the final three outstanding cone-snail records: *Conus ebraeus*, *Conus namocanus* and *Conus biliosus*.
- Added complete structured profiles with species-specific identity, habitat, prey evidence, reproduction where documented, and explicit gaps in captive husbandry.
- All three remain research candidates and are not recommended for routine home-aquarium keeping. Reeflex flags *C. ebraeus* and *C. biliosus* as unsuitable for aquarium keeping and highly toxic; SeaLifeBase's human-hazard fields conflict with those warnings. The app therefore uses a conservative non-handling warning and notes the source disagreement. The Australian Museum provides genus-level cone-snail safety context.
- Diet evidence is distinct: *C. ebraeus* is a polychaete-worm specialist; *C. biliosus* has conflicting reports of polychaete versus mollusc prey; *C. namocanus* diet remains unknown in the reviewed sources.
- No new identities, duplicates, images, invented water parameters or feeding schedules. All three marked `researchUpdateBatch: 107`.
- Full report: `research/catalogue/invertebrates/marine-mollusc-batch-107.md`.

**Marine mollusc review status:** all currently indexed marine mollusc candidate records have now received at least one species-level review pass (Batches 92, 102–107); some remain research candidates where captive care or long-term suitability is not demonstrated. Continue only when new candidate records or better evidence are available.


## Marine crustacean research batch 108 — reef crabs, pistol shrimp and reef lobsters — 1 January 2027

- Updated 15 existing marine crustacean candidates directly in `src/data/catalogue-research.ts`: *Clibanarius tricolor*, *Paguristes cadenati*, *Ciliopagurus strigatus*, *Mithraculus sculptus*, *Lybia tessellata*, *Stenorhynchus seticornis*, *Neopetrolisthes maculatus*, *Alpheus bellulus*, *Alpheus randalli*, *Odontodactylus scyllarus*, *Calcinus elegans*, *Enoplometopus debelius*, *Enoplometopus occidentalis*, *Lysmata grabhami* and *Lysmata kuekenthali*.
- Added structured profiles, species-level natural history, feeding distinctions, compatibility cautions and references. All remain research candidates because compatibility varies, some data are retailer guidance, or long-term captive evidence is limited.
- Key distinctions: hermits need spare shells; emerald crabs may nip sessile animals when underfed; boxer crabs rely on carried anemones and have poor reported aquarium survival; porcelain anemone crabs are filter feeders; pistol shrimp/goby pairings are species-specific; peacock mantis shrimp is a solitary specialist predator.
- No new identities, duplicates or images.
- Full report: `research/catalogue/invertebrates/marine-crustacean-batch-108.md`.

