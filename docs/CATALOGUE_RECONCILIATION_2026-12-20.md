# Aquarium Adventures — Full Catalogue Reconciliation (2026-12-20)

**Working branch:** `catalogue-rebuild`  
**Baseline main commit:** `4a4a981f65bf064dd6934e5471de9324307aa16f`  
**Reconciliation commit:** pending  
**Purpose:** Reconcile all existing catalogue inputs, app-connected records, research batches and overlapping supplier sources before rebuilding canonical organism profiles.

## Executive finding

The project has substantial accumulated discovery and research material, but it is fragmented across several app data modules, source-intake files, supplier comparisons, species research queues and historical inventory reports. These sources overlap. Their row counts must not be summed as unique species.

The current application read model is not a fully researched organism catalogue. It combines a small fish preview set, a large supplier-derived research-candidate set, plant previews and unrelated food/chemistry/learning content. Research candidates are not complete profiles and must not be used for stocking or compatibility advice.

This document records the evidence visible in the current GitHub repository. Where source inventories conflict or cannot yet be reconciled at taxon level, the count is explicitly marked provisional.

## 1. Repository-level inventory

The GitHub recursive tree for `main` returned 134 tracked files in total. Of these, 75 Markdown files are under `research/catalogue/`. The catalogue research area includes:

- A master catalogue intake register.
- Freshwater, brackish, marine and catfish research queues/registers.
- Six existing FishProfile inventory reports.
- Sixteen master-intake verified batches, plus the separate Batch 001 and Batch 002 organism-information files.
- Supplier comparison and quick-lookup documents.
- Thirty-five supplier verified-lookup batches.
- Three AZOO batches, one QPS-only batch, and one recovered-supplier batch.
- Pleco L-number reference material and the water-type taxonomy matrix.

The above are **source documents and research work units**, not 75 batches of unique species. Many contain the same organisms under different source names, synonyms, batches or supplier labels.

## 2. Supplier source reconciliation

The supplier comparison register reports:

| Source | Distinct printed scientific-name strings |
|---|---:|
| Aqua Marindo | 351 |
| QPS Thailand | 163 |
| Exact printed-name overlap | 48 |
| Aqua-only exact strings | 303 |
| QPS-only exact strings | 115 |
| Combined exact-string union | 466 |

The 466 figure is a union of exact printed-name strings, not a count of accepted taxa. It needs normalization for synonyms, spelling errors, genus-only labels, trade names, localities, grades and colour forms. The 48 exact overlaps are not additional organisms. Supplier lists are discovery evidence only; stock rows, prices and availability must never become public app content.

The AZOO Taiwan and recovered supplier documents add further discovery material. They overlap with the Aqua Marindo/QPS lists and with the subsequent lookup batches. Their entries must be mapped to the same canonical identity where appropriate, not added blindly.

## 3. App-connected source data found on main

### 3.1 Fish preview module

- File: `src/data/fish-preview.ts`
- Current source contains 7 fish preview records.
- These are explicitly labelled research previews, not completed or published profiles.
- The preview schema contains core husbandry fields, but does not provide the complete reproduction, detailed compatibility, conservation/legal and field-level evidence dossier required by the project.

### 3.2 Research-candidate module

- File: `src/data/catalogue-research.ts`
- The current source contains 637 inline candidate object records (counted from object declarations beginning with `{ id:`).
- The category labels in those records include Fish and Snails and molluscs. The current source scan found 615 Fish category declarations and 23 Snails and molluscs declarations, with a one-record difference from the object count requiring exact parser-based reconciliation.
- No Crustaceans category was found in the candidate record declarations scanned. This does not mean the project has no shrimp/crustacean research elsewhere; it means the canonical candidate module is not currently representing that scope consistently.
- Candidate records carry supplier/research summaries and cautions. They are not complete care profiles and must not be treated as stocking recommendations.
- A prior progress snapshot referred to 617 candidates. The current raw source scan yields 637 candidate object declarations. This is a material count discrepancy; the 637 raw declaration count is provisional until a parser validates the TypeScript structure and checks duplicate IDs.

### 3.3 Plant module — discrepancy corrected

- File: `src/data/plant-catalogue.ts`
- The file declares **17** arrays named `FRESHWATER_PLANT_BATCH_01` through `FRESHWATER_PLANT_BATCH_17`.
- Each array contains **exactly 20 entries**. Batches 01–02 use literal object records; batches 03–17 use `makePlant(..., batchNumber)` calls. The earlier raw scan counted only explicit `id:` and `commonName:` object properties and therefore missed the generated `makePlant` entries.
- Correct source total: **340 batch entries** (17 × 20).
- Extracting scientific names from all 17 array blocks yields **338 distinct exact scientific-name strings**, with two repeated names:
  - `Leptodictyum riparium`: IDs `leptodictyum-riparium` and `leptodictyum-riparium-var`.
  - `Salvinia cucullata`: IDs `salvinia-cucullata` and `salvinia-cucullata-var`.
- These are duplicate-name candidates, not automatically confirmed duplicate taxa: the suffix `var` may encode a form/cultivar distinction. Preserve both intake records until their intended taxonomic rank and trade identity are checked. Do not delete or merge based on string equality alone.
- The previous claim that the source contains only 40 plants was wrong. The earlier register's claim of 140 entries in batches 01–07 is consistent with the current source (7 × 20 = 140).
- All 340 are research-preview records, not completed plant profiles. The source file reports zero completed plant profiles. The total 340 is a source-entry count, not 340 fully researched, verified, aquarium-suitable or legally cleared species.

### 3.4 Canonical application read model

- File: `src/data/aquarium-catalog.ts`
- It imports fish previews, research candidates, plant batches 01–17, food/chemistry products and learning guides.
- It combines these into `AQUARIUM_CATALOG`, then derives filtered public read collections.
- It reports `completedProfiles: 0` and `completedPlantProfiles: 0` as hard-coded counts.
- This is a unified read model for heterogeneous records, not yet a single canonical organism dossier model. Its `species` records are sourced from fish previews, and its research candidates remain a separate kind.
- The type file `src/domain/catalogue.ts` defines a more appropriate lifecycle/evidence/water-suitability model, but the presence of types alone does not prove that the records have been migrated to it.

## 4. Historical FishProfile inventory

The repository contains six files named `verified-fishprofile-inventory-batch-01.md` through `batch-06.md`. The prior audit summary reports 114 FishProfile records, all drafts and none published. This count is retained as a **historical audited count pending a fresh query/reconciliation against the current live data source**. These FishProfile records must remain distinct from the 7 fish preview records, 637 candidate object declarations and supplier intake names.

No FishProfile should be silently merged into the GitHub preview catalogue merely because its name matches. Reconcile by accepted scientific identity, preserve existing record IDs and lifecycle state, and identify conflicting content.

## 5. Master-intake organism batches

The current repository contains:
- Batch 001 organism information: 20 numbered entries (17 fish and 3 invertebrates in the previous audited breakdown).
- Batch 002 organism information: 50 numbered entries.
- Sixteen separate `verified-batch-XX.md` master-intake research files.

These are research/intake documents. The word “verified” in a filename is not sufficient evidence that every field in every entry is verified or that the entry is a complete profile. Batch 001 and Batch 002 are not additive to the supplier source union or lookup batch counts; their identities overlap with the same supplier lists and research records.

Batch 002's current UI parser and display flow have already been identified as defective/inadequate. Its markdown record count does not prove that the app shows 50 complete profiles.

## 6. Supplier lookup research batches

The source tree contains:
- 35 `verified-lookup-batch-XX.md` supplier lookup files.
- 3 AZOO-specific batches.
- 1 QPS-only batch.
- 1 recovered-supplier batch.
- 1 supplier quick-lookup file.
- 1 AZOO Taiwan shipping quick-lookup file.
- 1 Aqua Marindo vs QPS difference register.

These files are overlapping research work units. Some include species-specific findings; others contain short decisions, identity holds, caution notes or references. They are not equivalent in depth and cannot be treated as completed profiles. Their contents require per-entry reconciliation, not a sum of batch headings.

## 7. Duplicate and identity normalization risks

The source material itself documents:
- Accepted-name changes and older combinations (e.g. Corydoras-group genera and other catfish combinations).
- Synonyms and spelling variants.
- Genus-only supplier labels such as `sp.`.
- L-number and CW-number trade identifiers.
- Locality forms, colour morphs, grades and supplier trade names.
- Uncertain or misapplied supplier identities.

Rules for reconciliation:
1. One canonical record per accepted taxon where identity is resolved.
2. Synonyms, former combinations and spelling variants become aliases, not duplicate species.
3. L-numbers/CW-numbers/locality and colour forms are retained as linked trade-form or identity notes where appropriate; do not force them into a species-level identity without evidence.
4. Genus-only and uncertain supplier labels remain identity holds until resolved.
5. If two supplier labels may represent different species, do not merge them merely because the names are similar.
6. Preserve the original supplier/source label and provenance on every intake row.

## 8. Water-type and organism-group gaps

The taxonomy matrix correctly distinguishes directory membership from evidence-based water suitability and keeps corals and anemones separate. However, the candidate data module currently has no Crustaceans candidate category in the scan, and the main app candidate inventory is heavily fish-weighted.

The full scope must be represented and reconciled independently:
- Freshwater, brackish and marine fish.
- Freshwater/brackish/marine shrimp where supported.
- Crayfish, crabs and other crustaceans.
- Freshwater, brackish and marine snails/molluscs.
- Freshwater aquatic plants, pond/marginal plants, marine algae and seagrasses.
- Soft, LPS, SPS and other validated coral groups.
- Anemones as a separate marine group.
- Other aquatic invertebrates.

No record should appear under a water type until species-specific suitability (including life-stage/salinity requirements where relevant) is evidenced.

## 9. Reconciled status categories

Every intake row must be assigned exactly one current reconciliation outcome:
- **Mapped to existing canonical organism** — identity and canonical ID confirmed.
- **New canonical research candidate required** — distinct identity, not yet represented.
- **Synonym/alias mapped** — same taxon; preserve the original source label.
- **Trade form/locality/variant linked** — not a new species unless evidence supports it.
- **Identity hold** — insufficient or conflicting identification.
- **Duplicate intake row** — same source item/record repeated; retain provenance.
- **Out of scope / excluded** — only with explicit reason.
- **Not yet reviewed** — no identity decision made.

Each canonical organism then has independent statuses for research completeness, evidence quality, water suitability, South African legal/conservation review, image rights and publication lifecycle.

## 10. Confirmed defects and required corrections

| ID | Defect | Required correction |
|---|---|---|
| REC-001 | Supplier counts and lookup batch counts can be mistaken for unique taxa | Build row-level source-to-canonical crosswalk; never sum overlapping batches |
| REC-002 | 617 prior candidate count conflicts with 637 raw object declarations | AST/parser count, duplicate-ID scan and category reconciliation |
| REC-003 | Plant batch imports 01–17 conflict with raw scan of 40 IDs and batch values mostly 1–3 | Extract every exported array and reconcile against source files/register |
| REC-004 | Candidate data has no explicit Crustaceans category in current scan | Reconcile shrimp/crayfish/crab source rows and add canonical group classification |
| REC-005 | 7 fish previews are not equivalent to the 114 historical FishProfile drafts | Keep separate lifecycle inventories and crosswalk by accepted identity |
| REC-006 | Markdown batches are not canonical structured profiles | Migrate researched facts into structured organism records with provenance |
| REC-007 | Batch 002 UI parser/display defect | Fix parser, but do not use markdown as final catalogue database |
| REC-008 | Long cards/outbound source links fail the requested UX | Compact directory and focused in-app profile detail with next/previous navigation |
| REC-009 | Water-type membership and biological suitability can be confused | Separate directory placement from evidenced suitability per water type |
| REC-010 | “Verified” batch labels overstate uneven field-level evidence | Assess each fact/profile field and retain conflicts/unknowns |

## 11. Next reconciliation deliverables

The next pass must produce machine-readable ledgers, not only narrative totals:

1. `source-intake-ledger.csv`: one row per original supplier/source label, retaining source file, batch, line/row reference and exact label.
2. `canonical-organism-crosswalk.csv`: each intake row mapped to a canonical ID or explicit hold/duplicate status.
3. `existing-records-ledger.csv`: all 114 (or freshly verified count) FishProfile IDs, 7 preview records, all research candidates and all plant records, with lifecycle and source module.
4. `unresolved-identity-register.md`: genus-only labels, uncertain species, synonym conflicts and locality/trade-form holds.
5. `coverage-gap-register.md`: organisms and groups absent or materially underrepresented in the app.

These ledgers must be generated from parsed source content and cross-checked; no count is accepted from a heading alone.

## 12. Completion status

**Reconciliation is not complete.** The repository-wide file inventory and key module inspection are complete for the paths listed above, but row-level matching of all supplier, research and existing profile records has not yet been completed. The material discrepancies in REC-002 and REC-003 must be resolved before claiming a reconciled unique-organism count.

No live-app changes or deployments are made by this report. The work remains on `catalogue-rebuild` until reconciled data and acceptance tests are ready.

## 13. Parsed source-to-candidate comparison (additional check)

A line-level parse of the current `src/data/catalogue-research.ts` and the supplier difference register was completed after the initial inventory:

- Candidate records parsed from object declarations: **637**.
- Candidate records with a scientific-name field: **637**.
- Parsed category distribution: **614 Fish**, **23 Snails and molluscs**, **0 Crustaceans**.
- Distinct supplier scientific-name strings extracted from the difference register: **466**.
- Exact scientific-name string matches between the supplier union and candidate records: **26**.

This low exact-match count is **not** proof that only 26 supplier organisms exist in the candidate data. The supplier register contains older taxonomic combinations, genus-only labels, misspellings and other identity variants, while candidate records may use accepted names. It does, however, demonstrate that the two sources are not yet reconciled. A synonym-aware taxonomic crosswalk is required; do not force fuzzy matches into canonical identities.

Examples of exact supplier labels not found as exact scientific-name strings in the candidate module include `Atyopsis moluccensis`, `Betta splendens`, `Clea helena`, `Corydoras aeneus`, `Danio margaritatus`, `Hyphessobrycon amandae`, `Paracheirodon innesi` and `Hypancistrus sp`. Each requires a deliberate match/alias/hold decision against the full candidate list and the verified research batches.

The prior statement of 617 candidates is superseded by this parsed count of 637 object declarations on the inspected `main` source. The 637 count itself remains a raw candidate-record count, not a unique accepted-taxon count.

## 14. Plant source parsing method and evidence review

The discrepancy was resolved by parsing the body of each named exported batch array, rather than counting only literal `id:` properties. The parser counted both literal records and `makePlant(..., batch)` factory calls within each array. Results:

| Batch | Entries |
|---|---:|
| 01 | 20 |
| 02 | 20 |
| 03 | 20 |
| 04 | 20 |
| 05 | 20 |
| 06 | 20 |
| 07 | 20 |
| 08 | 20 |
| 09 | 20 |
| 10 | 20 |
| 11 | 20 |
| 12 | 20 |
| 13 | 20 |
| 14 | 20 |
| 15 | 20 |
| 16 | 20 |
| 17 | 20 |
| **Total** | **340** |

The 40-record raw scan was a parser-method error, not missing batches. The corrected 340-entry count is now the comparison baseline for plant intake and app coverage.

### Research standard and source limitations

Kew's Plants of the World Online (POWO) uses the World Checklist of Vascular Plants as a names backbone, includes accepted names and synonymy, and updates its names/geography dataset regularly. Kew also cautions that POWO is advisory and taxonomic changes may be missed or require interpretation. Therefore it is a taxonomic authority, not an aquarium-care or South African legal authority.

SANBI's South African National Plant Checklist is the regional checklist reference for plants occurring in South Africa. It must be used to check native occurrence and names, not to infer that an introduced aquarium plant is legal or safe.

South African biosecurity must be checked independently. SANBI's invasive-plant alerts identify, for example, Hydrilla verticillata and Cabomba caroliniana as proposed NEMBA category 1a plants. This is a high-risk warning requiring current legal-list verification, not permission to sell, possess, propagate, import or release them. Other plants require their own species-level legal review; a generic pending note is not a completed clearance.

### Immediate plant research quality result

- Batches 01–02 contain more developed species-specific notes and named aquarium-trade evidence, but still need fact-by-fact verification, legal review and image rights.
- Batches 03–17 are mostly generated preliminary candidate records. Their shared template currently uses generic growth form, placement, growth rate, light, CO2, height, planting and propagation placeholders, and the Kew homepage as a taxonomy starting point. Those are **not** species-specific care findings.
- Thus 340 entries are populated in source code, but only the first 40 appear to have the older hand-written preview format; the remaining 300 are not viable care profiles yet.
- No plant should be promoted to a recommended aquarium plant until its natural growth form (fully submerged, amphibious, floating, marginal, bog/wetland, or terrestrial), ability to persist submerged, practical aquarium care, propagation, and legal/biosecurity status are individually established.
- The app must not show an external source link as the main way to obtain the plant information. The profile should display researched content internally. Source provenance can be stored in the record and made available as non-navigating citations/attribution, without sending users away from AA.

### Image requirement

All 340 plant entries need an individual, correctly identified image before being presented as illustrated profiles. No generic species collage, guessed AI depiction, or reused image should be attached to multiple taxa as if it were a verified photograph. For each image, record exact taxon/form, photographer/creator, source, licence/permission, attribution text and review status. If a suitable rights-cleared image is not yet available, show a clearly labelled image-pending placeholder; do not publish an unlicensed or misidentified image. This image inventory has not yet been completed.
