# Aquarium Adventures — Catalogue Rebuild Plan

**Branch:** `catalogue-rebuild`  
**Baseline:** `main` at `4a4a981f65bf064dd6934e5471de9324307aa16f`  
**Status:** Rebuild initiated; no existing records are assumed complete.

## 1. Objective

Rebuild the organism research and population workflow so Aquarium Adventures contains useful, internally readable organism information. Source websites are evidence references, not the user-facing destination for basic care information. A source link may be retained for transparency, but the app must display the researched facts itself.

The scope includes freshwater, brackish and marine fish; aquatic plants and algae; shrimp, crayfish, crabs and other crustaceans; snails and other molluscs; corals; anemones; and other relevant aquatic invertebrates.

## 2. Baseline defects confirmed on 2026-12-20

1. Organism information is split across multiple stores: `fish-preview.ts`, `catalogue-research.ts`, `plant-catalogue.ts`, the canonical `aquarium-catalog.ts` read model, and separate markdown intake batches.
2. Research candidates, previews, draft profiles and published profiles are not yet a single consistent profile lifecycle.
3. Batch 002's parser in `src/App.tsx` uses over-escaped regular expressions (`\\d` and `\\*` inside regex literals), which do not match the markdown headings as intended. The displayed count may therefore be zero even though the heading says 50.
4. Batch 002 currently renders long, scroll-heavy accordion cards in Research Library rather than a compact organism directory with a focused profile view.
5. General catalogue candidate cards can show only a summary, missing water type, and an outbound source link. This does not meet the requirement to show useful researched information inside the app.
6. Existing research files contain generic fallback statements and repeated unconfirmed fields. Those must not be mistaken for species-specific evidence.
7. Existing register records seven plant batches (140 previews) with zero completed profiles. This is a status snapshot, not evidence that all 140 are verified.
8. The current app has not passed manual mobile/desktop acceptance for these catalogue flows.

## 3. Rebuild principles

- Keep one canonical record per taxon. Store common names, scientific names, accepted synonyms, trade aliases and spelling variants on that record.
- Common name is the primary user-facing label; scientific name is supporting identification.
- Separate identity confidence, evidence strength, research completeness, legal review, image-rights review and publication status. Never collapse these into one status.
- A research candidate is not a complete care profile and cannot drive stocking or compatibility advice.
- Unknown values remain explicitly unknown. Never fill gaps with genus/family assumptions or generic filler.
- Keep original intake IDs, batch numbers and source provenance so no submitted item is silently lost.
- Do not delete historic intake files until every item is reconciled to a canonical record or an explicitly documented hold/duplicate.
- Keep source citations attached to individual facts or sections where practical, with access date and evidence notes.
- Verify South African legal, invasive-species, conservation and sourcing concerns before presenting acquisition, possession, import, trade or release guidance.
- Do not display an image unless its source, attribution and licence/permission are recorded and checked.

## 4. Minimum organism profile

Every animal profile should address, where applicable:

### Identity and natural history
- Common name, accepted scientific name, synonyms and trade-name aliases
- Taxonomic placement and identity confidence
- Native range, distribution and habitat/biotope
- Freshwater, brackish, marine or context-dependent water type
- Adult size (state standard/total length or other measure), lifespan where supported
- Natural behaviour, activity, social structure and adult group needs

### Aquarium care
- Temperature, pH, hardness/salinity and other material parameters, with evidence and caveats
- Minimum practical tank dimensions/footprint and volume where evidence supports it
- Flow, oxygenation, substrate, aquascape, shelter, lighting and environmental enrichment
- Diet and feeding behaviour
- Difficulty and the reasons behind it
- Common husbandry problems and prevention

### Reproduction
- Reproductive mode and breeding conditions
- Eggs, larvae, fry or other young; development and special life-cycle stages
- Parental care and aggression/risks to tankmates
- Captive breeding feasibility and any special larval food/water requirements

### Care and compatibility
- Community suitability: Yes / Conditional / No, with a reason
- Suitable tankmates and incompatible species/groups, with context
- Predation, aggression, fin-nipping, territoriality, hybridisation and competition risks
- Explain context-dependent compatibility; do not create universal pairwise rulings without conditions

### Risk and evidence
- Conservation status and wild-capture/sourcing concerns
- South African legal/biosecurity/invasive status, with jurisdiction and date
- Disease/health concerns only where reliable species-specific evidence exists
- Sources, evidence strength, unresolved conflicts and last-reviewed date

For plants, corals, anemones and other organisms, use equivalent domain-specific sections rather than forcing fish-only fields.

## 5. Research evidence hierarchy

Use the source best suited to each claim; no single source is authoritative for every field.

- Taxonomy: Eschmeyer's Catalog of Fishes for fishes; relevant current taxonomic registries/revisions for other groups.
- Fish biology and distribution: FishBase, primary literature, regional faunal works and museum records.
- South African biodiversity/conservation: SANBI, SAIAB, FBIS, IUCN and relevant provincial/national authorities.
- Practical aquarium husbandry: species-specific specialist sources and reputable breeding/husbandry literature; corroborate material values where sources conflict.
- Plants: recognised botanical databases, specialist aquatic plant growers and primary literature.
- Marine invertebrates/corals: specialist scientific literature, taxonomic databases and established husbandry references.
- Legal status: current South African legislation, regulations, official lists and competent authority guidance. Older guides are leads, not current legal confirmation.

## 6. Research and population workflow

1. Inventory every intake source and every existing canonical/preview/candidate record.
2. Reconcile records by scientific identity; retain uncertain supplier labels as identity holds.
3. Build a master queue with a stable ID, group, water type, source provenance and status.
4. Research one organism at a time (or a small reviewable batch), capturing field-level evidence and conflicts.
5. Populate canonical structured records; do not merely add markdown cards or external links.
6. Validate schema, duplicates, missing fields, unsupported values, water-type placement and safety/legal flags.
7. Render compact browse lists and a focused profile detail view; provide next/previous navigation and search.
8. Test mobile and desktop, including all organism groups and no-result/identity-hold cases.
9. Publish only after documented review and acceptance tests.

## 7. User experience requirements

- Compact, scannable organism lists; do not make users scroll through full profiles to reach the next organism.
- Selecting an organism opens its own focused information view, with clear back-to-list and previous/next navigation.
- The app itself displays care, reproduction and compatibility information. External sources are optional evidence links only.
- Search accepts common names, scientific names, synonyms and spelling variants without duplicate records.
- Preliminary, identity-hold, legal-hold and published statuses must be obvious and must not imply suitability.
- On mobile, prioritise key information and collapsible sections; avoid excessively long stacked cards.

## 8. Completion gates

No batch is called complete because a file exists, a count is printed, a build passes or a deployment succeeds.

A batch is complete only when:
- Every intake item is accounted for (canonical record, duplicate mapping, identity hold or documented exclusion).
- Required profile fields are researched or explicitly marked unknown/not applicable with a reason.
- Key claims have traceable sources and conflicting evidence is documented.
- Legal/conservation/image-rights checks are separately recorded.
- Canonical app records display the researched information in the app.
- Automated data checks pass.
- Manual mobile and desktop acceptance tests pass.
- Exact commit and deployment are verified.

## 9. First work packages

- **RB-001 — Intake reconciliation:** inventory all batches, previews, candidates and canonical records; produce item-level reconciliation.
- **RB-002 — Canonical schema:** define one structured organism profile and independent status/evidence fields.
- **RB-003 — Directory/profile UX:** compact lists, search, focused details, next/previous navigation.
- **RB-004 — Batch parser correction:** fix and test markdown intake parser only as a temporary safeguard; markdown batches are not the final canonical catalogue.
- **RB-005 — Research pilot:** complete a small representative set across fish, plants and invertebrates to validate the standard before scaling.
- **RB-006 — Full population:** proceed through the reconciled queue with auditable batches and no arbitrary total cap.
