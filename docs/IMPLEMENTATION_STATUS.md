# Aquarium Adventures — GitHub Implementation Status

**Checkpoint:** 27 December 2026 — Brackish profile review batch 03 committed; deployment verification pending  
**Branch:** `main`  
**Scope:** GitHub `main` only. Base44 is historical and is not an active development, synchronisation, or verification target.



## 27 December 2026 — Brackish fish profile review batch 03

- [x] Added/connected six existing fish profile reviews: Silver moony, Spotbanded scat, Royal twig catfish, Banded archerfish, Smallscale archerfish and Spotted archerfish.
- [x] Added ten distinct Feeding fields to each profile; sources remain in one bottom References section. Unverified life-history, health, legal and captive breeding details remain unresolved.
- [x] Corrected Royal twig catfish to Freshwater only in the canonical catalogue record after reviewing conflicting broad FishBase environment tagging against accepted taxonomic habitat and country-level salinity records.
- [x] Updated the clearance register, research queue, water-type verification record and regression tests. No new fish rows or duplicate IDs were created.
- [x] GitHub source inventory is now 767 unique fish rows; water-type assignments are 709 freshwater, 30 brackish, 15 marine and 54 pending (assignments overlap).
- [ ] Build, regression tests, GitHub Pages publication, live inventory/deployed-commit checks and Chromium verification for the latest commit remain pending.
- Status: Implemented not yet verified. Profile module: `src/data/brackish-fish-research-batch-03.ts`.

## 26 December 2026 — Fish catalogue care-display consistency
- [x] Extended the structured care-requirements display to fish records across the catalogue, not only Corydoras/Aspidoras and Plecos/suckermouth catfish.
- [x] Scope check: 626 `category: 'Fish'` entries are present in `src/data/catalogue-research.ts` at this checkpoint.
- [x] Where existing species profiles contain the values, the display separates aquarium footprint, aquarium setup, water parameters, temperature, substrate/layout, filtration/flow, feeding, compatibility, community suitability, common problems and breeding information.
- [x] Extracted footprint, temperature, pH and hardness values are only displayed when explicitly present in the existing profile text; missing information remains marked as not yet verified.
- [x] Preserved the existing Corydoras/Aspidoras and Plecos/suckermouth catfish handling, including the FishBase environmental-reference exclusion for Pleco supporting-note extraction.
- [ ] Species-by-species research completeness is not implied: this is a shared display/field-separation improvement, not a claim that all 626 fish records now have verified care data.
- [ ] Build, Actions deployment, live deployment metadata and rendered catalogue view must still be verified for the new commit.
- Source commit: `87a97ff9b453d62b1aa77831bfe76ea4f6f795d3`.

## Implemented in the repository

### Product/navigation foundation
- [x] Three water-type homepage entry points: Fresh Water, Marine Water and Brackish Water; Food is separate and Chemistry is a separate knowledge/tool area.
- [x] Water-first navigation: each water type opens organism categories and then subcategories.
- [x] Freshwater, brackish and marine organism groups are represented in the shared taxonomy, including coral groups and separate anemones.
- [x] Global navigation includes My Aquarium, Fault Finding, AI Search and the public Compatibility Checker.
- [x] Food directory navigation shell.
- [x] Public Compatibility Checker requirement/interface shell with explanatory risk dimensions; no species selection or live compatibility engine yet.
- [x] Separate personalised compatibility checker requirement recorded for each individual tank; not implemented.
- [x] Shared taxonomy constants in `src/domain/taxonomy.ts`.
- [x] Vendor-neutral catalogue types in `src/domain/catalogue.ts`.

### Project governance and documents
- [x] Original Master Change Register v1.20 archived verbatim.
- [x] Reconciliation document between original v1.20 and controlling Master Register v2.0.
- [x] Roadmap and acceptance test register.
- [x] Water type × organism matrix.
- [x] Base44 audit checklist and historical checkpoint.
- [x] Data dictionary, research standards and migration plan.
- [x] GitHub Actions build workflow added.

## Implemented but not yet verified
- [ ] Browser test of all navigation paths and mobile layouts.
- [x] TypeScript/Vite build passed in GitHub Actions on commit `f175d94e47deb67b31a18c765dfbd61c762205a1` (run #8; 18 December 2026).
- [ ] Accessibility and keyboard navigation checks.
- [ ] Direct-route and browser-history behaviour.

GitHub Actions run #8 completed successfully: dependency installation and `npm run build` (TypeScript project build + Vite production build) both passed. Browser interaction, responsive layout and accessibility still require separate testing.

## Not yet implemented
- Species/coral/anemone/plant/snail catalogue records connected to the UI.
- Catalogue import, alias resolution and duplicate detection.
- Database/backend, authentication, account registration/login and account recovery.
- Persistent My Aquarium data and tank isolation.
- Chemistry explanations and test interpretation.
- Live AI Search and external research integration.
- Public and tank-specific compatibility logic (the public navigation/scope shell exists; no live compatibility calculations or evidence explanations are connected).
- Fault Finding diagnostic engine.
- Food/product directory and South African availability research.
- Admin review/publishing workflows.
- Server-side permissions and security tests.
- Marketplace implementation. Private development is planned, but it must remain hidden and inaccessible to ordinary users until explicitly activated.
- Production deployment and Android packaging.

## Open requirements and dependencies
- P-037: exact description of the separately requested page is still required; keep open.
- Base44 work is outside the active GitHub workflow; historical Base44 data is not evidence of GitHub completion.
- All source batches remain in scope and must be reconciled against actual GitHub `main` records; there is no five-batch stopping limit.
- Historical Base44 totals are not current GitHub counts; use `docs/GITHUB_MAIN_AUDIT_2026-12-20.md` for the active inventory.
- Backend decision: pending evaluation of the GitHub architecture and approved requirements; no Base44 audit dependency.

## Completion rule
A checkbox moves to verified only after implementation, execution of its acceptance tests, and retained evidence. Documentation and navigation shells are not proof of full feature completion.


## 18 December 2026 — Fish directory and product-image preview update

- Added a fish research directory index plus freshwater preview research notes, and separate brackish/marine research queues.
- Added seven sourced freshwater fish preview records (Guppy, Neon tetra, Betta, Platy, Zebra danio, Bronze cory and Cherry barb) to `src/data/fish-preview.ts`. All are explicitly unpublished research previews.
- Added a dedicated Danios navigation subgroup and fish profile cards to the freshwater fish directory. Each card shows common name first, scientific name, beginner difficulty, source-reported care values, feeding note and source link.
- Added a direct “Use in tank test” action from fish cards to My Aquarium's demo-fish selector.
- Added South African product preview records for Hikari Tropical Sinking Wafers, API Stress Coat and Tetra AquaSafe, with product-container images linked from retailer/manufacturer pages.
- Added image/source/rights registers for food and chemistry.
- Product image reuse rights are not yet cleared; images are shown as linked preview assets only. Replace with licensed/permission-cleared images before production.
- No marine or brackish fish species are populated yet. The research queue files explicitly record this gap.
- This update is committed but still requires GitHub Actions build verification and browser/device testing.


## 18 December 2026 — Chemistry beginner guide and treatment categories
- Reworked the Chemistry preview around a beginner-first nitrogen-cycle and fishless-cycling guide, including ammonia → nitrite → nitrate, testing, readiness, gradual stocking and filter maintenance.
- Added separate treatment tabs for Water, Fish, Plants, and Shrimp/other invertebrates.
- Added category-level treatment examples and explicit cross-species risk warnings: some fish medicines can harm shrimp/snails or biological filtration; some plant fertilisers and algae treatments may harm sensitive invertebrates or plants depending on active ingredients and dose.
- Existing API Stress Coat and Tetra AquaSafe container-image cards are now placed under Water treatments rather than presented as generic chemistry examples.
- Fish and plant medicine/product examples are not yet named or recommended; they remain pending ingredient, label, evidence and South African availability checks.
- Increased Chemistry typography for mobile readability; target body copy is at least 14px with larger headings and controls.
- Status: implemented in the GitHub source; build and browser/mobile verification still required.


## 18 December 2026 — My Tank information architecture
- Grouped My Aquarium, Beginner Tank, Fault Finding and Compatibility Checker under one sidebar heading: My Tank.
- Removed the standalone Compatibility Checker item from Explore.
- Added My Tank dashboard shortcuts to Beginner Tank, Fault Finding and Compatibility Checker.
- Added a beginner setup journey covering planning, inhabitants, equipment and water preparation, fishless cycling, testing, gradual stocking and maintenance.
- Each setup step explains why it matters and the risk it prevents.
- Status: UI and beginner guidance implemented in GitHub source. Fault-finding diagnosis and compatibility verdicts remain shells until evidence-backed engines and species/tank data are connected.


## 18 December 2026 — Freshwater fish master register started
- Created `research/catalogue/fish/freshwater-master-register.md`.
- Added a first priority batch of ten fish, explicitly distinguishing seven existing preview records from new research candidates.
- Added grouped candidate queues covering livebearers, characins, rasboras, danios/barbs, labyrinth fish, South American and African cichlids, catfish/loaches, rainbowfish/killifish, specialist fish and temperate fish.
- Added a standard evidence dossier checklist and source log requirements for taxonomy, identification images/licensing, husbandry, compatibility, health, breeding, conservation, South African legality, invasive risk and sourcing.
- Status: register created; candidate names are not yet all taxonomically verified or researched. Priority batch 01 is the next research task.


## 18 December 2026 — User review of live preview

The user reviewed six Library images of the live GitHub preview and identified blocking gaps. Full requirements and acceptance checks are recorded in `docs/PREVIEW_REVIEW_2026-12-18.md`.

Quick corrections committed:
- Added a compact emblem-only SVG asset and changed the small header mark to use it rather than shrinking the complete wordmark into a tiny square.
- Removed the nitrogen-cycle/fishless-cycling section from the Chemistry page. The setup/cycling journey remains under My Tank → Beginner Tank.
- Added a dedicated Livebearers list. Guppy and Platy appear as separate entries; Molly appears as its own research-pending entry and is explicitly not treated as a guppy variety. Brackish suitability is not implied by the freshwater preview records.

Still outstanding and not claimed as fixed:
- My Aquarium requires a complete multi-tank workspace with independent tank tabs/details, dimensions (L × W × H), all inhabitant groups, plants, equipment, readings, additives, history and tank-specific compatibility.
- Fault Finding has a guided, rule-based safe Action Plan and tank-linked progress log; a validated evidence-backed diagnostic engine remains outstanding.
- Chemistry layout/card-label clipping needs visual/device QA and correction.
- The wider logo/brand treatment needs user review; the compact header emblem is only a first correction.
- No production backend, account sync or secure cloud persistence is implemented. Existing tank preview data remains local to the browser.

Build and deployment status for these commits must be verified from GitHub Actions before claiming the updated live preview is ready.


## 23 December 2026 — Fault Finding Action Plan

- Added a guided investigation with tank and water-type context (freshwater, marine or brackish), free-text symptoms/timeline/recent changes, urgent-sign checks and optional water readings.
- Added prioritised rule-based checks with explanations, monitoring/reassessment, and a visible distinction between keeper-reported findings and suspected causes. This is not a validated diagnostic engine and does not recommend medication or chemical dosing.
- Saved each new plan against both a tank ID and investigation ID in a separate local store. Action statuses are independent; status changes and reassessment notes append to plan history.
- Added the investigation-plan history to each tank’s Tank Progress Log while leaving tank journal entries and earlier unlinked Fault Finding reports untouched.
- Added focused unit tests for water-type coverage, uncertainty/urgent prioritisation, append-only plan/progress history and malformed-data preservation.
- Local-device storage remains non-synced and is not a backup. Browser/mobile review, full usability/accessibility review and expert review of the aquarium guidance remain pending.


## 18 December 2026 — Supplier research connected to catalogue preview
- Added `src/data/catalogue-research.ts` with seven Batch 04 candidate records: Black ghost knifefish, Oscar, Grant's peacock, reticulated hillstream loach, red-tail black shark, crown nerite and black devil/lava snail.
- Connected the candidate data to the freshwater fish and mollusc directory views in `src/App.tsx`; candidates now appear under their relevant catalogue groups instead of remaining only in research Markdown.
- Added clear “Research candidate — not verified” labels, short summaries, cautions and source links. These entries are not full care profiles, are not compatibility evidence, and must not be used as stocking advice.
- Added responsive candidate-card styling in `src/styles.css`.
- The seven candidate records are an app-connected discovery layer only. They do not yet have verified image rights, complete care parameters, life-stage data, legal/invasive review or approval for the live species profile system.
- GitHub Actions build and Pages deployment were triggered by commit `f3c6da97b77d17d480282fa29e25f8b2dd1dcb78`; at the time of this status update both workflows were still queued/pending. Do not claim the live preview has updated until the workflows complete successfully and the deployed page is checked.


## 18 December 2026 — Supplier research Batch 05 connected
- Added `research/catalogue/supplier/verified-lookup-batch-05.md` with seven AZOO-derived fish candidates: Leopard frog pleco (L134), Flash pleco (L204), Gold laser cory (CW010), Mdoka white lips cichlid, Kitumba herring cichlid, Blue neon cichlid and Dewindti cichlid.
- Added all seven to `src/data/catalogue-research.ts` as research-only candidate records and connected them to the existing Catfish/Cichlids browsing groups.
- Updated the master catalogue intake register to index Batch 05. Running supplier lookup count: 34 candidates across five batches (Batch 01 contains six; Batches 02–05 contain seven each).
- Important identity holds: CW010 remains species-unresolved; “Kitumba” may refer to a distinct brilliant-jumbo trade taxon rather than ordinary *Cyprichromis leptosoma*; supplier OCR “Aulonocara dewindti” is only provisionally resolved as *Aulonocranus dewindti* and must be checked against the original image.
- These are not completed care profiles and are not enabled for compatibility verdicts or stocking advice. No supplier stock, prices, quantities, ordering details or images are exposed.
- Build and browser verification are pending for the commits that add Batch 05. Do not claim the live preview is updated until GitHub Actions passes and the deployed directory is checked.


## 18 December 2026 — Supplier research Batch 06 connected
- Added `research/catalogue/supplier/verified-lookup-batch-06.md` with seven freshwater fish candidates: Agassiz's dwarf cichlid, spotted blue-eye, threadfin rainbowfish, dwarf pea puffer, Boeseman's rainbowfish, dwarf rasbora and Beckford's pencilfish.
- Added the seven candidates to `src/data/catalogue-research.ts` so they appear in existing Cichlids, Puffers, Rasboras and Other freshwater fish browsing groups. These remain separate from completed species profiles.
- Updated the master intake register. Running count: 41 supplier lookup candidates across six batches (Batch 01 contains six; Batches 02–06 contain seven each).
- Key evidence cautions: locality-dependent wild *Apistogramma* parameters; delicate feeding and tankmate sensitivity for *Iriatherina werneri*; predatory/fin-nipping behaviour in dwarf pea puffers; restricted natural range and sourcing concerns for *Melanotaenia boesemani*; and local conservation warnings for *Boraras maculatus*.
- No candidate is enabled for compatibility verdicts or stocking advice. No supplier commercial data or unlicensed images are included.
- Build and deployment verification pending for the latest commits; confirm GitHub Actions and deployed preview before treating the live site as updated.

## 18 December 2026 — Supplier research Batch 07 connected

- Added `research/catalogue/supplier/verified-lookup-batch-07.md` with seven further supplier-derived candidates: api-api betta, phoenix rasbora, green tiger loach, Adolfo's cory, leopard bushfish, emerald dwarf danio and orange chromide.
- Added all seven to `src/data/catalogue-research.ts` as research-only records, extending the batch union through Batch 07.
- Updated the master catalogue intake register. Running supplier lookup count: **48 candidates across seven batches** (Batch 01 contains six; Batches 02–07 contain seven each).
- Taxonomy handling: supplier “Betta api” is mapped provisionally to *Betta mulyadii* based on its 2025 original description, with source-label provenance retained; supplier *Botia hymenophysa* is recorded under *Syncrossus hymenophysa*; *Etroplus maculatus* is recorded under *Pseudetroplus maculatus* and may be researched in both freshwater and brackish views.
- Important cautions: *Betta mulyadii* has a highly restricted, degraded known habitat and the describing authors proposed Critically Endangered status (not represented here as a confirmed official IUCN assessment); *Boraras merah* is IUCN Data Deficient with a reported decreasing trend; *Syncrossus hymenophysa* is a large, group-living loach requiring a very large footprint; *Ctenopoma acutirostre* is a predator; *Danio erythromicron* has distinct neutral/alkaline water needs from blackwater nano fish.
- These records are discovery candidates only. None is enabled for stocking advice or compatibility verdicts. No supplier commercial data or unlicensed imagery is included.
- GitHub Actions build/type-check and Pages deployment must pass before the live preview is considered updated. Browser/mobile review and all full profile, legality, conservation and image-rights checks remain outstanding.


## 18 December 2026 — Supplier research Batch 08 connected

- Added `research/catalogue/supplier/verified-lookup-batch-08.md` with seven candidates: Peacock eel, giant kuhli loach, tiger barb, lambchop rasbora, green spotted puffer and two large cross-salinity fish (African moony and spotted scat).
- Added all seven to `src/data/catalogue-research.ts` as research-only records and extended the batch type through Batch 08. Running total: **55 supplier-derived lookup candidates across eight batches**.
- The app-connected candidate data now contains **35 records** from Batches 04–08. Batches 01–03 remain in research documents and are not yet app-connected.
- Important cautions: *Macrognathus siamensis* adult-size sources disagree; tiger-barb trade identity is not always reliable; *Dichotomyctere nigroviridis* has variable salinity guidance and predatory behaviour; *Monodactylus sebae* and *Scatophagus argus* are large fish with cross-salinity life histories, not casual beginner brackish choices.
- These are discovery candidates only, not completed care profiles, compatibility evidence or stocking advice. South African legality/invasive-risk, provenance, full care dossiers and image rights remain outstanding.
- Batch 07 build/type-check and Pages deployment both completed successfully (workflow runs `50307075796` and `50307075841`). Batch 08 verification is pending; do not claim the live preview has updated until its own Actions workflows pass.


## 18 December 2026 — Supplier research Batch 09 connected

- Added `research/catalogue/supplier/verified-lookup-batch-09.md` with seven new fish candidates: Adonis pleco, horseface loach (supplier identity unresolved), spotted Raphael catfish, yellowtail tetra, Lyons' cichlid, Temminck's bristlenose and blue acara.
- Added all seven as research-only records in `src/data/catalogue-research.ts` and extended the batch type through Batch 09. Running total: **62 supplier-derived lookup candidates across nine batches**.
- The app-connected candidate data now contains **42 records** from Batches 04–09. Batches 01–03 remain in research documents and are not yet app-connected.
- Key research cautions: horseface-loach trade names are affected by historic species misidentification; *Acanthicus adonis* adult-size reports conflict substantially; *Amphilophus lyonsi* remains listed as Endangered in its 2019 IUCN assessment despite a 2022 rediscovery paper; captive blue acara lines may have uncertain provenance.
- These are discovery candidates only, not completed care profiles, compatibility evidence or stocking advice. South African legality/invasive-risk, provenance, full care dossiers and image rights remain outstanding.
- Batch 08 build/type-check and GitHub Pages deployment both completed successfully (workflow runs `50334718081` and `50334717999`). Batch 09 verification is pending; do not claim the live preview has updated until its own Actions workflows pass.



## 18 December 2026 — Supplier research Batch 10 connected

- Increased supplier lookup batch size from seven to twenty candidates, beginning with Batch 10.
- Added `research/catalogue/supplier/verified-lookup-batch-10.md` with twenty new supplier-derived candidates and source-backed initial identity/ecology/conservation notes.
- Added all twenty to `src/data/catalogue-research.ts` as research-only candidates, extending the batch union through Batch 10. Running total: **82 supplier-derived lookup candidates across ten batches**.
- The app-connected candidate data now contains **62 records** from Batches 04–10. Batches 01–03 remain in research documents and are not yet app-connected.
- Important identity decisions: supplier *Aphyocharax paraguayensis* is treated as a synonym of *A. nattereri*; supplier *Apistogramma pandurini* is retained as trade-name provenance for *A. panduro*; *Archocentrus octofasciatus* is mapped to *Rocio octofasciata*; *Astyanax fasciatus* remains taxonomically unresolved at supplier-record level.
- Conservation flags include published IUCN assessments of Endangered or Critically Endangered for several Betta candidates. These are dated assessments, not necessarily current reassessments; captive-bred provenance and South African legal review remain mandatory.
- Added an internal pleco L-number reference at `research/catalogue/references/pleco-l-number-reference.md`, based on the PlanetCatfish link supplied by the user. L-numbers remain separate searchable identifiers; they do not replace scientific identity, and LDA numbers remain separate.
- None of these candidates is approved for stocking advice, compatibility verdicts or completed public profiles. Full care dossiers, South African legal/invasive review, sourcing, image rights and browser/device testing remain outstanding.
- Batch 10 build/type-check and Pages deployment are triggered by the commits in this batch. Do not claim the live preview is updated until both workflows pass.


## 18 December 2026 — Supplier research Batch 11 connected

- Added `research/catalogue/supplier/verified-lookup-batch-11.md` with 20 further supplier-derived lookup candidates, continuing Aqua Marindo source order and skipping already-researched synonyms/duplicates.
- Added all 20 as research-only records in `src/data/catalogue-research.ts`, extending the batch type through Batch 11 and adding a Crustaceans category for the provisional Cambarellus crayfish candidate.
- Running supplier lookup total: **102 candidates across eleven batches**. Batch 01 contains six; Batches 02–09 contain seven each; Batches 10–11 contain twenty each.
- App-connected candidate data now contains **103 records** from Batches 04–12 (Batch 04 currently has eight records; Batches 05–09 have seven each; Batches 10–12 have twenty each). Batches 01–03 remain research-document-only, not app-connected.
- Key taxonomy decisions: supplier *Brachydanio rerio* is retained as an alias for *Danio rerio*; *Colisa labiosa/lalia* are mapped to *Trichogaster labiosa/lalius*; *Cichlasoma festae* is mapped to *Mesoheros festae*; several Corydoradinae have species-specific 2024 genus changes, including *Hoplisoma* and *Scleromystax*.
- Important unresolved issues: *Brachygobius* sp. remains genus-only; supplier *Cambarellus diminitus* is only provisionally corrected to *C. diminutus*; sources disagree on generic placement of *Cincelichthys bocourti*.
- None of these candidates is approved for stocking advice, compatibility verdicts or completed public profiles. South African legal/invasive-risk review, full care dossiers, provenance, health, compatibility and image rights remain outstanding.
- Batch 11 build/type-check and Pages deployment are pending verification. Do not claim the live preview is updated until the relevant Actions runs pass.


## 18 December 2026 — Supplier research Batch 12 connected

- Added `research/catalogue/supplier/verified-lookup-batch-12.md` with 20 further Aqua Marindo-derived candidates after duplicate/synonym reconciliation.
- Added all 20 as research-only records in `src/data/catalogue-research.ts`, extending the batch type through Batch 12.
- Running supplier lookup total: **122 candidates across twelve batches**. Batch 01 contains six; Batches 02–09 contain seven each; Batches 10–12 contain twenty each.
- App-connected candidate data now contains **103 records** from Batches 04–12. Batches 01–03 remain research-document-only, not app-connected.
- Key taxonomy handling: *Corydoras paleatus* → *Hoplisoma paleatum*; *C. rabauti* → *Osteogaster rabauti*; *C. similis* → *Hoplisoma simile*; *C. septentrionalis* remains in Corydoras under the 2024 revision. Supplier *C. venezuelanus* is a synonym of *Osteogaster aenea* in Catalog of Fishes, but specialist hobby sources question the practical trade identity.
- Other corrections: *Epalzeorhynchos kalopterus* → *E. kalopterum*; supplier *Epalzeorhynchus siamensis* → synonym *Crossocheilus oblongus*; supplier *Epalzeorhynchus frenatus* → *Epalzeorhynchos frenatum*.
- Conservation/legal flags: *Dawkinsia assimilis* is IUCN Endangered; *Cyphotilapia frontosa* is Near Threatened in its 2025 assessment; *Cyprinus carpio* requires South African invasive-species/legal screening.
- None of these candidates is approved for stocking advice, compatibility verdicts or completed public profiles. Full care, health, breeding, compatibility, provenance, South African legal checks and image rights remain outstanding.
- Build/type-check and Pages deployment are pending verification.


## 18 December 2026 — Supplier research Batch 13 connected

- Added `research/catalogue/supplier/verified-lookup-batch-13.md` with 20 further Aqua Marindo-derived candidates, continuing after Batch 12 and preserving supplier labels.
- Added the 19 new canonical records in `src/data/catalogue-research.ts`, extending the batch type through Batch 13. The orange chromide supplier label was linked to the existing Batch 07 `Pseudetroplus maculatus` record; no duplicate was retained.
- Running supplier lookup total: **142 candidates across thirteen batches**. Batch 01 contains six; Batches 02–09 contain seven each; Batches 10–13 contain twenty each.
- App-connected candidate data now contains **121 unique records** from Batches 04–13. Batch 13 has 20 supplier candidates but reuses the existing orange chromide record rather than creating a duplicate species entry. Batches 01–03 remain research-document-only, not app-connected.
- Taxonomy: supplier *Etroplus maculatus* maps to *Pseudetroplus maculatus*; *G. flavatra* is retained with a conflict-review flag because the IUCN page category field and narrative disagree; *Garra rufa* has a 2026 IUCN Least Concern assessment.
- Conservation/welfare flags: *Glossolepis incisus* and *Gymnogeophagus caaguazuensis* are Endangered; *Gastromyzon ocellatus* is Near Threatened. *Gastromyzon* species are specialised fast-flow stream fishes and can be misidentified in trade.
- *Gymnothorax polyuranodon* has a freshwater and mildly brackish adult habitat record plus evidence of life-cycle migration; do not classify as a simple freshwater-only community fish.
- None of these candidates is approved for stocking advice, compatibility verdicts or completed public profiles. Full care, health, breeding, provenance, South African legal/invasive checks and image rights remain outstanding.
- Build/type-check and Pages deployment are pending verification.


## 18 December 2026 — Core live-preview defect repair pass

Implemented in the GitHub preview source:
- My Aquarium now opens an expandable workspace per tank. The earlier 20-tank cap has been removed; actual capacity remains limited by browser storage. Added length/width/height inputs with a gross-volume estimate that does not overwrite manually entered volume.
- Added per-tank inhabitant entries with quantity and organism group, plus separate text records for plants, equipment/environment, water readings, chemical additions/treatments, and maintenance/observations. Existing local tank records remain readable; new optional fields are backward-compatible.
- Added a tank-context handoff to Compatibility Checker. The selected tank's recorded inhabitants, quantities, water type and dimensions are displayed. Empty tanks explicitly state that no compatibility assessment can be attempted.
- Replaced the missing Fault Finding page with an observation intake for symptoms, affected livestock/plants, start time, progression, recent changes/equipment and optional readings. Reports are saved in browser-local storage and listed on the page. Safety checks are displayed.
- Added core water-chemistry reference cards and more useful explanations for ammonia, nitrite, nitrate, pH, GH, KH/alkalinity and salinity; adjusted mobile card/form layouts to keep labels and explanatory text visible.
- Separated chemical additions/treatments from measured water readings in each tank workspace.

Important limitations (not to be represented as completed):
- This remains a browser-local prototype. No account login, secure cloud database, cross-device sync, server-side isolation, or backup is implemented.
- The species catalogue is not yet a complete verified profile system. Compatibility Checker displays selected tank context but does not calculate or issue evidence-backed compatibility verdicts.
- Fault Finding saves observations and provides general safety checks; it does not infer likely causes or diagnose disease.
- Tank records use flexible text fields for plants, equipment, readings, treatments and maintenance; structured timestamped measurement/treatment histories and editing of individual historical records remain future work.
- The visual changes have not yet been manually tested on the user's phone. GitHub build/type-check and Pages deployment must pass before claiming the new preview is live.
- The broader logo/brand treatment has not been redesigned or approved. Existing emblem-only header correction remains; hero artwork still needs a separate design review.
- Livebearers remain a partial directory: Molly is independently listed as research-pending, not a completed species profile.


## 18 December 2026 — Searchable, visual directory and brand refresh

- Added a consistent search field at organism-group and species-group levels across freshwater, brackish and marine navigation. Users can jump to a group and filter matching fish records by common name, scientific name and recorded former names without repeatedly scrolling long lists.
- Replaced the text-only livebearer rows with responsive image-first species cards. Added a distinct Common Molly (*Poecilia sphenops*) card with a Commons CC0 image and source attribution; it is not used to claim that every trade fish sold as “Molly” is this species.
- Added a responsive visual-card treatment for the livebearer directory and reused the common search control throughout all organism directories. Where a category has no connected researched records, the page must say so rather than inventing species or images.
- Redesigned the header emblem and homepage hero wordmark as a simpler, consistent fish-and-water identity. This is a new design pass, not a claim that the user has approved it.
- Changes committed in `src/App.tsx`, `src/styles.css`, `public/brand/aquarium-adventure-icon.svg` and `public/brand/aquarium-adventure-logo.svg`.
- The preview is still a development build. GitHub Actions build/type-check and Pages deployment must pass; phone-size visual review and user approval remain outstanding.

- Verification correction: build/type-check succeeded on run [50342408164](https://github.com/spanseg-gif/AA/actions/runs/50342408164); Pages deployment succeeded on run [50342408204](https://github.com/spanseg-gif/AA/actions/runs/50342408204). The deployed preview is available at https://spanseg-gif.github.io/AA/. No manual Redmi device inspection has yet been completed.


## 18 December 2026 — Beginner treatment, water-care and food education pass

- Added an actionable “What are you trying to solve?” treatment finder for white spots/Ich, high pH, cloudy water, high TDS, and ammonia/nitrite. Each guide separates what the problem means, first checks, product category, South African product examples, safety warnings and source/label references.
- White-spot guide distinguishes freshwater *Ichthyophthirius multifiliis* from marine *Cryptocaryon irritans*, explains that white spots alone are not definitive diagnosis, and warns about invertebrate sensitivity and completing the exact label course. Added product examples: sera Costapur F, Tetra Medica ContraIck Plus and Aquadene Anti-White Spot; active ingredients are stated only where a manufacturer label was verified.
- High-pH guide explicitly says this is not treated with fish medication. It directs beginners to test KH and source water, identify buffers/substrate, and avoid abrupt pH-down dosing. Seachem Acid Buffer, Alkaline Buffer and Equilibrium are differentiated by purpose.
- Cloudy-water guide distinguishes a clarifier/flocculant (Seachem Clarity) from filter media, conditioner and biological cycling. TDS guide explains that no medicine “removes TDS”; measure GH/KH/salinity and source water, then plan RO/DI/blending/remineralisation where appropriate.
- Expanded the food section into nine learning topics including spirulina, flakes, micro pellets, floating/sinking pellets, wafers/tablets, frozen/live foods, freeze-dried foods, gel foods, shrimp/invertebrate foods and marine specialist foods. Each guide explains format, typical nutritional content, suitable feeding guilds, South African product examples and cautions.
- Added feeding-guild explanations to make clear that bottom-feeding does not mean algae-eating and that pleco/catfish diets differ by species. Added a fish selector that shows diet and feeding notes for currently researched preview fish; it does not imply every species profile is complete.
- Expanded South African retailer product examples and added multiple food-product images (Hikari algae wafers, Tetra Pleco Spirulina Wafers, TetraMin flakes and Hikari Micro Pellets), plus product cards for water-care and white-spot examples. Images are reference examples; production reuse rights still require approval. Retail availability is a dated listing check, not a stock guarantee.
- Research basis includes University of Florida IFAS Ich guidance, Merck Veterinary Manual, manufacturer product labels, FAO fish nutrition reviews, a 2023 microalgae meta-analysis, and South African retailer catalogues. Conflicting product claims and unverified ingredients are flagged rather than assumed.
- Files changed: `src/App.tsx`, `src/styles.css`, `src/data/aquarium-products.ts`, new `src/data/learning-guides.ts`.
- Build/type-check and Pages deployment must pass before claiming the new version is live. No manual phone testing has yet been completed.


## 18 December 2026 — Central product register established
- Created `research/chemistry/product-register.md` as the canonical product intake/research register.
- Defined a single canonical product identity with many-to-many contextual links: Plants, Food/Fish Nutrition, Fish Health, invertebrate health, Water Preparation, Water Clarity, Algae Control, Chemistry, Fault Finding and My Aquarium.
- Added eight initial intake entries covering Flourish Advance, Flourish Potassium, Prime, Daro Aqua Chlor, Neutral Regulator, Dolphin Cloudiness Remover Special, product-specific general tonics and product-specific Ich treatments. All remain research-pending or require exact identity/formula verification.
- Updated Master Register, Data Dictionary, File Directory and Acceptance Tests to require canonical product records, variant-specific label/dose/safety evidence, separate freshwater Ich and marine Cryptocaryon pathways, dated South African retailer checks and image-rights clearance.
- **Not implemented by this documentation change:** no new app product library UI, product detail pages, cross-section links, searchable chemistry product database or verified product dossiers have been created. Existing preview product cards remain prototype data. No build/deployment verification was performed for this documentation-only commit.


## 18 December 2026 — My Aquarium optional learning fields and local privacy requirement
- Added `research/my-aquarium/optional-fields-local-privacy.md`.
- Requirement: all tank setup details are optional; users may create a tank with only a name and add dimensions, water type, pH, temperature, GH/KH, TDS, salinity, nitrogen-cycle readings, equipment, livestock and other details gradually.
- Added requirement for beginner-friendly explanations on each field, expandable advanced detail, optional prompts and free-form private notes per tank and relevant journal records.
- Recorded strict local-only privacy: tank data, readings, notes, photos, treatments and maintenance stay on the user's phone/device; no cloud database, analytics, AI or public/admin access. Any future backup/export must be user-initiated and local.
- Current prototype uses browser local storage. This is not cloud sync or backup; browser/app data clearing or device loss may remove records. The privacy and no-network-transmission requirements still need implementation verification.
- This commit records requirements and acceptance tests; it does not by itself change app storage behaviour or prove the existing UI meets the new requirements.


## 18 December 2026 — My Aquarium optional setup and journal implementation

Implemented in GitHub source:
- Replaced the earlier 20-tank-limited workspace with a tank list that has no application-imposed tank-count cap. Browser storage capacity remains a practical limit.
- Tank creation requires only a tank name. Water type, dimensions, usable volume, water parameters, equipment, plants, inhabitants and other details may be left blank and added later.
- Added optional fields for freshwater/marine/brackish type; length, width and height; manually entered usable volume; temperature; pH; GH; KH/alkalinity; TDS/conductivity; salinity; ammonia; nitrite; nitrate; substrate/hardscape; lighting; filtration; heating/cooling; aeration/flow; CO2 and setup date.
- Gross volume is calculated only when all three dimensions are present and remains separate from the manually entered usable volume.
- Added beginner explanations for the technical fields: meaning, why they matter and how to measure/find them, with expandable advanced context. Added practical beginner guidance for inhabitants, plants, equipment, extra tests, treatments and maintenance.
- Added a per-tank personal journal with categories for water tests, treatments/additives, feeding, livestock/behaviour, plants, equipment, maintenance/water changes, health/incidents, cycling and general notes. Entries receive timestamps and can be edited or deleted without completing setup fields.
- Reused the existing browser-local storage key so prior local tank records remain readable; tank state is also passed back to the existing My Tank tools.

Limitations and verification still required:
- GitHub Actions type-check/build and Pages deployment must pass for the latest commit before the live preview is considered updated.
- No manual browser or Redmi device acceptance testing has been performed yet.
- No network-traffic inspection has been completed. The new My Aquarium component uses browser localStorage and contains no network/analytics/AI submission code, but strict no-transmission privacy must still be verified across the whole app and deployed runtime.
- Browser localStorage is not encrypted or a backup. Browser data clearing, app/browser removal or device loss may permanently erase records.
- No local photo attachment, user-controlled export/import, or backup workflow has been implemented.
- Water test and treatment text areas remain flexible notes; a fully structured timestamped test/treatment history is future work.
- Do not mark the My Aquarium acceptance tests complete until runtime, mobile, persistence and network privacy checks have been executed and evidence retained.


## 18 December 2026 — Tank contents management and relocation handoff

- Added structured plant entries per tank (common name, quantity and optional notes), with individual removal confirmation. Existing free-text aquascape notes are retained.
- Confirmed inhabitants are stored per tank and can be individually removed with confirmation. Whole-tank deletion remains available with confirmation and removes that tank's saved records and journal.
- Added a My Aquarium action to open Compatibility Checker with the selected tank identified as the source tank for a possible emergency relocation (for example, a leaking or broken aquarium).
- Compatibility Checker now lets the user select a destination tank and displays the source inhabitants to relocate alongside the destination's existing inhabitants, plants and recorded water/tank context.
- Important limitation: this is a data handoff and comparison-preparation UI only. The evidence-backed compatibility engine is still not implemented, so the preview cannot yet reliably tell the user which organisms will fit or explain a species-specific incompatibility. Do not present this handoff as a safety verdict.
- Tank-specific compatibility must ultimately explain the reason for each result, including species evidence, tank footprint/volume, water type and chemistry, group needs, adult size, predation, aggression, plant suitability and uncertainty. Emergency transfer mode must prioritise animal welfare and distinguish temporary holding from permanent stocking.
- Build, device interaction and all compatibility acceptance tests remain pending until verified.

## 18 December 2026 — Catalogue navigation correction: catfish subcategories

- Replaced the single mixed freshwater Catfish destination with separate directory pages for Corydoras and cory catfish, Plecos, Whiptails, Synodontis, Raphael/talking catfish, Banjo catfish, Glass catfish, upside-down catfish and other catfish.
- Reclassified existing Corydoras, pleco and Raphael research records into their corresponding subcategory pages. The bronze cory preview is now under Corydoras and cory catfish.
- Added a first whiptail research-candidate roster covering Rineloricaria, the L010A trade form, Farlowella, Sturisoma, Pseudohemiodon and Lamontichthys. These entries are explicitly research candidates, not verified profiles or stocking advice. Trade identities and taxonomy remain to be checked individually.
- Navigation requirement: every catalogue domain (fish, plants, snails, shrimp/crustaceans, food, water-care products, fish medicines, plant treatments and other products) must use category → subcategory → item pages with direct category search and no single mixed catch-all list. Do not treat an empty tab or placeholder as a completed catalogue.
- This is a first structural correction, not proof that every catalogue item has already been researched or populated. Continue filling and validating each subcategory without inventing species or product identities.

## 18 December 2026 — Catfish directory taxonomy refinement

- Renamed the cory directory to **Corydoras & Aspidoras**. “Cory catfish” is a common-name label generally used for Corydoras-type fish, not a separate taxonomic genus/category. Aspidoras is a distinct genus but is placed in the same Corydoradinae grouping; keep them together in one user-facing directory while preserving correct scientific names.
- Updated the catfish directory to use meaningful groups: Corydoras & Aspidoras; Plecos & suckermouth catfish; Whiptails & twig catfish; Synodontis & upside-down catfish; Raphael & talking catfish; Banjo catfish; Glass catfish; Bumblebee catfish; Hoplo & other armoured catfish; Bagrid & Mystus catfish; African air-breathing catfish; Shovelnose & large river catfish; and Other freshwater catfish.
- Reclassified the existing candidate records into the renamed Corydoras/Aspidoras, pleco, whiptail and Raphael groups. The species-page heading now follows the selected nested group.
- Used the Guppies.za.net Catfish & plecos directory as an inventory/discovery reference, not as a taxonomic authority or blanket recommendation. Its 187-entry directory includes very different sizes, families and specialist species; every entry still needs identity, water-type, adult-size, husbandry and South African suitability review before publication.
- The category tree is a navigation aid, not a substitute for canonical taxonomy. Retain genus/family/scientific name on every record and allow one canonical species to be discoverable by relevant aliases without duplicate records.
- Remaining: systematically inventory and classify all catfish from the source and other sources; do not imply that the current research-candidate list is complete.

## 18 December 2026 — Chemistry directory and catfish register continuation

- Added a hierarchical Chemistry directory taxonomy: Water Parameters and Testing; Water Preparation and Treatment; Fish Health Treatments; Plant Nutrition and Treatments; Shrimp, Snail and Invertebrate Safety.
- Water Preparation and Treatment now separates true water conditioners from bacteria starters, remineralisers, pH/KH buffers, marine/brackish salt mixes and clarifiers.
- Added a browsable Chemistry UI with category → subcategory → focused detail navigation and subcategory search. The Water Conditioners page distinguishes chlorine removal, chloramine treatment, combined products, specific metal-treatment claims, protective additives and multi-purpose conditioners.
- Added API Stress Coat and Tetra AquaSafe as existing conditioner examples. Added Aqua Chlor to the affordable-product research queue at the user's suggestion, but did not assign ingredients, dosage or chloramine claims because the exact manufacturer/formulation/label has not yet been confirmed.
- The older treatment finder/tabs remain in the page and still need consolidation into the new directory so users do not encounter duplicate navigation. Individual detail pages and a central canonical product library are not complete.
- Added research/catalogue/fish/catfish-master-register.md with all 13 catfish directory groups, current app-connected candidate counts, research sequence and profile evidence requirements.
- Catfish navigation retains Corydoras & Aspidoras as one user-facing directory and keeps Whiptails & twig catfish separate from Plecos. The 19 connected research candidates currently span four catfish groups; the other groups intentionally show research-queue states rather than invented species.
- Reconciled the Bronze cory preview record to the Corydoras & Aspidoras directory group.
- Chemistry and Catfish source changes are committed. Build, deployment, mobile visual QA, accessibility and full content review remain unverified until their checks pass.

## 18 December 2026 — Daro Aqua Chlor product evidence added

- Added **Daro Aqua Chlor** as a named Chemistry product and included it in the Water Conditioners example cards.
- Cross-checked South African retailer listings: HeldeReef, The Fish Guy, Agrimark, Animal Kingdom and Proplants advertise chlorine/chloramine treatment; The Queen Pet Shop's short listing only explicitly mentions chlorine. This is retailer evidence, not manufacturer confirmation.
- Multiple retailer pages list 3 drops per 4 litres; product record labels this as retailer-listed guidance and instructs users to follow the exact bottle label.
- HeldeReef explicitly cautions that the product may not neutralise ammonia associated with chloramine-treated tap water. The app record preserves this limitation; it does not claim that dechlorination removes ammonia.
- No reliable manufacturer ingredient disclosure was located. Ingredient/active-compound claims remain unverified and must not be inferred from third-party reseller copy.
- Current retailer price examples vary by seller and size; no permanent price or “cheapest” claim is made. Stock and price require live retailer checks.
- Sources recorded in the product record: HeldeReef, The Fish Guy, Agrimark, Animal Kingdom and Proplants. Image rights remain unapproved; no product image has been added.



## 18 December 2026 — Compatibility assessment foundation and AI integration path

- Added a transparent on-device compatibility rules module using connected freshwater fish research-preview records. It compares published temperature, pH and GH ranges, checks selected documented behaviour conflicts, and compares entered tank water type/readings with profile values.
- Added a dedicated assessment panel to the public Compatibility Checker. It reports potential concerns, information needs and unknown organisms; absence of a detected conflict is explicitly not a safety guarantee.
- Added per-inhabitant compatibility actions beside each animal and plant in My Aquarium. Individual checks include the rest of that tank's recorded community; a whole-community check is also supported. Proposed additions and the separate emergency source/destination transfer workflow remain available.
- Added an opt-in AI review adapter and documented request/response contract in `docs/COMPATIBILITY_AI_INTEGRATION.md`. Tank details are sent only after an explicit user action. AI provider credentials must remain server-side and must never be shipped in the public browser bundle.
- **AI is not live yet:** the GitHub Pages preview is static and has no secure backend endpoint. The AI button currently explains this limitation and confirms that no tank data was sent. A secure serverless/backend endpoint and private provider credential must be provisioned before a model can be called.
- Important coverage limitation: only the small connected freshwater fish preview records are checked. Most fish, all marine/brackish organisms, plants, shrimp, snails, corals and other invertebrates still return unknown until their evidence dossiers are connected. The rule set is preliminary and not a stocking approval.
- Build, browser interaction, mobile layout and compatibility accuracy tests must pass before this work can be marked verified. No live AI result is claimed.


## 19 December 2026 — Supabase AI backend provisioned (not yet user-facing)

- Created the separate Supabase project `Aquarium Adventures` in `eu-central-1` (Frankfurt), project ref `xistpaxjseojbbnhxrui`. Supabase reports `ACTIVE_HEALTHY`.
- User reports that the OpenAI API credential was saved in Supabase Edge Function Secrets as `OPENAI_API_KEY`. The credential was not shared again in chat or committed to GitHub.
- Deployed Supabase Edge Function `aa-ai` (version 1) with JWT verification enabled. It defines task routes for AI Search, research assistance, compatibility review, Fault Finding and data-quality review; applies request size/task checks, tank-data consent checks, CORS restrictions and server-side credential access; requests web search and does not store Responses API output.
- **Not connected to the public frontend yet.** Current GitHub Pages app has no sign-in/authentication flow. The endpoint requires an authenticated Supabase user JWT and rejects anonymous/public-key-only requests. Do not bypass this protection or expose an unrestricted paid AI endpoint.
- **Not yet verified end-to-end:** secret availability, OpenAI model/tool compatibility, API quota, citation extraction, endpoint response, rate limiting and task-specific acceptance tests. AI remains unavailable in the public app until authentication and abuse controls are designed and tested.
- My Aquarium privacy requirement remains strict: tank information must only be sent after explicit per-action consent. No cloud tank storage or automatic background transmission is authorised.
- No AI findings may automatically publish or overwrite catalogue/profile data. Research results remain proposed, sourced candidates pending human review.


## 19 December 2026 — Supabase authentication and AI search UI foundation

- Added the Supabase JavaScript client using the project's public publishable key. The OpenAI API key remains exclusively server-side in Supabase Secrets.
- Added a persistent browser authentication context with Google OAuth and passwordless email sign-in link actions, plus sign-out and a mobile-friendly sign-in panel. Public catalogue browsing is not gated by account sign-in.
- Added an authenticated AI Search request from the AI Search page to the existing `aa-ai` Edge Function. Results display the returned answer and source links and are labelled as AI-assisted research requiring verification.
- The AI Search request uses the signed-in Supabase session; the Edge Function continues to require a verified authenticated JWT.
- **Configuration still required:** add `https://spanseg-gif.github.io/AA/` as the Supabase Auth Site URL / allowed redirect URL. Google OAuth is not active until a Google Cloud OAuth web client ID and secret are configured in Supabase Auth > Providers > Google. Email-link delivery may require custom SMTP for reliable public use.
- **Not yet verified:** GitHub Actions build, live Google OAuth, email delivery, session callback, and an authenticated end-to-end OpenAI AI Search request. Do not describe AI search as production-ready until those checks pass.
- **Remaining AI integration scope:** directory synonym/scientific-name resolution in category lists; research candidate generation and controlled review workflow; AI compatibility review and per-action My Aquarium consent; Fault Finding diagnostics; image discovery with licence/source checks; rate limiting and usage controls. Images must not be copied into the catalogue unless reuse rights are established.


## 19 December 2026 — Canonical catalogue read model

- Added `src/data/aquarium-catalog.ts` as the canonical application catalogue entry point and unified read model for organism profiles, research candidates, food product references, chemistry product references, food guides, treatment guides and chemistry topics.
- The registry deduplicates organism records by stable catalogue ID, preserves the distinction between research previews and unverified research candidates, exposes category/subcategory placement, and provides shared lookup/filter helpers. Unknown water-type suitability is left unassigned rather than inferred.
- Updated the main app to import catalogue-backed content through the canonical catalogue module. Food product references are grouped under their food subcategory instead of one undifferentiated list.
- Removed public shop/retailer links and retailer referral cards from the Food section. Product names and packaging images are educational references only; image reuse rights still require review.
- Changed My Aquarium inhabitant and proposed-addition selection to choose from recognised catalogue records rather than arbitrary typed names. The compatibility comparison fields now use catalogue options. Research candidates remain visibly marked as unverified and must not support a positive safety verdict.
- **Migration limitation:** existing source data modules remain as controlled seed inputs to the canonical read model. They are not separate public UI entry points. Plant species records are not yet populated in the current source set, and some catalogue records still need explicit water-type/subcategory mapping and evidence review. This is not a claim that the entire aquarium species catalogue is complete.
- **Validation:** GitHub Actions type-check/build was triggered. One earlier run failed because the new central module had not yet re-exported the `WaterType` type and because the initial catalogue selector edit had not landed in the component at that point. These were corrected in subsequent commits; confirm the latest build run before calling this change complete.


### Canonical catalogue follow-through

- `AQUARIUM_CATALOG` is now the canonical normalized read model. Public read collections (species previews, research candidates, food/chemistry product references, food/treatment guides, feeding guilds, chemistry topics and educational sources) are derived from that registry rather than imported directly from their legacy seed modules.
- Every normalized record carries a domain, stable ID, category ID, leaf subcategory ID, optional parent-subcategory path, common display name, aliases, evidence/source metadata, and an explicit review status. Organism records retain unknown water-type suitability as unknown rather than inheriting a freshwater assumption from their category grouping.
- The app's main UI and compatibility domain now import catalogue-backed data through the canonical module. Compatibility subjects carry catalogue IDs; the local evidence checker resolves only species-profile records. Research candidates remain selectable for identification but resolve as unknown for compatibility until they have a completed profile.
- Food product references now render under the selected food type; chemistry product references are retrieved by chemistry subcategory, including the treatment examples. Product cards are non-clickable educational references and no longer direct visitors to retailer pages.
- Parent-subcategory lookups are supported by the catalogue query helper, so both parent groups and their leaf subcategories can retrieve the appropriate records.
- **Verified:** GitHub Actions build/type-check passed for commit `9c18b1dc21b7464163ec52f6f3b51ff91b1bfa26`. A subsequent parent-subcategory lookup helper change was pushed after that successful build and has its own build run pending.
- **Still incomplete:** plant species records are not yet populated; some fish/invertebrate records still need evidence-backed water-type and subcategory review; image coverage and licensing checks remain separate work. The canonical catalogue is currently a TypeScript read model in the GitHub app, not yet a Supabase database table. Legacy data modules remain seed inputs and should only be retired after a reviewed migration.


### Final validation — 19 December 2026

- Removed retailer, dealer-locator and product-purchase links from both Food and Chemistry brand/product presentation. Product examples remain non-clickable educational references; research-source and image-credit links remain where they are not shop destinations.
- Added an explicit My Aquarium note that plant names are currently personal tank records only because the plant species catalogue is not yet populated; they remain unresolved in compatibility.
- Renamed catalogue counts so research-preview records are not counted as completed profiles. The current catalogue reports preview and candidate counts separately, with completed profiles at zero.
- **Verified:** GitHub Actions type-check/build passed for commit `39ce66671a810972f56db4b90895ef2d22c48007`. The GitHub Pages deployment for that commit was still running when this note was written.


### Freshwater plant catalogue — Batch 1 (19 December 2026)

- Added 20 distinct freshwater plant research-preview records in `src/data/plant-catalogue.ts`, covering rhizome, rosette, stem, floating, moss, carpeting, bulb/tuber and other plant forms.
- Integrated the batch into `AQUARIUM_CATALOG` in `src/data/aquarium-catalog.ts`; the canonical module also exports `PLANT_PREVIEW_RECORDS` derived from the canonical registry. The navigation taxonomy already contains the corresponding freshwater plant subcategories.
- Added plant preview and completed-plant-profile counts separately. These 20 entries are research previews; completed plant profiles remain zero.
- Added a persistent batch-by-batch population register at `docs/CATALOGUE_POPULATION_REGISTER.md`.
- Each plant record carries common/scientific names, aliases, category placement, a care-summary structure, evidence URL/label, evidence level, and explicit image-rights and South African regulatory-review status.
- Crinum calamistratum is cross-tagged for freshwater and low-salinity brackish suitability based on the cited plant profile; this must not be interpreted as suitability for all brackish salinities.
- **Not yet complete:** My Aquarium's plant editor remains free text; plant selector/ID integration and plant compatibility evidence are not yet implemented. Images are not displayed because image rights have not been cleared. South African import/trade/possession/release checks remain pending per taxon. These records must not be treated as finished care profiles or legal clearance.
- **Validation:** 20 plant IDs were counted and are unique within the batch; no duplicate IDs were found against the fish, research-candidate and product seed files checked. The plant-only commit's build/type-check passed. A build including the canonical integration and latest follow-up edits must be confirmed before release.


### Freshwater plant catalogue — Batch 2 (19 December 2026)

- Added 20 additional freshwater aquatic and wetland-edge plant research previews in `src/data/plant-catalogue.ts`.
- Connected Batch 2 to the canonical `AQUARIUM_CATALOG` by combining Batch 1 and Batch 2 in the shared plant-record mapping. `PLANT_PREVIEW_RECORDS` continues to derive from the canonical catalogue.
- Verified 20 Batch 2 IDs are unique and have no overlap with Batch 1 IDs. Each record includes a common name, scientific name, aliases, subcategory, care-summary fields, water type, evidence URL and evidence level, image-rights status, South African legal-review status and batch number.
- Batch 2 broadens stem plants, rosette forms, bulbs/tubers, carpeting plants, floating/rooted ferns and emergent/marginal wetland plants. `Hygrophila auriculata` is explicitly described as emergent/marginal based on SANBI habitat information, not as a fully submerged aquarium plant.
- **Regulatory caution:** `Limnophila sessiliflora` is held for high-priority South African legal review because historical South African regulatory/research sources identify it as prohibited or high risk. It must not be presented as available for import, possession, propagation, trade or release until the current consolidated legal status is verified.
- **Batch 1 correction:** `Helanthium tenellum` is now flagged for high-priority legal/taxonomic review because the 2020 DFFE invasive-species list names `Echinodorus tenellus` as Category 1b. Confirm whether the names are treated as synonyms for the legal listing before any public availability or care guidance.
- **Other identity caution:** `Sagittaria subulata` must be distinguished carefully from `Sagittaria platyphylla`, which is listed as invasive in South Africa.
- **Not yet complete:** These entries are research previews, not completed care profiles. No images have been cleared. South African legal status still needs record-by-record verification. My Aquarium plant ID selection and plant/animal compatibility integration remain outstanding.
- **Validation:** 20 Batch 2 records were counted; all IDs are unique within the batch and none duplicate Batch 1 IDs. Canonical catalogue imports and maps both batches. Build/type-check for the latest commit must be confirmed before release.


- **Build correction:** The first Batch 2 integration build found that the regulatory-review field had been typed as one fixed literal, which rejected the per-species legal-review notes. The field type has been widened to `string`; a fresh build against the corrected main-branch state is still required before release.


### Freshwater plant population — Batches 3–7 (19 December 2026)

- Added five separate batch arrays of 20 research-preview records each: Batch 3 South African aquatic/wetland-edge taxa; Batch 4 mosses, liverworts, epiphytes and compact plants; Batch 5 foreground/carpet/rosette taxa; Batch 6 floating and submerged plants; Batch 7 pond/submerged and biosecurity-sensitive taxa.
- The seven batch arrays (Batches 1–7) are now imported and combined in `src/data/aquarium-catalog.ts`. The canonical plant read collection continues to be derived from `AQUARIUM_CATALOG`.
- The five new batches are provisional research records, not complete care profiles. Some sources are taxonomy or habitat references rather than aquarium husbandry references; their cultivation fields must be checked before being treated as reliable care advice.
- Batch 3 includes several South African wetland plants that are emergent, marginal or floating-leaved; the app must not describe all of them as permanently submerged aquarium plants.
- Batch 4 distinguishes true mosses from liverworts and fern gametophyte forms; trade identity of some Bucephalandra and Anubias taxa requires verification.
- Batch 6 and Batch 7 include several biosecurity-sensitive taxa. High-priority legal holds are recorded in the catalogue for identification/risk education only, not availability recommendations. Current consolidated NEMBA status must be verified before any public cultivation, import, possession or trade guidance.
- No images have been cleared. No completed plant profiles are claimed. Plant selector integration in My Aquarium and species-specific plant/animal compatibility remain outstanding.
- A validation pass is still required for batch counts, duplicate IDs, canonical mapping, TypeScript build and the current South African legal list before release.


- **Canonical legal-review separation:** plant records flagged with a high-priority regulatory/biosecurity concern are assigned `legal-review` status and exposed separately as `PLANT_LEGAL_REVIEW_RECORDS`. They are excluded from the ordinary `PLANT_PREVIEW_RECORDS` collection. This is a data-layer separation; verify all public plant UI and search paths use the filtered collection before enabling plant browsing.
- **Plant inventory validation:** seven batches, 20 records each (140 total), 140 unique IDs and no cross-batch duplicate IDs. These are research inventory records, not 140 completed care profiles.


- **Validation run:** GitHub Actions `Build and type-check` completed successfully for commit `a2d0e8350c7f083707a91220eb18743c350030a1`, which contains the seven-batch canonical integration and legal-review filtering. The paired GitHub Pages preview workflow was cancelled before its build/deploy steps, so a fresh preview deployment is **not confirmed**. Later commits only updated the population/implementation documentation; no new successful deployment is claimed.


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


- Canonical plant catalogue integration extended to batches 8–12. A total of 240 plant research previews are inventoried; completed care profiles remain 0. Fresh build and deployment validation are required for the new code commit.


- **Batch 8–12 type-check correction (2026-12-19):** the first build exposed a narrow batch-number union in the `makePlant` factory. Both the record type and factory parameter now include batches 1–12. A fresh build after this correction is still required; do not treat the earlier failed run as a successful validation.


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

- Canonical catalogue now imports batches 1–17. A fresh build and preview/deployment validation are required for these additions.

## 19 December 2026 — Plant batches 13–17 build correction

- The first GitHub Actions build for the batch 13–17 catalogue integration failed TypeScript validation because the `PlantCatalogueRecord.subcategory` union did not include the additional batch labels.
- Expanded the type union to include all five subcategory labels used by batches 13–17: Sword and rosette plants, Aquatic grasses and quillworts, Additional stem plants, Aquatic ferns and fern allies, and Other submerged and marginal plants.
- Correction commits: `2f458a6b4bfa4a170c5fb11eb569d7fd8dcfaa3c` and `737ca01c6f378d3750bfd1ec392e9da3f8c4c315`.
- The previous failed build/deployment are not treated as successful. No subsequent GitHub Actions run was returned for the correction commits at the time of this update; TypeScript/build and deployment validation remain pending.
 
## 19 December 2026 — Plant and snail directory wiring repair
 
- Audited the current React directory and canonical catalogue. Plant records were present in the canonical catalogue, but the public organism directory had no plant rendering branch; the fallback always displayed an empty research-queue message.
- Added the missing plant directory rendering branch, dynamic plant subcategory discovery, plant research-preview cards and count-only notices for records withheld under legal/biosecurity review.
- Added the five populated plant subcategory labels introduced in batches 13–17 to freshwater taxonomy.
- Updated My Aquarium's Plants & aquascape editor to select canonical plant research previews, retain canonical IDs and scientific names, exclude legal-review records, and preserve free-text entries for unlisted plants.
- Passed catalogue IDs for selected plants into tank compatibility context where available.
- Snail audit found only two freshwater snail/mollusc research candidates currently linked: Clithon corona and Faunus ater. Other groups are empty because no candidates have yet been added; per-group counts are now shown to make that distinction visible.
- Browser/device testing remains required. A successful TypeScript build alone does not prove that the directory renders correctly at runtime.


## 19 December 2026 — Fish catalogue visibility gate

- The fish research intake in `src/data/catalogue-research.ts` contains candidate records, not completed/published species profiles. The canonical catalogue currently reports `completedProfiles: 0`.
- Updated `src/App.tsx` so all unpublished fish records—including the seven research previews and all research candidates—are hidden from public fish directory listings and My Aquarium's selectable organism list. Other organism categories retain their existing preview visibility rules. The catalogue status type now includes an explicit `published` state; only fish records promoted to that state can appear publicly or be selected for a tank.
- Other organism categories retain their existing preview visibility rules; this change is limited to Fish.
- A fish candidate must be promoted only after the research and publication gates in `docs/RESEARCH_STANDARDS.md` are met. Completed species should be made visible progressively, batch by batch; unresolved entries remain hidden.
- This is a source-code change only. GitHub Actions, deployed preview, browser/device behaviour and end-to-end My Aquarium selection still require verification. Do not claim live deployment until those checks pass.


## 19 December 2026 — GitHub-first and catalogue navigation corrections

- GitHub is the sole active project source for code, research, documentation and release work. Older references to Base44 as the active reference/source are historical notes and do not direct current development.
- Corrected the fish research intake syntax defects discovered by GitHub Actions. The malformed batch boundary and L187 pleco names had prevented TypeScript compilation; follow-up CI must confirm the repair.
- Restored discovery visibility for unverified fish research candidates: they appear in the public catalogue with explicit research-only labels and are not presented as completed profiles or stocking advice. They remain excluded from My Aquarium's selectable organism list until explicitly published.
- Added dynamic subcategory navigation for fish and snail/mollusc catalogue records so research groups not already listed in the static taxonomy can still be browsed. Directory counts and empty states now follow the visible, non-legal-hold records.
- Legal/biosecurity-review records remain excluded from ordinary public discovery. Plants retain their separate legal-review filter and research-preview labels.
- This is a code change, not proof of successful deployment. Build, browser/mobile interaction, all water-type routes, category counts, search, and tank-selection gating must pass before this checkpoint is marked verified.


## 20 December 2026 — GitHub main audit and corrected baseline

- GitHub `main` is the sole active source of truth. Older Base44 wording in historical entries is superseded and must not direct current work.
- Current source inventory: 637 research-candidate records (614 Fish and 23 Snails/molluscs), 340 plant research-preview records across 17 batches, and seven unpublished fish preview records.
- The 637 candidate IDs are unique record IDs, not unique species. They contain 284 distinct scientific-name strings, including repeated names and unresolved genus-level labels. Canonical identity/deduplication remains open.
- 615 candidate records contain references, research notes and reviewed dates; 22 lack those research-trace fields; 12 lack an internal batch number.
- Completed fish profiles: 0. Completed plant profiles: 0. Research candidates and previews are not completed profiles.
- Plant and snail directory wiring changes are committed. The freshwater snail/mollusc directory currently has only two linked candidates; wider mollusc classification and research remain open.
- Build/type-check and GitHub Pages deployment passed for audited head `f2f9e84dac8628640f89f97c1994f25220a7063a`. Browser/device verification remains outstanding.
- Full inventory, count definitions and remaining work: `docs/GITHUB_MAIN_AUDIT_2026-12-20.md`.


## 20 December 2026 — Batch 001 directory status correction

- The Batch 001 research records are displayed in the separate Research Library view.
- Although `src/App.tsx` declares `BATCH_001_FISH_GROUPS` and `BATCH_001_FISH_SECTIONS`, the latter is not consumed by the fish-directory rendering path.
- Therefore Batch 001 fish are not yet connected to the intended Fresh Water → Fish category/subcategory browse flow. DEF-020 remains OPEN; acceptance test CAT-009 currently fails.
- The application build and Pages deployment passed for code commit `a140f70364e986b8658d947f7969a9af5efb975e`; this does not pass CAT-009 or establish mobile/browser behaviour.
- The latest documentation-only commits are still undergoing their own Actions checks. Always verify the exact head commit before claiming the current preview is deployed.


## 20 December 2026 — current source and delivery recheck

- Batch 001 fish directory integration is present in the current `src/App.tsx`: mapped entries are rendered in the Fresh Water fish browse path as expandable preliminary-research cards, searchable by common/scientific name.
- Current `main` head: `998cfbce891dfcc8b4e21985fd06140e952a8e7d`.
- Build/type-check run `50608893074`: success.
- GitHub Pages deployment run `50608892988`: success.
- CAT-009 manual mobile/desktop retest: outstanding; do not call the directory verified yet.
- The current app has sign-in but no verified role-based admin authorization. An in-app project-progress tracker must not be exposed as a public feature or protected merely by checking whether a user is signed in. Admin authorization/server-side enforcement remains outstanding.


## 20 December 2026 — Project Progress page

Added a dedicated **Outstanding Work** navigation entry and Project Progress page to the app preview. It groups open work into app checks, catalogue visibility, research/profile completion, core features, and security/release readiness. It includes status labels, next actions, register links, snapshot date and audited code baseline. Owner explicitly approved current visibility while they are the only intended user. It is currently visible to anyone with the preview URL; no admin authorization is implied. Build/deployment and mobile browser retest are pending.


## 20 December 2026 — Batch 002 information-list transfer

- Added `research/catalogue/master-intake/batch-002-organism-information.md` with 50 numbered source entries (labels 21–70) from the existing Aqua Marindo/QPS intake sequence.
- The dossier retains common/scientific identity, existing identity/conservation/welfare holds, preliminary care/compatibility notes, reproduction notes and linked evidence sources. Unknown or species-unverified values are marked rather than silently invented.
- `src/App.tsx` imports and renders Batch 002 beneath Batch 001 in Research Library; source URLs are retained as visible text in each card.
- This transfer does not mean 50 complete approved care profiles exist. Several parameters, breeding details, taxonomy and South African legal/conservation status still require field-by-field verification.
- Build/deployment for the final source commit and manual mobile/desktop verification remain outstanding until the exact Actions runs succeed and the preview is inspected.


## Batch 002 deployment and source-review update — 20 December 2026

- The Batch 002 dossier contains exactly 50 sequential records (01–50); the source file was checked programmatically after fixing its section separators.
- The Research Library now imports Batch 002 under Batch 001 and renders the retained source URLs as clickable links.
- Direct specialist species pages were opened for 22 entries; source-backed size, temperature, pH, hardness, tank footprint and breeding/compatibility notes were corrected where the page supplied them. Some pages could not be retrieved in this pass; those entries remain explicitly preliminary or held.
- Build/type-check run `50610880175` and Pages deployment run `50610880185` succeeded for commit `93e6837f6040798660885656f1caf8c236d8bffb`.
- Project Progress wording was subsequently updated in commit `24cb6a8dc9fb560778b6eed3426e93d5b70d408a`; verify that exact commit's Actions runs before calling the latest app revision deployed.
- Manual mobile/desktop verification of all 50 records and the remaining species-by-species research are still outstanding. Batch 002 records are not completed/published care profiles.


## 22 December 2026 — Guppy and livebearer catalogue structure

- Added nested Livebearer groups beneath Freshwater Fish: Common Guppy, Fancy Guppy varieties, Endler’s Livebearer, Guppy–Endler hybrids — identity to confirm, Guppy identity — species to confirm, and Other livebearers.
- The curated *Poecilia reticulata* preview record is assigned to Common Guppy. Imported records are classified by scientific name first; verified *P. reticulata* fancy strains with recognised variety terms are grouped under Fancy Guppy varieties; *P. wingei* is separated as Endler’s Livebearer. Uncertain guppy identities and hybrid labels are not silently assigned to either species.
- Fancy guppy characteristics are treated as overlapping descriptors (colour, pattern and tail shape), not automatically as separate species or duplicate profiles.
- Source changes: `src/domain/taxonomy.ts`, `src/data/base44-import.ts`, `src/data/fish-preview.ts`, and `src/App.tsx`.
- Current source implementation: **Implemented not yet verified**. The latest code changes have not yet completed a successful build/deploy or manual mobile/desktop inspection.
- Guppy variety photographs: **Not implemented / image verification outstanding**. Search results include commercial product images and copyrighted article images; none have been added as approved assets without confirmed reuse rights, exact variety identity, photographer credit and licence.
- Latest source commit before this register update: `e387b886fb68204d101a5a77882c357cfb3e42f4`.
- Build/deploy and live preview verification remain outstanding. Do not count the variety gallery as complete until verified photos are linked to the correct variety cards and the live app is inspected.


## 24 December 2026 — overnight verification follow-up

- Current `main` head reviewed before this checkpoint: `ae1728006aa7ee727e31319199d251931817c95f`. Latest deployment workflow run #990 (`51475099727`) completed successfully for that exact commit: build/package, GitHub Pages deployment, and published homepage/bundle/deployed-commit smoke test all passed. Live app: https://spanseg-gif.github.io/AA/.
- Deep catalogue audit run #907 (`51172897623`, commit `05e54b699f994e1839b6c61ae3ce145e990716a2`) failed on a single fish inventory removal: `periophthalmus-barbarus`, fish 735 → 734. Review of the repository's prior species research and the retained Seriously Fish habitat notes confirmed the species is amphibious and requires exposed mudflat/land, burrows and humid air. Its removal is an intentional aquarium-only scope exclusion, not accidental data loss. It was not restored.
- The evidence-backed exclusion was recorded in the verifier at commit `7608250386a1d8b9c6388702bf3142df769d0f71`. Follow-up deep audit #909 (`51188033331`) correctly treated this as an approved scope exclusion, but still failed on category growth comparisons: Shrimp baseline 6/current 7; Snails baseline 27/current 29. The report shows these are count increases, not removals. The current verifier on `main` now checks unapproved ID removals and only fails when a category falls below its minimum expected count; new IDs are reported as additions. However, this updated verifier has not yet completed a new deep audit on current `main`.
- Run #909 report totals: 1,115 organism records; Fish 734; Shrimp 7; Snails/molluscs 29; other invertebrates 5; Plants 340. 40 detailed draft profiles; 0 published detailed profiles. 181 unique image URLs assigned; all 181 HTTP/image checks passed; 934 records without assigned images. Browser traversal visited 17 categories and 328 groups, opened 1,883 representative organism details and observed 145/181 assigned image URLs render; 36 remain unverified for live display. Image coverage: Fish 44/734; Shrimp 0/7; Snails 17/29; other invertebrates 0/5; Plants 120/340.
- The separate current deployment run #990 did not execute the deep catalogue/image audit. Therefore overall verification remains **Implemented not yet verified**; do not mark catalogue/image verification complete.
- Supplied Google share link was inaccessible to the research tool on 24 December 2026. Glass & Gill's Bronze Corydora page was accessible and identifies its product as `Corydoras aeneus`, describing a bronze-green sheen and providing husbandry claims. The accessible Glass & Gill Corydoras guide uses `Osteogaster aenea` for Bronze Cory, so the taxonomy presentation conflicts between the supplier's two pages/legacy naming; no scientific-name migration or profile-field changes were made in this pass. Source URLs retained for follow-up: https://www.glassandgill.co.za/products/bronze-corydora and https://www.glassandgill.co.za/pages/corydoras.
- Existing ChatGPT-generated Library image `Venezuelan Corydoras Colour Comparison.png` was inspected at metadata/description level: it is a two-panel trade-name comparison infographic, not a clean standalone species photograph; its description explicitly warns that trade labels do not confirm species identity. Reuse rights/asset suitability for the app are not established. No generated image was added. Canva-generated images remain excluded.
- The next full deep audit could not be dispatched with the available GitHub connector actions in this run (read and rerun-failed-job actions are available, but workflow dispatch is not). No speculative source edits or baseline reset were made. Empty/no-information fields were not bulk-filled without per-record source verification.
- Remaining work: dispatch the deep catalogue audit against the latest `main`; resolve the 36 rendered-image gaps; fill missing species fields only with credible record-specific sources; establish Bronze Cory taxonomy and exact image rights before changing or adding assets. Exact checkpoint documentation commit is recorded in the commit history after this entry.

## 26 December 2026 — Corydoradinae care-display consistency repair

- **Canonical source:** GitHub `spanseg-gif/AA`, branch `main`.
- **Current commit:** `d6ccc79418c86f97d6f107cb7a6b19d7a3fe66fd` — separated Corydoras footprint, setup, water parameters and temperature in the catalogue detail renderer; explicit unknowns remain unknown; repeated parameter ranges are removed from supporting research-note display.
- **Bronze Cory:** removed repeated temperature/pH/hardness values from the summary strip; kept the care values in the detailed care section; removed the same recommendation ranges from the beginner note and duplicate care wording from supporting research notes. FishBase environmental records remain distinguished from aquarium-care recommendations.
- **Other fish previews:** care values no longer repeat in the compact summary strip; the detailed care section is the location for the water guidance.
- **Verification:** GitHub Actions run [51908003153](https://github.com/spanseg-gif/AA/actions/runs/51908003153) completed successfully for commit `d6ccc79418c86f97d6f107cb7a6b19d7a3fe66fd`: migration safeguards, TypeScript/Vite build, GitHub Pages deployment and automated live-site/bundle/deployed-commit verification all passed.
- **Scope note:** this is a presentation/consistency repair. Species-specific numeric care ranges were preserved, not independently re-researched or harmonised into identical values. The renderer separates existing combined research strings into labelled fields and shows missing values as unverified.
- **Remaining verification:** manually inspect representative Corydoras profiles on mobile and desktop, including Bronze, Sterbai, Pygmy, Adolfo's, CW010, CW023 and entries with unknown footprint/hardness. Automated deployment verification does not replace visual UI inspection.
- **Status:** Implemented and automated deployment verified; manual visual review pending.

## 26 December 2026 — Pleco care-field consistency repair

- **Scope:** the four pleco records with detailed care profiles in `src/data/catalogue-profiles.ts`: Leopard frog pleco (L134, *Peckoltia compta*), Flash pleco (L204, *Panaqolus albivermis*), Adonis pleco (*Acanthicus adonis*) and Temminck's bristlenose (*Ancistrus temminckii*).
- **Changes:** split existing combined aquarium-care text into the matching footprint, temperature, water-parameter, substrate and filtration fields. The app's shared catalogue care renderer displays these as separate labelled rows.
- **Unknowns preserved:** no species-specific hardness was invented for L204; pH and a dependable footprint remain unestablished for *A. temminckii*; no ordinary home-aquarium minimum or water/temperature range was invented for Adonis pleco. FishBase values for *A. temminckii* remain explicitly labelled as environmental references, not confirmed aquarium targets.
- **Conflicting evidence preserved:** Adonis pleco size/footprint reports remain explicitly unresolved and are not presented as a normal private-aquarium recommendation.
- **No scope expansion:** other pleco L-number entries without detailed species profiles remain research candidates. No generic genus-level care ranges were copied into them.
- **Source change:** `src/data/catalogue-profiles.ts`.
- **Verification status:** source updated; GitHub Actions build/deploy for the corrected commit is pending. Do not mark deployed until the workflow and live commit check pass. Manual mobile/desktop review remains outstanding.

## 26 December 2026 — Whole Plecos & suckermouth catfish group consistency pass

- **Scope checked:** all 549 source records assigned to `Plecos & suckermouth catfish` in `src/data/catalogue-research.ts` (includes Pleco and bristlenose records, L-number/LDA entries and other suckermouth catfish grouped in this directory).
- **App-wide group renderer:** selected entries now use the same separate care rows for aquarium footprint, water parameters, temperature, substrate/layout, and filtration/flow. Species-specific values are drawn from an existing detailed profile first, then from explicit supporting research notes where present. A reported note value is labelled as reported research and is not silently promoted to a verified care recommendation.
- **No invented values:** fields without species-specific evidence remain “Not yet verified”. FishBase environmental records are excluded from automatically populated aquarium-care fields; explicit profile text that labels such values as environmental references remains clearly labelled.
- **Duplicate display handling:** research notes already represented in the structured temperature, water, footprint, setup or flow rows are removed from the visible supporting-notes list for this group, avoiding a second presentation of the same fact.
- **Data integrity:** no taxonomy, L/LDA identity, aliases, images, or existing numeric care values were bulk-overwritten. The existing four detailed Pleco profiles remain the only records with complete detailed profile structures; the other records still require species-by-species research before their unknown fields can be filled.
- **Source change:** `src/App.tsx` (renderer only; catalogue source records unchanged).
- **Verification:** source scope confirmed at 549 records; app renderer contains the Pleco-group branch, note de-duplication and FishBase environmental exclusion. GitHub Actions build/deploy for commit `1574138dd2261eafd78d21970e833a6edfaf2b69` is pending.
- **Status:** Implemented in source; automated build/deploy and visual inspection pending.


## 26 December 2026 — Fish profile wording and community-suitability cleanup

- **Bronze Cory (*Osteogaster aenea*):** replaced the research-process sentence in the short description with a concise beginner-friendly description; temperament is displayed as its own fish fact; identification now describes the bronze/olive body, metallic sheen and mouth barbels in plain language.
- **Community suitability:** the Bronze Cory group requirement (at least six of the same confirmed type) is presented under Community suitability, not as a separate social-needs fact. Across the fish-preview renderer, social behaviour is moved into that section and is suppressed when the community-suitability reason already mentions a group/shoal/school/pair/harem/solitary arrangement.
- **Repeated research text:** removed repeated source attribution from Bronze Cory's individual aquarium-care values; the source list remains in one supporting-sources location. Shortened its evidence note so it no longer repeats the accepted-name/synonym explanation or duplicates the care guidance. The FishBase environmental-observation distinction remains.
- **Other fish previews:** the shared display change applies to all 7 records in `src/data/fish-preview.ts`: temperament is shown in the compact facts and social requirements are grouped with community suitability. Existing species-specific values and unknowns are preserved. This does not mean all 734 fish catalogue records have been individually researched or had their prose manually rewritten; this pass covers the seven detailed fish-preview profiles plus the shared display rule.
- **Source commits:** `da33c2b685da095b98e2468b28627a765b14b67f` (Bronze Cory content); `7f87cb2dabc7d6fe356d8a59bacf630c109f6e99` (fish display grouping); `c4cea49d722c9f10ebae8cf3c31aec9347544962` (short description refinement).
- **Verification:** source updates committed to `main`. Automated build, GitHub Pages deployment, live commit verification and visual mobile/desktop review are pending. Do not mark deployed until those checks pass.
- **Status:** Implemented in source; automated verification pending.


## 26 December 2026 — Mandatory fish research standard expanded
- [x] Defined the new four-part fish dossier standard: Tank Fit & Environment; Social & Behaviour Profile; Care, Diet & Health; Breeding & Fry Rearing.
- [x] Extended the shared fish-profile requirements display so every fish catalogue record presents the full checklist, using existing profile fields where available and explicit “Not yet verified” placeholders where evidence is absent.
- [x] Preserved the existing Corydoras/Aspidoras and Pleco-specific extraction handling.
- [ ] This is a schema/display and research-standard change, not proof that all 626 fish have species-specific evidence populated.
- [ ] Build, GitHub Actions deployment, live page and rendered fish profiles must be verified before marking the update deployed.

## 26 December 2026 — Exact user fish checklist applied to catalogue display
- [x] Replaced the assistant-expanded/reworded field list with the user's exact four headings and every individual bullet prompt in the fish profile requirements display.
- [x] Applied the checklist display to every fish record handled by the shared canonical catalogue profile renderer, not just selected fish groups.
- [x] Checklist prompts are shown as research requirements, not passed off as researched species-specific answers; existing profile evidence remains displayed where present and missing data stays visibly unverified.
- [ ] This display change does not mean every fish has completed species-specific research. Research population and verification remain outstanding per record.
- [ ] Build, deployment, live URL and rendered profiles still require verification.


## 27 December 2026 — Beginner water-type distinctions and brackish setup

- **Implemented in source:** My Aquarium → Beginner Tank now explains the differences between freshwater, brackish and marine environments.
- **Implemented in source:** Added a species-led brackish setup guide covering target salinity research, suitable equipment, marine/reef salt mix, separate water mixing, salinity measurement, fishless cycling, evaporation top-ups, matched water changes, gradual acclimation and tankmate/plant suitability.
- **Local South African source review:** Wazeer's brackish category lists Arrowhead Puffer and Dwarf Pea Puffer but explicitly identifies both as 100% freshwater. The guide now warns users not to treat a retailer category as proof of water requirements.
- **Evidence quality:** Tropical Aquariums SA's forum article is dated 2010 and is linked as historical community guidance, not treated as the final authority for current species targets. OATA's current care sheet and Aquarium Co-Op's setup article inform the species-specific and practical setup points.
- **Sources:** Wazeer's Aquariums (https://www.wazeersaquariums.co.za/tropical/brackish-water-fish); Tropical Aquariums SA (https://www.tropicalaquarium.co.za/threads/brackish-water-an-introduction-and-guide.5546/); Aquarium Co-Op (https://www.aquariumcoop.com/blogs/aquarium/brackish-aquarium); OATA (https://ornamentalfish.org/what-we-do/advice-information/care-sheets/brackish-fish/how-to-look-after-monos-scats-archerfish/).
- **Verification status:** Source changes and regression coverage are committed; deployment, live rendering and mobile/desktop visual checks remain pending until the latest GitHub Actions workflow passes.


## 27 December 2026 — Brackish / estuarine fish batch 16

- **Implemented in GitHub source:** Ten new canonical fish records and ten research-incomplete profiles were added for African scat, Duncker's river garfish, Zebra blenny, Javanese ricefish, Gulf killifish, Feathered river garfish, Jarbua terapon, New Guinea tiger perch, Paradise threadfin and Indian ricefish.
- **Classification safeguard:** Species naturally occurring across freshwater, brackish and/or marine environments retain those evidenced assignments. Freshwater-only species that merely tolerate salt are not moved into Brackish Water.
- **Feeding fields:** All ten drafts include the ten distinct feeding sections. Unsupported fry schedules, exact rations and other gaps remain unverified.
- **Inventory:** 762 unique canonical fish listings; 702 freshwater-assigned, 26 brackish-assigned, 12 marine-assigned and 54 water-type-pending. Water-type assignments overlap.
- **Status:** Completed & verified. Workflow [#52156696934](https://github.com/spanseg-gif/AA/actions/runs/52156696934) passed build, regression tests, type-check, Pages publication, live bundle/inventory/deployed-commit checks and Chromium. Deployed application commit: `bfe6c3c7105a9c2b66ae219fb17b9adcf152849b`.
## 27 December 2026 — Livebearer water-type audit

- **Guppy** (*Poecilia reticulata*) is already registered as **Freshwater only** (`poecilia-reticulata`). No Brackish assignment was found in the canonical fish clearance register.
- **Common molly** (*Poecilia sphenops*) is already registered as **Freshwater only** (`poecilia-sphenops`). No Brackish assignment was found in the canonical fish clearance register. “Molly” remains a broader trade label; do not apply this species identity to every molly sold in trade.
- **Endler’s livebearer** (*Poecilia wingei*) has a dedicated Freshwater → Fish → Livebearers → Endler’s Livebearer navigation group and is distinguished from guppies and hybrids in the UI, but it is **not currently present as a canonical row** in the 762-entry fish clearance register. Do not mistake an empty navigation group for a published species listing. Add it only as a separate canonical record after the species-specific profile and required ten feeding fields are completed and its identity/references are checked.
- **Classification rule:** classify by normal/natural habitat and documented ecology/life stage, not merely captive salt tolerance. Brackish tolerance may be explained in the profile; it does not by itself justify a Brackish catalogue assignment. Do not alter genuinely estuarine/euryhaline species without species-specific evidence.
- **Inventory effect:** no fish rows or water-type assignments changed in this audit; the canonical register remains 762 unique fish IDs. No application deployment was required for this documentation-only checkpoint.
- **Status:** Guppy and common molly classification — **Completed & verified in source**. Endler canonical listing — **Not implemented** (held for a complete, evidence-backed profile).


## 27 December 2026 — Endler Guppy public naming

- **User-approved public name:** Endler Guppy.
- **Navigation label updated in source:** Fresh Water → Fish → Livebearers → Endler Guppy. The species remains freshwater; tolerance of brackish water alone does not change its water-type classification.
- **Identity distinction:** retain *Poecilia wingei* as the scientific identity inside the profile; keep verified Endler Guppies distinct from Common Guppies, Guppy–Endler hybrids and unverified trade-labelled fish.
- **Scope:** public navigation label and livebearer directory explanation only. No new canonical fish row or profile was created, no inventory count changed, and no unsupported trade fish was classified as pure *P. wingei*.
- **Status:** Navigation source updated; build, deployment and live UI verification pending.


## 27 December 2026 — Brackish fish profile research batch 02

- Enriched ten existing canonical fish listings without adding catalogue rows or changing the fish inventory count: Green chromide, Orange chromide, Bumblebee goby, Knight goby, Violet goby (dragon goby), Empire gudgeon, African moony, Spotted scat, Figure-eight puffer and Green spotted puffer.
- Added a separate research module `src/data/brackish-fish-research-batch-02.ts` and connected it to `src/data/fish-research-profiles.ts`. All ten entries use the existing profile type and the shared research checklist.
- Each profile now has evidence-backed identification, adult-size/footprint notes, habitat and water context, aquarium setup, behaviour, diet, breeding, community assessment, South African legal-status hold, unresolved items and a bottom References list.
- Added ten distinct Feeding fields to each profile. Where species-specific frequency data are unavailable, the profile explicitly labels daily feeding as a practical starting point, not a species-specific research result.
- Preserved natural ecology and life-stage distinctions: chromides are euryhaline; Knight goby is more commonly freshwater despite estuarine occurrence; Empire gudgeon juveniles use estuaries; African moony and Spotted scat require adult marine planning; Figure-eight puffer sources conflict on brackish classification and no mandatory 1.005 SG target is asserted.
- No catalogue rows, aliases, water-type assignments or image allocations were changed. All ten profiles remain research-incomplete; South African legal checks, captive lifespan/health and several breeding/fry details remain unresolved.
- Source commit for profile integration: `b40c7f2407a8589c47f6ccb5a8c5a0fe3d429ff6`. Follow-up research-queue update: `e491b7ab81c1d3a7da9e130f4f669ff1d8f69a4d`.
- **Status:** Implemented not yet verified. GitHub Actions workflow #1615 was pending at the time of this checkpoint; the follow-up commit triggers a further deployment workflow. Do not mark batch 02 complete until the latest workflow passes build, regression/catalogue tests, Pages publication, live bundle/inventory/deployed-commit checks and Chromium.

- **Water-type refinement:** Bumblebee goby is now Freshwater + Brackish; Violet goby is Freshwater + Brackish + Marine based on documented natural occurrence. This changes no canonical row count: 762 unique fish listings remain, with 704 freshwater-assigned, 26 brackish-assigned, 12 marine-assigned and 54 water-type-pending. The regression test expectation was updated accordingly.


## Brackish Batch 05 — 27 December 2026

- [x] Added three unique canonical fish listings: Banded Banjo Catfish, Neon Blue-eye and Inconspicuous Blue-eye.
- [x] Connected all three research-incomplete profiles and their ten Feeding fields; source references remain at the bottom of each profile.
- [x] Applied natural habitat cross-listing: Banded Banjo Catfish (Freshwater + Brackish); both blue-eyes (Freshwater + Brackish + Marine).
- [x] Inconspicuous Blue-eye explicitly marked unsuitable for routine community stocking because captive husbandry evidence is inadequate.
- [x] Updated the canonical register, runtime inventory guard, deployment bundle check and regression test from 762 to 765 rows.
- [x] Reserved photo slots increased by three; no new image assignments were made because exact-identity reuse rights were not verified.
- [x] Regression tests passed (43/43), TypeScript/Vite build passed, GitHub Pages publication passed, live site/bundle/inventory/deployed-commit checks passed, and Chromium launch verification passed.
- [x] Deployment verified in [GitHub Actions run #1692](https://github.com/spanseg-gif/AA/actions/runs/52170613598) for source commit `4a2506b92ce36a8b3e5f327a271775ecb807d205`.
- Status: **Completed & verified**. Source module: `src/data/brackish-fish-research-batch-05.ts`. The 16-item Brackish round remains in progress; three research items are completed so far.


## Brackish Batch 06 — 27 December 2026

- [x] Added two unique canonical fish listings: Colombian Shark Catfish (*Ariopsis seemanni*) and Elegant Paradise Fish (*Polynemus multifilis*).
- [x] Connected both research-incomplete profiles and all ten Feeding fields; references remain at the bottom of each profile.
- [x] Applied documented natural habitat classifications: Colombian Shark Catfish (Freshwater + Brackish + Marine, with freshwater juvenile migration and marine adult habitat); Elegant Paradise Fish (Freshwater + Brackish).
- [x] Both are marked **No** for routine home-aquarium community stocking due to adult size and/or insufficient captive husbandry evidence.
- [x] Added regression coverage and updated source register, runtime inventory guard and deployment bundle check to 767 unique rows.
- [x] Reserved photo slots increased by two; no exact-identity reusable images were cleared. Cleared image assignments remain 27.
- [x] Build, regression tests, Pages deployment, live inventory/deployed-commit checks and Chromium verification passed in workflow [#52171906813](https://github.com/spanseg-gif/AA/actions/runs/52171906813).
- Status: **Completed & verified**. Source module: `src/data/brackish-fish-research-batch-06.ts`.


## 27 December 2026 — Brackish fish research batch 07

- [x] Added three unique canonical fish listings: Four-eyed Sleeper (*Bostrychus sinensis*), Duckbill Sleeper (*Butis butis*) and Dusky Sleeper (*Eleotris fusca*).
- [x] Connected three research-incomplete profiles with ten distinct Feeding fields each and bottom-only References.
- [x] Applied natural habitat classifications: Four-eyed Sleeper (Freshwater + Brackish + Marine); Duckbill Sleeper (Freshwater + Brackish); Dusky Sleeper (Freshwater + Brackish + Marine, including marine larval dispersal).
- [x] Applied suitability distinctions: Four-eyed and Dusky Sleepers are No for routine community stocking; Duckbill Sleeper is Conditional for a specialist solitary setup with carefully selected robust tankmates.
- [x] Updated the canonical register, catalogue candidate source, shared profile map, runtime inventory guard, deployment bundle check and regression test to 770 unique fish rows.
- [x] Reserved photo slots increased from 767 to 770; cleared image assignments remain 27. No exact-identity reusable images were cleared.
- [ ] Build, regression tests, GitHub Pages deployment, live inventory/deployed-commit checks and Chromium verification pending.
- Special 16-item brackish research round progress: **8/16 researched and added** across Batches 05–07; eight candidates remain.
- Status: **Implemented not yet verified**. Source module: `src/data/brackish-fish-research-batch-07.ts`.


## Brackish fish research batch 14 — 29 December 2026

- **Implemented on branch:** `brackish-fish-batch-14`.
- Ten fish identities researched and integrated: six new canonical listings and four enriched existing records. Duplicate IDs are checked against the active GitHub register.
- Ten image candidates assigned with creator, source and licence. Seven are exact-taxon candidates; three are explicitly labelled lookalikes pending authorisation. No candidate is marked user-cleared.
- Added research-incomplete profiles with all 12 standard sections and ten Feeding subcategories; unknown husbandry details are stated as unverified.
- Inventory: **836 unique fish**; 796 Freshwater, 105 Brackish, 62 Marine assignments; 963 overlapping memberships; 0 pending water classifications.
- Regression tests and deployment verification are pending. Do not mark Completed & verified until tests, build, Pages deployment, live inventory and per-fish image rendering pass.
- Report: `docs/BRACKISH_FISH_RESEARCH_BATCH_14.md`.


## 29 December 2026 — Brackish profile completion and canonical identity audit (Batch 15)

- Added 14 research-incomplete profiles to 14 existing catalogue rows. No new fish identities were added.
- Merged the duplicate *Ambassis productus* row into *Ambassis ambassis*, retaining “Longspine Glassy” and “Ambassis productus” as searchable aliases on Commerson’s Glassy.
- Corrected the Snakehead gudgeon scientific spelling to *Giuris margaritaceus*; former spelling remains searchable.
- Removed freshwater primary placement from Cape moony, Southern mullet and River bream; natural juvenile estuary use and salinity tolerance are retained in the profile research but do not make them freshwater-primary aquarium species.
- Inventory after reconciliation: 836 unique canonical fish; 796 freshwater, 105 brackish and 62 marine assignments; 963 overlapping memberships; zero pending water classifications.
- The genus-level *Brachygobius* placeholder is explicitly Not assessed and cannot drive species-specific compatibility advice.
- No images were uploaded or assigned because no exact-identity image with verified reuse permission was cleared in this batch.
- **Status:** Implemented on branch; regression tests, build, deployment and live verification not yet complete.


## 29 December 2026 — Fish appearance, sex and variety catalogue foundation

- Added a reusable species appearance profile structure, separate from the primary species image and from species identity.
- Applied initial appearance research to Guppy (*Poecilia reticulata*), Zebra Danio (*Danio rerio*), Congo Tetra (*Phenacogrammus interruptus*), Agassiz’s Dwarf Cichlid (*Apistogramma agassizii*), Panduro Dwarf Cichlid (*Apistogramma panduro*) and Yellowtail Tetra (*Alestopetersius caudalis*).
- Guppy: added male/female differences, juvenile sexing caution and representative overlapping tail-shape, pattern and colour groups. The existing female example photograph is captioned; no extra guppy variety photographs were invented or added.
- Zebra Danio: added adult sex differences, juvenile sexing caution, ordinary selectively bred forms and a separate genetically modified fluorescent GloFish® line explanation. No additional variant photos are registered.
- Congo Tetra: added adult male/female differences, the albino colour form and a new research-incomplete canonical profile with sourced size, water, group, breeding and care information. No Congo Tetra photos are registered.
- Agassiz’s and Panduro Dwarf Cichlids: applied sourced male/female adult-size differences; the existing male image candidates remain visibly provisional. Panduro's supplier trade-name identity caveat is retained.
- Yellowtail Tetra: added the documented longer male caudal rays and extended white-tipped fins; kept it distinct from Congo Tetra.
- Additional image galleries are data-driven and render only actual assets with source, credit, licence and an allowed display status. No empty image slots, placeholder cards or substitute photos are rendered.
- Existing species IDs and water-type navigation are unchanged. No new fish species or catalogue rows were added.
- Regression coverage added in `verification/fish-appearance-variety.test.cjs` and included in `npm test`.
- **Status:** Implemented not yet verified. Type-check, production build, test suite, PR workflow, Pages deployment, live rendering and mobile/desktop checks are still required before marking Completed & verified.
- Working branch: `fish-appearance-variety-system`.


### Verification checkpoint — 29 December 2026

- Appearance/variety implementation merged by PR [#81](https://github.com/spanseg-gif/AA/pull/81), commit `cc35681d4a965a1587400dc13bea9ddce5151d32`.
- Pull-request workflow run [#1029](https://github.com/spanseg-gif/AA/actions/runs/52485635804) completed successfully: all 31 npm tests passed, TypeScript type-check passed and the Vite production build passed.
- Added a merged-pull-request deployment trigger in PR [#82](https://github.com/spanseg-gif/AA/pull/82), commit `3b2713c4b25219ea2bf112226f1674e60fb06aff`, because connector-driven API merges did not start the existing push deployment automatically.
- Deployment workflow run [#2233](https://github.com/spanseg-gif/AA/actions/runs/52485899256) was created but remains **pending with no jobs reported** at this checkpoint. Do not claim the live app is updated.
- **Current status:** Implemented and merged; automated build/tests passed; Pages publication and live/browser verification remain pending.


## 29 December 2026 — Phone-first fish photo actions (PR #84)

- Removed the administrator photo-upload form from the bottom of the fish detail page.
- The existing main fish photo is now the administrator's tap target. Tapping opens a compact action dialog; an occupied slot offers **Replace photo**, while a fish with no usable main image offers **Add photo**.
- The upload workflow opens only after that choice, inside a mobile-sized modal. The photo picker, attribution, licence, image type, match declaration, and rights confirmation remain in the existing upload workflow.
- Non-admin visitors do not see management controls. Existing database and Storage administrator-only write policies are unchanged.
- **Scope limitation:** the current `catalogue_image_overrides` table is keyed by `fish_id` and supports one managed main image per fish. This UI change does not yet create independent male, female, juvenile, locality or variety photo slots. Those require a separate multi-image data model and GitHub image-sync workflow before they can be safely offered.
- PR #84 merged to `main` as commit `011cfcdf6c97587077882f80cb1a5c5d01755693`. Its first `pull_request_target` deployment run (`52488111960`) ended with `startup_failure` before any jobs were created; this is not a build pass and no live update is claimed. A fresh push-triggered build/deployment is being requested by this status checkpoint.


## 29 December 2026 — Multi-photo fish gallery foundation

- [x] Opened draft PR [#85](https://github.com/spanseg-gif/AA/pull/85) from `feature/fish-photo-collage`; it remains unmerged and is not a live deployment.
- [x] Added an additive Supabase table, `catalogue_fish_additional_photos`, with one UUID per photo and independent source, creator, licence, image-kind, match, storage and GitHub-sync metadata.
- [x] Applied and verified the additive database migration. The new table has RLS enabled; public users can read active photos, while insert/update/delete are restricted to the AA administrator.
- [x] Added a transaction-locked database guard allowing up to five additional active photos per fish. The existing main photo remains separate, giving up to six displayed images in total.
- [x] Added regression checks for independent photo identity, metadata retention, the five-additional-photo limit, administrator-only writes and preservation of the existing main-photo table.
- [x] Added the new regression test to the npm test script.
- [x] Connected the additional-photo gallery to the shared fish photo slot used across fish detail profiles; the main photo and up to five additional images are rendered as one responsive collage, while the catalogue-card thumbnail remains separate.
- [x] Added phone-first tap-to-manage actions on each additional photo: Add another photo, Replace this photo and Remove this photo. Upload metadata and rights confirmation are retained.
- [ ] Responsive layout, all one-to-six photo counts, add/replace/remove behaviour and mobile rendering have not yet passed automated or live visual verification.
- [x] Extended the GitHub photo-sync worker to drain the additional-photo queue, commit each asset under a unique photo-ID filename, and leave the primary image registry untouched for additional images.
- [x] Extended the sync-status Edge Function to update an additional photo by its UUID while retaining the existing GitHub OIDC repository/ref/workflow checks; deployed compatible function version 3 to Supabase.
- [ ] The updated worker has not yet passed a GitHub Actions run, and no additional-photo upload has been attempted. Do not upload additional gallery photos until the worker is tested end-to-end.
- [ ] Build, tests, deployment and live visual verification remain pending. PR #85 must not be merged or described as complete until the full gallery and sync workflow pass.
- **Status:** Database and gallery UI implemented on the draft branch; database migration and Edge Function deployed; full app build, regression suite, sync-worker end-to-end test and live visual verification are still pending.


### Verification checkpoint — 29 December 2026

- GitHub Actions run [#26](https://github.com/spanseg-gif/AA/actions/runs/52490905113) passed all regression tests and the TypeScript/Vite production build on commit `111940de28cec594cbbaa7b647a3c14459010666`.
- That run included the new multi-photo schema, sync-routing and collage tests. The previous failing appearance-slot test was updated to match the composite gallery fallback.
- Corrected the layout breakpoints so one image is large, two images sit side by side, and three to six images use a large primary image with a compact two-column supporting collage.
- Latest source checkpoint: `2531dedc5ea984028bb21514d3f8b96e2ee751a7`. GitHub Actions run [#39](https://github.com/spanseg-gif/AA/actions/runs/52491143934) passed **44/44 regression tests**, TypeScript checking and the Vite production build.
- Ran a rolled-back database guard test: five additional photo rows were accepted and a sixth was rejected; no test rows were retained.
- The Supabase Edge Function is at version 3. The additional-photo sync path has not yet been exercised with a real upload.
- **Status:** Database limit, regression suite and production build verified. PR #85 remains draft and unmerged. Live deployment and visual/browser checks are still outstanding.


## 29 December 2026 — Fish photo collage merged; push deployment retry

- [x] Merged PR [#85](https://github.com/spanseg-gif/AA/pull/85) to `main` as squash commit `459bfd3064daa5820735c7c7aa52c7a71f57dc8e`.
- [x] PR verification passed: 44/44 regression tests, TypeScript checking and Vite production build (Actions run [#39](https://github.com/spanseg-gif/AA/actions/runs/52491143934)); the PR's source-validation/build workflow also passed.
- [x] Supabase additional-photo table and five-additional-photo database guard are deployed; rolled-back limit test confirmed the sixth additional photo is rejected.
- [x] Sync-status Edge Function version 3 is deployed with GitHub OIDC restrictions retained; sync worker changes are merged to main.
- [ ] The merged-PR Pages deployment workflow [#2242](https://github.com/spanseg-gif/AA/actions/runs/52491485424) ended in `startup_failure` before creating any jobs. This is not a build or test failure; no live deployment is claimed from that run.
- [ ] This status-register push requests a fresh main-branch build, Pages deployment and live verification. The additional-photo sync path still needs a real uploaded image tested end-to-end.
- **Status:** Implemented and merged; PR tests/build passed; live Pages deployment and end-to-end photo-sync verification pending.

## 29 December 2026 — Multi-photo gallery deployment and verification checkpoint

- [x] PR #85 is merged to `main` as `459bfd3064daa5820735c7c7aa52c7a71f57dc8e`. The six-photo maximum, independent additional-photo records, responsive collage and administrator-only management are in the active source.
- [x] Supabase table `catalogue_fish_additional_photos` is present with RLS enabled. Current row count is **0**; no user photos have been uploaded or altered during this verification session.
- [x] `aa-photo-sync-status` Edge Function is active at version 3. The database limit test previously accepted five additional rows and rejected a sixth in a rolled-back transaction.
- [x] Regression coverage now explicitly checks the one-photo layout and total-photo layouts for two through six photos, including the full-width primary photo at three through six. The updated npm test suite passed in Actions run #2245.
- [x] GitHub Pages deployment completed successfully in Actions run #2245. The live homepage, app bundle, three checked catalogue image assets and exact deployed-commit metadata passed the HTTP smoke checks.
- [x] Chromium live verification passed in Actions run #2248 (commit `adff91a7bdf896954953f6b3be0886bb3b597825`): the app shell rendered, global Moray searches resolved, and the Freshwater Moray detail page rendered its attributed AI illustration with the disclosure visible. The live homepage, bundle, three checked catalogue image assets and deployed-commit metadata also passed. Earlier attempts using the whiptail/twig-catfish entries did not expose the expected detail photo slot; those records need a separate catalogue-rendering investigation and are not marked visually verified.
- [ ] No real additional-photo upload or GitHub image-sync run has been performed. The live 2–6-photo collage still needs a real gallery dataset before it can be visually confirmed end to end.
- [ ] Neon tetra photo research identified reusable Commons candidates: Holger Krisp (CC BY 3.0; existing preview image), Brandy Dopkins (CC BY-SA 2.0; group photograph), Wojciech J. Płuciennik (CC BY-SA 4.0), and Mariajudyta (public domain). These remain source candidates, not gallery assignments; they have not been imported into Supabase Storage or the GitHub image registry.
- **Status:** Collage implementation merged and deployed; database structure, five-additional-photo limit, one-to-six layout regression checks, production build, live Pages deployment and Chromium app/detail-photo checks verified. Real multi-photo gallery rendering and upload-to-GitHub sync remain pending because the additional-photo table is empty. Do not mark the complete multi-photo workflow fully verified until those pass.

