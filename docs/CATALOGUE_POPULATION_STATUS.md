# Aquarium Adventures — catalogue population status

Last checked: 20 December 2026  
Working source: GitHub `spanseg-gif/AA`, branch `main`  
Tracking method: stable record IDs; no batch-number dependency.

## Aquarium-only inclusion audit — 22 December 2026

- **Rule:** every visible organism must be suitable for responsible keeping in a freshwater, brackish or marine aquarium. Items requiring a land-based habitat or a paludarium are outside AA's catalogue scope.
- **Completed exclusions:** removed the Atlantic mudskipper (*Periophthalmus barbarus*) because its care record specifies an extensive land/mudflat paludarium; withheld two marine-snail candidates whose records explicitly say aquarium suitability/stocking advice is not established; withheld Waterblommetjie (*Aponogeton distachyos*) and Brookweed (*Samolus valerandi*) because the stored plant records describe pond/marginal or emersed growth rather than reliable permanent submerged aquarium culture.
- **Navigation cleanup:** removed the Mudskippers fish subcategory so the out-of-scope group is not offered as a catalogue destination.
- **Source-fragment cleanup:** excluded Base44 source record `6b229f637a3bf58651461bab` from the public catalogue. It is an unresolved mixed fish fragment containing a mudskipper reference, not one identifiable aquarium species. The original source remains preserved in the raw migration archive.
- **Commits:** `b9aa022611c7b7452bea915fcd4c529915fecb2e` (freshwater taxonomy); `731d03628d85c8ab93c9975f759859e0ff4a3704` (mudskipper candidate); `d956c6a23c82f33baa2248c54d34393ebd8cd29e` (mixed source fragment); `93f289d9e3efb6296932b25413a92cb7399b73f9` (brackish navigation cleanup); `543d07b921ae37c052ae382d04aaf12d83120bf0` (additional candidate and plant exclusions).
- **Status:** Implemented, build and live verification pending. This is the first confirmed exclusion pass, not a claim that the entire catalogue has been audited. Fish, crustaceans, molluscs and plants still require record-by-record suitability review; amphibious plants are not automatically excluded if they can genuinely grow submerged in an aquarium.

## Live repository inventory

| Record set | Current records | Populated research drafts | Published profiles |
|---|---:|---:|---:|
| Fish research candidates | 614 | 5 | 0 |
| Snail and mollusc research candidates | 23 | 0 | 0 |
| Existing fish preview records | 7 | 7 | 0 |
| Aquatic plant research records | 340 | 0 | 0 |
| **Total across these separate record sets** | **984** | **12** | **0** |

The 637 candidate records are 614 fish and 23 snail/mollusc records. The seven fish previews are separate from those 637 candidates. Plant records are a separate set. These counts are record counts, not a claim that every record is a confirmed distinct species.

## Species photograph loading — current implementation

- Every organism research-candidate card now includes an individual photograph area.
- Existing curated image records are used first.
- When no curated image is stored, the card attempts an exact scientific-name Wikipedia image, then an exact scientific-name Wikimedia Commons file match.
- If those sources do not return a match, the card checks matching product photographs from Glass & Gill and Aqua Express using common name, scientific name and recorded aliases.
- The lookup is lazy-loaded as cards enter view, so the directory does not request hundreds of images before they are needed.
- Photo credits and licence notes are shown on the card. Retailer photographs are explicitly marked as retailer images whose reuse permission has not been confirmed; these need rights clearance before a commercial release.
- This is a live image-matching mechanism, not proof that all 637 images have already resolved. A card shows a no-photo message rather than a mismatched species image when no reliable match loads.

## 637-candidate directory listing — current implementation

The full source candidate array contains **637 individual records**: **614 fish** and **23 snails/molluscs**. The source records remain research candidates, not completed care dossiers.

- Fish candidates were already rendered as individual cards under their researched fish groups.
- On 20 December 2026, the Snails and Molluscs directory was connected to the same candidate-card renderer so its 23 candidate records can also be listed under their assigned subcategories.
- Candidate cards preserve common name, scientific name, summary, caution, and any available research notes/profile/image data. They do not display clickable external source websites.
- Existing detailed candidate dossiers remain limited to the five entries listed below. The remaining candidates must not be represented as fully researched or safe stocking recommendations merely because they are listed.
- The current code change is commit `6e0ea2c4c16361336f87b8a561b20e829b744a2b`. No GitHub Actions run or combined status was returned for this commit at the time of this check, so build and live-preview verification remain pending.

## Existing 114 FishProfile inventory — found in GitHub

The 114-row inventory is already preserved on `main` in six reconciliation files:
- `research/catalogue/fish/verified-fishprofile-inventory-batch-01.md` — rows 1–20
- `research/catalogue/fish/verified-fishprofile-inventory-batch-02.md` — rows 21–40
- `research/catalogue/fish/verified-fishprofile-inventory-batch-03.md` — rows 41–60
- `research/catalogue/fish/verified-fishprofile-inventory-batch-04.md` — rows 61–80
- `research/catalogue/fish/verified-fishprofile-inventory-batch-05.md` — rows 81–100
- `research/catalogue/fish/verified-fishprofile-inventory-batch-06.md` — rows 101–114

Verified total: **114/114 inventory rows**. These are reconciliation records, not 114 confirmed distinct species and not 114 completed app dossiers. The first batch also includes plants, invertebrates and marine entries, so the old `FishProfile` label must not be used to classify every row as a fish species.

Reconciliation decisions across the 114 rows: **40 new candidate additions**, **31 existing records reused/enriched/canonicalised**, **4 variety/morph aliases to merge into canonical records**, and **39 held as unresolved, conservation-sensitive, identity-ambiguous or otherwise not safe to add as confirmed species**. All 114 source labels and decisions remain recorded; flagged items are retained as research holds rather than discarded.

Important distinction: the six files preserve the 114-row inventory and the research decisions made against those records. They do not prove that the original full profile bodies, images or every prior research note have been migrated into standalone app-ready dossiers. That content migration and profile-by-profile verification remain open. Do not claim 114 complete profiles until those individual dossiers have actually been checked and populated.

## Populated fish drafts

### Existing fish previews
- `poecilia-reticulata` — Guppy
- `paracheirodon-innesi` — Neon tetra
- `betta-splendens` — Betta
- `xiphophorus-maculatus` — Platy
- `danio-rerio` — Zebra danio
- `osteogaster-aenea` — Bronze cory
- `puntius-titteya` — Cherry barb

### Candidate records with an individual photo and detailed draft
- `apteronotus-albifrons` — Black ghost knifefish
- `astronotus-ocellatus` — Oscar
- `aulonocara-stuartgranti` — Grant's peacock
- `botia-lohachata` — Reticulate / Pakistani loach
- `epalzeorhynchos-bicolor` — Red-tail black shark

Each populated draft has identification, origin, habitat, aquarium requirements, suitable tankmates, incompatible species, common problems, a Yes/Conditional/No community-suitability judgement, reproduction (breeding conditions, eggs or young, parental care), and a South African legal-status caveat.

## Completion rules

A record is not counted as a completed or publishable profile merely because it has a summary, photo, or first-pass care text. It remains a research draft until:
1. Taxonomic identity, synonyms and trade-name ambiguity are resolved or explicitly described.
2. Care, diet, adult size, social needs, breeding and compatibility information have adequate independent evidence.
3. Conflicting or context-dependent compatibility claims are explained.
4. South African import, possession, invasive-species and conservation concerns are checked against appropriate current sources.
5. The photo is correctly identified and its reuse rights and attribution requirements are checked.
6. The profile is complete, reviewed, and connected to the app without exposing research-source website links on the item.

Source URLs and evidence notes may remain in internal research data for traceability; they are not displayed as clickable website links on catalogue items. Image credits and licence text remain with the photo.

## Remaining work

- Complete the remaining 609 fish candidate records by stable ID.
- Complete the 23 snail/mollusc candidates, resolving freshwater, brackish and marine identity before showing suitability.
- Populate and image-check all 340 aquatic plant records.
- Reconcile any further source material against stable IDs to prevent duplicate species records.
- Keep the public directory compact, with each item's information in its own expandable sections; do not publish unreviewed candidates as stocking advice.

## Latest implementation check

The 114-row inventory has been confirmed in the six existing reconciliation files on `main`. The first 12 fish drafts are also committed separately (7 original preview profiles and 5 enriched candidate records). GitHub Actions **Build and type-check** passed for the candidate-profile and photo display changes on commit `daa3880`. The corresponding development-preview build and artifact upload passed, but the deploy step was cancelled when a newer commit arrived. The subsequent image-URL-only commit has no separate workflow run recorded yet, so the live preview is not confirmed.


## Addendum — 20 December 2026 plant image work

Batch 1 contains 20 freshwater plant research previews. Individual image sources, credits and reuse terms have now been recorded for 19/20 entries; one remains without a cleared species-matched image (`Staurogyne repens`). The plant directory now renders available photos with attribution and a licence label. These are not completed plant profiles, and legal/regulatory review remains pending. Latest app build/deployment verification must be checked against the commit that contains this change; the earlier deployment result does not verify this update.


The Dwarf Cryptocoryne image was added after confirming the image credit and CC0 1.0 licence on its source page. Creeping Staurogyne remains without an image because the only exact Commons photo found still has an unreviewed-file warning.


## Addendum — 20 December 2026 plant image batch 2

The second 20-plant batch has image assets, creator credits and reuse terms recorded for 20/20 entries. Combined with batch 1, this makes 39/40 image sources recorded in the first two 20-item batches; Creeping Staurogyne remains the one unresolved image in those batches. The wider plant catalogue currently contains 340 records, so 300 records remain outside these first two image batches. This is image work only, not full-profile completion or legal clearance.


## Addendum — 20 December 2026 native wetland plant batch 3

Batch 3 has 15/20 image sources with documented reuse terms; seven entries remain without a cleared species-matched image. Across the first three 20-item plant batches, 54/60 records have image metadata and six remain without a cleared image (Creeping Staurogyne plus the five batch-3 species listed in the population register). The wider plant catalogue currently contains 340 records; 280 records remain outside these first three image batches. All remain research previews, not completed care profiles or legal clearance.


Two additional CC0 field photographs (Crinum campanulatum and Berula repanda) have been added from iNaturalist observations. Three older plant names in batch 3 were also reconciled to current Kew POWO accepted names, with former names retained as searchable aliases: Monochoria africana → Pontederia africana; Schoenoplectus articulatus → Schoenoplectiella articulata; Pycreus nitidus → Cyperus nitidus.


## Addendum — 20 December 2026 plant image batch 4 (Batch 60)

Five additional existing plant records now have species-matched Commons image URLs with creator attribution and reuse terms recorded: Giant Salvinia, Feathered Mosquito Fern, Water Hyacinth, European Frogbit and Purple-fringed Riccia. The two invasive-risk species remain under their existing legal/biosecurity holds; these images are identification references only. No image was substituted for the five still-unresolved Batch 3 native/wetland taxa. This is image coverage only, not completed care profiles, aquarium suitability or South African legal clearance. The source record is `research/catalogue/plant-image-verification-batch-60.md`. The live Plants directory has not yet been verified for this commit.


## Addendum — 23 December 2026 marine plant catalogue repair

- Added marine macroalgae batch 18 in `src/data/marine-plant-catalogue.ts`: Spaghetti Algae (`Chaetomorpha sp.`), Red Gracilaria (`Gracilaria parvispora`), Cactus Algae (`Halimeda opuntia`) and Sea Lettuce (`Ulva lactuca`).
- Four entries have source-linked image URLs, creator credits and reuse terms recorded. The Chaetomorpha image is explicitly genus-level; it is not presented as proof of a particular species.
- Updated the canonical catalogue aggregator so Marine-only plants route to `plants-algae` / “Marine plants and algae”, Brackish-only plants route to “Suitable plants”, and Freshwater plants remain under “Aquatic plants”.
- Replaced the hard-coded empty Marine plants page with catalogue-driven listing and detail rendering, including each record’s image, attribution, care notes and South African review status.
- Preserved image review status in canonical records so the inventory can distinguish assigned images from records whose status metadata is missing.
- Seagrasses remain unpopulated; no species has been added until aquarium suitability and a suitable species-matched live image are supported.
- Source-level expected plant inventory after this batch: 338 in-scope plant records, 111 with assigned images. This is an estimate derived from the last completed source inventory (334 / 107) plus four new marine records; it is not a verified live count.
- Status: **Implemented not yet verified**. Run #962 (commit `9559ed4`) built and deployed successfully, but its live verification was still running at the last check. Latest marine repair commit: `cca1a9b4d534a4722f41a0327f86d111744f7519`; its deployment workflow is queued. Do not treat the new Marine page as live-verified until that run completes and the published page is checked.


## 24 December 2026 — inventory and verification checkpoint

- Source head reviewed: `ae1728006aa7ee727e31319199d251931817c95f`; latest app deployment run #990 (`51475099727`) passed build, Pages deployment and live smoke verification.
- Deep audit #907 (`51172897623`) failure cause was the removal of `periophthalmus-barbarus` from Fish (735 → 734). Existing species research confirms exposed land/mudflat, burrows and humid air are essential; this is an intentional exclusion under the aquarium-only catalogue rule, not accidental loss. The verifier exclusion was committed as `7608250386a1d8b9c6388702bf3142df769d0f71`.
- Deep audit #909 (`51188033331`) accepted that fish exclusion but failed on count-growth logic for Shrimp (6 → 7) and Snails (27 → 29). The report contained no ID-removal failure for either category. Current `main` verifier logic allows additions and still fails on unapproved removals or counts falling below the prior baseline. Current-main deep audit still outstanding.
- Last available deep-audit inventory (#909): 1,115 total; Fish 734, Shrimp 7, Snails 29, other invertebrates 5, Plants 340; 40 detailed drafts, 0 published detailed profiles; 181 image assignments/unique URLs; 934 records without images. Image HTTP checks 181/181 working, 0 broken, 0 skipped. Live browser rendering 145/181 assigned URLs observed; 36 unverified. Render traversal: 17 categories, 328 groups, 1,883 detail entries opened.
- Per-category image counts: Fish 44 assigned / 690 missing; Shrimp 0 / 7; Snails 17 / 12; other invertebrates 0 / 5; Plants 120 / 220.
- Status: **Implemented not yet verified** for full catalogue and live-image verification. The later deployment #990 was a smoke test only and did not rerun the deep audit. Do not advance the baseline until a current-main deep audit fully passes.


## 24 December 2026 — source inventory audit observation

Audit run 2 tested commit `83912146ba7600de4f6ea74660fda64010cbd4ac`. It generated a report and screenshots but failed its baseline gate, so the prior successful baseline was not replaced.

| Group | Previous | Observed | Change | Assigned images |
|---|---:|---:|---:|---:|
| Fish | 1,173 | 1,180 | +7 | 164 |
| Shrimp | 23 | 22 | -1 | 6 |
| Snails/molluscs | 49 | 49 | 0 | 22 |
| Other invertebrates | 10 | 9 | -1 | 0 |
| Plants | 338 | 338 | 0 | 111 |
| **Total** | **1,593** | **1,598** | **+5** | **303** |

The two reductions are preserved source-row consolidations, not confirmed losses of canonical species. The Atya Singapore Bamboo Shrimp row is linked to the existing Bamboo Shrimp candidate; the unresolved Blue Dwarf/Mexican Orange/Green Dwarf Crayfish source row remains a research hold. Both remain in the raw source export and recovery crosswalk. Seven fish IDs were added: `ancistrus-sp`, `gastromyzon-punctulatus`, `parosphromenus-filamentosus`, `parosphromenus-gunawani`, `parosphromenus-linkei`, `parosphromenus-ornaticauda`, `parosphromenus-parvulus`.

Image check: 303 assignments, 301 unique URLs; 172 working responses, 129 deferred after host rate limits, 0 classified broken. Browser traversal observed 59 rendered catalogue image URLs; 242 assigned URLs were not observed in the bounded traversal and remain unverified. Two URLs are shared across records. Rights metadata: 28 cleared, 58 needs review, 1 permission required, 1 rejected identity, 20 no match found, 107 assigned records missing a status. The report measured 40 detailed drafts, 0 published profiles and 1,295 records without assigned images.

The verifier failed because the two source-row dispositions were not in its approved inventory-removal map. That map was repaired in commit `e08d0dc4c78bb8bde3ed7610a1ea56b55802bd78`; a successful rerun is still required before accepting a new baseline. These figures are source-inventory counts, not confirmed unique species or completed profiles.


## 25 December 2026 — Corydoradinae catalogue update

- Scope: incorporate the supplied A-Z Animals, Creature Companion, Glass & Gill and Spruce Pets references, cross-checking names against current Corydoradinae taxonomy and specialist aquarium profiles.
- Canonical GitHub source: spanseg-gif/AA, branch main. Latest data commit at the time of this checkpoint: 0c648da83ba8ac52371a80e5352838522ae059b6.
- Restored the missing research-card components in src/App.tsx; the app build and GitHub Pages smoke verification passed on the preceding code commit ea5682e57f964b946fbcdeaed72934321db98331. The later cleanup/enrichment commit 0c648da is awaiting its own build/deploy/live verification at the time this note is written.
- Catalogue placement: 23 Corydoradinae-group entries are represented in the current source model: 1 Bronze Cory preview species record plus 22 research-candidate records. Research candidates remain visibly marked as under review and are not used for compatibility verdicts or stocking advice.
- New unique research candidates added in this pass: Emerald Cory (Brochis splendens); Panda Cory (Hoplisoma panda); Tail-spot Pygmy Cory (Gastrodermus hastatus); Skunk Cory (Brochis arcuata); Orange Venezuela Cory (provisional trade form; taxonomic identity unresolved); and Orange Stripe Cory CW023 (Osteogaster sp. CW023).
- Existing candidates preserved rather than duplicated: Gold Laser CW010, Adolfo's, Axelrod's, Bearded, Julii, Bandit, Oiapoque, Peppered, Rusty, Northern, Similis, Sterbai, Three-lined, Ceará bulldog and Pygmy Cory. Peppered Cory's existing record was enriched with a detailed care profile and a species-matched Commons image assignment; the duplicate draft was removed.
- Bronze Cory remains Osteogaster aenea. The public aliases that made Orange Venezuela appear to be Bronze Cory were removed. Albino Bronze is treated as a colour morph, not a separate species entry.
- "Green Cory" / "Green Venezuela" is not a separate public catalogue entry. No Green Venezuela comparison graphic was restored.
- Orange Venezuela is kept separate from Bronze only as an unresolved trade-form research record; no confirmed species binomial or generic Bronze care profile is asserted. Black Venezuela was not added as a separate species because its identity still needs independent review.
- Orange Stripe CW023 is kept separate from Gold Laser CW010 and Orange Venezuela. The common name "Orange Laser" is used inconsistently across hobby sources, so CW numbers and identity cautions are retained.
- Image assignments added/updated in this pass: Emerald, Panda, Peppered, Tail-spot Pygmy and Skunk. Commons attribution/licence metadata is recorded; all five remain needs_review until the rendered image and exact file-page rights are visually checked. Bronze's existing AI image remains pending visual identity review. Orange Venezuela and CW023 intentionally have no image yet because an exact-identity reusable image was not verified.
- Important care values populated from specialist references include: Emerald up to 80 mm SL and a 120 × 45 cm base; Panda up to 50 mm SL and 45 × 30 cm base; Peppered up to 70 mm SL and 61 × 38 cm base; Tail-spot Pygmy up to 32 mm SL and a 60 × 30 cm base. Values are source references, not universal stocking rules.
- Taxonomy references include Dias et al. (2024) and specialist species/group pages; see source URLs in src/data/corydoras-research-additions.ts and src/data/catalogue-profiles.ts.
- Status: Implemented not yet verified for the latest main commit. The preceding commit ea5682e passed build, GitHub Pages deployment and the automated published-app verification job. Do not mark the latest commit complete until its own workflow and smoke verification pass.


## 25 December 2026 — Corydoradinae deployment verification follow-up

- Latest Cory profile commit: 0166138a785abcb67a5f6ed8e4d23aa1a66a6855.
- Latest checkpoint/documentation commit before this follow-up: 550cca8a50c88e71ee4c7c46ea1104006f4dcf99.
- GitHub Actions run #51733876768 completed successfully for commit 0166138: build passed, GitHub Pages deployment passed, and the automated published-application verification passed.
- The same run confirms the latest profile additions are in the deployed build: Julii Cory (Hoplisoma julii), Bandit Cory (Hoplisoma metae) and Similis Cory (Hoplisoma simile) each received a detailed profile and a Commons photo assignment.
- Corydoradinae source-model count remains 23 records: 1 Bronze Cory species preview plus 22 research candidates. Candidate records are still marked research-only and are not treated as completed stocking advice.
- Image inventory for the Cory update now includes 8 assigned/updated Commons photos: Emerald, Panda, Peppered, Tail-spot Pygmy, Skunk, Julii, Bandit and Similis. All eight remain needs_review pending visual confirmation in the rendered app and individual file-page rights checks.
- Orange Venezuela and Orange Stripe CW023 remain intentionally image-less until a correctly identified, reusable image is available. Bronze's existing AI image remains pending visual identity review.
- Status: **Completed & verified** for source build, deployment and automated live-app smoke verification. **Implemented not yet verified** for the image visual-review inventory and full record-by-record profile completeness. Do not mark image verification complete yet.


## 25 December 2026 — Orange Laser distinction and latest deployment

- Latest Cory data commit: 31710fed265442669ef9a9132585e254555c3b6d.
- GitHub Actions run #51734285955 passed all three stages: TypeScript build, GitHub Pages deployment and automated published-application verification.
- The source model now contains 24 Corydoradinae-group entries: 1 Bronze Cory preview species record plus 23 research-candidate records. Candidate status remains explicit; this is not a count of 24 completed care profiles.
- Added a separate unresolved Orange Laser Cory trade-name candidate because the supplied Spruce Pets article uses Orange Laser as a variable trade label. It is not treated as Orange Venezuela, Gold Laser CW010 or Orange Stripe CW023.
- Orange Stripe CW023 remains its own numbered provisional form; CW023 may be called Orange Laser in some trade sources, but the generic label is inconsistent and is not used as a direct alias.
- Updated distributions for Brochis splendens, Brochis arcuata and Gastrodermus hastatus against current specialist/taxonomic references.
- Image assignments remain 8 for this pass (Emerald, Panda, Peppered, Tail-spot Pygmy, Skunk, Julii, Bandit and Similis), all marked needs_review. Orange Venezuela, Orange Laser trade name and CW023 remain intentionally image-less until identity and reuse rights are established.
- Status: **Completed & verified** for source build, deployment and automated live-app smoke verification. **Implemented not yet verified** for rendered image identity/licence checks and full record-by-record care-profile completeness.


## 27 December 2026 — Corydoras duplicate reconciliation and profile cleanup

- Reconciled the full Corydoras & Aspidoras directory against the canonical GitHub register. Removed the separate **Orange Laser Cory (trade name)** row because Orange Laser is retained as a searchable alias of **Gold Laser Cory CW010**; this was a duplicate listing, not a second confirmed taxon.
- **Orange Stripe Cory CW023** remains separate from CW010. A CW number and verified specimen pattern take precedence over an inconsistent common/trade name.
- The unresolved supplier listing **Two-point Cory / Corydoras ellisae** remains provisional. The recorded synonymy with *Corydoras aurofrenatus* does not establish that the supplier specimen is correctly identified, and it is not counted as a separately confirmed valid species.
- Canonical counts after removal: **50 Corydoras & Aspidoras listings**, **760 total fish listings**, **702 freshwater-assigned**, and **54 water-type-pending**. Register IDs and common-name titles are unique.
- Adult-size values were compared after converting millimetres to centimetres. Bearded Cory's 90–100 mm and 9.8 cm standard-length records now appear once as **9.0–10.0 cm**. Axelrod, Bandit and other profiles with genuinely different reported maxima use one consolidated range rather than repeating equivalent units.
- The Aspidoras size summary no longer repeats sex-specific figures or a second physical-characteristics size entry. Unverified or non-comparable measurement bases remain qualified rather than blended as if they were identical.
- Adult size is displayed once in the size field; duplicate size notes are not copied into Physical characteristics. Bearded Cory's male facial bristles are listed separately as a sex difference.
- Bearded Cory's spawning conditions, egg-laying surfaces (glass, fine-leaved plants and spawning mops), incubation and fry-care facts are placed under **Breeding and reproduction**.
- Website/source attributions are removed from displayed factual prose across fish profiles. Source URLs and source names remain in the References list at the bottom of each profile.
- The shared Corydoradinae template no longer displays a redundant genus-wide minimum-volume statement. Useful species-specific footprint information remains under aquarium environment.
- The nine approved Feeding subcategories remain unchanged; no additional Feeding headings were introduced.
- **Verification status:** **Completed & verified** on commit `44dbdc40ac41c1d3df65dbaa3c10f1d3aaf7e95f` (workflow [#1425](https://github.com/spanseg-gif/AA/actions/runs/52026004872)). Regression tests, type-check/build, GitHub Pages deployment, published bundle/count/exact-commit verification and Chromium app-shell launch all passed. The deployed bundle contains 760 fish listings; 54 remain water-type pending.


## Current fish inventory reconciliation — 27 December 2026

The historical 760-row checkpoint from 25 December is superseded by the current GitHub register. An exact parse of the complete fish inventory section on `main` returns **752 rows, 752 unique canonical IDs and 752 unique common-name titles**. No duplicate IDs or titles remain. The current water-type counts are 694 freshwater-assigned, 16 brackish-assigned, 7 marine-assigned and 54 water-type-pending; water-type assignments can overlap.

The arithmetic is fully accounted for: **760 historical rows − 9 duplicate allocation rows consolidated + 1 separately restored L233 listing = 752 current rows**. The nine removed rows are retained as searchable aliases on these canonical listings:

| Removed allocation ID | Retained canonical ID | Alias retained |
|---|---|---|
| `pleco-l492` | `pleco-l385` | L492 |
| `pleco-l029` | `pleco-l007` | L029 |
| `pleco-l416` | `pleco-l413` | L416 |
| `pleco-l241` | `pleco-l240` | L241 |
| `pleco-l247` | `pleco-l218` | L247 |
| `pleco-l295` | `pleco-l211` | L295 |
| `pleco-l223` | `pleco-l221` | L223 |
| `pleco-lda61` | `pleco-l140` | LDA61 |
| `pleco-lda62` | `pleco-l140` | LDA62 |

The former L224/L233 combined allocation was withdrawn because L233 is *Hypostomus fuscomaculatus* and L224 remains a separate provisional Hypostomus form. The distinct L233 listing (`pleco-l233`) was therefore restored; it is not a duplicate of L224.

The application parser, build-time guard, regression test and deployment bundle check all use the current 752-row register as their expected inventory. The prior 760 figure is retained only as a dated historical checkpoint, not as the current target.
