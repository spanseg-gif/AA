# Aquarium Adventures — Original Register Reconciliation

**Purpose:** Preserve the original Master Change Register v1.20 and reconcile it with the rebuilt controlling register v2.0 and subsequent user-approved clarifications.

## Source documents and authority

1. `docs/archive/MASTER_CHANGE_REGISTER_v1.20.md` is the preserved original source register, dated 17 December 2026. Its original text is archived unchanged, with a labelled Part S audit-reconciliation addendum added 24 December 2026, and it must not be overwritten.
2. `docs/MASTER_REGISTER.md` is the current controlling requirements register; its current version is 2.4 (24 December 2026).
3. Supporting registers (pages, defects, roadmap, tests, data dictionary, research standards and Base44 audit) operationalise the controlling requirements.
4. Later explicit user instructions supersede earlier conflicting details. Historical requirements remain recorded here so that changes are traceable.
5. Assistant suggestions do not become confirmed requirements unless the user approves them.

## Reconciliation decisions

| Topic | Original v1.20 | Later/current direction | Reconciliation |
|---|---|---|---|
| Homepage primary selections | Exact final four main buttons and order were unresolved in the original v1.20 record. | Exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water. Food is a separate South African food section; Chemistry is a separate knowledge/tool area, not part of cycling. | The three water types are the only homepage water-type entry points. Food remains separate; Chemistry remains a separate area. This 24 December direction supersedes the historical five-selection wording below. |
| Crustaceans vs Shrimp | Main directory should be Crustaceans, with Shrimp, Crayfish, Crabs and Other Crustaceans. | Crustaceans is a catalogue category under applicable water types; it is not a homepage water-type entry point. | Keep Shrimp, Crayfish, Crabs and Other under the Crustaceans category without adding a separate homepage tile. |
| Fish hierarchy | Fish → Freshwater, Saltwater, Brackish. | Still required. | Retain exactly these three primary fish water-type divisions. |
| Plants and Snails | Dedicated directories; research freshwater, marine and brackish distinctions. | Must also appear under each applicable water type. | Keep their own homepage directories and cross-list the same canonical records under relevant water-type views. No duplicate species records. |
| Marine corals | Not fully specified in v1.20. | Marine must include corals. | Add Coral groups under Marine: Soft, LPS, SPS and other validated groups. Keep anemones separate. |
| Chemistry | Chemistry/water type and parameter education. | Chemistry is a separate knowledge/tool area; cycling guidance belongs under Beginner Setups in My Aquarium, not Chemistry. | Keep Chemistry separate from the three water-type entry points and do not place cycling there. |
| Research and release | Research and publication should continue in parallel; publish sufficiently verified profiles progressively. | Catalogue can be release-ready while research continues indefinitely. | Track finite release readiness separately from ongoing research. Do not wait for all possible research before release. |
| My Aquarium | Multiple tank information and inhabitant management; user had confirmed existing functionality worked. | Each tank has its own detailed workspace and records. | Preserve the existing Base44 behaviour during audit/migration. Build isolated tank workspaces in GitHub; do not claim data persistence until implemented and tested. |
| Beginner Setups | Accepted guided startup sequence. | Must live under My Aquarium, not as a sixth homepage tile. | Keep it nested under My Aquarium. |
| Marketplace | Private development, complete public invisibility while inactive; monthly subscription/no commission current direction, but several prices and scope decisions remain open. | Must remain entirely hidden/inaccessible until deliberate approval. | Keep server-side feature gating. Preserve proposed prices as proposals, not active approved pricing. |
| Fault Finding | Detailed observation-led, timeline-aware, optional-readings diagnostic workflow. | Whole-app Fault Finding / Problem Solver remains required. | Retain the detailed v1.20 workflow; do not reduce it to a static symptom list. |
| Additional requested page | v1.20 does not identify the separately mentioned new page. | P-037 remains open pending the original page description. | Keep P-037 unresolved. Do not invent a page or close the item based on this register. |

## Historical Base44 facts — not current totals

The v1.20 source register contains observations from different audit dates:
- 114 FishProfile records, all drafts and none published at the 16 December 2026 audit.
- 12 shrimp CatalogueEntry research candidates.
- A later update reported 17 published freshwater profiles and 3 Chemistry entries.
- 29 fish groups were previously reported.
- Seven profile photos were reported missing.
- Five catalogue batches were previously supplied and need reconciliation.
- Aqua Marindo parts 1, 2, 4 and 5 were available in earlier working context; part 3 was unverified.
- Base44 app version `0f2daed410a35ebd989fc32aecd8d36030b6ff33` was the last version recorded in v1.20 and may be stale.
- Base44 integration credits were recorded as exhausted on 17 December 2026.

These are historical checkpoints, not a current verified state. Recount and inspect the live Base44 app before using them as current facts. Do not combine counts from different audit dates.

## Original requirements retained in the supporting documentation

The following detailed requirements from v1.20 must remain represented, even where the newer master register summarises them:
- Fish-first water-type hierarchy and Catfish/Cichlid subcategory decisions.
- Crustaceans parent directory and supplier-name identification safeguards.
- Detailed aquarium dimensions, footprint and adult-size suitability.
- Beginner setup sequence, fish-first planning and cycling.
- Species profile structure and image rights.
- AI catalogue-first search, external research separation and uncertainty.
- Research provenance, source conflict handling, publication workflow and batch reconciliation.
- Public and tank-specific compatibility reasoning.
- My Aquarium inhabitants including live plants; tank calculator and water/additive history.
- Observation-led Fault Finding with timelines, optional readings, ranked causes and safe immediate actions.
- Food and nutrition coverage.
- Marketplace seller types, listing types, WhatsApp, AA Inbox, supplier document processing and private-address protections.
- Current monthly/no-commission direction while preserving undecided prices and historical proposals.
- User recovery, admin roles, audit trails, exceptional account deletion and privacy.
- Base44 change procedure, rollback and testing controls.

## Current GitHub implementation checkpoint

As of this reconciliation commit:
- Original v1.20 has been archived.
- The homepage now renders the five agreed primary selections.
- Global navigation includes My Aquarium and Fault Finding outside the three water-type entry points.
- Fish, Plants and Snails directory views begin with water-type selection.
- The Shrimp entry exposes the wider Crustaceans grouping.
- Chemistry has water-environment and parameter-topic navigation, including a marine organism list with coral groups and separate anemones.
- These are navigation and information-architecture foundations only. There are no connected species records, no persistent My Aquarium data, no live AI search, no diagnostic engine and no verified production backend yet.
- No Base44 migration or production cutover has occurred.

## Reconciliation workflow

For each new original register or historical discussion:
1. Preserve the source unchanged with date/version.
2. Compare each requirement against the current master and supporting registers.
3. Classify it as retained, superseded by a later user decision, unresolved, or newly added.
4. Update the correct supporting documents and tests.
5. Record the change and evidence.
6. Never mark implementation complete solely because the documentation was updated.


## 20 December 2026 — register and implementation follow-up

- The controlling requirements document is `docs/MASTER_REGISTER.md`, now version 2.2. The original `MASTER_CHANGE_REGISTER_v1.20.md` remains preserved as a historical source and is not the current controlling register.
- Batch 001 received the concise reproduction and care/compatibility fields for all 20 records. Research candidates, identity holds and completed profiles remain separate.
- The Batch 001 fish-directory visibility defect is recorded as DEF-020. A later source-path inspection found that the declared `BATCH_001_FISH_SECTIONS` mapping is unused by the fish-directory rendering path. The separate Research Library display does not resolve the defect. The previous fix claim is withdrawn; DEF-020 remains OPEN. Build/deployment success for `ce6a0d2` proves deployment only, not directory visibility.
- The 24 December homepage decision is exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water. Food is separate; Chemistry is a separate knowledge/tool area.


## 20 December 2026 — correction after source-path verification

- Master Register advanced to v2.2 to correct the Batch 001 visibility status and align supporting records.
- The mapping constant for Batch 001 fish exists in `src/App.tsx`, but the fish-directory UI does not consume it. The records are accessible in the separate Research Library component only.
- DEF-020 is OPEN. A real browse-path integration and manual mobile/desktop retest are required.
- Current homepage primary selections were verified directly in `src/App.tsx`: Fresh Water, Marine Water, Brackish Water, Chemistry and Food.
- Commit `a140f70364e986b8658d947f7969a9af5efb975e` has a successful build; its deployment was in progress when checked.


## 24 December 2026 — current homepage decision supersedes earlier layout

The current user-approved structure is exactly three water-type entry points: Fresh Water, Marine Water and Brackish Water. Food remains a separate South African food section. Chemistry remains a separate knowledge/tool area and must not contain the cycling journey; beginner cycling guidance belongs under My Aquarium → Beginner Setups. Marine includes corals. This decision supersedes earlier five-selection wording preserved in historical notes.
