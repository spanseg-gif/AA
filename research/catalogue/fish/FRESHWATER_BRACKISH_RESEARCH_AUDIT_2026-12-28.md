# Aquarium Adventures — Freshwater and Brackish Research Audit
Date: 2026-12-28
Canonical project source: GitHub repository `spanseg-gif/AA` only
Scope: research coverage, identity and water-type assignment, implementation evidence, deployment state, image/legal clearance separation.
Status: Audit recorded; research and profile clearance remain in progress.

## Executive result

- The current GitHub fish reconciliation records **830 unique canonical fish IDs** and **830 unique common-name titles**.
- Water-type assignments in that reconciliation: **743 Freshwater**, **93 Brackish**, **58 Marine**, and **54 water-type pending**. Assignments overlap; do not add them to infer unique fish.
- The Freshwater directory shows 797 entries (743 confirmed Freshwater plus 54 explicitly pending water type). The 54 pending records are not confirmed freshwater fish.
- Brackish has 93 assigned records. This includes species cross-listed where natural habitat/life-stage evidence supports it; it is not a count of 93 brackish-exclusive species.
- The latest main-branch deployment for commit `9704ec0e57c1d8026a52bb2e35882a0d6fb4ad13` completed successfully in GitHub Actions run `52309756599` (run #2033). This confirms the deployed application workflow, not full species research, image clearance, legal clearance or every individual profile's completeness.

## Freshwater research audit

### Confirmed applied research batches

The GitHub research modules contain six freshwater profile batches:

| Batch | Profile records | State supported by GitHub evidence |
|---|---:|---|
| 01 | 6 | Applied to six existing catalogue entries; ten Feeding fields and bottom-only References recorded. |
| 02 | 10 | Ten existing cichlid entries enriched; profile-only update, no new catalogue rows. |
| 03 | 10 | Ten existing cichlid entries enriched; profile-only update. |
| 04 | 10 | Ten existing freshwater entries enriched; profile-only update. |
| 05 | 10 | Ten profile records exist in the GitHub module; individual completion/deployment evidence needs to be reconciled against the current register. |
| 06 | 10 | Ten profile records exist in the GitHub module; individual completion/deployment evidence needs to be reconciled against the current register. |
| **Total** | **56** | Six code batches, not 56 completed/publication-cleared profiles. |

The batch 01–06 module IDs were checked in the current main branch. No seventh freshwater batch module was found at the expected path. The older `freshwater-master-register.md` is a discovery queue and preview guide, not a current completion ledger; it still labels seven test-preview fish and older priority work. Do not use that old queue as the current profile count.

### Pleco research — separate freshwater sub-workstream

Three successive Pleco research batches each added ten existing canonical identities to the research-profile map. The third batch names:
Spotted Peckoltia, Brick Pleco, Brook Pleco, Caenosa Peckoltia, Catalán Grande Pleco, Caura Spotted Bristlenose, Chaquimayo Mountain Bristlenose, Chipiriri Bristlenose, Chocolate Zebra Pleco and Cinaruco Debilittera Pleco.

The three batches are recorded as completed and individually deployment-verified in GitHub Actions runs #1991, #2001 and #2011. The latest reconciliation document also records a later Pleco count of 143 connected profiles out of 527 canonical Pleco listings, while the older Pleco batch notes report 266 connected profiles after the third ten-profile batch. Those figures conflict and are not safely combinable. **Current total connected Pleco profiles is therefore not certified by this audit.** The ten newly applied profiles in each of the three named batches are supported individually; the aggregate requires a fresh canonical-ID reconciliation.

### Freshwater findings and outstanding work

1. Research coverage is materially beyond the original seven-card preview: 56 standard freshwater batch records plus 30 specifically documented Pleco batch profiles have been applied in these research streams.
2. These counts are profile work items, not proof that all 86 profiles are research-complete. The batch modules use draft/incomplete states and retain unresolved items.
3. The catalogue has 743 confirmed freshwater assignments and 54 water-type-pending entries. Do not present all 797 Freshwater-directory entries as confirmed freshwater.
4. The freshwater candidate queue is not reconciled to the 830-row canonical inventory. It contains unresolved trade complexes and candidate names that must not be treated as unique catalogue records until identity matching is complete.
5. No reliable total of freshwater species still awaiting research can be derived from the current queue and profile notes without a current canonical-ID join. This audit deliberately does not invent an outstanding count.
6. South African legal/import/collection/transport status remains unverified for many profiles. A draft profile is not permission to acquire, collect or keep a species.
7. Exact-identity image clearance is separate from research. No photo should be promoted merely because a profile exists or an image candidate URL is recorded.

## Brackish research audit

### Batch ledger

| Batch | New canonical identities | Existing-profile enrichments | Research / implementation evidence |
|---|---:|---:|---|
| 01 | 10 | 0 | Ten new brackish intake records; historical deployment verification recorded in workflow #1612. |
| 02 | 0 | 10 | Ten existing profiles enriched; deployment verification recorded in workflow #1627. |
| 03 | 0 | 6 | Six existing profiles enriched; Royal Twig Catfish reclassified to Freshwater only. Queue's original note said deployment pending; current overall main deployment is successful, but this audit does not infer a separate per-batch live test from that old note. |
| 04 | 6 | 0 | Six new records in total: Indian Tongue Sole plus five later additions. The original ten-candidate target was intentionally not padded; several false brackish candidates were excluded. |
| 05 | 3 | 0 | Three new profiles recorded. |
| 06 | 2 | 0 | Two new profiles recorded. |
| 07 | 3 | 0 | Three new profiles recorded. |
| 08 | 10 | 0 | Ten profiles; a 28 Dec research expansion was applied. All ten remain research-incomplete; image and legal clearance are open. |
| 09 | 10 | 0 | Ten new canonical identities; all remain research-incomplete. |
| 10 | 10 | 0 | Ten new canonical identities; all remain research-incomplete. |
| 11 | 10 | 0 | Ten new canonical identities; all remain research-incomplete. |
| 12 | 10 | 0 | Ten new canonical identities; all remain research-incomplete. |
| 13 | 10 | 0 | Ten new canonical identities; all remain research-incomplete. Batch 13 deployment/live verification is recorded in workflow #1919. |
| **Total** | **84** | **16** | **100 profile work items** across the ledger; not 100 completed care profiles. |

The 84 new identities are the ten in Batch 01, six in Batch 04, three in Batch 05, two in Batch 06, three in Batch 07, and ten each in Batches 08–13. Batches 02 and 03 enrich existing catalogue records and do not add rows.

### Brackish findings and outstanding work

1. The current reconciliation records 93 Brackish assignments. Some are cross-listed Freshwater and/or Marine because natural occurrence and life-stage evidence supports those assignments.
2. Brackish research is not a single complete 13 × 10 programme. Several batches are deliberately partial (04–07), while 02 and 03 are profile-review batches rather than new intake.
3. Batch 08–13 comprise 60 new identity records. Their profiles remain research-incomplete; Batch 13 is individually marked deployed/verified, but that does not complete care, legal or image review.
4. Batch 08's later research expansion improves evidence for eight named profiles, but its audit explicitly says all ten remain research-incomplete and deployment/regression verification was pending at the time of that audit. The successful current main-branch deployment is recorded separately; a profile-specific rendered-content check remains desirable.
5. No exact-identity reusable image licence is cleared for the Batch 08–13 profiles in their batch audit notes. Do not count their image slots as approved photographs.
6. Legal/import/possession/collection/transport checks remain open for many brackish profiles, especially South African endemic, conservation-sensitive and venomous species.
7. Brackish livebearers remain hidden from the Brackish navigation until a verified naturally brackish group is established. Mollies, guppies and Endlers remain Freshwater by default; salt tolerance or shop category placement alone is insufficient.
8. Species with juvenile estuary use and adult marine life, and species with freshwater entry, must retain explicit life-stage context. Wild occurrence is not a captive salinity schedule.

## Cross-water identity and taxonomy controls

- Royal Twig Catfish is Freshwater only; it was removed from the brackish assignment after habitat review.
- Bumblebee Goby and Violet Goby are cross-listed only where the natural habitat records support the assignment; cross-listing is not a captive-care recommendation.
- Figure-eight Puffer has conflicting husbandry interpretations; retain the disagreement rather than imposing a universal specific gravity.
- Do not reclassify mollies, guppies or Endlers as Brackish solely because they tolerate salt or appear in a retailer's brackish collection.
- Common names remain the primary catalogue labels. Scientific names, synonyms and trade aliases remain inside profile details/search identity support.
- Profile references must remain consolidated once at the bottom of the profile; do not place source names in the care-field prose.

## Deployment and verification

- Current main commit audited: `9704ec0e57c1d8026a52bb2e35882a0d6fb4ad13`.
- Current main deployment run: #2033 / `52309756599`, completed successfully.
- This is an overall application deployment result. It does not mean every draft has passed species-level research review, image visual inspection, licence approval or South African legal review.
- Research status, app integration, deployment, image clearance and legal clearance must remain separate fields in future status registers.

## Next work, in priority order

1. Build a canonical-ID join for freshwater: all 830 inventory IDs, 743 freshwater assignments, 54 pending water types, all freshwater research modules, and the Pleco profile map. This is required before stating an outstanding freshwater count.
2. Build the same canonical-ID join for Brackish: 93 assignments against batches 01–13 and the shared profile map. Resolve the partial-batch ledger and confirm each profile's current status.
3. Reconcile the conflicting Pleco connected-profile totals (143 versus 266) from the current canonical register and current profile-map keys; do not reuse either old total until the join passes.
4. Review research completeness in ten-profile batches, preserving common-name-first display, ten distinct Feeding fields, bottom-only References and explicit unknowns.
5. Run separate exact-identity image, reuse-licence, rendered-image and South African legal checks. Never count pending lookalikes or provisional candidates as cleared.

## Source files reviewed

- `research/catalogue/fish/freshwater-master-register.md`
- `research/catalogue/fish/freshwater-preview-research.md`
- `research/catalogue/fish/brackish-research-queue.md`
- `research/catalogue/fish/brackish-batch-08-research-audit-2026-12-28.md`
- `research/catalogue/fish/brackish-batch-10-research-audit-2026-12-28.md`
- `docs/FISH_CATALOGUE_RECONCILIATION_2026-12-28.md`
- `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md` (bounded current inventory section and relevant research checkpoint entries)
- `src/data/freshwater-fish-research-batch-01.ts` through `-06.ts`
- `src/data/brackish-fish-research-batch-02.ts` through `-13.ts` where present

Audit exclusions: no Base44 material, exports, legacy imports, or Base44-derived files were accessed or used.


## Reconciliation correction — current source inspection (28 December 2026)

The first audit's 830-row total was taken from the reconciliation summary. A direct parse of the bounded `Complete fish inventory` section in `docs/FISH_PROFILE_CLEARANCE_REGISTER_2026-12-26.md` on the current main branch returns **828 rows and 828 unique IDs**, not 830. This is a material source disagreement and supersedes the 830 figure in the earlier summary until repaired.

Directly parsed current inventory water-type counts:
- Freshwater: **741** (not 743)
- Brackish: **93**
- Marine: **58**
- Water type pending: **54**
- Assignments overlap; pending is a separate state.

The current register contains **523 Pleco-group IDs**, while the reconciliation document's current section states 527. The same reconciliation document notes the L062 reclassification, but its 527 total does not match the active inventory section's 523. Do not use 527 as a live register count until the four-row difference is resolved.

A static-key inspection of `src/data/fish-research-profiles.ts` found **300 direct profile keys matching the active inventory** (265 Pleco-group IDs and 35 non-Pleco IDs). This is not the complete app-connected profile total: the file also imports 18 batch modules and merges their entries at runtime. Several module identities overlap with direct entries or cross-water batches, so summing raw module counts would double-count. The full profile count and water-type coverage remain **not yet certified** pending a canonical-ID union of all imported module keys and direct keys.

The prior audit's batch-level work-item totals remain descriptive only; they are not equivalent to unique app-connected profile IDs or research-complete profiles.

### Reconciliation blockers identified
1. **Two-row inventory discrepancy:** 828 IDs in the active bounded register section versus 830 in the reconciliation summary.
2. **Freshwater assignment discrepancy:** 741 in the active register section versus 743 in the reconciliation summary.
3. **Pleco inventory discrepancy:** 523 active Pleco-group IDs versus 527 in the reconciliation summary.
4. **Profile count discrepancy:** current static keys alone yield 300 canonical matches; historical notes cite 143 Pleco profiles, while the live profile module also merges imported batches. The 143 figure is stale or based on a narrower definition and must not be reused without reproducing its exact query.
5. **Completion is not profile presence:** all draft profiles require field-by-field research review; image and South African legal clearance remain separate.

**Audit state:** Reconciliation in progress. No new research batch should start until the active 828-row inventory is reconciled to the summary and all direct/imported profile keys are deduplicated by canonical ID. No Base44 material or prohibited legacy files were accessed.


## Reconciliation correction — direct profile map and category counts (28 December 2026)

A second parser pass inspected the active inventory section and the actual top-level profile map structure rather than counting nested profile fields as map keys:

- The active `Complete fish inventory` section contains **828 rows, 828 unique canonical IDs and 828 unique common-name titles**.
- Current inventory water-type assignments are **741 Freshwater**, **93 Brackish**, **58 Marine** and **54 water-type-pending**. Assignments overlap; pending is separate.
- The active category field contains **525 Plecos & suckermouth catfish** and **18 Whiptails & twig catfish**. L062 / Amapá Grande Whiptail is in the Whiptails group, not Plecos. This corrects both the earlier 523 Pleco count in this audit and the 527 summary count; neither older number should be reused.
- The direct `FISH_RESEARCH_PROFILES` map contains **49 top-level object keys** and **130 direct assignment statements representing 129 unique IDs**. Two IDs occur in both forms, giving **176 unique direct profile IDs**. All 176 match active canonical inventory IDs: **145 Pleco-group IDs** and **31 non-Pleco IDs**.
- This corrects the earlier static-key statement of 300 direct keys (265 Pleco / 35 non-Pleco), which was an overcount caused by a broad text match. Do not use that 300 figure.
- The profile file imports **18 research batch modules** (six Freshwater and twelve Brackish). Their keys are additional to the direct map and must be unioned and deduplicated by canonical ID before reporting the full connected-profile total. This correction does **not** certify the full profile total or research completeness.
- The **two-row discrepancy** between the 828-row active inventory and the 830-row reconciliation summary remains unresolved. The missing identities have not yet been established from an authoritative GitHub source. Do not invent or restore rows based only on historical counts.

The source snapshot inspected was main commit `18561cba49fab41ad0b92259bb8de03ebd0e6ac6`. Its GitHub Actions deployment workflow **#2035** completed successfully, including regression/catalogue tests, type-check/build, Pages publication, live inventory/deployed-commit checks and Chromium launch. This verifies the published application build; it does not resolve the two missing inventory identities or certify the imported-module profile union.

**Next:** complete the imported-module canonical-ID union, then identify and resolve the two missing inventory rows from GitHub-only evidence. Keep research completeness, image clearance, live rendering and South African legal review separate. No new research batch is authorised until this reconciliation is complete.


## Canonical-ID union — direct profiles and all imported fish research modules (28 December 2026)

The 18 imported modules were joined to the active inventory by canonical ID, then deduplicated against the direct `FISH_RESEARCH_PROFILES` map:

- Direct profile map: **176 unique IDs**, all present in the 828-row active inventory.
- Imported module keys: **145 unique IDs** across six Freshwater modules and twelve Brackish modules.
- Of those imported IDs, **140 match active inventory IDs** and **5 are orphan profile keys** absent from the active inventory.
- **14** of the 140 canonical imported IDs already exist in the direct map. The remaining **126** are additional canonical profile IDs.
- **Total app-connected profile IDs: 302 unique canonical fish IDs** (176 direct + 126 additional imported-module IDs). This is profile presence only, not a count of fully researched or publication-cleared profiles.
- The connected set comprises **145 Plecos & suckermouth catfish** and **157 other fish profiles**. The 145 Pleco profiles are direct-map entries; the imported research modules add no additional Pleco-group IDs.

### Orphan module keys requiring disposition

Five identities in `brackish-fish-research-batch-04.ts` do not match an active canonical inventory row:

- `brachirus-panoides`
- `allenbatrachus-grunniens`
- `monodactylus-kottelati`
- `cynoglossus-puncticeps`
- `datnioides-polota`

Do not count these as app-connected catalogue profiles and do not add them automatically. Each requires a documented identity, aquarium-suitability and canonical-inventory disposition. The sixth Batch 04 key, `polynemus-paradiseus`, is present in the active inventory.

The inventory discrepancy remains separate: the active section has **828 rows**, while the older reconciliation summary says **830**. The five orphan module keys do not prove which two identities, if any, account for that two-row difference.

**Next:** resolve the five orphan profile keys and independently trace the two-row inventory discrepancy to GitHub-only canonical records. Only then resume new fish research batches. Research completeness, image clearance, rendered-image verification and South African legal review remain separate gates.
