# Aquarium Adventures — Defect Register

Record every defect with evidence, severity, affected route/data, owner, fix reference and retest outcome. Do not close a defect until it is retested.

| Defect ID | Finding / observed behaviour | Required investigation or fix | Status |
|---|---|---|---|
| DEF-001 | Plants category/tab appeared empty even though plant records existed in the canonical catalogue. Root cause: public directory had no plant rendering branch, and taxonomy omitted five populated batch subcategories. | Render non-legal-review plant research previews from the canonical catalogue; derive navigation groups from populated records; keep holds hidden; add catalogue-backed My Aquarium plant selection. | DEPLOYED AND LIVE-VERIFIED — African Onion Plant appears under Freshwater with a loaded photo thumbnail; canonical plant rendering branch and populated groups are present; wider plant coverage audit remains open. Workflow 53093782115 passed Chromium verification. |
| DEF-002 | Snails directory has sparse content. Freshwater coverage now includes eight research candidates: Clithon corona, Faunus ater, Neritina pulligera, Vittina natalensis, Pomacea diffusa, Melanoides tuberculata, Filopaludina martensi and Planorbella duryi. Other freshwater snail groups still need species-level research; mixed nerite trade labels remain unresolved. | Keep exact category/subcategory matching; display per-group candidate counts and clear research-queue messages; continue species research before adding records. Keep marine molluscs separate from freshwater snails. | PARTIALLY RESOLVED — eight freshwater candidates; wider coverage remains open |
| DEF-003 | Crustaceans category lacked subcategories. | Create validated subcategory hierarchy and map records without duplicates. | DEPLOYED AND BROWSER-VERIFIED — freshwater shrimp groups render, empty Crayfish subgroup stays hidden, and active shrimp records are visible; full 70-record crustacean audit remains open. Workflow 53093782115 passed Chromium verification. |
| DEF-004 | Fish directory category illustrations were drawings rather than actual photographs. | Replace with relevant rights-cleared photos and attribution/licence metadata. | OPEN |
| DEF-005 | Subcategory tiles lacked cover photographs. | Add full-tile imagery, dark left-to-right gradient and left-aligned category label. | OPEN |
| DEF-006 | Puffers page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-007 | Loaches page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-008 | Cichlids page returned “Invalid URL string.” | Trace route/link construction and validate route; test direct and in-app navigation. | OPEN |
| DEF-009 | Category pages appeared to contain no profiles. | Determine whether drafts are being filtered correctly, whether group slugs match, and whether reviewed/published records exist. Do not expose drafts to public users. | OPEN |
| DEF-010 | User reports that the separately requested new page was not included in the rebuild/register. | Recover exact page request, register as P-037, implement and test. | OPEN — HIGH |
| DEF-011 | Existing profile records may be incomplete and all were previously reported as drafts. | Recount all FishProfile records and classify by research/profile/publication state; do not bulk-publish. | AUDIT REQUIRED |
| DEF-012 | Previously submitted five catalogue batches may not all have been reconciled/imported. | Locate each original batch, record source and item count, reconcile aliases/duplicates and report imported/missing totals. | AUDIT REQUIRED |

## Severity guidance
- Critical: safety, privacy, data loss, unauthorised access, Marketplace exposure.
- High: core navigation, search, My Aquarium data separation, incorrect livestock advice or missing requested page.
- Medium: broken category, filter, image, content or workflow that has a workaround.
- Low: cosmetic issue with no functional impact.

## Retest record
For every defect add: date, environment, test steps, expected result, actual result, evidence/reference, regression check and final status.


| DEF-013 | Water-type pages/directories did not consistently cross-list Plants and Snails by their applicable water environment. | Use verified waterTypes arrays for plant and mollusc visibility; map cross-listed records into the correct water-specific group without creating duplicate canonical records. | DEPLOYED AND LIVE-VERIFIED — plant and mollusc directory visibility now follows waterTypes; brackish and marine molluscs map into their water-specific groups; one canonical record can appear in each applicable directory. Four wetland plants with natural brackish habitat notes are Freshwater-only because brackish aquarium suitability is unverified. Current snail records remain single-water. Regression/build/live verification passed workflow 53095417224; broader species-level cross-water evidence review remains ongoing. |
| DEF-014 | Marine catalogue scope did not explicitly provide a dedicated Coral group. | Add Coral directory and Marine classification for Soft, LPS, SPS and other validated coral groups; keep anemones separate. | DEPLOYED AND LIVE-VERIFIED — batch 107 adds four candidates (two Soft, one LPS, one SPS); browser verified all four species in their correct groups in workflow 53093782115. All four attributed exact-species image candidates remain marked for visual review. |
| DEF-015 | Catalogue “complete” status could be confused with research being finished. | Track release catalogue readiness separately from ongoing research; keep research intake open indefinitely. | OPEN — PROCESS |


| DEF-016 | Whole-community compatibility action passed the tank as a relocation source while clearing the selected tank, so the assessment received no current tank context. | Route the selected tank into the whole-community assessment and verify its occupants/readings are included. | MERGED TO MAIN — automated build passed; live browser/device retest pending |
| DEF-017 | Inhabitant selection used a very long native dropdown with common and scientific names in one line. | Replace with search across common names, scientific names and aliases; show common name prominently and scientific name smaller. | MERGED TO MAIN — automated build passed; live browser/device retest pending |
| DEF-018 | Whole-community action overflowed the mobile card and its label was clipped. | Make the heading/action responsive and allow the action to wrap to a full-width mobile button. | MERGED TO MAIN — automated build passed; live browser/device retest pending |
| DEF-019 | Compatibility Checker displayed the unrelated tank-transfer panel before the user could focus on the selected tank; local evidence results required an extra action. | Remove the transfer panel from this screen and show the local evidence assessment automatically. | MERGED TO MAIN — automated build passed; live browser/device retest pending |
| DEF-020 | Batch 001 fish research records were not visible in the fish directory because the separate intake file was not connected to the directory's data source. | Wire the 17 fish records (14 identified plus 3 identity holds) into the actual Fresh Water fish browse rendering path; preserve preliminary-research labels; verify category/subcategory placement, search, card expansion and mobile display. | CODE INTEGRATION PRESENT AND DEPLOYED — manual mobile/desktop retest pending |


## 20 December 2026 — DEF-020 status correction

The earlier status saying the directory fix was merged was premature. Inspection of the current `src/App.tsx` shows `BATCH_001_FISH_SECTIONS` is declared but not referenced by the fish-directory render path. The Batch 001 Research Library is a separate view and does not satisfy the requested browse-directory visibility. Keep DEF-020 OPEN until the actual browse path is wired and manually retested.


## 20 December 2026 — DEF-020 source and deployment recheck

A fresh inspection of `src/App.tsx` on current `main` confirms `BATCH_001_FISH_SECTIONS` is consumed in the Fresh Water fish-directory rendering branch (the grouped result section appears at source lines 446–457 in the inspected file). The records are filtered by their mapped group, searchable by common/scientific name and displayed as expandable preliminary-research cards.

Exact current `main` head: `998cfbce891dfcc8b4e21985fd06140e952a8e7d`.
- Build/type-check run `50608893074`: success.
- Pages deployment run `50608892988`: success.
- Browser/device retest: not yet performed.

DEF-020 is therefore not “source mapping unused” anymore. Keep it open pending manual retest. Do not mark it verified until the 17 entries are actually confirmed in the deployed browse groups on mobile and desktop.

## DEFECT-AA-2026-12-21-827 — Live catalogue image verification failure

- **Detected:** GitHub Actions run #827 (`50702492961`), 21 December 2026.
- **Build/deploy:** passed. **Live verification:** failed.
- **Evidence:** 182 image URLs checked; 76 reported working and 2 HTTP 403 HTML responses; some URLs skipped on HTTP 429 rate limiting; initial-route browser check found 0 catalogue images. Published deployment/source SHA matched.
- **Affected records:** `pleco-l002` (PlanetCatfish image URL HTTP 403; licence/version and match still need review) and `za-marine-dactylastele-burnupi` (MNHN media URL HTTP 403; reuse permission not established).
- **Required action:** remove or replace unusable image assignments without deleting provenance/rights notes; inspect initial-route rendering detection; distinguish rate-limited/unverified URLs from broken URLs; rerun the full verification workflow. Do not classify either candidate as cleared.
- **Status:** Open — investigation/fix required.
## DEFECT-AA-2026-12-21-BUILD-842 — Unused icon import blocks build

- **Detected:** workflow run #842 (`50703963326`), commit `20e936cd7757eda0d0bc190ba0fa3220607e4c9a`.
- **Failure:** TypeScript `TS6133` at `src/App.tsx(3,37)`: imported `Plus` is never read. Build failed; deploy and live verification were skipped.
- Run #840 had the same build-job failure. Run #839 was cancelled, not failed.
- **Fix committed:** removed unused `Plus` from the `lucide-react` import in `src/App.tsx`; commit `ced13fa64cc9e411fe5ba1e1539ec48dd967812e`.
- **Status:** Fix committed; new build/deploy/live verification pending.

## DEFECT-AA-2026-12-21-EDIT-TANK-ALIGNMENT — Mobile Edit Tank fields misaligned

- **Detected:** User reports the Edit Tank misalignment remains after the earlier general mobile layout correction.
- **Code evidence:** A later `@media(max-width:640px)` rule in `src/styles.css` set the Edit Tank detail grid to two columns, overriding the earlier one-column mobile rule.
- **Fix committed:** Restore one full-width column for Edit Tank detail fields, nested tank forms and journal edit forms; constrain controls to the available width.
- **Acceptance:** Check 320px, 360px, 390px and 430px widths for common left/right alignment, no horizontal overflow and intact desktop/tablet layout. Exercise all Edit Tank sections.
- **Status:** Fix committed; CI and live-browser verification pending. Do not close on build success alone.


### Screenshot evidence and focused correction (21 December 2026)

- Inspected the newly uploaded Library screenshot. The circled element is specifically the **“Check against this tank” button** in the proposed-inhabitant panel; it is clipped horizontally and does not align beneath the selector.
- Added a narrow-screen flex-column layout for `.add-inhabitant-check`, forcing the label/select and button to full available width and allowing button text to wrap.
- Acceptance: selector and button align to common content edges and remain fully visible at 320/360/390/430 CSS px; plants editor below remains in bounds; desktop layout remains intact.
- **Status:** screenshot-specific correction committed; build/deploy/live-browser verification pending.


| DEF-021 | Multi-habitat fish can appear in several water-type directories, making the main browsing location unclear; the AI Search page did not provide instant catalogue-wide name lookup and depended on sign-in for AI search. | Add an explicit primary browsing water type where reviewed; retain secondary habitat facts in the species record; add instant local search across all canonical fish records and aliases regardless of the currently open water section; open the matching record directly in its primary directory. | CODE FIX COMMITTED — automated and live verification pending |

| DEF-022 | Organism path resolution always consulted the Freshwater taxonomy, even for Marine and Brackish candidates; dedicated marine groups such as Corals and Anemones could fail to receive their canonical category IDs. | Resolve each record against its applicable water-type taxonomy; connect marine Corals, Anemones and Other Marine Invertebrates to the same candidate renderer; retain one canonical record. | DEPLOYED — live browser regression passed; continue species-by-species review |
| DEF-023 | Directory subcategories and nested catfish groups were alphabetically re-sorted, overriding the deliberately authored taxonomy order. | Preserve the approved category and nested-group order from the taxonomy; filtering must not reorder the remaining entries. | DEPLOYED — curated category order retained in live directory |
| DEF-024 | On narrow screens, the Home control and the water-type breadcrumb could visually overlap. | Give the Home control, breadcrumb and page heading separate block rows with spacing and wrapping at mobile widths. | DEPLOYED — mobile header overlap check passed at 390px |
| DEF-025 | African Onion Plant (*Crinum calamistratum*) had a valid plant record and attributed image, but the plant list did not display thumbnails. | Keep it under Freshwater, note mild-brackish tolerance separately, and display available verified thumbnails. The current 40 Freshwater plant records all have image URLs and verified reuse information. | DEPLOYED — 40/40 freshwater plant image sources verified; African Onion thumbnail loaded in browser |

| DEF-026 | Ocellaris, Percula and Tomato clownfish were assigned to the generic Damselfish group even though Marine taxonomy has a dedicated Clownfish group. | Change the authoritative fish register and marine intake batch to Clownfish; rebuild the canonical directory and confirm all three appear under Marine Water → Fish → Clownfish. | DEPLOYED — all three clownfish visible in Marine Water > Fish > Clownfish |

| DEF-027 | Freshwater shrimp candidates were grouped under generic “Freshwater shrimp” or “Other freshwater shrimp” labels instead of the intended Neocaridina, Caridina, Amano, Ghost/Glass and Filter-feeding groups. | Reassign each identified shrimp record to its taxonomy group; place Sulawesi species under the Caridina subgroup; preserve “Other freshwater shrimp” only for genuinely unclassified species. | DEPLOYED — freshwater shrimp groups and empty-category filter passed |
| DEF-028 | Empty taxonomy subcategories were visible even when no active records existed, creating blank directories such as Other Freshwater Invertebrates. | Show only populated groups while preserving the authored taxonomy order; nested groups appear only when at least one active record exists. | DEPLOYED — empty Crayfish subgroup hidden; excluded species remains absent |
| DEF-029 | Freshwater crustacean records had incomplete image coverage, and attributed provisional image candidates were not being passed into the canonical catalogue display. | Preserve source, credit, licence and match metadata; display only candidates with complete attribution and a supported review status, while keeping provisional identity labels visible. Continue species-specific image discovery for records without candidates. | DEPLOYED AND LIVE-VERIFIED — exact Caridina dennerli and clearly marked Caridina cf. babaulti lookalike candidates added with creator and licence metadata; batches 97/101/102/103/105 now have 12 attributed exact/provisional candidates out of 18; 6 still need an image or improved attribution. Workflow 53093429823 passed live verification; 53093782115 also passed. Full 70-record crustacean audit remains open. |
| DEF-030 | Research progress totals did not distinguish partially researched profiles from profiles with no research content, so outstanding totals fluctuated and overstated the backlog. | Calculate unique fish count, research-started count and no-content outstanding count directly from canonical profile fields; count partial information as research started, as requested; show overlapping water-type memberships separately. | DEPLOYED — exact totals rendered and browser-verified: 929 / 551 / 378 / 0 |
| DEF-031 | Multi-water fish could appear in more than one water-type directory without a consistent primary browse location. | Assign one primary water type from species-specific aquarium evidence; retain secondary compatibility notes, and mark unresolved adult salinity as pending rather than guessing. Continue the audit across the remaining multi-water fish. | AUDIT IN PROGRESS — 52 of 118 multi-water fish entries reviewed: 30 have explicit primary homes and 22 remain labelled “Water type to confirm”; 66 remain unreviewed. The reviewed set includes the 17-goby audit, earlier mixed-water batches, five further evidence-led placements (Inconspicuous Blue-eye, Filament barb, Clown killifish, Freshwater moray and Duckbill Sleeper), and batch 05. Batch 05 assigns 12 primary homes: Freshwater — Smallscale Archerfish, Green Chromide, Orange Chromide, Empire Gudgeon, Duncker's River Garfish, New Guinea Tiger Perch, Paradise Threadfin, Indian Ricefish and Banded Banjo Catfish; Marine — Spotbanded Scat; Brackish — Zebra Blenny and Neon Blue-eye. Three remain pending: Javanese Ricefish (population-specific salinity), Gulf Killifish (wide tolerance but no reliable captive target), and Feathered River Garfish (broad habitat range without a verified captive target). Other pending species include Colombian Shark Catfish (adult brackish-versus-marine evidence remains unresolved), Plotosus canius, Bostrychus sinensis and Scatophagus tetracanthus. Regression tests/build/Pages passed workflow 53096911482; dedicated live checks for batch 05 are being added. |

| DEF-032 | Marine Water had no visible Anemones group with species entries, despite anemones being a separate aquarium organism group. | Added seven marine anemone research candidates in two clear groups: six clownfish-hosting species and one other sea anemone. Six have attributed exact Commons images; the Long-tentacle Anemone image remains outstanding. | DEPLOYED — seven anemone candidates; all six attributed exact images loaded in browser |
| DEF-033 | The app could show empty top-level water-type categories, not only empty subcategories. | Filter top-level category cards against active canonical records for the selected water type; hide categories with no active records. | DEPLOYED — empty freshwater invertebrate category hidden in browser |
| DEF-034 | The owner-facing progress page needed an auditable, stable fish research total rather than fluctuating counts. | Add browser regression output for unique fish loaded, research started, no-content outstanding and fully completed profiles, plus water-type assignment counts. | DEPLOYED — totals balance: 551 started + 378 outstanding = 929 active fish |
| DEF-036 | The Marine Corals group had no populated species records. | Add researched species to Soft, LPS and SPS groups, retain species-specific care notes and image attribution, and verify canonical browse rendering. | DEPLOYED AND LIVE-VERIFIED — batch 107 adds four candidates (two Soft, one LPS, one SPS); all four attributed exact-species image candidates remain marked for visual review; workflow 53092184465 passed regression tests, Pages publication and Chromium verification. |

| DEF-037 | Non-fish research candidates with more than one supported water type could appear in multiple water-type directories or resolve to the first-listed taxonomy rather than one primary browse home. | Assign one validated primary water type to every candidate, prefer Freshwater then Brackish then Marine unless an explicit supported primary is supplied, and resolve the category path against that primary. | DEPLOYED — primary water-type resolution added; dedicated multi-water snail test still needed |
| DEF-038 | The plant directory previously excluded Marine plants and algae from its shared browse renderer. | Use the selected water type, assign one primary plant water type, and route freshwater plants and Marine plants and algae through the same plant-list renderer. Keep empty groups hidden. | DEPLOYED AND LIVE-VERIFIED — four Marine macroalgae research previews are connected through MARINE_PLANT_BATCH_18; workflow 53060753466 passed live-site and Chromium verification |
| DEF-039 | Canonical research-candidate records did not retain image match type and image notes, so authorised lookalike images could lose their disclosure when mapped into the directory. | Preserve imageMatchType and imageNotes on the canonical record so exact and lookalike matches remain correctly identified in the UI. | DEPLOYED — image match metadata preserved; lookalike display test still needed |
| DEF-040 | The research-started total did not include community-suitability notes, and fully completed profiles were hard-coded to zero. | Count any substantive content in the nine research fields, community-suitability explanation or applied notes as research started; calculate complete profiles from all nine fields, suitability explanation, sources and no unresolved items. Assert started plus outstanding equals the active unique fish total. | DEPLOYED — default pending-compatibility text excluded; research totals browser-verified |

| DEF-041 | Some researched brackish fish candidates use the explicit subcategory label “Other brackish fish”, but the Brackish Fish taxonomy did not provide that destination. | Add the fallback group at the end of the authored Brackish Fish order and assert that records assigned to it retain Brackish water allocation. | DEPLOYED AND LIVE-VERIFIED — workflow 53060753466 passed regression tests, Pages publication and Chromium verification |
